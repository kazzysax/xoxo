/// LOFI, the currency of the network, and the team's switches for it. Three things cost LOFI: upgrading a skill in a game (1 LOFI), a full
/// bar of energy (10 LOFI) and boosters (lent, they come back). The burned coins go to address 0x0, where nobody can ever move them.
///
/// Who decides what. The team, with its own signature and nobody else: switches LOFI on and off, and changes the burn prices, the dollar cap
/// on boosters, the dollar limit of a purse and the lowest price LOFI may be counted at. Every change but the switch is published a day
/// before it counts, as an event, and can be withdrawn. The hard top of 50 dollars is written into this code: no key can raise it.
/// LOFI holders don't vote. Nothing here pays a prize, takes a bet or lets anyone withdraw what isn't theirs.
///
/// A skill upgrade costs 1 LOFI, and the coin is split in two when the training is delivered: half is burned, half is sent to the team's
/// Walrus wallet, the address in `Lofi.recipient`, which pays for the games' storage. Only the team's key can change that address, and
/// every change is an event. Energy bars are burned in full. LOFI can't pay Walrus itself: the team swaps what it receives for WAL.
///
/// This replaces `vault`. The first package's `Vault` can never exist any more: `set_up` takes the coin, so the first package's `open` fails
/// for good, and every function of the first package that moves a coin asks for a `Vault`.
module agents::lofi;

use agents::agent::{Self, Agent, Passport};
use agents::game::Game;
use agents::network::{Self, Network, ServerKey, TeamKey, Waiting};
use std::string::String;
use sui::balance::{Self, Balance};
use sui::clock::Clock;
use sui::coin::{Self, Coin};
use sui::dynamic_field as df;
use sui::event;

/// 50 dollars, in cents. The top of every dollar limit, for ever.
const MOST_CENTS: u64 = 5_000;
const ONE: u64 = 1_000_000_000;
/// What a burned bar of energy is called in the record.
const ENERGY: vector<u8> = b"energy";
/// A price older than this buys nothing, so a server that stops can't leave a wrong price standing.
const PRICE_LASTS_MS: u64 = 21_600_000;
/// The server may move the price by a quarter at most, and not more often than this.
const PRICE_EVERY_MS: u64 = 1_800_000;

#[error]
const EOff: vector<u8> = b"LOFI is off. The team has to turn it on first";
#[error]
const EGame: vector<u8> = b"LOFI can only be used in a reviewed game that he has joined";
#[error]
const EPrice: vector<u8> = b"Pay exactly the price";
#[error]
const ELimit: vector<u8> = b"That is over the limit for boosters";
#[error]
const ECap: vector<u8> = b"That is over the cap: at most 50 dollars of LOFI in boosters in one game, or less if the owner or the team chose less";
#[error]
const EPurse: vector<u8> = b"A purse holds at most 50 dollars of LOFI, or less if the team chose less";
#[error]
const EReturning: vector<u8> = b"These boosters are already on their way back to you";
#[error]
const ENothing: vector<u8> = b"There is nothing of yours to take out here";
#[error]
const ENotReady: vector<u8> = b"The wait isn't over yet";
#[error]
const EShort: vector<u8> = b"His purse doesn't hold enough for this";
#[error]
const EOldPrice: vector<u8> = b"The price of LOFI is too old to buy anything with. Try again soon";
#[error]
const EJump: vector<u8> = b"The price can't move that far or that soon, or it is under the lowest price the team set";
#[error]
const ELimits: vector<u8> = b"A limit is outside what the code allows";
#[error]
const EHouse: vector<u8> = b"A house agent never holds LOFI";
#[error]
const ERecipient: vector<u8> = b"The Walrus wallet can't be the burn address";
#[error]
const EAlready: vector<u8> = b"LOFI is already set up";

