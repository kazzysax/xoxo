#[test_only, allow(deprecated_usage)]
module agents::honest_tests;

use agents::agent::{Agent, Passport};
use agents::network::{Self, Network, TeamKey, ServerKey};
use agents::round::Round;
use agents::rules;
use agents::lofi::{Self, Lofi};
use agents::world::{Self as w, TLOFI, s, f, h};
use std::unit_test::assert_eq;
use sui::test_scenario as ts;

const SWORD: vector<u8> = b"scarblade@1.0.0";
const CAR: vector<u8> = b"ice-circuit@1.0.0";
const FOUR: vector<u8> = b"ridge-run@1.0.0";
const NOBODY: vector<u8> = vector[255, 255, 255, 255];

#[test]
fun lose_teach_rematch() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    // He loses his first duel to the house master. It's a lesson, so it costs no marks and no injury.
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[0, 80]);
    w::look!(&mut sc, kaze, |a| {
        let p = a.progress(s(b"scarblade"));
        let (won, lost, _) = p.record();
        assert_eq!(won, 0);
        assert_eq!(lost, 1);
        assert_eq!(p.injured_until(), 0);
        assert_eq!(p.marks(), vector[0, 0, 0, 0, 0, 0, 0]);
        assert_eq!(p.mind().hash(), h(100)); // the game's own newborn mind
        assert_eq!(a.points(), vector[90, 60, 60, 60, 30]); // a loss still teaches
    });
    // He is taught, trains once, and his new mind is on record.
    let r = w::plan(&mut sc, &clock, SWORD, kaze);
    w::deliver(&mut sc, &clock, SWORD, r, kaze, 60, vector[2, 0, 3, 4], vector[4, 0, 0, 0], option::some(2));
    w::look!(&mut sc, kaze, |a| {
        let p = a.progress(s(b"scarblade"));
        assert_eq!(p.mind().hash(), h(60));
        assert_eq!(p.minds(), 1);
        assert_eq!(p.marks(), vector[1, 0, 2, 1, 0, 0, 0]); // three for training, one for the lesson
        assert_eq!(a.diary().hash(), h(61));
    });
    // The rematch.
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[60, 0]);
    w::look!(&mut sc, kaze, |a| {
        let p = a.progress(s(b"scarblade"));
        let (won, lost, _) = p.record();
        assert_eq!(won, 1);
        assert_eq!(lost, 1);
        assert_eq!(p.marks(), vector[2, 0, 2, 1, 0, 0, 0]); // a crushing win pays 1.2 marks
        assert_eq!(p.tenths()[0], 2);
        assert_eq!(p.medals(), 1);
        assert_eq!(a.points()[0], 90 + 300 + 180); // the loss, the session, and the rematch
        assert_eq!(a.open(), 0);
    });
    w::pass(&mut clock, 1000);
    w::end(sc, clock);
}

#[test]
fun one_energy_bar_across_games() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let bayo = w::enlist(&mut sc, &clock, w::bayo());
    // Two sessions in two games on one day: only the first pays general points. Training takes no energy.
    w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[0]);
    let after_one = w::with!(&mut sc, kaze, |a| a.points());
    w::practise(&mut sc, &clock, CAR, kaze, 62, vector[0]);
    assert_eq!(w::with!(&mut sc, kaze, |a| a.points()), after_one);
    assert_eq!(w::energy(&mut sc, &clock, kaze), 100);
    // Ten matches in a row, in any game, and the bar is empty.
    9u8.do!(|_| { w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]); });
    w::play(&mut sc, &clock, CAR, kaze, bayo, vector[10, 0]);
    assert_eq!(w::energy(&mut sc, &clock, kaze), 0);
    assert_eq!(w::energy(&mut sc, &clock, bayo), 70); // ten for the match, twenty for a crushing loss
    // 2 hours 24 minutes of rest is one more match. Nothing is lost between points.
    w::pass(&mut clock, 8_639_999);
    assert_eq!(w::energy(&mut sc, &clock, kaze), 9);
    w::pass(&mut clock, 1);
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]);
    assert_eq!(w::energy(&mut sc, &clock, kaze), 0);
    // A day fills it, and it never goes over the top.
    w::pass(&mut clock, w::day());
    assert_eq!(w::energy(&mut sc, &clock, kaze), 100);
    w::pass(&mut clock, 3 * w::day());
    assert_eq!(w::energy(&mut sc, &clock, kaze), 100);
    w::end(sc, clock);
}

