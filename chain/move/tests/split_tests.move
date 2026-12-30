/// A skill upgrade is split in two: half burned, half sent to the team's Walrus wallet. A bar of energy is burned in full, boosters
/// are lent and come back, and an upgrade that gave no mark moves nothing.
#[test_only]
module agents::split_tests;

use agents::agent::{Agent, Passport};
use agents::lofi::{Self, Lofi};
use agents::network::{Network, TeamKey};
use agents::world::{Self as w, TLOFI, s};
use std::unit_test::assert_eq;
use sui::clock::Clock;
use sui::coin::Coin;
use sui::test_scenario::{Self as ts, Scenario};

const SWORD: vector<u8> = b"scarblade@1.0.0";

/// How many coins an address holds, and what they add up to.
fun held_by(sc: &mut Scenario, who: address): vector<u64> {
    sc.next_tx(who);
    let ids = ts::ids_for_address<Coin<TLOFI>>(who);
    let (mut total, mut coins) = (0u64, vector[]);
    ids.do!(|id| {
        let c = sc.take_from_address_by_id<Coin<TLOFI>>(who, id);
        total = total + c.value();
        coins.push_back(c);
    });
    let count = coins.length();
    coins.do!(|c| ts::return_to_address(who, c));
    vector[count as u64, total]
}

fun with_price(sc: &mut Scenario, clock: &mut Clock, upgrade_burn: u64) {
    sc.next_tx(w::team());
    let k = sc.take_from_sender<TeamKey>();
    let mut l = sc.take_shared<Lofi<TLOFI>>();
    k.propose_limits(&mut l, lofi::limits(upgrade_burn, 10 * w::one(), 5_000, 5_000, 4_000), clock);
    w::pass(clock, agents::network::notice_ms());
    lofi::adopt_limits(&mut l, clock);
    ts::return_shared(l);
    sc.return_to_sender(k);
}

fun upgrade_once(sc: &mut Scenario, clock: &Clock, who: ID) {
    let r = w::plan_paid(sc, clock, who, 4);
    w::deliver_paid(sc, clock, r, who, 60);
}

/// Even amount: 1 LOFI is 0.5 burned and 0.5 in the Walrus wallet. Nothing is lost on the way.
#[test]
fun half_burned_half_sent() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 2 * w::one());
    upgrade_once(&mut sc, &clock, kaze);
    assert_eq!(held_by(&mut sc, w::walrus()), vector[1, w::one() / 2]);
    assert_eq!(held_by(&mut sc, @0x0), vector[1, w::one() / 2]);
    sc.next_tx(w::ada());
    { let l = sc.take_shared<Lofi<TLOFI>>(); assert_eq!(l.burned(), w::one() / 2); ts::return_shared(l); };
    w::look!(&mut sc, kaze, |a| {
        let (free, held) = lofi::purse<TLOFI>(a);
        assert_eq!(free, w::one());
        assert_eq!(held, 0);
        assert_eq!(a.progress(s(b"scarblade")).marks()[4], 1); // the mark landed
    });
    w::end(sc, clock);
}

/// Odd amount: the burned half is rounded down and the sender keeps the odd coin, so every unit is accounted for.
#[test]
fun an_odd_amount_burns_the_floor_and_sends_the_rest() {
    let (mut sc, mut clock) = w::start();
    with_price(&mut sc, &mut clock, w::one() + 1);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 2 * w::one());
    upgrade_once(&mut sc, &clock, kaze);
    let (burnt, sent) = ((w::one() + 1) / 2, w::one() + 1 - (w::one() + 1) / 2);
    assert_eq!(burnt, 500_000_000);
    assert_eq!(sent, 500_000_001);
    assert_eq!(held_by(&mut sc, w::walrus()), vector[1, sent]);
    assert_eq!(held_by(&mut sc, @0x0), vector[1, burnt]);
    sc.next_tx(w::ada());
    { let l = sc.take_shared<Lofi<TLOFI>>(); assert_eq!(l.burned(), burnt); ts::return_shared(l); };
    w::end(sc, clock);
}