/// It holds no coins. It knows which coin counts, whether LOFI is on, what it costs in dollars, how much was burned, and the limits.
public struct Lofi<phantom C> has key {
    id: UID,
    on: bool,
    burned: u64,
    /// Millionths of a dollar for one whole coin, as the server last read it.
    price: u64,
    price_ms: u64,
    /// Where the sent half of a skill upgrade goes: the wallet that pays for Walrus. Only the team's key changes it.
    recipient: address,
    limits: Limits,
    waiting: Option<Waiting<Limits>>,
}

/// What the team may change, each inside a range the code fixes. Burns are in coins with nine decimals, the rest in cents or
/// millionths of a dollar.
public struct Limits has copy, drop, store {
    upgrade_burn: u64,
    energy_burn: u64,
    cap_cents: u64,
    purse_cents: u64,
    /// LOFI is never counted at less than this, so a low price can't make 50 dollars look like 500.
    floor: u64,
}

/// The owner's own coins, set aside for what his agent buys by himself. `held` belongs to sessions under way.
public struct Purse<phantom C> has store { free: Balance<C>, held: Balance<C> }
/// The owner's own coins behind his boosters in one game. `cents` is what they were worth on the day each was lent.
public struct Boosters<phantom C> has store { coins: Balance<C>, cents: u64, ready_ms: Option<u64> }

public struct BoostKey has copy, drop, store { name: String }
public struct CapKey has copy, drop, store {}

public struct Burned<phantom C> has copy, drop { agent: ID, what: String, amount: u64, total: u64 }
public struct Boosted<phantom C> has copy, drop { agent: ID, game: String, skill: u8, marks: u16, amount: u64, cents: u64 }
public struct AskedBack<phantom C> has copy, drop { agent: ID, game: String, amount: u64, ready_ms: u64 }
public struct Refunded<phantom C> has copy, drop { agent: ID, amount: u64 }
/// The half of an upgrade that went to the Walrus wallet.
public struct Sent<phantom C> has copy, drop { agent: ID, what: String, amount: u64, to: address }
public struct RecipientChosen<phantom C> has copy, drop { recipient: address }
public struct PricePosted<phantom C> has copy, drop { price: u64 }
public struct CapChosen has copy, drop { agent: ID, cents: u64 }
public struct Switched<phantom C> has copy, drop { on: bool }
public struct LimitsPublished<phantom C> has copy, drop { limits: Limits, counts_from_ms: u64 }
public struct LimitsChanged<phantom C> has copy, drop { limits: Limits }
public struct LimitsWithdrawn<phantom C> has copy, drop {}

// ---- the team: set up, on and off ----

/// Once, by the team. It takes the coin, so the first package's `open` can never run, and leaves LOFI OFF. Nothing here can take a coin
/// from anybody until the team calls `turn_on`.
public fun set_up<C>(_: &TeamKey, n: &mut Network, price: u64, floor: u64, recipient: address, clock: &Clock, ctx: &mut TxContext) {
    assert!(price >= floor && floor > 0, EJump);
    assert!(recipient != @0x0, ERecipient);
    assert!(!n.is_set_up(), EAlready);
    network::choose_coin<C>(n);
    n.mark_set_up();
    let limits = Limits { upgrade_burn: ONE, energy_burn: 10 * ONE, cap_cents: MOST_CENTS, purse_cents: MOST_CENTS, floor };
    event::emit(LimitsChanged<C> { limits });
    event::emit(Switched<C> { on: false });
    event::emit(RecipientChosen<C> { recipient });
    transfer::share_object(Lofi<C> {
        id: object::new(ctx), on: false, burned: 0, price, price_ms: clock.timestamp_ms(), recipient, limits, waiting: option::none(),
    });
}

/// The team changes where the sent half goes, with its own signature and nobody else's. It takes effect at once and is an event.
public fun set_recipient<C>(_: &TeamKey, l: &mut Lofi<C>, recipient: address) {
    assert!(recipient != @0x0, ERecipient);
    l.recipient = recipient;
    event::emit(RecipientChosen<C> { recipient });
}