#[test]
fun each_game_keeps_its_own_marks() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[0, 1, 2]);
    w::practise(&mut sc, &clock, CAR, kaze, 62, vector[1, 0]);
    w::look!(&mut sc, kaze, |a| {
        assert_eq!(a.progress(s(b"scarblade")).marks(), vector[1, 1, 1, 0, 0, 0, 0]);
        assert_eq!(a.progress(s(b"ice-circuit")).marks(), vector[1, 1]);
        assert_eq!(a.progress(s(b"scarblade")).mind().hash(), h(60));
        assert_eq!(a.progress(s(b"ice-circuit")).mind().hash(), h(62));
    });
    w::end(sc, clock);
}

#[test]
fun a_loss_costs_marks_and_a_crushing_one_injures() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[0, 1, 2]);
    3u8.do!(|_| { w::play(&mut sc, &clock, SWORD, kaze, monk, vector[60, 0]); w::pass(&mut clock, w::day()) }); // 1.2 marks on skill 0 and a medal, three times
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[0, 10]); // loses 0.3 on skill 1
    w::look!(&mut sc, kaze, |a| {
        let p = a.progress(s(b"scarblade"));
        assert_eq!(p.marks(), vector[4, 0, 1, 0, 0, 0, 0]);
        assert_eq!(p.tenths(), vector[6, 7, 0, 0, 0, 0, 0]);
        assert_eq!(p.medals(), 3);
    });
    assert_eq!(w::energy(&mut sc, &clock, kaze), 90);
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[0, 90]);
    let today = network::day(&clock);
    w::look!(&mut sc, kaze, |a| assert_eq!(a.progress(s(b"scarblade")).injured_until(), today + 1));
    assert_eq!(w::energy(&mut sc, &clock, kaze), 60); // ten for the match and twenty for the beating
    // Three medals heal him.
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    p.heal(&mut a, s(b"scarblade"), &clock);
    ts::return_shared(a);
    sc.return_to_sender(p);
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[10, 0]);
    w::pass(&mut clock, 1000);
    w::end(sc, clock);
}

#[test]
fun combos_need_marks_and_clean_landings() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    // Kind 0, first pair: skills 0 and 1, five marks and ten landings.
    5u8.do!(|i| {
        let r = w::plan(&mut sc, &clock, SWORD, kaze);
        w::deliver(&mut sc, &clock, SWORD, r, kaze, 60 + i * 2, vector[0, 1], vector[if (i < 4) 2 else 0, 0, 0, 0], option::none());
        w::pass(&mut clock, w::day());
    });
    assert_eq!(w::with!(&mut sc, kaze, |a| a.progress(s(b"scarblade")).unlocks()), 0); // 8 landings, not 10
    let r = w::plan(&mut sc, &clock, SWORD, kaze);
    w::deliver(&mut sc, &clock, SWORD, r, kaze, 80, vector[], vector[2, 0, 0, 0], option::none());
    assert_eq!(w::with!(&mut sc, kaze, |a| a.progress(s(b"scarblade")).unlocks()), 1);
    w::end(sc, clock);
}

