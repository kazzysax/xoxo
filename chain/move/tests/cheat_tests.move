/// Every way we could think of to cheat. Each of these must fail.
#[test_only, allow(deprecated_usage)]
module agents::cheat_tests;

use agents::agent::{Self, Agent, Passport};
use agents::file;
use agents::game;
use agents::network::{Self, Network, ServerKey, TeamKey};
use agents::round::{Self, Round};
use agents::rules;
use agents::lofi::{Self, Lofi};
use agents::world::{Self as w, TLOFI, s, f, h};
use std::unit_test::assert_eq;
use sui::test_scenario as ts;

const SWORD: vector<u8> = b"scarblade@1.0.0";
const CAR: vector<u8> = b"ice-circuit@1.0.0";
const FOUR: vector<u8> = b"ridge-run@1.0.0";
const NOBODY: vector<u8> = vector[255, 255, 255, 255];

public struct FAKE has drop {}

// ---- results ----

#[test, expected_failure(abort_code = round::EDone)]
fun a_written_result_cannot_be_rewritten() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    w::write(&mut sc, SWORD, r, vector[0, 50], vector[0, 0], vector[0, 0]);
    w::write(&mut sc, SWORD, r, vector[50, 0], vector[0, 0], vector[0, 0]);
    abort 0
}

#[test, expected_failure(abort_code = round::EDone)]
fun a_win_cannot_be_applied_twice() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::play(&mut sc, &clock, SWORD, kaze, monk, vector[50, 0]);
    w::carry(&mut sc, &clock, SWORD, r, 0, kaze);
    abort 0
}

#[test, expected_failure(abort_code = round::EShape)]
fun someone_elses_win_cannot_be_applied_to_him() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let thief = w::enlist(&mut sc, &clock, w::bayo());
    let r = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    w::write(&mut sc, SWORD, r, vector[50, 0], vector[0, 0], vector[0, 0]);
    w::carry(&mut sc, &clock, SWORD, r, 0, thief);
    abort 0
}

#[test, expected_failure(abort_code = round::ENotYet)]
fun a_match_without_a_written_result_pays_nothing() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    w::carry(&mut sc, &clock, SWORD, r, 0, kaze);
    abort 0
}

#[test, expected_failure(abort_code = round::EGame)]
fun a_result_cannot_be_moved_to_a_stronger_game() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    w::write(&mut sc, SWORD, r, vector[50, 0], vector[0, 0], vector[0, 0]);
    w::carry(&mut sc, &clock, CAR, r, 0, kaze);
    abort 0
}

#[test, expected_failure(abort_code = round::EDone)]
fun the_server_cannot_bury_a_result_by_waiting() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let id = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    w::write(&mut sc, SWORD, id, vector[0, 50], vector[0, 0], vector[0, 0]);
    w::pass(&mut clock, w::day());
    sc.next_tx(w::ada());
    let mut r = sc.take_shared_by_id<Round>(id);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let n = sc.take_shared<Network>();
    r.release_match(&n, 0, 0, &mut a, &clock); // he lost, and tries to have it forgotten
    abort 0
}

#[test, expected_failure(abort_code = round::ENotYet)]
fun a_match_cannot_be_called_off_early() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let id = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    sc.next_tx(w::ada());
    let mut r = sc.take_shared_by_id<Round>(id);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let n = sc.take_shared<Network>();
    r.release_match(&n, 0, 0, &mut a, &clock);
    abort 0
}

// ---- minds ----

#[test, expected_failure(abort_code = round::EMind)]
fun a_session_cannot_be_delivered_onto_another_mind() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[0]); // his mind is now 60
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let mut stale = round::stale_session_for_testing(&a, &g, f(100), sc.ctx()); // started from the newborn mind
    round::trained(&sk, &n, &mut stale, 0, &mut a, &g, f(80), f(81), vector[0], vector[], option::none(), &clock);
    abort 0
}

#[test, expected_failure(abort_code = round::EBusy)]
fun two_sessions_at_once_are_refused() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::plan(&mut sc, &clock, SWORD, kaze);
    w::plan(&mut sc, &clock, SWORD, kaze);
    abort 0
}

#[test, expected_failure(abort_code = round::EToday)]
fun a_second_free_session_in_a_day_is_refused() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[0]);
    w::practise(&mut sc, &clock, SWORD, kaze, 62, vector[0]);
    abort 0
}