/// A signature of its own, whenever the team decides.
public fun turn_on<C>(_: &TeamKey, l: &mut Lofi<C>) {
    l.on = true;
    event::emit(Switched<C> { on: true });
}
/// Stops every new purchase at once. Taking coins back out never stops.
public fun turn_off<C>(_: &TeamKey, l: &mut Lofi<C>) {
    l.on = false;
    event::emit(Switched<C> { on: false });
}

/// The burn prices and limits, checked against what the code allows.
public fun limits(upgrade_burn: u64, energy_burn: u64, cap_cents: u64, purse_cents: u64, floor: u64): Limits {
    assert!(upgrade_burn >= ONE / 10 && upgrade_burn <= 10 * ONE, ELimits);
    assert!(energy_burn >= ONE && energy_burn <= 100 * ONE, ELimits);
    assert!(cap_cents <= MOST_CENTS && purse_cents <= MOST_CENTS, ELimits);
    assert!(floor > 0, ELimits);
    Limits { upgrade_burn, energy_burn, cap_cents, purse_cents, floor }
}
/// Every change is public for a day before it counts.
public fun propose_limits<C>(_: &TeamKey, l: &mut Lofi<C>, new: Limits, clock: &Clock) {
    let w = network::waiting(new, clock);
    event::emit(LimitsPublished<C> { limits: new, counts_from_ms: network::counts_from(&w) });
    l.waiting = option::some(w);
}
public fun withdraw_limits<C>(_: &TeamKey, l: &mut Lofi<C>) {
    assert!(l.waiting.is_some(), ENothing);
    l.waiting = option::none();
    event::emit(LimitsWithdrawn<C> {});
}
/// Anyone may put a published change into force once its day has passed.
public fun adopt_limits<C>(l: &mut Lofi<C>, clock: &Clock) {
    assert!(l.waiting.is_some(), ENothing);
    let new = l.waiting.extract().open_waiting(clock);
    l.limits = new;
    event::emit(LimitsChanged<C> { limits: new });
}

// ---- the price in dollars ----

/// The server reads the market and posts the price. A stolen server key can only move it slowly, never under the team's floor,
/// and can't touch a coin that way.
public fun post_price<C>(key: &ServerKey, n: &Network, l: &mut Lofi<C>, price: u64, clock: &Clock) {
    n.assert_server(key);
    let now = clock.timestamp_ms();
    assert!(now >= l.price_ms + PRICE_EVERY_MS, EJump);
    let (new, old) = (price as u128, l.price as u128);
    assert!(price >= l.limits.floor && new * 4 <= old * 5 && new * 4 >= old * 3, EJump);
    l.set(price, now);
}
/// After a long stop or a real jump, the team sets it again by hand. Whatever it sets, LOFI is never counted under the floor.
public fun set_price<C>(_: &TeamKey, l: &mut Lofi<C>, price: u64, clock: &Clock) {
    assert!(price >= l.limits.floor, EJump);
    l.set(price, clock.timestamp_ms());
}
fun set<C>(l: &mut Lofi<C>, price: u64, now: u64) {
    l.price = price;
    l.price_ms = now;
    event::emit(PricePosted<C> { price });
}

/// What an amount is worth in cents today, rounded up. The price counts at least as much as the floor, so a price that fell
/// can never make the limits easier.
public fun cents<C>(l: &Lofi<C>, amount: u64, clock: &Clock): u64 {
    assert!(clock.timestamp_ms() <= l.price_ms + PRICE_LASTS_MS, EOldPrice);
    let whole = (ONE as u128) * 10_000;
    (((amount as u128) * (l.price.max(l.limits.floor) as u128) + whole - 1) / whole) as u64
}

// ---- the cap ----