#[test]
fun one_lofi_upgrades_the_skill_he_chose_and_boosters_come_back() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 16 * w::one());
    let r = w::plan_paid(&mut sc, &clock, kaze, 5);
    w::look!(&mut sc, kaze, |a| { let (free, held) = lofi::purse<TLOFI>(a); assert_eq!(free, 15 * w::one()); assert_eq!(held, w::one()); });
    w::deliver_paid(&mut sc, &clock, r, kaze, 60);
    w::look!(&mut sc, kaze, |a| {
        let (free, held) = lofi::purse<TLOFI>(a);
        assert_eq!(free, 15 * w::one());
        assert_eq!(held, 0);
        assert_eq!(a.progress(s(b"scarblade")).marks(), vector[0, 0, 0, 0, 0, 1, 0]); // the one he chose, though he did best with 2 and 3
        assert_eq!(a.points(), vector[0, 0, 0, 0, 0]); // LOFI never buys a general skill
    });
    sc.next_tx(w::ada());
    { let v = sc.take_shared<Lofi<TLOFI>>(); assert_eq!(v.burned(), w::one() / 2); ts::return_shared(v); };
    w::pass(&mut clock, w::day());
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 30, 2250 * w::one());
    w::look!(&mut sc, kaze, |a| {
        assert_eq!(a.progress(s(b"scarblade")).boost()[0], 30);
        assert_eq!(a.progress(s(b"scarblade")).unlocks(), 0);
        assert_eq!(a.progress(s(b"scarblade")).game_level(), 4);
    });
    // Ask for it back: the boost ends at once, every coin returns after three days.
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    lofi::ask_back<TLOFI>(&p, &mut a, &g, &n, &clock);
    assert_eq!(a.progress(s(b"scarblade")).boost()[0], 0);
    w::pass(&mut clock, 3 * w::day());
    let back = lofi::collect<TLOFI>(&p, &mut a, s(b"scarblade"), &clock, sc.ctx());
    assert_eq!(w::burn(back), 2250 * w::one());
    let rest = lofi::take_out<TLOFI>(&p, &mut a, sc.ctx());
    assert_eq!(w::burn(rest), 15 * w::one());
    // With no LOFI inside, he can be handed over. The new owner has no visit signed yet.
    p.hand_over(&mut a, w::bayo(), sc.ctx());
    assert_eq!(a.owner(), w::bayo());
    ts::return_shared(a);
    ts::return_shared(g);
    ts::return_shared(n);
    w::end(sc, clock);
}

#[test]
fun rules_change_only_after_a_day_in_public() {
    let (mut sc, mut clock) = w::start();
    sc.next_tx(w::team());
    let team = sc.take_from_sender<TeamKey>();
    let mut n = sc.take_shared<Network>();
    let new = rules::new(150, 10, 20, 432_000, 2, 100, 60, 30, 10, 2, 20, 10, 7, 1, 5, 4, 100, 60, 10, 5, 7, 30, 7, 7_200_000);
    network::propose_rules(&team, &mut n, new, &clock);
    assert_eq!(n.rules().full_energy(), 100);
    w::pass(&mut clock, network::notice_ms());
    n.adopt_rules(&clock);
    assert_eq!(n.rules().full_energy(), 150);
    assert_eq!(n.rules_version(), 2);
    sc.return_to_sender(team);
    ts::return_shared(n);
    w::end(sc, clock);
}

#[test]
fun a_bar_has_a_reason_a_time_and_an_appeal() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 20 * w::one());
    4u8.do!(|_| { w::practise(&mut sc, &clock, SWORD, kaze, 60, vector[0]); w::play(&mut sc, &clock, SWORD, kaze, monk, vector[30, 0]); w::pass(&mut clock, w::day()) });
    assert_eq!(w::with!(&mut sc, kaze, |a| a.general()[0]), 11);
    sc.next_tx(w::team());
    {
        let team = sc.take_from_sender<TeamKey>();
        let n = sc.take_shared<Network>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        agents::agent::bar(&team, &n, &mut a, s(b"Fed wins by six linked accounts"), f(77), vector[10, 10, 10, 10, 10], &clock);
        assert_eq!(a.barred_until(), network::day(&clock) + 7);
        assert_eq!(a.general()[0], 10);
        assert_eq!(a.owner(), w::ada());
        ts::return_shared(a);
        ts::return_shared(n);
        sc.return_to_sender(team);
    };
    // Barred or not, his owner can take their coins out, and appeal.
    sc.next_tx(w::ada());
    {
        let p = sc.take_from_sender<Passport>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        assert_eq!(w::burn(lofi::take_out<TLOFI>(&p, &mut a, sc.ctx())), 20 * w::one());
        p.appeal(&mut a, 0, s(b"Those are my brother's own agents"));
        ts::return_shared(a);
        sc.return_to_sender(p);
    };
    sc.next_tx(w::team());
    {
        let team = sc.take_from_sender<TeamKey>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        agents::agent::answer_appeal(&team, &mut a, 0, true, s(b"You are right, we got this wrong"));
        assert_eq!(a.barred_until(), 0);
        assert_eq!(a.general()[0], 11);
        assert_eq!(a.strikes(), 0);
        ts::return_shared(a);
        sc.return_to_sender(team);
    };
    w::pass(&mut clock, 1000);
    w::end(sc, clock);
}

