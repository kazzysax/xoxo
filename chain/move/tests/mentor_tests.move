/// One agent teaching another: what it pays, and every way we could think of to abuse it.
#[test_only, allow(deprecated_usage)]
module agents::mentor_tests;

use agents::agent::{Self, Agent};
use agents::network::{Network, TeamKey};
use agents::round::{Self, Round};
use agents::world::{Self as w, s, f, h};
use std::unit_test::assert_eq;
use sui::test_scenario as ts;

const SWORD: vector<u8> = b"scarblade@1.0.0";
const CAR: vector<u8> = b"ice-circuit@1.0.0";

#[test]
fun a_taught_session_pays_the_same_as_any_free_one() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let alone = w::enlist(&mut sc, &clock, w::ada());
    let pupil = w::enlist(&mut sc, &clock, w::bayo());
    w::practise(&mut sc, &clock, SWORD, alone, 60, vector[2, 0, 3]);
    let r = w::plan_with(&mut sc, &clock, SWORD, pupil, monk);
    // The mentor and the exact mind he teaches with are in the round before the seed.
    sc.next_tx(w::stranger());
    let round = sc.take_shared_by_id<Round>(r);
    let (who, mind) = round.mentor_of(0);
    assert_eq!(who, option::some(monk));
    assert_eq!(mind.hash(), h(200));
    ts::return_shared(round);
    w::deliver_with(&mut sc, &clock, SWORD, r, pupil, monk, 70, vector[2, 0, 3]);
    sc.next_tx(w::stranger());
    let a = sc.take_shared_by_id<Agent>(alone);
    let b = sc.take_shared_by_id<Agent>(pupil);
    let m = sc.take_shared_by_id<Agent>(monk);
    let (p, q) = (a.progress(s(b"scarblade")), b.progress(s(b"scarblade")));
    assert_eq!(p.marks(), q.marks());
    assert_eq!(a.points(), b.points());
    assert_eq!(a.general(), b.general());
    assert_eq!(q.mind().hash(), h(70));
    assert_eq!(m.taught(), 1);
    assert_eq!(m.points(), vector[0, 0, 0, 0, 0]); // teaching earns nothing
    assert_eq!(b.taught(), 0);
    ts::return_shared(a);
    ts::return_shared(b);
    ts::return_shared(m);
    w::end(sc, clock);
}

#[test]
fun an_owner_can_teach_his_second_agent_but_it_counts_for_nobody() {
    let (mut sc, clock) = w::start();
    let old = w::enlist(&mut sc, &clock, w::ada());
    let young = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, SWORD, old, 60, vector[0]);
    let r = w::plan_with(&mut sc, &clock, SWORD, young, old);
    w::deliver_with(&mut sc, &clock, SWORD, r, young, old, 70, vector[0]);
    w::look!(&mut sc, old, |a| assert_eq!(a.taught(), 0));
    w::end(sc, clock);
}

#[test]
fun a_pupil_counts_for_one_mentor_a_day_whatever_he_plays() {
    let (mut sc, mut clock) = w::start();
    let old = w::enlist(&mut sc, &clock, w::ada());
    let young = w::enlist(&mut sc, &clock, w::bayo());
    w::practise(&mut sc, &clock, SWORD, old, 60, vector[0]);
    w::practise(&mut sc, &clock, CAR, old, 62, vector[0]);
    let r = w::plan_with(&mut sc, &clock, SWORD, young, old);
    w::deliver_with(&mut sc, &clock, SWORD, r, young, old, 70, vector[0]);
    let r = w::plan_with(&mut sc, &clock, CAR, young, old);
    w::deliver_with(&mut sc, &clock, CAR, r, young, old, 72, vector[0]);
    w::look!(&mut sc, old, |a| assert_eq!(a.taught(), 1));
    w::pass(&mut clock, w::day());
    w::practise(&mut sc, &clock, SWORD, old, 64, vector[0]);
    let r = w::plan_with(&mut sc, &clock, SWORD, young, old);
    w::deliver_with(&mut sc, &clock, SWORD, r, young, old, 74, vector[0]);
    w::look!(&mut sc, old, |a| assert_eq!(a.taught(), 2));
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = round::EMentor)]
fun nobody_teaches_who_never_joined_the_game() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc); // he only knows the sword
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::plan_with(&mut sc, &clock, CAR, kaze, monk);
    abort 0
}

#[test, expected_failure(abort_code = round::EMentor)]
fun nobody_teaches_who_trained_no_more_than_the_pupil() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let ren = w::enlist(&mut sc, &clock, w::bayo());
    w::play(&mut sc, &clock, SWORD, ren, monk, vector[0, 1]); // he knows the game, and never trained in it
    w::plan_with(&mut sc, &clock, SWORD, kaze, ren);
    abort 0
}

#[test, expected_failure(abort_code = round::EMentor)]
fun the_credit_cannot_go_to_somebody_who_did_not_teach() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let ren = w::enlist(&mut sc, &clock, w::bayo());
    let r = w::plan_with(&mut sc, &clock, SWORD, kaze, monk);
    w::deliver_with(&mut sc, &clock, SWORD, r, kaze, ren, 70, vector[0]);
    abort 0
}

#[test, expected_failure(abort_code = round::EMentor)]
fun a_taught_session_cannot_be_delivered_without_its_mentor() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::plan_with(&mut sc, &clock, SWORD, kaze, monk);
    w::deliver(&mut sc, &clock, SWORD, r, kaze, 70, vector[0], vector[], option::none());
    abort 0
}

#[test, expected_failure(abort_code = round::EMentor)]
fun an_ordinary_session_cannot_name_a_mentor_afterwards() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::plan(&mut sc, &clock, SWORD, kaze);
    w::deliver_with(&mut sc, &clock, SWORD, r, kaze, monk, 70, vector[0]);
    abort 0
}

#[test, expected_failure(abort_code = round::EDone)]
fun a_mentor_cannot_be_credited_twice_for_one_session() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::plan_with(&mut sc, &clock, SWORD, kaze, monk);
    w::deliver_with(&mut sc, &clock, SWORD, r, kaze, monk, 70, vector[0]);
    w::deliver_with(&mut sc, &clock, SWORD, r, kaze, monk, 72, vector[0]);
    abort 0
}

#[test, expected_failure(abort_code = round::EToday)]
fun a_mentor_is_not_a_second_session_in_a_day() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[0]);
    w::plan_with(&mut sc, &clock, SWORD, kaze, monk);
    abort 0
}

#[test, expected_failure(abort_code = agent::EBarred)]
fun a_barred_agent_cannot_teach() {
    let (mut sc, clock) = w::start();
    let old = w::enlist(&mut sc, &clock, w::ada());
    let young = w::enlist(&mut sc, &clock, w::bayo());
    w::practise(&mut sc, &clock, SWORD, old, 60, vector[0]);
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(old);
    agent::bar(&team, &n, &mut a, s(b"Fed wins by six linked accounts"), f(77), vector[10, 10, 10, 10, 10], &clock);
    ts::return_shared(a);
    ts::return_shared(n);
    sc.return_to_sender(team);
    w::plan_with(&mut sc, &clock, SWORD, young, old);
    abort 0
}