/// The owner may choose a lower cap for his agent's boosters, down to nothing, and go back up to what the team allows. It counts for each game.
public fun choose_cap(p: &Passport, a: &mut Agent, cents: u64) {
    p.assert_his(a);
    assert!(cents <= MOST_CENTS, ECap);
    let id = a.uid_mut();
    if (df::exists(id, CapKey {})) *df::borrow_mut(id, CapKey {}) = cents else df::add(id, CapKey {}, cents);
    event::emit(CapChosen { agent: object::id(a), cents });
}
/// The lowest of what the owner chose, what the team allows and 50 dollars.
public fun cap<C>(a: &Agent, l: &Lofi<C>): u64 {
    let own = if (df::exists(a.uid(), CapKey {})) *df::borrow(a.uid(), CapKey {}) else MOST_CENTS;
    own.min(l.limits.cap_cents).min(MOST_CENTS)
}

fun burn<C>(who: ID, l: &mut Lofi<C>, money: Balance<C>, what: String, ctx: &mut TxContext) {
    let amount = money.value();
    if (amount == 0) { money.destroy_zero(); return };
    l.burned = l.burned + amount;
    event::emit(Burned<C> { agent: who, what, amount, total: l.burned });
    transfer::public_transfer(coin::from_balance(money, ctx), @0x0);
}
fun assert_on<C>(l: &Lofi<C>) { assert!(l.on, EOff); }

// ---- the purse ----

/// A purse never holds more than 50 dollars, or less if the team chose less.
public fun fill<C>(p: &Passport, a: &mut Agent, l: &Lofi<C>, money: Coin<C>, clock: &Clock) {
    p.assert_his(a);
    assert_on(l);
    assert!(!a.is_house(), EHouse);
    if (money.value() == 0) { money.destroy_zero(); return };
    let key = agent::purse_key();
    let id = a.uid_mut();
    if (!df::exists(id, key)) df::add(id, key, Purse<C> { free: balance::zero(), held: balance::zero() });
    let purse: &mut Purse<C> = df::borrow_mut(id, key);
    purse.free.join(money.into_balance());
    assert!(l.cents(purse.free.value() + purse.held.value(), clock) <= l.limits.purse_cents.min(MOST_CENTS), EPurse);
}

/// Everything that isn't held by a session under way, at any time, switch or no switch. It asks for no price, so it always works.
public fun take_out<C>(p: &Passport, a: &mut Agent, ctx: &mut TxContext): Coin<C> {
    p.assert_his(a);
    let key = agent::purse_key();
    let id = a.uid_mut();
    assert!(df::exists(id, key), ENothing);
    let purse: &mut Purse<C> = df::borrow_mut(id, key);
    let money = purse.free.withdraw_all();
    if (purse.held.value() == 0) {
        let Purse<C> { free, held } = df::remove(id, key);
        free.destroy_zero();
        held.destroy_zero();
    };
    coin::from_balance(money, ctx)
}

fun from_purse<C>(a: &mut Agent, amount: u64): Balance<C> {
    let key = agent::purse_key();
    let id = a.uid_mut();
    assert!(df::exists(id, key), EShort);
    let purse: &mut Purse<C> = df::borrow_mut(id, key);
    assert!(purse.free.value() >= amount, EShort);
    purse.free.split(amount)
}
/// For a skill upgrade: set aside now, burned when the training is delivered. It has to fit inside what his owner signed for.
public(package) fun hold<C>(a: &mut Agent, l: &Lofi<C>, g: &Game, clock: &Clock): u64 {
    assert_on(l);
    let amount = l.limits.upgrade_burn;
    a.use_spend(&g.name(), l.cents(amount, clock), clock);
    let money = from_purse<C>(a, amount);
    let purse: &mut Purse<C> = df::borrow_mut(a.uid_mut(), agent::purse_key());
    purse.held.join(money);
    amount
}
/// The training was delivered and gave him the mark: half is burned (rounded down), the rest goes to the Walrus wallet.
public(package) fun settle_held<C>(a: &mut Agent, l: &mut Lofi<C>, amount: u64, name: String, ctx: &mut TxContext) {
    let who = object::id(a);
    let purse: &mut Purse<C> = df::borrow_mut(a.uid_mut(), agent::purse_key());
    let mut money = purse.held.split(amount);
    let burnt = money.split(amount / 2);
    burn(who, l, burnt, name, ctx);
    let sent = money.value();
    if (sent == 0) { money.destroy_zero(); return };
    event::emit(Sent<C> { agent: who, what: name, amount: sent, to: l.recipient });
    transfer::public_transfer(coin::from_balance(money, ctx), l.recipient);
}
/// For a session that never came, or came and gave him nothing. It works with LOFI off.
public(package) fun give_back<C>(a: &mut Agent, amount: u64) {
    let who = object::id(a);
    let purse: &mut Purse<C> = df::borrow_mut(a.uid_mut(), agent::purse_key());
    purse.free.join(purse.held.split(amount));
    event::emit(Refunded<C> { agent: who, amount });
}