#[test]
fun ratings_follow_behaviour_and_go_down_too() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    sc.next_tx(w::server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    agents::agent::rate(&sk, &n, &mut a, vector[40, 12, 10, 9, 33], f(5), &clock);
    w::pass(&mut clock, w::day());
    agents::agent::rate(&sk, &n, &mut a, vector[22, 12, 10, 9, 33], f(6), &clock);
    assert_eq!(a.rating()[0], 22);
    assert_eq!(a.general()[0], 10);
    ts::return_shared(a);
    ts::return_shared(n);
    sc.return_to_sender(sk);
    w::end(sc, clock);
}

#[test]
fun anyone_can_put_a_replay_next_to_a_result() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let id = w::play(&mut sc, &clock, SWORD, kaze, monk, vector[30, 0]);
    sc.next_tx(w::stranger());
    let mut r = sc.take_shared_by_id<Round>(id);
    r.check(0, h(9), sc.ctx());
    sc.next_tx(w::bayo());
    r.check(0, h(8), sc.ctx());
    let (yes, no) = r.match_at(0).checks();
    assert_eq!(yes, 1);
    assert_eq!(no, 1);
    assert_eq!(r.match_at(0).scores(), vector[30, 0]); // the result itself never moves
    ts::return_shared(r);
    w::end(sc, clock);
}

#[test]
fun an_agent_is_freed_if_the_server_never_delivers() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 10 * w::one());
    let m = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    let t = w::plan_paid(&mut sc, &clock, kaze, 2);
    w::pass(&mut clock, 7_200_001);
    sc.next_tx(w::stranger());
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let v = sc.take_shared<Lofi<TLOFI>>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let mut r = sc.take_shared_by_id<Round>(m);
    r.release_match(&n, 0, 0, &mut a, &clock);
    ts::return_shared(r);
    let mut r = sc.take_shared_by_id<Round>(t);
    r.release_upgrade<TLOFI>(0, &mut a, &v, &g, &clock);
    ts::return_shared(r);
    let (free, held) = lofi::purse<TLOFI>(&a);
    assert_eq!(free, 10 * w::one());
    assert_eq!(held, 0);
    assert_eq!(a.open(), 0);
    assert_eq!(a.never_finished(), 2);
    assert_eq!(a.energy(n.rules(), &clock), 100); // the match never came, so its energy is back
    ts::return_shared(a);
    ts::return_shared(v);
    ts::return_shared(g);
    ts::return_shared(n);
    w::end(sc, clock);
}

#[test]
fun an_unreviewed_game_is_playable_but_teaches_nothing_general() {
    let (mut sc, clock) = w::start();
    w::add_game(&mut sc, w::stranger(), b"ridge-run", b"0.1.0", 2, w::plain_rules(), 3);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let ren = w::enlist(&mut sc, &clock, w::bayo());
    w::practise(&mut sc, &clock, b"ridge-run@0.1.0", kaze, 60, vector[0]);
    w::play(&mut sc, &clock, b"ridge-run@0.1.0", kaze, ren, vector[30, 0]);
    w::look!(&mut sc, kaze, |a| {
        assert_eq!(a.points(), vector[0, 0, 0, 0, 0]);
        assert!(!a.knows(s(b"ridge-run"))); // its marks sit on a page of their own
        assert_eq!(a.progress(s(b"ridge-run@0.1.0")).marks(), vector[1, 0, 0]);
    });
    w::end(sc, clock);
}

