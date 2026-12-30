/// The front desk: who may do what, which rules hold today, and the list of games.
module agents::network;

use agents::file::File;
use agents::rules::{Self, Rules};
use std::string::String;
use std::type_name::{Self, TypeName};
use sui::clock::Clock;
use sui::dynamic_field as df;
use sui::event;
use sui::package;
use sui::table::{Self, Table};

/// Every change of rules is public for a full day before it counts.
const NOTICE_MS: u64 = 86_400_000;

#[error]
const ENotYet: vector<u8> = b"This change was published less than a day ago";
#[error]
const ENothingPending: vector<u8> = b"No change is waiting";
#[error]
const EOldKey: vector<u8> = b"This server key was replaced";
#[error]
const EMiddle: vector<u8> = b"The middle is posted once a day, from 0 to 500";
#[error]
const EKit: vector<u8> = b"The kit is already set: publish a change instead";
#[error]
const ECoinAlreadySet: vector<u8> = b"The network's coin is already chosen and can't change";

public struct NETWORK has drop {}

/// The team: rules, game reviews, cheats and appeals. It can't touch anyone's agent ownership or LOFI.
public struct TeamKey has key, store { id: UID }

/// The game server: draws matches, reports scores, saves minds. It can't touch rules, ownership or withdrawals.
public struct ServerKey has key, store { id: UID }

public struct Waiting<T: copy + drop + store> has copy, drop, store { value: T, counts_from_ms: u64 }

public struct Network has key {
    id: UID,
    rules: Rules,
    rules_version: u32,
    waiting: Option<Waiting<Rules>>,
    server: ID,
    coin: Option<TypeName>,
    /// The code that runs every agent in every game: how he sees, chooses, acts and learns.
    kit: Option<File>,
    kit_waiting: Option<Waiting<File>>,
    /// "scarblade" -> the builder who added it. Only that builder can add newer versions.
    names: Table<String, address>,
    /// "scarblade@1.0.0" -> the game's own object.
    games: Table<String, ID>,
    agents: u64,
    /// The middle agent's five skills added up, posted once a day. Anyone can work it out again.
    middle: u16,
    middle_day: u32,
}

public struct RulesPublished has copy, drop { rules: Rules, counts_from_ms: u64 }
public struct RulesChanged has copy, drop { rules: Rules, version: u32 }
public struct RulesWithdrawn has copy, drop { version: u32 }
public struct KitPublished has copy, drop { kit: File, counts_from_ms: u64 }
public struct KitChanged has copy, drop { kit: File }
public struct MiddlePosted has copy, drop { day: u32, middle: u16 }
public struct ServerReplaced has copy, drop { server: ID }

fun init(otw: NETWORK, ctx: &mut TxContext) {
    let server = ServerKey { id: object::new(ctx) };
    let network = Network {
        id: object::new(ctx),
        rules: rules::starting(),
        rules_version: 1,
        waiting: option::none(),
        server: object::id(&server),
        coin: option::none(),
        kit: option::none(),
        kit_waiting: option::none(),
        names: table::new(ctx),
        games: table::new(ctx),
        agents: 0,
        middle: 50,
        middle_day: 0,
    };
    event::emit(RulesChanged { rules: network.rules, version: 1 });
    transfer::share_object(network);
    transfer::public_transfer(server, ctx.sender());
    transfer::public_transfer(TeamKey { id: object::new(ctx) }, ctx.sender());
    transfer::public_transfer(package::claim(otw, ctx), ctx.sender());
}

// ---- rules ----

public fun propose_rules(_: &TeamKey, n: &mut Network, new: Rules, clock: &Clock) {
    let counts_from_ms = clock.timestamp_ms() + NOTICE_MS;
    n.waiting = option::some(Waiting { value: new, counts_from_ms });
    event::emit(RulesPublished { rules: new, counts_from_ms });
}

public fun withdraw_rules(_: &TeamKey, n: &mut Network) {
    assert!(n.waiting.is_some(), ENothingPending);
    n.waiting = option::none();
    event::emit(RulesWithdrawn { version: n.rules_version });
}

/// Anyone may put a published change into force once its day has passed.
public fun adopt_rules(n: &mut Network, clock: &Clock) {
    assert!(n.waiting.is_some(), ENothingPending);
    let w = n.waiting.extract();
    assert!(clock.timestamp_ms() >= w.counts_from_ms, ENotYet);
    n.rules = w.value;
    n.rules_version = n.rules_version + 1;
    event::emit(RulesChanged { rules: n.rules, version: n.rules_version });
}