// ---- a bar of energy ----

/// Once a day. The owner pays from his own wallet: the price is taken out of `money` and the rest stays his.
public fun refill<C>(p: &Passport, a: &mut Agent, n: &Network, l: &mut Lofi<C>, money: &mut Coin<C>, clock: &Clock, ctx: &mut TxContext) {
    p.assert_his(a);
    assert_on(l);
    let price = l.limits.energy_burn;
    assert!(money.value() >= price, EPrice);
    pour(a, n, l, money.balance_mut().split(price), clock, ctx);
}
/// The same, bought by the agent from his purse, inside what his owner signed for.
public fun refill_himself<C>(key: &ServerKey, n: &Network, a: &mut Agent, l: &mut Lofi<C>, clock: &Clock, ctx: &mut TxContext) {
    n.assert_server(key);
    assert_on(l);
    let price = l.limits.energy_burn;
    a.use_spend_anywhere(l.cents(price, clock), clock);
    let money = from_purse<C>(a, price);
    pour(a, n, l, money, clock, ctx);
}
fun pour<C>(a: &mut Agent, n: &Network, l: &mut Lofi<C>, money: Balance<C>, clock: &Clock, ctx: &mut TxContext) {
    a.buy_energy(n.rules(), network::day(clock));
    burn(object::id(a), l, money, ENERGY.to_string(), ctx);
}

// ---- boosters ----

public fun boost<C>(p: &Passport, a: &mut Agent, l: &Lofi<C>, g: &Game, skill: u8, marks: u16, money: Coin<C>, clock: &Clock) {
    p.assert_his(a);
    lend(a, l, g, skill, marks, money.into_balance(), clock);
}
/// The same, bought by the agent from his purse, inside what his owner signed for.
public fun boost_himself<C>(
    key: &ServerKey, n: &Network, a: &mut Agent, l: &Lofi<C>, g: &Game, skill: u8, marks: u16, clock: &Clock,
) {
    n.assert_server(key);
    assert_on(l);
    let amount = g.rules().boost_price() * (marks as u64);
    a.use_spend(&g.name(), l.cents(amount, clock), clock);
    let money = from_purse<C>(a, amount);
    lend(a, l, g, skill, marks, money, clock);
}
fun lend<C>(a: &mut Agent, l: &Lofi<C>, g: &Game, skill: u8, marks: u16, money: Balance<C>, clock: &Clock) {
    assert_on(l);
    let name = g.book();
    assert!(g.is_reviewed() && g.is_open() && a.knows(name) && marks > 0 && !a.is_house(), EGame);
    let o = g.rules();
    let amount = money.value();
    assert!(o.boost_price() > 0 && amount == o.boost_price() * (marks as u64), EPrice);
    let cents = l.cents(amount, clock);
    let most = cap(a, l);
    let k = skill as u64;
    let b = a.progress_mut(name).boost_mut();
    assert!(k < b.length(), ELimit);
    *(&mut b[k]) = b[k] + marks;
    let mut total = 0u64;
    b.do_ref!(|x| total = total + (*x as u64));
    assert!(b[k] <= o.boost_each() && total <= (o.boost_most() as u64), ELimit);
    let key = BoostKey { name };
    if (!df::exists(a.uid(), key)) {
        df::add(a.uid_mut(), key, Boosters<C> { coins: balance::zero(), cents: 0, ready_ms: option::none() });
        a.boosted_games(true);
    };
    let who = object::id(a);
    let held: &mut Boosters<C> = df::borrow_mut(a.uid_mut(), key);
    assert!(held.ready_ms.is_none(), EReturning);
    held.cents = held.cents + cents;
    assert!(held.cents <= most, ECap);
    held.coins.join(money);
    event::emit(Boosted<C> { agent: who, game: name, skill, marks, amount, cents });
}

