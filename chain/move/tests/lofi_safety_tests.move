/// The LOFI holes the audit found, each turned round: what worked before must now fail, and the team's switches must hold.
#[test_only]
module agents::lofi_safety_tests;

use agents::agent::{Agent, Passport};
use agents::lofi::{Self, Lofi};
use agents::network::{Network, TeamKey};
use agents::world::{Self as w, TLOFI, s};
use std::unit_test::assert_eq;
use sui::clock::Clock;
use sui::test_scenario::{Self as ts, Scenario};

const SWORD: vector<u8> = b"scarblade@1.0.0";

fun team_off(sc: &mut Scenario) {
    sc.next_tx(w::team());
    let k = sc.take_from_sender<TeamKey>();
    let mut l = sc.take_shared<Lofi<TLOFI>>();
    k.turn_off(&mut l);
    ts::return_shared(l);
    sc.return_to_sender(k);
}
fun fill_one(sc: &mut Scenario, clock: &Clock, who: ID) {
    sc.next_tx(w::ada());
    let c = w::coins(sc, clock, w::one());
    let p = sc.take_from_sender<Passport>();
    let l = sc.take_shared<Lofi<TLOFI>>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    lofi::fill(&p, &mut a, &l, c, clock);
    ts::return_shared(a);
    ts::return_shared(l);
    sc.return_to_sender(p);
}

/// Hole: LOFI used while the team has it off. Nothing may be bought, put in a purse or paid for.
#[test, expected_failure(abort_code = lofi::EOff)]
fun nothing_goes_into_a_purse_while_lofi_is_off() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    team_off(&mut sc);
    fill_one(&mut sc, &clock, kaze);
    abort 0
}
#[test, expected_failure(abort_code = lofi::EOff)]
fun no_booster_while_lofi_is_off() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    team_off(&mut sc);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 1, 75 * w::one());
    abort 0
}
#[test, expected_failure(abort_code = lofi::EOff)]
fun no_upgrade_while_lofi_is_off() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one());
    team_off(&mut sc);
    w::plan_paid(&mut sc, &clock, kaze, 4);
    abort 0
}

/// The off switch never traps coins: the owner takes his purse out while LOFI is off.
#[test]
fun coins_always_come_out_even_when_off() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one());
    team_off(&mut sc);
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    assert_eq!(w::burn(lofi::take_out<TLOFI>(&p, &mut a, sc.ctx())), w::one());
    ts::return_shared(a);
    sc.return_to_sender(p);
    w::end(sc, clock);
}

/// Hole (audit): a barred agent paid 1 LOFI and got no mark. Now the coin goes back to his purse and nothing is burned.
#[test]
fun barred_agent_is_not_burned() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one());
    let r = w::plan_paid(&mut sc, &clock, kaze, 4);
    sc.next_tx(w::team());
    {
        let k = sc.take_from_sender<TeamKey>();
        let n = sc.take_shared<Network>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        agents::agent::bar(&k, &n, &mut a, s(b"proven cheating here"), w::f(3), vector[10, 10, 10, 10, 10], &clock);
        ts::return_shared(a);
        ts::return_shared(n);
        sc.return_to_sender(k);
    };
    w::deliver_paid(&mut sc, &clock, r, kaze, 60);
    sc.next_tx(w::server());
    let l = sc.take_shared<Lofi<TLOFI>>();
    let a = sc.take_shared_by_id<Agent>(kaze);
    assert_eq!(lofi::burned(&l), 0);
    let (free, held) = lofi::purse<TLOFI>(&a);
    assert_eq!(free, w::one()); assert_eq!(held, 0);
    ts::return_shared(a);
    ts::return_shared(l);
    w::end(sc, clock);
}

/// Hole (audit): the team (or a stale price) could make 50 dollars look like 500. A price under the floor is refused,
/// and a purse is measured at no less than the floor.
#[test, expected_failure(abort_code = lofi::EJump)]
fun the_team_cannot_set_a_price_under_the_floor() {
    let (mut sc, clock) = w::start();
    w::set_price(&mut sc, &clock, 1);
    abort 0
}
/// Hole (audit): a server key walks the price down. It stops at the floor.
#[test, expected_failure(abort_code = lofi::EJump)]
fun the_server_cannot_walk_under_the_floor() {
    let (mut sc, mut clock) = w::start();
    let mut i = 0u8;
    while (i < 3) {
        w::pass(&mut clock, 1_800_000);
        sc.next_tx(w::server());
        let sk = sc.take_from_sender<agents::network::ServerKey>();
        let n = sc.take_shared<Network>();
        let mut l = sc.take_shared<Lofi<TLOFI>>();
        let (old, _) = lofi::price(&l);
        lofi::post_price(&sk, &n, &mut l, (old * 3 + 3) / 4, &clock);
        ts::return_shared(l);
        ts::return_shared(n);
        sc.return_to_sender(sk);
        i = i + 1;
    };
    abort 0
}

/// Hole (audit): boosters asked back before a round was settled could leave with the coins while the boost was in the round.
/// The wait is now at least the time a round has to be settled.
#[test, expected_failure(abort_code = lofi::ENotReady)]
fun boosters_wait_for_the_longest_round() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[]);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 1, 75 * w::one());
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    lofi::ask_back<TLOFI>(&p, &mut a, &g, &n, &clock);
    w::pass(&mut clock, n.rules().deliver_within_ms() - 1);
    w::burn(lofi::collect<TLOFI>(&p, &mut a, s(b"scarblade"), &clock, sc.ctx()));
    abort 0
}

/// The team's limits take a day, and the code's top stays: no cap above 50 dollars, ever.
#[test, expected_failure(abort_code = lofi::ELimits)]
fun the_team_cannot_raise_the_cap_over_fifty_dollars() {
    let _ = lofi::limits(1_000_000_000, 10_000_000_000, 5_001, 5_000, 4_000);
    abort 0
}
#[test, expected_failure(abort_code = agents::network::ENotYet)]
fun a_limit_change_waits_a_day() {
    let (mut sc, clock) = w::start();
    sc.next_tx(w::team());
    let k = sc.take_from_sender<TeamKey>();
    let mut l = sc.take_shared<Lofi<TLOFI>>();
    k.propose_limits(&mut l, lofi::limits(1_000_000_000, 20_000_000_000, 1_000, 5_000, 4_000), &clock);
    lofi::adopt_limits(&mut l, &clock);
    abort 0
}
#[test]
fun a_limit_change_counts_after_a_day() {
    let (mut sc, mut clock) = w::start();
    sc.next_tx(w::team());
    let k = sc.take_from_sender<TeamKey>();
    let mut l = sc.take_shared<Lofi<TLOFI>>();
    k.propose_limits(&mut l, lofi::limits(1_000_000_000, 20_000_000_000, 1_000, 5_000, 4_000), &clock);
    w::pass(&mut clock, w::day());
    lofi::adopt_limits(&mut l, &clock);
    assert_eq!(lofi::energy_price(&l), 20_000_000_000);
    ts::return_shared(l);
    sc.return_to_sender(k);
    w::end(sc, clock);
}
use fun lofi::turn_off as TeamKey.turn_off;
use fun lofi::propose_limits as TeamKey.propose_limits;
