/// The Mystic Yeti boost. One Mystic Yeti NFT (the Tradeport collection) lifts the game-card skills of ONE agent by a fifth, to at most 100.
///
/// What a contract can and cannot know. It can only look at an NFT that is passed into the transaction: an object the signer owns, or one
/// borrowed from the signer's Kiosk with his `KioskOwnerCap` (this collection sits behind a kiosk lock rule, so nearly every Yeti lives in a
/// Kiosk). It can't look at a wallet, and it can't know that an NFT was sold afterwards. So:
///
///  1. The owner binds. He passes his Passport, his agent and the Yeti (or his kiosk, his cap and the Yeti's id). The contract checks the
///     type, that he can reach it, and writes two things: on the agent "this Yeti, this owner, until <six hours from now>", and in a book
///     on the network, by the Yeti's id, "this agent". An id has one line in that book, so one Yeti boosts one agent. An agent has one line
///     of his own, so he never carries two Yetis.
///  2. A match is pinned (`round::seat`; practice sessions can't see the network, so they don't get it), in the same transaction that seals the round and draws the
///     seed. The contract looks at the agent's line and the book, and if they agree, are not past their six hours and the agent's owner is
///     still the one who bound, it writes the lifted boost into that seat. This is the snapshot: it is what the match is played with.
///  3. A new owner binds the same Yeti to his own agent: the book line moves to him, and the old agent's line no longer agrees with the
///     book, so the boost leaves the old owner at once. The same owner can't bind one Yeti to a second agent while the first is live
///     (`EInUse`); he unbinds first or waits the six hours.
///
/// Not fixable here: a Yeti sold or moved after it was bound still boosts the old agent until the new owner binds it or the six hours
/// pass, and a match that was already sealed stays as it was sealed. A Yeti listed in a kiosk can't be bound, but it can be listed after.
/// Nothing here holds, locks or takes the NFT.
module agents::yeti;

use agents::agent::{Agent, Passport};
use agents::network::{Self, Network, TeamKey};
use std::ascii;
use std::type_name;
use sui::clock::Clock;
use sui::dynamic_field as df;
use sui::event;
use sui::kiosk::{Kiosk, KioskOwnerCap};

/// Twelve tenths for ten: 1.2 times, rounded down.
const TIMES: u64 = 12;
const OF: u64 = 10;
const TOP: u64 = 100;
/// How long one presentation of the NFT counts.
const WINDOW_MS: u64 = 21_600_000;

#[error]
const EOff: vector<u8> = b"The Mystic Yeti boost isn't switched on";
#[error]
const EType: vector<u8> = b"That is not the Mystic Yeti the team named";
#[error]
const EInUse: vector<u8> = b"This Yeti already boosts another of your agents. Unbind it there first";
#[error]
const EListed: vector<u8> = b"A Yeti that is listed for sale in a kiosk can't be bound";
#[error]
const EHouse: vector<u8> = b"A house agent has no owner to bind a Yeti";
#[error]
const ENothing: vector<u8> = b"This agent has no Yeti bound";

/// On the network: the exact name of the type that counts. Absent means the boost is off.
public struct TypeKey has copy, drop, store {}
/// On the network: one line for each Yeti, by its id.
public struct BookKey has copy, drop, store { nft: ID }
public struct Line has copy, drop, store { agent: ID, owner: address, until_ms: u64 }
/// On the agent: his one Yeti.
public struct HeldKey has copy, drop, store {}
public struct Held has copy, drop, store { nft: ID, owner: address, until_ms: u64 }

public struct YetiNamed has copy, drop { name: ascii::String }
public struct YetiStopped has copy, drop {}
public struct YetiBound has copy, drop { agent: ID, nft: ID, owner: address, until_ms: u64 }
public struct YetiUnbound has copy, drop { agent: ID, nft: ID }
/// What was written into a seat or session: the boost before and after.
public struct YetiBoosted has copy, drop { agent: ID, nft: ID, before: vector<u16>, after: vector<u16> }

// ---- the team ----

/// Names the one type that counts, taken from the type itself, so there is no string to mistype. Again with another type replaces it.
public fun allow<T: key + store>(_: &TeamKey, n: &mut Network) {
    let name = type_name::get<T>().into_string();
    let id = network::uid_mut(n);
    if (df::exists(id, TypeKey {})) { df::remove<TypeKey, ascii::String>(id, TypeKey {}); };
    df::add(id, TypeKey {}, name);
    event::emit(YetiNamed { name });
}
/// Switches the boost off for everybody at once.
public fun stop(_: &TeamKey, n: &mut Network) {
    let id = network::uid_mut(n);
    if (df::exists(id, TypeKey {})) { df::remove<TypeKey, ascii::String>(id, TypeKey {}); };
    event::emit(YetiStopped {});
}

// ---- the owner binds ----

