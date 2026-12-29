/// LOFI, the currency of the network. Three things cost LOFI: extra training, a bar of energy and boosters.
/// Extra training and energy are burned: the coins go to address 0x0, where nobody can ever move them. Boosters are lent: they come back.
///
/// The cap: nobody can put more than 50 dollars of LOFI into one game in 30 days, boosters and extra training together. It is written
/// into the contract, so it holds whichever wallet the coins come from, and no game, owner, server or team key can raise it.
/// Nothing here pays a prize, takes a bet or lets anyone withdraw what isn't theirs.
module agents::vault;

use agents::agent::{Self, Agent, Passport};
use agents::game::Game;
use agents::network::{Self, Network, ServerKey, TeamKey};
use std::string::String;
use sui::balance::{Self, Balance};
use sui::clock::Clock;
use sui::coin::{Self, Coin};
use sui::dynamic_field as df;
use sui::event;

/// 50 dollars, in cents.
const MOST_CENTS: u64 = 5_000;
const WINDOW_MS: u64 = 2_592_000_000;
/// One full bar of energy, in cents. Once a day for each agent.
const ENERGY_CENTS: u64 = 100;
/// The name under which bought energy is counted. It has a cap of its own, because energy is shared by every game.
const ENERGY: vector<u8> = b"energy";
/// A price older than this buys nothing, so a server that stops can't leave a wrong price standing.
const PRICE_LASTS_MS: u64 = 21_600_000;
/// The server may move the price by a quarter at most, and not more often than this.
const PRICE_EVERY_MS: u64 = 1_800_000;
/// Every coin here has nine decimals, like LOFI.
const ONE: u128 = 1_000_000_000;

#[error]
const EGame: vector<u8> = b"LOFI can only be used in a reviewed game that he has joined";
#[error]
const EPrice: vector<u8> = b"Pay exactly the price";
#[error]
const ELimit: vector<u8> = b"That is over the limit for boosters";
#[error]
const ECap: vector<u8> = b"That is over the cap: at most 50 dollars of LOFI in a game in 30 days, or less if the owner chose less";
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
const EJump: vector<u8> = b"The price can't move that far or that soon";

/// It holds no coins. It knows which coin counts, what it costs in dollars, and how much was burned.
public struct Vault<phantom C> has key {
    id: UID,
    burned: u64,
    /// Millionths of a dollar for one whole coin.
    price: u64,
    price_ms: u64,
}

/// The owner's own coins, set aside for what his agent buys by himself. `held` belongs to sessions under way.
public struct Purse<phantom C> has store { free: Balance<C>, held: Balance<C> }

/// The owner's own coins behind his boosters in one game. They come back when asked for.
public struct Boosters<phantom C> has store { coins: Balance<C>, ready_ms: Option<u64> }

/// What went into one game, in cents: burned since `from_ms`, and standing in boosters now.
public struct Spent has copy, drop, store { from_ms: u64, burned: u64, boosters: u64 }

public struct BoostKey has copy, drop, store { name: String }
public struct SpentKey has copy, drop, store { name: String }
public struct CapKey has copy, drop, store {}

public struct Burned<phantom C> has copy, drop { agent: ID, what: String, amount: u64, cents: u64, total: u64 }
public struct Boosted<phantom C> has copy, drop { agent: ID, game: String, skill: u8, marks: u16, amount: u64, cents: u64 }
public struct AskedBack<phantom C> has copy, drop { agent: ID, game: String, amount: u64, ready_ms: u64 }
public struct PricePosted<phantom C> has copy, drop { price: u64 }
public struct CapChosen has copy, drop { agent: ID, cents: u64 }

/// Once, by the team. The coin can't be changed afterwards. Until this is called nothing in this module can take a coin from anybody.
public fun open<C>(_: &TeamKey, n: &mut Network, price: u64, clock: &Clock, ctx: &mut TxContext) {
    assert!(price > 0, EJump);
    network::choose_coin<C>(n);
    transfer::share_object(Vault<C> { id: object::new(ctx), burned: 0, price, price_ms: clock.timestamp_ms() });
}

