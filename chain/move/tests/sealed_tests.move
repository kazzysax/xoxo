/// The audit's proofs of concept, turned round: what they did before the upgrade must now fail.
#[test_only]
module agents::sealed_tests;

use agents::agent::{Self, Agent, Passport};
use agents::network::{Network, ServerKey};
use agents::round::{Self, Round};
use agents::lofi::{Self, Lofi};
use agents::world::{Self as w, TLOFI, s};
use std::unit_test::assert_eq;
use sui::clock::Clock;
use sui::random::Random;
use sui::test_scenario::{Self as ts, Scenario};

const SWORD: vector<u8> = b"scarblade@1.0.0";

/// A stranger takes a sealed round and the victim's agent, and tries one of the old attacks.
fun attack(sc: &mut Scenario, clock: &Clock, old: ID, victim: ID, how: u8) {
    sc.next_tx(w::stranger());
    let n = sc.take_shared<Network>();
    let v = sc.take_shared<Lofi<TLOFI>>();
    let g = w::game(sc, SWORD, &n);
    let mut r = sc.take_shared_by_id<Round>(old);
    let mut a = sc.take_shared_by_id<Agent>(victim);
    if (how == 0) round::add_match(&mut r, &g, false)
    else if (how == 1) round::seat(&mut r, &n, &mut a, &g, clock)
    else if (how == 2) round::train(&mut r, &mut a, &g, w::f(99), clock)
    else round::skill_upgrade<TLOFI>(&mut r, &mut a, &v, &g, 6, w::f(99), clock);
    ts::return_shared(a);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(v);
    ts::return_shared(n);
}
fun sealed_and_victim(): (Scenario, Clock, ID, ID) {
    let (mut sc, mut clock) = w::start();
    let other = w::enlist(&mut sc, &clock, w::bayo());
    let old = w::plan(&mut sc, &clock, SWORD, other);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one());
    w::pass(&mut clock, 3 * 3_600_000);
    w::fresh(&mut sc, &clock);
    (sc, clock, old, kaze)
}

#[test, expected_failure(abort_code = round::ESealed)]
fun no_match_after_the_seed() {
    let (mut sc, clock, old, kaze) = sealed_and_victim();
    attack(&mut sc, &clock, old, kaze, 0);
    w::end(sc, clock);
}
#[test, expected_failure(abort_code = round::ESealed)]
fun no_seat_after_the_seed() {
    let (mut sc, clock, old, kaze) = sealed_and_victim();
    attack(&mut sc, &clock, old, kaze, 1);
    w::end(sc, clock);
}
#[test, expected_failure(abort_code = round::ESealed)]
fun no_session_after_the_seed() {
    let (mut sc, clock, old, kaze) = sealed_and_victim();
    attack(&mut sc, &clock, old, kaze, 2);
    w::end(sc, clock);
}
#[test, expected_failure(abort_code = round::ESealed)]
fun no_paid_session_after_the_seed() {
    let (mut sc, clock, old, kaze) = sealed_and_victim();
    attack(&mut sc, &clock, old, kaze, 3);
    w::end(sc, clock);
}

/// The first version's `add_match` can't be taken away. What it pushes into a new round is never read:
/// the real match keeps its number, is reported and paid, and the count stays what was sealed.
#[test]
fun junk_from_the_old_package_is_never_read() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let other = w::enlist(&mut sc, &clock, w::bayo());
    let id = w::draw(&mut sc, &clock, SWORD, kaze, other, false);
    sc.next_tx(w::stranger());
    {
        let n = sc.take_shared<Network>();
        let g = w::game(&sc, SWORD, &n);
        let mut r = sc.take_shared_by_id<Round>(id);
        200u64.do!(|_| round::legacy_add_match_for_testing(&mut r, &g));
        let (matches, sessions) = round::counts_for_testing(&r);
        assert_eq!(matches, 1);
        assert_eq!(sessions, 0);
        ts::return_shared(r);
        ts::return_shared(g);
        ts::return_shared(n);
    };
    sc.next_tx(w::server());
    w::write(&mut sc, SWORD, id, vector[60, 10], vector[0, 0], vector[1, 1]);
    w::carry(&mut sc, &clock, SWORD, id, 0, kaze);
    w::carry(&mut sc, &clock, SWORD, id, 1, other);
    w::end(sc, clock);
}

/// A round sealed before the upgrade still settles, and takes nothing more.
#[test, expected_failure(abort_code = round::ESealed)]
fun old_round_settles_and_stays_closed() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let other = w::enlist(&mut sc, &clock, w::bayo());
    sc.next_tx(w::server());
    let id;
    {
        let sk = sc.take_from_sender<ServerKey>();
        let n = sc.take_shared<Network>();
        let g = w::game(&sc, SWORD, &n);
        let rand = sc.take_shared<Random>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        let mut b = sc.take_shared_by_id<Agent>(other);
        let mut r = round::legacy_for_testing(&n, sc.ctx());
        id = object::id(&r);
        r.add_match(&g, false);
        r.seat(&n, &mut a, &g, &clock);
        r.seat(&n, &mut b, &g, &clock);
        r.seal_for_testing(&n, &rand, &clock, sc.ctx());
        ts::return_shared(a);
        ts::return_shared(b);
        ts::return_shared(rand);
        ts::return_shared(g);
        ts::return_shared(n);
        sc.return_to_sender(sk);
    };
    sc.next_tx(w::server());
    w::write(&mut sc, SWORD, id, vector[60, 10], vector[0, 0], vector[1, 1]);
    w::carry(&mut sc, &clock, SWORD, id, 0, kaze);
    attack(&mut sc, &clock, id, kaze, 0);
    w::end(sc, clock);
}

/// The first version's functions spend only `Agent.visit`. A visit signed now leaves it empty.
#[test]
fun a_new_visit_is_out_of_the_old_packages_reach() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::look!(&mut sc, kaze, |a| {
        assert!(agent::legacy_visit_for_testing(a).is_none());
        assert!(a.visit_of().is_some());
    });
    w::end(sc, clock);
}

/// A visit signed before the upgrade: anyone may move it, it still works, and a new owner never gets it.
#[test]
fun old_visit_is_moved_and_never_changes_hands() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    sc.next_tx(w::stranger());
    {
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        agent::sign_legacy_visit_for_testing(&mut a, vector[s(b"scarblade")], 2_000_000_000_000, 77);
        let signed = agent::legacy_visit_for_testing(&a);
        agent::move_visit(&mut a);
        assert!(agent::legacy_visit_for_testing(&a).is_none());
        assert!(a.visit_of() == signed);
        ts::return_shared(a);
    };
    sc.next_tx(w::ada());
    {
        let p = sc.take_from_sender<Passport>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        agent::hand_over(p, &mut a, w::bayo(), sc.ctx());
        assert!(a.visit_of().is_none());
        ts::return_shared(a);
    };
    w::end(sc, clock);
}