/// The Yeti is an object he owns.
public fun bind<T: key + store>(p: &Passport, a: &mut Agent, n: &mut Network, nft: &T, clock: &Clock) {
    assert_type<T>(n);
    hold(p, a, n, object::id(nft), clock);
}
/// The Yeti sits in his kiosk, locked or not. He needs the kiosk's owner cap, which only the kiosk's owner has.
public fun bind_from_kiosk<T: key + store>(
    p: &Passport, a: &mut Agent, n: &mut Network, k: &Kiosk, cap: &KioskOwnerCap, nft: ID, clock: &Clock,
) {
    assert_type<T>(n);
    assert!(!k.is_listed(nft), EListed);
    let item: &T = k.borrow<T>(cap, nft);
    hold(p, a, n, object::id(item), clock);
}
/// He lets it go: the agent loses the boost and the Yeti is free to bind to another agent at once.
public fun unbind(p: &Passport, a: &mut Agent, n: &mut Network) {
    p.assert_his(a);
    assert!(df::exists(a.uid(), HeldKey {}), ENothing);
    let h: Held = df::remove(a.uid_mut(), HeldKey {});
    let id = network::uid_mut(n);
    let key = BookKey { nft: h.nft };
    if (df::exists(id, key) && df::borrow<BookKey, Line>(id, key).agent == object::id(a)) { df::remove<BookKey, Line>(id, key); };
    event::emit(YetiUnbound { agent: object::id(a), nft: h.nft });
}

fun assert_type<T>(n: &Network) {
    let id = network::uid(n);
    assert!(df::exists(id, TypeKey {}), EOff);
    assert!(*df::borrow<TypeKey, ascii::String>(id, TypeKey {}) == type_name::get<T>().into_string(), EType);
}

fun hold(p: &Passport, a: &mut Agent, n: &mut Network, nft: ID, clock: &Clock) {
    p.assert_his(a);
    assert!(!a.is_house(), EHouse);
    let (me, owner, now) = (object::id(a), a.owner(), clock.timestamp_ms());
    let key = BookKey { nft };
    let until_ms = now + WINDOW_MS;
    // Whoever had this Yeti before. If it is the same owner on another agent and still in force, he has to let it go first, or wait. A
    // different owner is a Yeti that changed hands, and takes it over.
    if (df::exists(network::uid(n), key)) {
        let line = *df::borrow<BookKey, Line>(network::uid(n), key);
        assert!(line.agent == me || line.owner != owner || now > line.until_ms, EInUse);
        df::remove<BookKey, Line>(network::uid_mut(n), key);
    };
    // This agent's own earlier Yeti is dropped, so he never carries two.
    if (df::exists(a.uid(), HeldKey {})) {
        let old: Held = df::remove(a.uid_mut(), HeldKey {});
        let book = BookKey { nft: old.nft };
        if (old.nft != nft && df::exists(network::uid(n), book) && df::borrow<BookKey, Line>(network::uid(n), book).agent == me) {
            df::remove<BookKey, Line>(network::uid_mut(n), book);
        };
    };
    df::add(network::uid_mut(n), key, Line { agent: me, owner, until_ms });
    df::add(a.uid_mut(), HeldKey {}, Held { nft, owner, until_ms });
    event::emit(YetiBound { agent: me, nft, owner, until_ms });
}

// ---- the round reads ----

/// The boost to pin for this agent now: his own, or lifted if he carries a Yeti that is still in force.
public(package) fun lift(a: &Agent, n: &Network, marks: &vector<u16>, boost: vector<u16>, clock: &Clock): vector<u16> {
    if (a.is_house() || !df::exists(a.uid(), HeldKey {}) || !df::exists(network::uid(n), TypeKey {})) return boost;
    let h = *df::borrow<HeldKey, Held>(a.uid(), HeldKey {}) ;
    if (clock.timestamp_ms() > h.until_ms || h.owner != a.owner()) return boost;
    let book = BookKey { nft: h.nft };
    if (!df::exists(network::uid(n), book)) return boost;
    let line = *df::borrow<BookKey, Line>(network::uid(n), book);
    if (line.agent != object::id(a) || line.owner != h.owner || clock.timestamp_ms() > line.until_ms) return boost;
    let after = lifted(marks, &boost);
    event::emit(YetiBoosted { agent: object::id(a), nft: h.nft, before: boost, after });
    after
}

/// Each skill's marks and boosters together times 1.2, rounded down and never over 100, written back as boosters. It never lowers a booster.
public fun lifted(marks: &vector<u16>, boost: &vector<u16>): vector<u16> {
    vector::tabulate!(boost.length(), |k| {
        let m = if (k < marks.length()) marks[k] as u64 else 0;
        let b = boost[k] as u64;
        let total = ((m + b) * TIMES / OF).min(TOP);
        let new = if (total > m + b) total - m else b;
        new.max(b) as u16
    })
}

// ---- reading ----

public fun held(a: &Agent): Option<Held> {
    if (df::exists(a.uid(), HeldKey {})) option::some(*df::borrow(a.uid(), HeldKey {})) else option::none()
}
public fun window_ms(): u64 { WINDOW_MS }
public fun is_on(n: &Network): bool { df::exists(network::uid(n), TypeKey {}) }
/// Which agent a Yeti is bound to, if any.
public fun bound_to(n: &Network, nft: ID): Option<ID> {
    let key = BookKey { nft };
    if (df::exists(network::uid(n), key)) option::some(df::borrow<BookKey, Line>(network::uid(n), key).agent) else option::none()
}

#[test_only]
public fun bound_to_for_testing(sc: &mut sui::test_scenario::Scenario, nft: ID): Option<ID> {
    sc.next_tx(@0x0);
    let n = sc.take_shared<Network>();
    let r = bound_to(&n, nft);
    sui::test_scenario::return_shared(n);
    r
}