// ---- the price in dollars ----

/// The server reads the market and posts the price. A stolen server key can only move it slowly, and can't touch a coin that way.
public fun post_price<C>(key: &ServerKey, n: &Network, v: &mut Vault<C>, price: u64, clock: &Clock) {
    n.assert_server(key);
    let now = clock.timestamp_ms();
    assert!(now >= v.price_ms + PRICE_EVERY_MS, EJump);
    let (new, old) = (price as u128, v.price as u128);
    assert!(price > 0 && new * 4 <= old * 5 && new * 4 >= old * 3, EJump);
    v.set(price, now);
}
/// After a long stop or a real jump, the team sets it again by hand.
public fun set_price<C>(_: &TeamKey, v: &mut Vault<C>, price: u64, clock: &Clock) {
    assert!(price > 0, EJump);
    v.set(price, clock.timestamp_ms());
}
fun set<C>(v: &mut Vault<C>, price: u64, now: u64) {
    v.price = price;
    v.price_ms = now;
    event::emit(PricePosted<C> { price });
}

/// What an amount is worth in cents today, rounded up.
public fun cents<C>(v: &Vault<C>, amount: u64, clock: &Clock): u64 {
    assert!(clock.timestamp_ms() <= v.price_ms + PRICE_LASTS_MS, EOldPrice);
    let whole = ONE * 10_000;
    (((amount as u128) * (v.price as u128) + whole - 1) / whole) as u64
}
/// How many coins a full bar of energy costs today.
public fun energy_price<C>(v: &Vault<C>, clock: &Clock): u64 {
    assert!(clock.timestamp_ms() <= v.price_ms + PRICE_LASTS_MS, EOldPrice);
    ((ENERGY_CENTS as u128) * 10_000 * ONE / (v.price as u128)) as u64
}

// ---- the cap ----

/// The owner may choose a lower cap for his agent, down to nothing, and go back up to 50 dollars. It counts for each game.
public fun choose_cap(p: &Passport, a: &mut Agent, cents: u64) {
    p.assert_his(a);
    assert!(cents <= MOST_CENTS, ECap);
    let id = a.uid_mut();
    if (df::exists(id, CapKey {})) *df::borrow_mut(id, CapKey {}) = cents else df::add(id, CapKey {}, cents);
    event::emit(CapChosen { agent: object::id(a), cents });
}
public fun cap(a: &Agent): u64 { if (df::exists(a.uid(), CapKey {})) *df::borrow(a.uid(), CapKey {}) else MOST_CENTS }

/// Every coin that is spent or lent goes through here first.
fun count(a: &mut Agent, name: String, burned: u64, boosters: u64, clock: &Clock) {
    let most = cap(a);
    let now = clock.timestamp_ms();
    let key = SpentKey { name };
    let id = a.uid_mut();
    if (!df::exists(id, key)) df::add(id, key, Spent { from_ms: now, burned: 0, boosters: 0 });
    let s: &mut Spent = df::borrow_mut(id, key);
    if (now >= s.from_ms + WINDOW_MS) { s.from_ms = now; s.burned = 0 };
    s.burned = s.burned + burned;
    s.boosters = s.boosters + boosters;
    assert!(s.burned + s.boosters <= most, ECap);
}
/// (burned in this window, in boosters now), in cents.
public fun spent(a: &Agent, name: String): (u64, u64) {
    let key = SpentKey { name };
    if (!df::exists(a.uid(), key)) return (0, 0);
    let s: &Spent = df::borrow(a.uid(), key);
    (s.burned, s.boosters)
}

fun burn<C>(who: ID, v: &mut Vault<C>, money: Balance<C>, what: String, cents: u64, ctx: &mut TxContext) {
    let amount = money.value();
    v.burned = v.burned + amount;
    event::emit(Burned<C> { agent: who, what, amount, cents, total: v.burned });
    transfer::public_transfer(coin::from_balance(money, ctx), @0x0);
}

// ---- the purse ----