#[test, expected_failure(abort_code = round::EToday)]
fun a_third_paid_session_in_a_day_is_refused() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 100 * w::one());
    3u8.do!(|i| {
        let r = w::plan_paid(&mut sc, &clock, kaze, 2);
        w::deliver_paid(&mut sc, &clock, r, kaze, 60 + i * 2);
    });
    abort 0
}

// ---- keys and ownership ----

#[test, expected_failure(abort_code = network::EOldKey)]
fun a_replaced_server_key_stops_working() {
    let (mut sc, _clock) = w::start();
    sc.next_tx(w::team()); // still holds the key from launch, which was replaced
    let old = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let r = round::begin(&old, &n, sc.ctx());
    r.drop_for_testing();
    abort 0
}

#[test, expected_failure(abort_code = agent::ENotHis)]
fun nobody_can_sign_for_someone_elses_agent() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::enlist(&mut sc, &clock, w::bayo());
    sc.next_tx(w::bayo());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    p.visit(&mut a, &n, vector[s(b"scarblade")], 7, 100, @0x0, &clock);
    abort 0
}

#[test, expected_failure(abort_code = agent::ENotHis)]
fun nobody_can_take_lofi_out_of_someone_elses_agent() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 100 * w::one());
    w::enlist(&mut sc, &clock, w::bayo());
    sc.next_tx(w::bayo());
    let p = sc.take_from_sender<Passport>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    transfer::public_transfer(lofi::take_out<TLOFI>(&p, &mut a, sc.ctx()), w::bayo());
    abort 0
}

#[test, expected_failure(abort_code = agent::EVisit)]
fun the_server_cannot_buy_more_than_the_owner_signed() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 100 * w::one());
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    p.visit(&mut a, &n, vector[s(b"scarblade")], 7, 0, @0x0, &clock);
    ts::return_shared(a);
    ts::return_shared(n);
    sc.return_to_sender(p);
    w::plan_paid(&mut sc, &clock, kaze, 2);
    abort 0
}

#[test, expected_failure(abort_code = agent::ETired)]
fun nobody_plays_without_energy() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    11u8.do!(|_| { w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]); });
    abort 0
}

#[test, expected_failure(abort_code = agent::ETired)]
fun signing_again_or_another_game_brings_no_energy() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let bayo = w::enlist(&mut sc, &clock, w::bayo());
    10u8.do!(|_| { w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]); });
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    p.visit(&mut a, &n, vector[s(b"scarblade"), s(b"ice-circuit")], 7, 0, @0x0, &clock);
    ts::return_shared(a);
    ts::return_shared(n);
    sc.return_to_sender(p);
    w::play(&mut sc, &clock, CAR, kaze, bayo, vector[10, 0]);
    abort 0
}

/// A house agent that is far under him, or beaten already today, is no use for farming.
#[test]
fun a_house_agent_pays_once_a_day_and_only_near_his_level() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[60, 0]);
    let points = w::with!(&mut sc, kaze, |a| a.points());
    let tenths = w::with!(&mut sc, kaze, |a| a.progress(s(b"scarblade")).marks());
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[60, 0]);
    w::look!(&mut sc, kaze, |a| { assert_eq!(a.points(), points); assert_eq!(a.progress(s(b"scarblade")).marks(), tenths) });
    // Boosters lift him to level 8 in the sword game. The master is at 0, more than five below.
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 30, 2250 * w::one());
    w::pass(&mut clock, w::day());
    w::boost(&mut sc, &clock, w::ada(), kaze, 1, 30, 2250 * w::one());
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[60, 0]);
    w::look!(&mut sc, kaze, |a| assert_eq!(a.points(), points));
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = agent::EVisit)]
fun a_signature_runs_out() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::pass(&mut clock, 7 * w::day());
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[30, 0]);
    abort 0
}

#[test, expected_failure(abort_code = agent::EVisit)]
fun he_is_never_sent_into_a_game_his_owner_did_not_name() {
    let (mut sc, clock) = w::start();
    w::add_game(&mut sc, w::stranger(), b"trap-game", b"1.0.0", 2, w::plain_rules(), 1);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, b"trap-game@1.0.0", kaze, 60, vector[0]);
    abort 0
}

