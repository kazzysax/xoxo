/// LOFI: the 50 dollar cap, the price, energy that is bought, and what the agent may buy by himself.
#[test_only]
module agents::lofi_tests;

use agents::agent::{Self, Agent, Passport};
use agents::network::{Self, Network, ServerKey};
use agents::vault::{Self, Vault};
use agents::world::{Self as w, TLOFI, s};
use std::unit_test::assert_eq;
use sui::clock::Clock;
use sui::coin::{Self, Coin};
use sui::test_scenario::{Self as ts, Scenario};

const SWORD: vector<u8> = b"scarblade@1.0.0";

fun joined(sc: &mut Scenario, clock: &Clock): ID {
    let kaze = w::enlist(sc, clock, w::ada());
    w::practise(sc, clock, SWORD, kaze, 60, vector[]);
    kaze
}
fun refill(sc: &mut Scenario, clock: &Clock, who: ID, money: u64): u64 {
    w::fresh(sc, clock);
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Vault<TLOFI>>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    let mut c = w::coins(sc, clock, money);
    vault::refill(&p, &mut a, &n, &mut v, &mut c, clock, sc.ctx());
    ts::return_shared(a);
    ts::return_shared(v);
    ts::return_shared(n);
    sc.return_to_sender(p);
    w::burn(c)
}
fun choose_cap(sc: &mut Scenario, who: ID, cents: u64) {
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    vault::choose_cap(&p, &mut a, cents);
    ts::return_shared(a);
    sc.return_to_sender(p);
}
/// The server buys for him from his purse.
fun himself(sc: &mut Scenario, clock: &Clock, who: ID, marks: u16) {
    w::fresh(sc, clock);
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Vault<TLOFI>>();
    let g = w::game(sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(who);
    if (marks == 0) vault::refill_himself(&sk, &n, &mut a, &mut v, clock, sc.ctx())
    else vault::boost_himself(&sk, &n, &mut a, &v, &g, 0, marks, clock);
    ts::return_shared(a);
    ts::return_shared(g);
    ts::return_shared(v);
    ts::return_shared(n);
    sc.return_to_sender(sk);
}
fun sign(sc: &mut Scenario, clock: &Clock, who: ID, spend: u64) {
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    p.visit(&mut a, &n, vector[s(b"scarblade")], 7, spend, @0x0, clock);
    ts::return_shared(a);
    ts::return_shared(n);
    sc.return_to_sender(p);
}

#[test]
fun fifty_dollars_is_exactly_enough() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    // 60 boosters at 75 coins and half a cent are 22 dollars 50.
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 30, 2250 * w::one());
    w::boost(&mut sc, &clock, w::ada(), kaze, 1, 30, 2250 * w::one());
    w::look!(&mut sc, kaze, |a| { let (burned, lent) = vault::spent(a, s(b"scarblade")); assert_eq!(burned, 0); assert_eq!(lent, 2250) });
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = vault::ECap)]
fun boosters_stop_at_fifty_dollars() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 30, 2250 * w::one());
    w::boost(&mut sc, &clock, w::ada(), kaze, 1, 30, 2250 * w::one());
    // The coin is worth ten times more now, so the next 30 would cost 112 dollars.
    w::set_price(&mut sc, &clock, 50_000);
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let v = sc.take_shared<Vault<TLOFI>>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let c = w::coins(&mut sc, &clock, 2250 * w::one());
    vault::boost(&p, &mut a, &v, &g, 2, 30, c, &clock);
    abort 0
}

#[test, expected_failure(abort_code = vault::ECap)]
fun a_purse_never_holds_more_than_the_cap() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 10_000 * w::one()); // 50 dollars
    w::fill(&mut sc, &clock, w::ada(), kaze, 2 * w::one());
    abort 0
}

#[test, expected_failure(abort_code = vault::ECap)]
fun the_owner_can_choose_less() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    choose_cap(&mut sc, kaze, 100);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 3, 225 * w::one()); // 1 dollar 13
    abort 0
}

#[test, expected_failure(abort_code = vault::ECap)]
fun nobody_can_choose_more_than_fifty() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    choose_cap(&mut sc, kaze, 5_001);
    abort 0
}