/// Asking for the vault proves that this is the network's coin and not a lookalike. A purse never holds more than the cap.
public fun fill<C>(p: &Passport, a: &mut Agent, v: &Vault<C>, money: Coin<C>, clock: &Clock) {
    p.assert_his(a);
    if (money.value() == 0) { money.destroy_zero(); return };
    let most = cap(a);
    let key = agent::purse_key();
    let id = a.uid_mut();
    if (!df::exists(id, key)) df::add(id, key, Purse<C> { free: balance::zero(), held: balance::zero() });
    let purse: &mut Purse<C> = df::borrow_mut(id, key);
    purse.free.join(money.into_balance());
    assert!(v.cents(purse.free.value() + purse.held.value(), clock) <= most, ECap);
}

/// Everything that isn't held by a session under way, at any time. It asks for no price, so it always works.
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
/// For a paid session: counted against the cap now, burned when the training is delivered. Returns the cents.
public(package) fun hold<C>(a: &mut Agent, v: &Vault<C>, g: &Game, amount: u64, clock: &Clock): u64 {
    let cents = v.cents(amount, clock);
    a.use_spend(&g.name(), cents, clock);
    count(a, g.book(), cents, 0, clock);
    let money = from_purse<C>(a, amount);
    let purse: &mut Purse<C> = df::borrow_mut(a.uid_mut(), agent::purse_key());
    purse.held.join(money);
    cents
}
public(package) fun burn_held<C>(a: &mut Agent, v: &mut Vault<C>, amount: u64, cents: u64, name: String, ctx: &mut TxContext) {
    let who = object::id(a);
    let purse: &mut Purse<C> = df::borrow_mut(a.uid_mut(), agent::purse_key());
    let money = purse.held.split(amount);
    burn(who, v, money, name, cents, ctx);
}
public(package) fun give_back<C>(a: &mut Agent, amount: u64, cents: u64, name: String) {
    let id = a.uid_mut();
    let purse: &mut Purse<C> = df::borrow_mut(id, agent::purse_key());
    purse.free.join(purse.held.split(amount));
    let s: &mut Spent = df::borrow_mut(id, SpentKey { name });
    s.burned = if (s.burned > cents) s.burned - cents else 0;
}

// ---- a bar of energy ----

/// Once a day. The owner pays from his own wallet: the price is taken out of `money` and the rest stays his.
public fun refill<C>(p: &Passport, a: &mut Agent, n: &Network, v: &mut Vault<C>, money: &mut Coin<C>, clock: &Clock, ctx: &mut TxContext) {
    p.assert_his(a);
    let price = v.energy_price(clock);
    assert!(money.value() >= price, EPrice);
    pour(a, n, v, money.balance_mut().split(price), clock, ctx);
}
/// The same, bought by the agent from his purse, inside what his owner signed for.
public fun refill_himself<C>(key: &ServerKey, n: &Network, a: &mut Agent, v: &mut Vault<C>, clock: &Clock, ctx: &mut TxContext) {
    n.assert_server(key);
    a.use_spend_anywhere(ENERGY_CENTS, clock);
    let money = from_purse<C>(a, v.energy_price(clock));
    pour(a, n, v, money, clock, ctx);
}
fun pour<C>(a: &mut Agent, n: &Network, v: &mut Vault<C>, money: Balance<C>, clock: &Clock, ctx: &mut TxContext) {
    count(a, ENERGY.to_string(), ENERGY_CENTS, 0, clock);
    a.buy_energy(n.rules(), network::day(clock));
    burn(object::id(a), v, money, ENERGY.to_string(), ENERGY_CENTS, ctx);
}

// ---- boosters ----

