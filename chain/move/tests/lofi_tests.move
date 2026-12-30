/// LOFI: the 50 dollar cap on boosters, 1 LOFI for a skill upgrade, 10 LOFI for a bar, energy that is bought, and what the agent may buy by himself.
#[test_only]
module agents::lofi_tests;

use agents::agent::{Self, Agent, Passport};
use agents::network::{Network, ServerKey};
use agents::lofi::{Self, Lofi};
use agents::world::{Self as w, TLOFI, s};
use std::unit_test::assert_eq;
use sui::clock::Clock;
use sui::coin::Coin;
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
    let mut v = sc.take_shared<Lofi<TLOFI>>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    let mut c = w::coins(sc, clock, money);
    lofi::refill(&p, &mut a, &n, &mut v, &mut c, clock, sc.ctx());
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
    lofi::choose_cap(&p, &mut a, cents);
    ts::return_shared(a);
    sc.return_to_sender(p);
}
/// The server buys for him from his purse.
fun himself(sc: &mut Scenario, clock: &Clock, who: ID, marks: u16) {
    w::fresh(sc, clock);
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Lofi<TLOFI>>();
    let g = w::game(sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(who);
    if (marks == 0) lofi::refill_himself(&sk, &n, &mut a, &mut v, clock, sc.ctx())
    else lofi::boost_himself(&sk, &n, &mut a, &v, &g, 0, marks, clock);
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
fun boosters_count_against_the_cap() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    // 60 boosters at 75 coins and half a cent are 22 dollars 50.
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 30, 2250 * w::one());
    w::boost(&mut sc, &clock, w::ada(), kaze, 1, 30, 2250 * w::one());
    w::look!(&mut sc, kaze, |a| assert_eq!(lofi::boosters_cents<TLOFI>(a, s(b"scarblade")), 2250));
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = lofi::ECap)]
fun boosters_stop_at_fifty_dollars() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 30, 2250 * w::one());
    w::boost(&mut sc, &clock, w::ada(), kaze, 1, 30, 2250 * w::one());
    // The coin is worth ten times more now, so the next 30 would cost 112 dollars.
    w::set_price(&mut sc, &clock, 50_000);
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let v = sc.take_shared<Lofi<TLOFI>>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let c = w::coins(&mut sc, &clock, 2250 * w::one());
    lofi::boost(&p, &mut a, &v, &g, 2, 30, c, &clock);
    abort 0
}

#[test, expected_failure(abort_code = lofi::EPurse)]
fun a_purse_never_holds_more_than_fifty_dollars() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 10_000 * w::one()); // 50 dollars
    w::fill(&mut sc, &clock, w::ada(), kaze, 2 * w::one());
    abort 0
}

#[test, expected_failure(abort_code = lofi::ECap)]
fun the_owner_can_choose_less() {
    let (mut sc, clock) = w::start();
    let kaze = joined(&mut sc, &clock);
    choose_cap(&mut sc, kaze, 100);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 3, 225 * w::one()); // 1 dollar 13
    abort 0
}

#[test, expected_failure(abort_code = lofi::ECap)]
fun nobody_can_choose_more_than_fifty() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    choose_cap(&mut sc, kaze, 5_001);
    abort 0
}

#[test]
fun upgrades_cost_one_lofi_each_and_go_where_nobody_can_reach_them() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 3 * w::one());
    2u8.do!(|i| {
        let r = w::plan_paid(&mut sc, &clock, kaze, 4);
        w::deliver_paid(&mut sc, &clock, r, kaze, 60 + i * 2);
    });
    w::look!(&mut sc, kaze, |a| {
        assert_eq!(a.progress(s(b"scarblade")).marks()[4], 2);
        assert_eq!(lofi::boosters_cents<TLOFI>(a, s(b"scarblade")), 0); // burned LOFI isn't a booster
        let (free, held) = lofi::purse<TLOFI>(a);
        assert_eq!(free, w::one());
        assert_eq!(held, 0);
    });
    sc.next_tx(@0x0);
    assert_eq!(ts::ids_for_address<Coin<TLOFI>>(@0x0).length(), 2);
    // Half of each upgrade is burned, the other half went to the Walrus wallet.
    assert_eq!(ts::ids_for_address<Coin<TLOFI>>(w::walrus()).length(), 2);
    { let v = sc.take_shared<Lofi<TLOFI>>(); assert_eq!(v.burned(), w::one()); ts::return_shared(v) };
    w::end(sc, clock);
}