/// A bar of energy is burned in full: nothing reaches the Walrus wallet.
#[test]
fun a_bar_is_burned_in_full() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fresh(&mut sc, &clock);
    sc.next_tx(w::ada());
    {
        let p = sc.take_from_sender<Passport>();
        let n = sc.take_shared<Network>();
        let mut l = sc.take_shared<Lofi<TLOFI>>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        let mut money = w::coins(&mut sc, &clock, 10 * w::one());
        // Drain the energy first so a bar can be bought.
        lofi::refill(&p, &mut a, &n, &mut l, &mut money, &clock, sc.ctx());
        assert_eq!(l.burned(), 10 * w::one());
        w::burn(money);
        ts::return_shared(a);
        ts::return_shared(l);
        ts::return_shared(n);
        sc.return_to_sender(p);
    };
    assert_eq!(held_by(&mut sc, w::walrus()), vector[0, 0]);
    assert_eq!(held_by(&mut sc, @0x0), vector[1, 10 * w::one()]);
    w::end(sc, clock);
}
/// Boosters are lent, not spent: an upgrade next to them splits only its own coin, and the boosters still come home whole.
#[test]
fun boosters_come_back_whole_next_to_a_split_upgrade() {
    let (mut sc, mut clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, 2 * w::one());
    upgrade_once(&mut sc, &clock, kaze);
    w::pass(&mut clock, w::day());
    w::boost(&mut sc, &clock, w::ada(), kaze, 0, 1, 75 * w::one());
    assert_eq!(held_by(&mut sc, w::walrus()), vector[1, w::one() / 2]);
    sc.next_tx(w::ada());
    let p = sc.take_from_sender<Passport>();
    let n = sc.take_shared<Network>();
    let g = w::game(&sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    lofi::ask_back<TLOFI>(&p, &mut a, &g, &n, &clock);
    w::pass(&mut clock, 3 * w::day());
    let back = lofi::collect<TLOFI>(&p, &mut a, s(b"scarblade"), &clock, sc.ctx());
    assert_eq!(w::burn(back), 75 * w::one());
    ts::return_shared(a);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(p);
    w::end(sc, clock);
}
/// The mark couldn't land (he was barred in between): nothing is burned and nothing is sent, the coin goes back to his purse.
#[test]
fun no_mark_means_nothing_burned_and_nothing_sent() {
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
    assert_eq!(held_by(&mut sc, w::walrus()), vector[0, 0]);
    assert_eq!(held_by(&mut sc, @0x0), vector[0, 0]);
    w::look!(&mut sc, kaze, |a| {
        let (free, held) = lofi::purse<TLOFI>(a);
        assert_eq!(free, w::one());
        assert_eq!(held, 0);
    });
    sc.next_tx(w::ada());
    { let l = sc.take_shared<Lofi<TLOFI>>(); assert_eq!(l.burned(), 0); ts::return_shared(l); };
    w::end(sc, clock);
}

/// The recipient is the Walrus wallet from set-up, the team can move it with its own key, and the next upgrade follows it.
#[test]
fun only_the_team_moves_the_recipient_and_the_next_upgrade_follows() {
    let (mut sc, clock) = w::start();
    sc.next_tx(w::team());
    { let l = sc.take_shared<Lofi<TLOFI>>(); assert_eq!(l.recipient(), w::walrus()); ts::return_shared(l); };
    sc.next_tx(w::team());
    {
        let k = sc.take_from_sender<TeamKey>();
        let mut l = sc.take_shared<Lofi<TLOFI>>();
        k.set_recipient(&mut l, @0x77);
        assert_eq!(l.recipient(), @0x77);
        ts::return_shared(l);
        sc.return_to_sender(k);
    };
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    w::fill(&mut sc, &clock, w::ada(), kaze, w::one());
    upgrade_once(&mut sc, &clock, kaze);
    assert_eq!(held_by(&mut sc, @0x77), vector[1, w::one() / 2]);
    assert_eq!(held_by(&mut sc, w::walrus()), vector[0, 0]);
    w::end(sc, clock);
}

/// Nobody but the holder of the team's key can call it: `set_recipient` asks for a `TeamKey`, which a stranger can't take.
/// The burn address is refused, so the sent half can't be turned into a burn by mistake.
#[test, expected_failure(abort_code = lofi::ERecipient)]
fun the_recipient_cannot_be_the_burn_address() {
    let (mut sc, clock) = w::start();
    sc.next_tx(w::team());
    let k = sc.take_from_sender<TeamKey>();
    let mut l = sc.take_shared<Lofi<TLOFI>>();
    k.set_recipient(&mut l, @0x0);
    ts::return_shared(l);
    sc.return_to_sender(k);
    w::end(sc, clock);
}

use fun lofi::propose_limits as TeamKey.propose_limits;
use fun lofi::set_recipient as TeamKey.set_recipient;