public fun boost<C>(p: &Passport, a: &mut Agent, v: &Vault<C>, g: &Game, skill: u8, marks: u16, money: Coin<C>, clock: &Clock) {
    p.assert_his(a);
    lend(a, v, g, skill, marks, money.into_balance(), clock);
}
/// The same, bought by the agent from his purse, inside what his owner signed for.
public fun boost_himself<C>(
    key: &ServerKey, n: &Network, a: &mut Agent, v: &Vault<C>, g: &Game, skill: u8, marks: u16, clock: &Clock,
) {
    n.assert_server(key);
    let amount = g.rules().boost_price() * (marks as u64);
    a.use_spend(&g.name(), v.cents(amount, clock), clock);
    let money = from_purse<C>(a, amount);
    lend(a, v, g, skill, marks, money, clock);
}
fun lend<C>(a: &mut Agent, v: &Vault<C>, g: &Game, skill: u8, marks: u16, money: Balance<C>, clock: &Clock) {
    let name = g.book();
    assert!(g.is_reviewed() && a.knows(name) && marks > 0, EGame);
    let o = g.rules();
    let amount = money.value();
    assert!(o.boost_price() > 0 && amount == o.boost_price() * (marks as u64), EPrice);
    let cents = v.cents(amount, clock);
    count(a, name, 0, cents, clock);
    let k = skill as u64;
    let b = a.progress_mut(name).boost_mut();
    assert!(k < b.length(), ELimit);
    *(&mut b[k]) = b[k] + marks;
    let mut total = 0u64;
    b.do_ref!(|x| total = total + (*x as u64));
    assert!(b[k] <= o.boost_each() && total <= (o.boost_most() as u64), ELimit);
    let key = BoostKey { name };
    if (!df::exists(a.uid(), key)) {
        df::add(a.uid_mut(), key, Boosters<C> { coins: balance::zero(), ready_ms: option::none() });
        a.boosted_games(true);
    };
    let who = object::id(a);
    let held: &mut Boosters<C> = df::borrow_mut(a.uid_mut(), key);
    assert!(held.ready_ms.is_none(), EReturning);
    held.coins.join(money);
    event::emit(Boosted<C> { agent: who, game: name, skill, marks, amount, cents });
}

/// The boost ends at once and the coins are ready after the game's wait. This works even if the game is paused or he is barred.
public fun ask_back<C>(p: &Passport, a: &mut Agent, g: &Game, clock: &Clock) {
    p.assert_his(a);
    let name = g.book();
    let key = BoostKey { name };
    assert!(df::exists(a.uid(), key), ENothing);
    let b = a.progress_mut(name).boost_mut();
    b.length().do!(|k| *(&mut b[k]) = 0);
    let who = object::id(a);
    let held: &mut Boosters<C> = df::borrow_mut(a.uid_mut(), key);
    assert!(held.ready_ms.is_none(), EReturning);
    let ready_ms = clock.timestamp_ms() + g.rules().boost_wait_ms();
    held.ready_ms = option::some(ready_ms);
    event::emit(AskedBack<C> { agent: who, game: name, amount: held.coins.value(), ready_ms });
}

/// They stop counting against the cap when they are back with their owner.
public fun collect<C>(p: &Passport, a: &mut Agent, game_name: String, clock: &Clock, ctx: &mut TxContext): Coin<C> {
    p.assert_his(a);
    let key = BoostKey { name: game_name };
    assert!(df::exists(a.uid(), key), ENothing);
    let Boosters<C> { coins, ready_ms } = df::remove(a.uid_mut(), key);
    assert!(ready_ms.is_some() && clock.timestamp_ms() >= *ready_ms.borrow(), ENotReady);
    a.boosted_games(false);
    let s: &mut Spent = df::borrow_mut(a.uid_mut(), SpentKey { name: game_name });
    s.boosters = 0;
    coin::from_balance(coins, ctx)
}

// ---- reading ----

public fun most_cents(): u64 { MOST_CENTS }
public fun burned<C>(v: &Vault<C>): u64 { v.burned }
public fun price<C>(v: &Vault<C>): (u64, u64) { (v.price, v.price_ms) }
public fun purse<C>(a: &Agent): (u64, u64) {
    if (!df::exists(a.uid(), agent::purse_key())) return (0, 0);
    let p: &Purse<C> = df::borrow(a.uid(), agent::purse_key());
    (p.free.value(), p.held.value())
}