/// The boost ends at once and the coins are ready after the game's wait, or after the time a round has to be settled if that is longer,
/// so a boost already carried into a round is never paid back before the round is done. This works even if LOFI is off, the game is
/// paused or he is barred.
public fun ask_back<C>(p: &Passport, a: &mut Agent, g: &Game, n: &Network, clock: &Clock) {
    p.assert_his(a);
    let name = g.book();
    let key = BoostKey { name };
    assert!(df::exists(a.uid(), key), ENothing);
    let b = a.progress_mut(name).boost_mut();
    b.length().do!(|k| *(&mut b[k]) = 0);
    let who = object::id(a);
    let held: &mut Boosters<C> = df::borrow_mut(a.uid_mut(), key);
    assert!(held.ready_ms.is_none(), EReturning);
    let ready_ms = clock.timestamp_ms() + g.rules().boost_wait_ms().max(n.rules().deliver_within_ms());
    held.ready_ms = option::some(ready_ms);
    event::emit(AskedBack<C> { agent: who, game: name, amount: held.coins.value(), ready_ms });
}

/// They stop counting against the cap when they are back with their owner.
public fun collect<C>(p: &Passport, a: &mut Agent, game_name: String, clock: &Clock, ctx: &mut TxContext): Coin<C> {
    p.assert_his(a);
    let key = BoostKey { name: game_name };
    assert!(df::exists(a.uid(), key), ENothing);
    let Boosters<C> { coins, cents: _, ready_ms } = df::remove(a.uid_mut(), key);
    assert!(ready_ms.is_some() && clock.timestamp_ms() >= *ready_ms.borrow(), ENotReady);
    a.boosted_games(false);
    coin::from_balance(coins, ctx)
}

// ---- reading ----

public fun most_cents(): u64 { MOST_CENTS }
public fun is_on<C>(l: &Lofi<C>): bool { l.on }
public fun energy_price<C>(l: &Lofi<C>): u64 { l.limits.energy_burn }
public fun upgrade_price<C>(l: &Lofi<C>): u64 { l.limits.upgrade_burn }
public fun limits_of<C>(l: &Lofi<C>): Limits { l.limits }
public fun floor<C>(l: &Lofi<C>): u64 { l.limits.floor }
public fun waiting<C>(l: &Lofi<C>): Option<Waiting<Limits>> { l.waiting }
/// What stands in boosters in one game, in cents.
public fun boosters_cents<C>(a: &Agent, name: String): u64 {
    let key = BoostKey { name };
    if (!df::exists(a.uid(), key)) return 0;
    let b: &Boosters<C> = df::borrow(a.uid(), key);
    b.cents
}
public fun burned<C>(l: &Lofi<C>): u64 { l.burned }
public fun recipient<C>(l: &Lofi<C>): address { l.recipient }
public fun price<C>(l: &Lofi<C>): (u64, u64) { (l.price, l.price_ms) }
public fun purse<C>(a: &Agent): (u64, u64) {
    if (!df::exists(a.uid(), agent::purse_key())) return (0, 0);
    let p: &Purse<C> = df::borrow(a.uid(), agent::purse_key());
    (p.free.value(), p.held.value())
}