#[test]
fun burned_lofi_counts_for_thirty_days_and_goes_where_nobody_can_reach_it() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 30 * w::one());
    2u8.do!(|i| {
        let r = w::plan_paid(&mut sc, &clock, kaze);
        w::deliver_paid(&mut sc, &clock, r, kaze, 60 + i * 2);
    });
    w::look!(&mut sc, kaze, |a| { let (burned, _) = vault::spent(a, s(b"scarblade")); assert_eq!(burned, 10) }); // 20 coins, ten cents
    sc.next_tx(@0x0);
    assert_eq!(ts::ids_for_address<Coin<TLOFI>>(@0x0).length(), 2);
    { let v = sc.take_shared<Vault<TLOFI>>(); assert_eq!(v.burned(), 20 * w::one()); ts::return_shared(v) };
    w::pass(&mut clock, 30 * w::day());
    sign(&mut sc, &clock, kaze, 100);
    let r = w::plan_paid(&mut sc, &clock, kaze);
    w::deliver_paid(&mut sc, &clock, r, kaze, 64);
    w::look!(&mut sc, kaze, |a| { let (burned, _) = vault::spent(a, s(b"scarblade")); assert_eq!(burned, 5) });
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = vault::EOldPrice)]
fun an_old_price_buys_nothing() {
    let (mut sc, mut clock) = w::start();
    w::pass(&mut clock, 21_600_001);
    sc.next_tx(w::ada());
    let v = sc.take_shared<Vault<TLOFI>>();
    v.cents(1, &clock);
    abort 0
}

#[test, expected_failure(abort_code = vault::EJump)]
fun a_stolen_server_key_cannot_drop_the_price() {
    let (mut sc, mut clock) = w::start();
    w::pass(&mut clock, 1_800_000);
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Vault<TLOFI>>();
    vault::post_price(&sk, &n, &mut v, 3_749, &clock);
    abort 0
}

#[test, expected_failure(abort_code = vault::EJump)]
fun the_price_moves_twice_an_hour_at_most() {
    let (mut sc, mut clock) = w::start();
    w::pass(&mut clock, 1_800_000);
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Vault<TLOFI>>();
    vault::post_price(&sk, &n, &mut v, 6_250, &clock);
    vault::post_price(&sk, &n, &mut v, 6_250, &clock);
    abort 0
}

#[test]
fun bought_energy_plays_but_never_moves_the_general_skills() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let bayo = w::enlist(&mut sc, &clock, w::bayo());
    // One dollar is 200 coins at half a cent.
    assert_eq!(refill(&mut sc, &clock, kaze, 300 * w::one()), 100 * w::one());
    10u8.do!(|_| { w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]); });
    let points = w::with!(&mut sc, kaze, |a| a.points());
    let general = w::with!(&mut sc, kaze, |a| a.general());
    w::look!(&mut sc, kaze, |a| assert_eq!(a.bought(), 100));
    let before = w::with!(&mut sc, kaze, |a| a.progress(s(b"scarblade")).medals());
    w::play(&mut sc, &clock, SWORD, kaze, bayo, vector[60, 0]);
    w::look!(&mut sc, kaze, |a| {
        assert_eq!(a.bought(), 90);
        assert_eq!(a.points(), points);
        assert_eq!(a.general(), general);
        assert_eq!(a.progress(s(b"scarblade")).medals(), before + 1); // the game's own results still count
    });
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = agent::EToday)]
fun one_bar_a_day() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    2u8.do!(|_| { refill(&mut sc, &clock, kaze, 300 * w::one()); });
    abort 0
}

#[test]
fun he_buys_for_himself_inside_what_was_signed() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    sign(&mut sc, &clock, kaze, 138); // a bar, and one booster at 38 cents
    w::fill(&mut sc, &clock, w::ada(), kaze, 400 * w::one());
    himself(&mut sc, &clock, kaze, 0);
    himself(&mut sc, &clock, kaze, 1);
    w::look!(&mut sc, kaze, |a| {
        let (free, held) = vault::purse<TLOFI>(a);
        assert_eq!(free, 125 * w::one());
        assert_eq!(held, 0);
        assert_eq!(a.progress(s(b"scarblade")).boost()[0], 1);
    });
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = agent::EVisit)]
fun he_cannot_spend_a_cent_more_than_was_signed() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    sign(&mut sc, &clock, kaze, 37);
    w::fill(&mut sc, &clock, w::ada(), kaze, 400 * w::one());
    himself(&mut sc, &clock, kaze, 1);
    abort 0
}