// ---- farming ----

#[test, expected_failure(abort_code = round::ESeats)]
fun an_owner_cannot_feed_wins_with_a_second_agent() {
    let (mut sc, clock) = w::start();
    let a = w::enlist(&mut sc, &clock, w::ada());
    let b = w::enlist(&mut sc, &clock, w::ada());
    w::play(&mut sc, &clock, SWORD, a, b, vector[50, 0]);
    abort 0
}

#[test]
fun the_same_rival_pays_general_skills_once_a_week() {
    let (mut sc, mut clock) = w::start();
    let a = w::enlist(&mut sc, &clock, w::ada());
    let b = w::enlist(&mut sc, &clock, w::bayo());
    w::play(&mut sc, &clock, SWORD, a, b, vector[10, 0]);
    let paid = w::with!(&mut sc, a, |x| x.points());
    assert_eq!(paid[0], 180);
    w::pass(&mut clock, w::day());
    w::play(&mut sc, &clock, SWORD, a, b, vector[10, 0]);
    assert_eq!(w::with!(&mut sc, a, |x| x.points()), paid);
    w::pass(&mut clock, 5 * w::day());
    w::play(&mut sc, &clock, SWORD, a, b, vector[10, 0]);
    assert_eq!(w::with!(&mut sc, a, |x| x.points()), paid);
    w::end(sc, clock);
}

#[test]
fun at_a_table_each_rival_pays_once_a_week_and_only_for_his_own_part() {
    let (mut sc, mut clock) = w::start();
    w::four_seats(&mut sc);
    let who = w::four(&mut sc, &clock);
    let scores = vector[4000, 3000, 2000, 1000];
    w::play_table(&mut sc, &clock, FOUR, who, scores, NOBODY);
    assert_eq!(w::with!(&mut sc, who[0], |x| x.points()[0]), 180);
    w::pass(&mut clock, w::day());
    // The same three friends again: nothing. Two of them and somebody new: a third.
    w::play_table(&mut sc, &clock, FOUR, who, scores, NOBODY);
    assert_eq!(w::with!(&mut sc, who[0], |x| x.points()[0]), 180);
    let new = w::enlist(&mut sc, &clock, @0xF7);
    w::play_table(&mut sc, &clock, FOUR, vector[who[0], who[1], who[2], new], scores, NOBODY);
    assert_eq!(w::with!(&mut sc, who[0], |x| x.points()[0]), 180 + 60);
    w::pass(&mut clock, 6 * w::day());
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = round::ESeats)]
fun an_owner_cannot_put_two_agents_at_one_table() {
    let (mut sc, clock) = w::start();
    w::four_seats(&mut sc);
    let mut who = w::four(&mut sc, &clock);
    who.pop_back();
    who.push_back(w::enlist(&mut sc, &clock, w::ada()));
    w::draw_table(&mut sc, &clock, FOUR, who, false);
    abort 0
}

#[test, expected_failure(abort_code = round::ESeats)]
fun a_table_cannot_start_with_an_empty_chair() {
    let (mut sc, clock) = w::start();
    w::four_seats(&mut sc);
    let mut who = w::four(&mut sc, &clock);
    who.pop_back();
    w::draw_table(&mut sc, &clock, FOUR, who, false);
    abort 0
}

#[test, expected_failure(abort_code = round::ESeats)]
fun nobody_squeezes_in_as_a_fifth() {
    let (mut sc, clock) = w::start();
    w::four_seats(&mut sc);
    let mut who = w::four(&mut sc, &clock);
    who.push_back(w::enlist(&mut sc, &clock, @0xF7));
    w::draw_table(&mut sc, &clock, FOUR, who, false);
    abort 0
}

#[test, expected_failure(abort_code = round::EShape)]
fun a_report_must_name_every_seat() {
    let (mut sc, clock) = w::start();
    w::four_seats(&mut sc);
    let who = w::four(&mut sc, &clock);
    let r = w::draw_table(&mut sc, &clock, FOUR, who, false);
    w::write_blaming(&mut sc, FOUR, r, vector[5, 0], vector[0, 0], vector[0, 0], vector[255, 255]);
    abort 0
}