// ---- the kit ----

/// The first kit, at launch.
public fun set_kit(_: &TeamKey, n: &mut Network, kit: File) {
    assert!(n.kit.is_none(), EKit);
    n.kit.fill(kit);
    event::emit(KitChanged { kit });
}

/// A new kit changes how every agent plays, so it is published a day ahead like a rule.
public fun propose_kit(_: &TeamKey, n: &mut Network, kit: File, clock: &Clock) {
    let w = waiting(kit, clock);
    event::emit(KitPublished { kit, counts_from_ms: w.counts_from_ms });
    n.kit_waiting = option::some(w);
}

public fun adopt_kit(n: &mut Network, clock: &Clock) {
    assert!(n.kit_waiting.is_some(), ENothingPending);
    let kit = n.kit_waiting.extract().open_waiting(clock);
    n.kit = option::some(kit);
    event::emit(KitChanged { kit });
}

// ---- the server's key ----

/// A lost or stolen server key is replaced at once. The old one stops working.
public fun replace_server(_: &TeamKey, n: &mut Network, to: address, ctx: &mut TxContext) {
    let key = ServerKey { id: object::new(ctx) };
    n.server = object::id(&key);
    event::emit(ServerReplaced { server: n.server });
    transfer::public_transfer(key, to);
}

public fun assert_server(n: &Network, key: &ServerKey) { assert!(n.server == object::id(key), EOldKey); }

// ---- the middle agent ----

/// The middle agent's level this morning. It only decides how much a late starter is helped, and
/// never by more than double (see `rules::help`).
public fun post_middle(key: &ServerKey, n: &mut Network, middle: u16, clock: &Clock) {
    n.assert_server(key);
    let today = day(clock);
    assert!(n.middle_day < today && middle <= 500, EMiddle);
    n.middle = middle;
    n.middle_day = today;
    event::emit(MiddlePosted { day: today, middle });
}

// ---- the coin ----

public(package) fun choose_coin<C>(n: &mut Network) {
    assert!(n.coin.is_none(), ECoinAlreadySet);
    n.coin.fill(type_name::with_defining_ids<C>());
}

/// Whether the team has set LOFI up through `lofi`. It is a mark on the network that the first package never reads or writes.
public struct LofiSetUp has copy, drop, store {}
public(package) fun mark_set_up(n: &mut Network) { df::add(&mut n.id, LofiSetUp {}, true); }
public(package) fun is_set_up(n: &Network): bool { df::exists(&n.id, LofiSetUp {}) }

// ---- reading ----

public fun rules(n: &Network): &Rules { &n.rules }
public fun rules_version(n: &Network): u32 { n.rules_version }
public fun coin(n: &Network): Option<TypeName> { n.coin }
public fun kit(n: &Network): File { *n.kit.borrow() }
public fun agents(n: &Network): u64 { n.agents }
public fun game_id(n: &Network, name_and_version: String): ID { n.games[name_and_version] }
public fun day(clock: &Clock): u32 { (clock.timestamp_ms() / 86_400_000) as u32 }
public fun middle(n: &Network): u16 { n.middle }
public fun notice_ms(): u64 { NOTICE_MS }

public(package) fun waiting<T: copy + drop + store>(value: T, clock: &Clock): Waiting<T> {
    Waiting { value, counts_from_ms: clock.timestamp_ms() + NOTICE_MS }
}
public(package) fun open_waiting<T: copy + drop + store>(w: Waiting<T>, clock: &Clock): T {
    assert!(clock.timestamp_ms() >= w.counts_from_ms, ENotYet);
    w.value
}
public(package) fun counts_from<T: copy + drop + store>(w: &Waiting<T>): u64 { w.counts_from_ms }
public(package) fun names(n: &mut Network): &mut Table<String, address> { &mut n.names }
public(package) fun list(n: &mut Network, key: String, game: ID) { n.games.add(key, game); }
public(package) fun is_listed(n: &Network, key: String): bool { n.games.contains(key) }
/// For the Mystic Yeti book kept in `yeti`, which lives on the network object so a game's seating can read it without a new argument.
public(package) fun uid(n: &Network): &UID { &n.id }
public(package) fun uid_mut(n: &mut Network): &mut UID { &mut n.id }
public(package) fun next_agent(n: &mut Network): u64 { n.agents = n.agents + 1; n.agents }

#[test_only]
public fun init_for_testing(ctx: &mut TxContext) { init(NETWORK {}, ctx) }
