/// The first package's LOFI, retired. Its `Vault` can never exist again: `lofi::set_up` takes the coin, so `open` below stops for good, and
/// every function here that moves a coin asks for a `Vault`. The first package's own copy of this code can't be removed, and for the
/// same reason can't be used. See `lofi` for the real thing.
module agents::vault;

use agents::agent::{Agent, Passport};
use agents::game::Game;
use agents::network::{Network, ServerKey, TeamKey};
use std::string::String;
use sui::balance::Balance;
use sui::clock::Clock;
use sui::coin::Coin;
use sui::dynamic_field as df;

const MOST_CENTS: u64 = 5_000;
const ENERGY_PRICE: u64 = 10_000_000_000;

#[error]
const ERetired: vector<u8> = b"This is the first version of LOFI, and it is retired. Use the lofi module";

public struct Vault<phantom C> has key {
    id: UID,
    burned: u64,
    price: u64,
    price_ms: u64,
}
// The rest are kept as they were: an upgrade may not remove a type.
public struct Purse<phantom C> has store { free: Balance<C>, held: Balance<C> }
public struct Boosters<phantom C> has store { coins: Balance<C>, cents: u64, ready_ms: Option<u64> }
public struct BoostKey has copy, drop, store { name: String }
public struct CapKey has copy, drop, store {}
public struct Burned<phantom C> has copy, drop { agent: ID, what: String, amount: u64, total: u64 }
public struct Boosted<phantom C> has copy, drop { agent: ID, game: String, skill: u8, marks: u16, amount: u64, cents: u64 }
public struct AskedBack<phantom C> has copy, drop { agent: ID, game: String, amount: u64, ready_ms: u64 }
public struct PricePosted<phantom C> has copy, drop { price: u64 }
public struct CapChosen has copy, drop { agent: ID, cents: u64 }

public fun open<C>(_: &TeamKey, _n: &mut Network, _price: u64, _clock: &Clock, _ctx: &mut TxContext) { abort ERetired }
public fun post_price<C>(_key: &ServerKey, _n: &Network, _v: &mut Vault<C>, _price: u64, _clock: &Clock) { abort ERetired }
public fun set_price<C>(_: &TeamKey, _v: &mut Vault<C>, _price: u64, _clock: &Clock) { abort ERetired }
public fun cents<C>(_v: &Vault<C>, _amount: u64, _clock: &Clock): u64 { abort ERetired }
public fun choose_cap(_p: &Passport, _a: &mut Agent, _cents: u64) { abort ERetired }
public fun cap(a: &Agent): u64 { if (df::exists(a.uid(), CapKey {})) *df::borrow(a.uid(), CapKey {}) else MOST_CENTS }
public fun fill<C>(_p: &Passport, _a: &mut Agent, _v: &Vault<C>, _money: Coin<C>, _clock: &Clock) { abort ERetired }
public fun take_out<C>(_p: &Passport, _a: &mut Agent, _ctx: &mut TxContext): Coin<C> { abort ERetired }
public(package) fun hold<C>(_a: &mut Agent, _v: &Vault<C>, _g: &Game, _amount: u64, _clock: &Clock) { abort ERetired }
public(package) fun burn_held<C>(_a: &mut Agent, _v: &mut Vault<C>, _amount: u64, _name: String, _ctx: &mut TxContext) { abort ERetired }
public(package) fun give_back<C>(_a: &mut Agent, _amount: u64) { abort ERetired }
public fun refill<C>(
    _p: &Passport, _a: &mut Agent, _n: &Network, _v: &mut Vault<C>, _money: &mut Coin<C>, _clock: &Clock, _ctx: &mut TxContext,
) { abort ERetired }
public fun refill_himself<C>(_key: &ServerKey, _n: &Network, _a: &mut Agent, _v: &mut Vault<C>, _clock: &Clock, _ctx: &mut TxContext) { abort ERetired }
public fun boost<C>(_p: &Passport, _a: &mut Agent, _v: &Vault<C>, _g: &Game, _skill: u8, _marks: u16, _money: Coin<C>, _clock: &Clock) { abort ERetired }
public fun boost_himself<C>(
    _key: &ServerKey, _n: &Network, _a: &mut Agent, _v: &Vault<C>, _g: &Game, _skill: u8, _marks: u16, _clock: &Clock,
) { abort ERetired }
public fun ask_back<C>(_p: &Passport, _a: &mut Agent, _g: &Game, _clock: &Clock) { abort ERetired }
public fun collect<C>(_p: &Passport, _a: &mut Agent, _game_name: String, _clock: &Clock, _ctx: &mut TxContext): Coin<C> { abort ERetired }

public fun most_cents(): u64 { MOST_CENTS }
public fun energy_price(): u64 { ENERGY_PRICE }
public fun boosters_cents<C>(_a: &Agent, _name: String): u64 { 0 }
public fun burned<C>(v: &Vault<C>): u64 { v.burned }
public fun price<C>(v: &Vault<C>): (u64, u64) { (v.price, v.price_ms) }
public fun purse<C>(_a: &Agent): (u64, u64) { (0, 0) }
