/// A free coin that stands in for LOFI when the network is tried on one machine. It is never published anywhere else.
module practice::coin;

use sui::coin::{Self, Coin, TreasuryCap};
use sui::coin_registry;

public struct COIN has drop {}
public struct Mint has key { id: UID, cap: TreasuryCap<COIN> }

fun init(otw: COIN, ctx: &mut TxContext) {
    let (currency, cap) = coin_registry::new_currency_with_otw(
        otw, 9, b"PRACTICE".to_string(), b"Practice coin".to_string(), b"Stands in for LOFI on one machine".to_string(), b"".to_string(), ctx,
    );
    currency.finalize_and_delete_metadata_cap(ctx);
    transfer::share_object(Mint { id: object::new(ctx), cap });
}
public fun take(m: &mut Mint, amount: u64, ctx: &mut TxContext): Coin<COIN> { coin::mint(&mut m.cap, amount, ctx) }