#[test, expected_failure(abort_code = round::ELevel)]
fun automatic_matches_stay_at_his_level() {
    let (mut sc, mut clock) = w::start();
    let a = w::enlist(&mut sc, &clock, w::ada());
    let b = w::enlist(&mut sc, &clock, w::bayo());
    // 84 booster marks would be level 12, but 100 is the most: level 14 for one, 0 for the other.
    join(&mut sc, &clock, a);
    w::boost(&mut sc, &clock, w::ada(), a, 0, 30, 2250 * w::one());
    w::pass(&mut clock, w::day());
    w::boost(&mut sc, &clock, w::ada(), a, 1, 30, 2250 * w::one());
    w::play(&mut sc, &clock, SWORD, a, b, vector[10, 0]);
    abort 0
}
/// Joins the sword game through a training session and gives the id back.
fun join(sc: &mut ts::Scenario, clock: &sui::clock::Clock, a: ID): ID {
    w::practise(sc, clock, SWORD, a, 60, vector[]);
    a
}

#[test, expected_failure(abort_code = agent::EBarred)]
fun a_barred_agent_cannot_play() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    agent::bar(&team, &n, &mut a, s(b"Fed wins by six linked accounts"), f(77), vector[10, 10, 10, 10, 10], &clock);
    ts::return_shared(a);
    ts::return_shared(n);
    sc.return_to_sender(team);
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]);
    abort 0
}

#[test, expected_failure(abort_code = agent::EReason)]
fun nobody_is_barred_without_a_reason() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    agent::bar(&team, &n, &mut a, s(b""), f(77), vector[10, 10, 10, 10, 10], &clock);
    abort 0
}

// ---- rules and games ----

#[test, expected_failure(abort_code = network::ENotYet)]
fun the_team_cannot_change_a_rule_quietly() {
    let (mut sc, mut clock) = w::start();
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let mut n = sc.take_shared<Network>();
    network::propose_rules(&team, &mut n, rules::starting(), &clock);
    w::pass(&mut clock, network::notice_ms() - 1);
    n.adopt_rules(&clock);
    abort 0
}

#[test, expected_failure(abort_code = rules::ENumber)]
fun some_limits_no_setting_can_break() {
    rules::new(100, 10, 20, 100_000, 1, 100, 60, 30, 10, 2, 20, 10, 7, 1, 5, 4, 100, 60, 10, 5, 7, 30, 7, 7_200_000);
}

#[test, expected_failure(abort_code = game::ETaken)]
fun nobody_can_publish_a_version_of_someone_elses_game() {
    let (mut sc, _clock) = w::start();
    w::add_game(&mut sc, w::stranger(), b"scarblade", b"9.9.9", 2, w::plain_rules(), 3);
    abort 0
}

#[test, expected_failure(abort_code = game::EStrength)]
fun a_game_cannot_be_scored_above_its_test() {
    let (mut sc, _clock) = w::start();
    w::add_game(&mut sc, w::stranger(), b"easy-game", b"1.0.0", 2, w::plain_rules(), 3);
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let n = sc.take_shared<Network>();
    let mut g = w::game(&sc, b"easy-game@1.0.0", &n);
    game::review(&team, &mut g, vector[1, 1, 1, 1, 1], vector[1, 1, 2, 1, 1], f(3), s(b"tested and read by hand"));
    abort 0
}

#[test, expected_failure(abort_code = round::EGame)]
fun a_paused_game_takes_no_new_matches() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let n = sc.take_shared<Network>();
    let mut g = w::game(&sc, SWORD, &n);
    game::pause(&team, &mut g, true, s(b"A fault was found in the parry"));
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(team);
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]);
    abort 0
}

// ---- LOFI ----

#[test, expected_failure(abort_code = lofi::EAlready)]
fun a_fake_coin_cannot_open_a_second_vault() {
    let (mut sc, clock) = w::start();
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let mut n = sc.take_shared<Network>();
    lofi::set_up<FAKE>(&team, &mut n, 1, 1, &clock, sc.ctx());
    abort 0
}

#[test, expected_failure(abort_code = lofi::EShort)]
fun a_paid_session_needs_the_coins_first() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one() - 1);
    w::plan_paid(&mut sc, &clock, kaze, 2);
    abort 0
}