/// The price stays 1 LOFI and 10 LOFI when LOFI is worth ten times more, and the owner's limit for boosters doesn't stop them.
#[test]
fun prices_in_lofi_never_move_and_the_cap_is_for_boosters_only() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    choose_cap(&mut sc, kaze, 0);
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one());
    w::set_price(&mut sc, &clock, 50_000);
    let r = w::plan_paid(&mut sc, &clock, kaze, 0);
    w::deliver_paid(&mut sc, &clock, r, kaze, 60);
    assert_eq!(refill(&mut sc, &clock, kaze, 10 * w::one()), 0);
    { sc.next_tx(@0x0); let v = sc.take_shared<Lofi<TLOFI>>(); assert_eq!(v.burned(), 10 * w::one() + w::one() / 2); ts::return_shared(v) }; // the bar in full, half of the upgrade
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = lofi::EPrice)]
fun a_bar_costs_all_of_ten_lofi() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    refill(&mut sc, &clock, kaze, 10 * w::one() - 1);
    abort 0
}

#[test, expected_failure(abort_code = agents::round::ESkill)]
fun nobody_pays_for_an_upgrade_he_cannot_get() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 100 * w::one());
    // A skill may lead the average of the others by 15 at most. Two upgrades a day reach that in nine days.
    20u8.do!(|i| {
        if (i > 0 && i % 2 == 0) { w::pass(&mut clock, w::day()); sign(&mut sc, &clock, kaze, 100) };
        let r = w::plan_paid(&mut sc, &clock, kaze, 1);
        w::deliver_paid(&mut sc, &clock, r, kaze, 60 + i * 2);
    });
    abort 0
}

#[test, expected_failure(abort_code = agents::round::ESkill)]
fun an_upgrade_needs_a_real_skill() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one());
    w::plan_paid(&mut sc, &clock, kaze, 7);
    abort 0
}

#[test, expected_failure(abort_code = agents::game::ENumbers)]
fun no_game_sets_its_own_upgrade_price() {
    agents::game::own(50, 15, 3, 1, 1, 2, 2 * w::one(), vector[6, 9, 12], vector[20, 50], 3, 5, 3, 9, 0, 0, 0, 0, vector[], vector[], vector[]);
    abort 0
}

#[test, expected_failure(abort_code = lofi::EOldPrice)]
fun an_old_price_buys_nothing() {
    let (mut sc, mut clock) = w::start();
    w::pass(&mut clock, 21_600_001);
    sc.next_tx(w::ada());
    let v = sc.take_shared<Lofi<TLOFI>>();
    v.cents(1, &clock);
    abort 0
}

#[test, expected_failure(abort_code = lofi::EJump)]
fun a_stolen_server_key_cannot_drop_the_price() {
    let (mut sc, mut clock) = w::start();
    w::pass(&mut clock, 1_800_000);
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Lofi<TLOFI>>();
    lofi::post_price(&sk, &n, &mut v, 3_749, &clock);
    abort 0
}

#[test, expected_failure(abort_code = lofi::EJump)]
fun the_price_moves_twice_an_hour_at_most() {
    let (mut sc, mut clock) = w::start();
    w::pass(&mut clock, 1_800_000);
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Lofi<TLOFI>>();
    lofi::post_price(&sk, &n, &mut v, 6_250, &clock);
    lofi::post_price(&sk, &n, &mut v, 6_250, &clock);
    abort 0
}

#[test]
fun bought_energy_plays_but_never_moves_the_general_skills() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let bayo = w::enlist(&mut sc, &clock, w::bayo());
    assert_eq!(refill(&mut sc, &clock, kaze, 300 * w::one()), 290 * w::one()); // a bar is 10 LOFI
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
    sign(&mut sc, &clock, kaze, 43); // a bar at 5 cents, and one booster at 38
    w::fill(&mut sc, &clock, w::ada(), kaze, 400 * w::one());
    himself(&mut sc, &clock, kaze, 0);
    himself(&mut sc, &clock, kaze, 1);
    w::look!(&mut sc, kaze, |a| {
        let (free, held) = lofi::purse<TLOFI>(a);
        assert_eq!(free, 315 * w::one());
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