#[test]
fun a_round_has_one_seed_and_every_match_its_own() {
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let id = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    let r = sc.take_shared_by_id<Round>(id);
    assert_eq!(r.seed().length(), 32);
    assert!(r.seed_of(true, 0) != r.seed_of(true, 1) && r.seed_of(true, 0) != r.seed_of(false, 0));
    ts::return_shared(r);
    w::end(sc, clock);
}

#[test]
fun the_skill_that_let_him_down_goes_back_and_the_others_grow() {
    let (mut sc, mut clock) = w::start();
    let monk = w::house_id(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[30, 0]);
    w::look!(&mut sc, kaze, |a| assert_eq!(a.points(), vector[180, 120, 120, 120, 60]));
    w::pass(&mut clock, w::day()); // the same house agent pays again tomorrow
    // He loses, and the replay shows his Reaction (1) let him down.
    let r = w::draw(&mut sc, &clock, SWORD, kaze, monk, false);
    w::write_blaming(&mut sc, SWORD, r, vector[0, 30], vector[0, 1], vector[1, 0], vector[1, 0]);
    w::carry(&mut sc, &clock, SWORD, r, 0, kaze);
    w::carry(&mut sc, &clock, SWORD, r, 1, monk);
    w::look!(&mut sc, kaze, |a| {
        assert_eq!(a.points(), vector[270, 0, 180, 180, 90]);
        assert_eq!(a.general(), vector[10, 10, 10, 10, 10]); // never under ten
    });
    w::end(sc, clock);
}

#[test]
fun a_late_starter_is_helped_but_never_more_than_double() {
    let r = rules::starting();
    assert_eq!(r.help(75, 50), 100); // five levels behind: nothing yet
    assert_eq!(r.help(80, 50), 104);
    assert_eq!(r.help(200, 50), 200);
    assert_eq!(r.help(500, 50), 200);
    assert_eq!(r.help(50, 300), 100);
    let (mut sc, clock) = w::start();
    let monk = w::house_id(&mut sc);
    w::middle(&mut sc, &clock, 200);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::play(&mut sc, &clock, SWORD, kaze, monk, vector[30, 0]);
    w::look!(&mut sc, kaze, |a| assert_eq!(a.points(), vector[360, 240, 240, 240, 120]));
    w::end(sc, clock);
}

#[test]
fun a_lost_mind_can_start_over_and_keeps_his_marks() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let r = w::plan(&mut sc, &clock, SWORD, kaze);
    w::deliver(&mut sc, &clock, SWORD, r, kaze, 60, vector[2, 0, 3], vector[0, 0, 0, 0], option::none());
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    p.start_over(&mut a, &g);
    let q = a.progress(s(b"scarblade"));
    assert_eq!(q.mind().hash(), h(100)); // the game's own newborn mind
    assert_eq!(q.marks(), vector[1, 0, 1, 1, 0, 0, 0]);
    ts::return_shared(a);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(p);
    w::end(sc, clock);
}

// ---- four seats ----