#[test, expected_failure(abort_code = round::EReviewed)]
fun an_unreviewed_game_cannot_take_lofi() {
    let (mut sc, clock) = w::start();
    let mut n = { sc.next_tx(w::stranger()); sc.take_shared<Network>() };
    game::add(&mut n, s(b"ridge-run"), s(b"1.0.0"), 2, f(1), f(2), vector[s(b"a"), s(b"b"), s(b"c"), s(b"d"), s(b"e"), s(b"f"), s(b"g")], vector[f(100), f(101)], w::sword_rules(2), sc.ctx()).list();
    ts::return_shared(n);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 100 * w::one());
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let v = sc.take_shared<Lofi<TLOFI>>();
    let g = w::game(&sc, b"ridge-run@1.0.0", &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let mut r = round::begin(&sk, &n, sc.ctx());
    r.skill_upgrade<TLOFI>(&mut a, &v, &g, 2, f(50), &clock);
    abort 0
}

#[test, expected_failure(abort_code = lofi::EPrice)]
fun boosters_cost_the_full_price() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    join(&mut sc, &clock, kaze);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 2, 75 * w::one());
    abort 0
}

#[test, expected_failure(abort_code = lofi::ELimit)]
fun one_skill_holds_thirty_boosters_at_most() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    join(&mut sc, &clock, kaze);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 31, 31 * 75 * w::one());
    abort 0
}

#[test, expected_failure(abort_code = lofi::ELimit)]
fun a_hundred_boosters_at_most_in_total() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    join(&mut sc, &clock, kaze);
    4u8.do!(|k| {
        w::boost(&mut sc, &clock, w::ada(), kaze, k, if (k < 3) 30 else 11, (if (k < 3) 30 else 11) * 75 * w::one());
        w::pass(&mut clock, w::day());
    });
    abort 0
}

#[test, expected_failure(abort_code = lofi::ENotReady)]
fun booster_coins_wait_three_days() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    join(&mut sc, &clock, kaze);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 1, 75 * w::one());
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    lofi::ask_back<TLOFI>(&p, &mut a, &g, &n, &clock);
    w::pass(&mut clock, 3 * w::day() - 1);
    w::burn(lofi::collect<TLOFI>(&p, &mut a, s(b"scarblade"), &clock, sc.ctx()));
    abort 0
}

#[test, expected_failure(abort_code = lofi::ENothing)]
fun boosters_cannot_be_collected_twice() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    join(&mut sc, &clock, kaze);
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 1, 75 * w::one());
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    lofi::ask_back<TLOFI>(&p, &mut a, &g, &n, &clock);
    w::pass(&mut clock, 3 * w::day());
    w::burn(lofi::collect<TLOFI>(&p, &mut a, s(b"scarblade"), &clock, sc.ctx()));
    w::burn(lofi::collect<TLOFI>(&p, &mut a, s(b"scarblade"), &clock, sc.ctx()));
    abort 0
}

#[test, expected_failure(abort_code = agent::EMoneyInside)]
fun he_cannot_be_handed_over_with_lofi_inside() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 5);
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    p.hand_over(&mut a, w::bayo(), sc.ctx());
    abort 0
}

#[test, expected_failure(abort_code = file::EHash)]
fun a_file_needs_a_real_fingerprint() { file::new(1, first_n(h(1), 31), 5); }

fun first_n(v: vector<u8>, n: u64): vector<u8> { vector::tabulate!(n, |i| v[i]) }

#[test, expected_failure(abort_code = network::EMiddle)]
fun the_middle_is_posted_once_a_day() {
    let (mut sc, clock) = w::start();
    w::middle(&mut sc, &clock, 60);
    w::middle(&mut sc, &clock, 500);
    abort 0
}

#[test, expected_failure(abort_code = round::EShape)]
fun a_match_cannot_blame_his_learning() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    w::write_blaming(&mut sc, SWORD, r, vector[0, 30], vector[0, 1], vector[1, 0], vector[3, 255]);
    abort 0
}

#[test, expected_failure(abort_code = agent::ENotHis)]
fun a_stranger_cannot_wipe_a_mind() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::enlist(&mut sc, &clock, w::bayo());
    join(&mut sc, &clock, kaze);
    sc.next_tx(w::bayo());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    p.start_over(&mut a, &g);
    abort 0
}