#[test]
fun four_seats_are_paid_by_place() {
    let (mut sc, clock) = w::start();
    w::four_seats(&mut sc);
    let who = w::four(&mut sc, &clock);
    // The third seat comes first, then the first, the fourth and the second.
    w::play_table(&mut sc, &clock, FOUR, who, vector[3000, 1000, 4000, 2000], NOBODY);
    // Precision has strength 3. In a duel a win pays 180 and a loss 90. Here the four places pay 180, 150, 120 and 90,
    // so four agents share exactly what two duels pay.
    vector[1u64, 3, 0, 2].do!(|place| {
        let (seat, points, medals, tenths) = (
            vector[2u64, 0, 3, 1][place], vector[180u32, 150, 120, 90][place], vector[1u32, 1, 0, 0][place], vector[8u8, 5, 2, 0][place],
        );
        w::look!(&mut sc, who[seat], |a| {
            let p = a.progress(s(b"ridge-run"));
            assert_eq!(a.points()[0], points);
            assert_eq!(p.medals(), medals);
            assert_eq!(p.tenths()[0], tenths); // the first has wins of 6, 9 and 9 tenths, a third of each
            let (won, lost, drew) = p.record();
            assert_eq!(vector[won, lost, drew], if (place == 0) vector[1, 0, 0] else vector[0, 1, 0]);
            assert_eq!(p.places().length(), place + 1);
            assert_eq!(p.places()[place], 1);
            assert_eq!(p.injured_until(), 0);
        });
        assert_eq!(w::energy(&mut sc, &clock, who[seat]), 90); // one match, whatever the number of seats
    });
    w::end(sc, clock);
}

#[test]
fun at_a_table_the_blame_and_the_beating_go_by_place_too() {
    let (mut sc, clock) = w::start();
    w::four_seats(&mut sc);
    let who = w::four(&mut sc, &clock);
    // Everybody but the first was let down by Precision (0). The leader is far ahead of the last two.
    w::play_table(&mut sc, &clock, FOUR, who, vector[9000, 8000, 500, 0], vector[0, 0, 0, 0]);
    // First: blamed for nothing. Second: two wins pay 120, one loss takes 60. Third and fourth end at the floor.
    vector[180u32, 60, 0, 0].length().do!(|i| {
        let a = who[i];
        let (points, reaction, energy, hurt) = (vector[180u32, 60, 0, 0][i], vector[120u32, 100, 80, 60][i], vector[90u16, 90, 77, 77][i], i > 1);
        w::look!(&mut sc, a, |x| {
            assert_eq!(x.points()[0], points);
            assert_eq!(x.points()[1], reaction);
            assert_eq!(x.general()[0], 10);
            assert_eq!(x.progress(s(b"ridge-run")).injured_until() > 0, hurt); // beaten badly by more than half the table
        });
        assert_eq!(w::energy(&mut sc, &clock, a), energy); // crushed by two of three: 13 of the 20 extra
    });
    w::end(sc, clock);
}

#[test]
fun equal_scores_share_a_place() {
    let (mut sc, clock) = w::start();
    w::four_seats(&mut sc);
    let who = w::four(&mut sc, &clock);
    w::play_table(&mut sc, &clock, FOUR, who, vector[4000, 4000, 0, 0], NOBODY);
    w::look!(&mut sc, who[0], |a| {
        let (won, lost, drew) = a.progress(s(b"ridge-run")).record();
        assert_eq!(vector[won, lost, drew], vector[0, 0, 1]);
        assert_eq!(a.points()[0], 150); // two wins and a draw
    });
    w::look!(&mut sc, who[3], |a| {
        assert_eq!(a.progress(s(b"ridge-run")).places(), vector[0, 0, 1]);
        assert_eq!(a.points()[0], 90);
    });
    w::end(sc, clock);
}

#[test]
fun a_table_that_never_finishes_gives_every_seat_its_energy_back() {
    let (mut sc, mut clock) = w::start();
    w::four_seats(&mut sc);
    let who = w::four(&mut sc, &clock);
    let id = w::draw_table(&mut sc, &clock, FOUR, who, false);
    w::pass(&mut clock, 7_200_001);
    who.length().do!(|i| {
        sc.next_tx(w::stranger());
        let n = sc.take_shared<Network>();
        let mut r = sc.take_shared_by_id<Round>(id);
        let mut a = sc.take_shared_by_id<Agent>(who[i]);
        r.release_match(&n, 0, i, &mut a, &clock);
        assert_eq!(a.energy(n.rules(), &clock), 100);
        ts::return_shared(a);
        ts::return_shared(r);
        ts::return_shared(n);
    });
    w::end(sc, clock);
}
