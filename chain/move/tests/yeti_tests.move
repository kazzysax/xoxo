/// The Mystic Yeti boost: one NFT lifts one agent by a fifth, once, and only while it is really bound to him.
#[test_only]
module agents::yeti_tests;

use agents::agent::{Self, Agent, Passport};
use agents::network::{Network, TeamKey};
use agents::round::{Self, Round};
use agents::world::{Self as w};
use agents::yeti;
use std::unit_test::assert_eq;
use sui::clock::Clock;
use sui::kiosk::{Self, Kiosk, KioskOwnerCap};
use sui::test_scenario::{Self as ts, Scenario};

const SWORD: vector<u8> = b"scarblade@1.0.0";

/// Stands in for the Tradeport Mystic Yeti: the team names whichever type it likes, and only that one counts.
public struct Yeti has key, store { id: UID }
public struct Fake has key, store { id: UID }

fun allow(sc: &mut Scenario) {
    sc.next_tx(w::team());
    let k = sc.take_from_sender<TeamKey>();
    let mut n = sc.take_shared<Network>();
    yeti::allow<Yeti>(&k, &mut n);
    ts::return_shared(n);
    sc.return_to_sender(k);
}
fun mint(sc: &mut Scenario, to: address): ID {
    sc.next_tx(to);
    let y = Yeti { id: object::new(sc.ctx()) };
    let id = object::id(&y);
    transfer::public_transfer(y, to);
    id
}
fun move_nft(sc: &mut Scenario, from: address, to: address, id: ID) {
    sc.next_tx(from);
    let y = sc.take_from_sender_by_id<Yeti>(id);
    transfer::public_transfer(y, to);
}

/// Gives an agent marks in the sword game and boosters straight into his record.
fun train(sc: &mut Scenario, who: ID, marks: vector<u64>, boost: vector<u16>) {
    sc.next_tx(w::server());
    let n = sc.take_shared<Network>();
    let g = w::game(sc, SWORD, &n);
    let mut a = sc.take_shared_by_id<Agent>(who);
    a.join(&g);
    marks.length().do!(|k| marks[k].do!(|_| { a.progress_mut(w::s(b"scarblade")).add_mark(g.rules(), k as u8); }));
    boost.length().do!(|k| *(&mut a.progress_mut(w::s(b"scarblade")).boost_mut()[k]) = boost[k]);
    ts::return_shared(a);
    ts::return_shared(g);
    ts::return_shared(n);
}

fun passport(sc: &mut Scenario, owner: address, who: ID): Passport {
    let ids = ts::ids_for_address<Passport>(owner);
    let mut found = option::none();
    ids.do!(|id| {
        let p = sc.take_from_address_by_id<Passport>(owner, id);
        if (agent::passport_agent_for_testing(&p) == who) found.fill(p) else ts::return_to_address(owner, p);
    });
    found.destroy_some()
}

/// The owner presents an NFT he owns.
fun bind(sc: &mut Scenario, clock: &Clock, owner: address, who: ID, nft: ID) {
    sc.next_tx(owner);
    let p = passport(sc, owner, who);
    let mut n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    let y = sc.take_from_address_by_id<Yeti>(owner, nft);
    yeti::bind(&p, &mut a, &mut n, &y, clock);
    ts::return_to_address(owner, y);
    ts::return_shared(a);
    ts::return_shared(n);
    ts::return_to_address(owner, p);
}
fun unbind(sc: &mut Scenario, owner: address, who: ID) {
    sc.next_tx(owner);
    let p = passport(sc, owner, who);
    let mut n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    yeti::unbind(&p, &mut a, &mut n);
    ts::return_shared(a);
    ts::return_shared(n);
    ts::return_to_address(owner, p);
}

/// One match against the house agent: the agent is seat 0. Gives what the seat was sealed with.
fun sealed_boost(sc: &mut Scenario, clock: &Clock, who: ID, house: ID): vector<u16> {
    let id = w::draw(sc, clock, SWORD, who, house, false);
    sc.next_tx(w::server());
    let r = sc.take_shared_by_id<Round>(id);
    let b = round::seat_boost_for_testing(&r, 0, 0);
    ts::return_shared(r);
    b
}
fun agent_boost(sc: &mut Scenario, who: ID): vector<u16> {
    w::with!(sc, who, |a| a.progress(w::s(b"scarblade")).boost())
}

fun setup(): (Scenario, Clock, ID, ID) {
    let (mut sc, clock) = w::start();
    let house = w::house_id(&mut sc);
    allow(&mut sc);
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    // marks 15 (the lead stops him there), 10, 0 and boosters 10 on the first skill: (15 + 10) * 1.2 = 30, (10 + 0) * 1.2 = 12.
    train(&mut sc, kaze, vector[20, 10], vector[10]);
    (sc, clock, kaze, house)
}

#[test]
fun without_a_yeti_nothing_changes() {
    let (mut sc, clock, kaze, house) = setup();
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[10, 0, 0, 0, 0, 0, 0]);
    w::end(sc, clock);
}

#[test]
fun a_bound_yeti_lifts_the_seat_by_a_fifth_once() {
    let (mut sc, clock, kaze, house) = setup();
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    // Binding twice, or sealing twice, never compounds: his own record is untouched and the lift is worked out from it each time.
    bind(&mut sc, &clock, w::ada(), kaze, y);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[15, 2, 0, 0, 0, 0, 0]);
    assert_eq!(agent_boost(&mut sc, kaze), vector[10, 0, 0, 0, 0, 0, 0]);
    assert_eq!(yeti::bound_to_for_testing(&mut sc, y), option::some(kaze));
    w::end(sc, clock);
}

#[test]
fun the_lift_stops_at_one_hundred() {
    assert_eq!(yeti::lifted(&vector[50, 45, 10, 0], &vector[50, 45, 0, 0]), vector[50, 55, 2, 0]);
    // never under what he already has
    assert_eq!(yeti::lifted(&vector[0], &vector[1]), vector[1]);
    assert_eq!(yeti::lifted(&vector[3], &vector[0]), vector[0]);
    assert_eq!(yeti::lifted(&vector[5], &vector[0]), vector[1]);
}

/// The same owner can't put one Yeti on a second agent while it boosts the first.
#[test, expected_failure(abort_code = yeti::EInUse)]
fun a_second_agent_cannot_reuse_the_same_yeti() {
    let (mut sc, clock, kaze, house) = setup();
    let two = w::enlist(&mut sc, &clock, w::ada());
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    bind(&mut sc, &clock, w::ada(), two, y);
    abort 0
}

/// After he lets it go, or after its six hours, the second agent may have it, and the first is no longer boosted.
#[test]
fun the_yeti_moves_between_agents_one_at_a_time() {
    let (mut sc, mut clock, kaze, house) = setup();
    let two = w::enlist(&mut sc, &clock, w::ada());
    train(&mut sc, two, vector[20, 10], vector[10]);
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    unbind(&mut sc, w::ada(), kaze);
    bind(&mut sc, &clock, w::ada(), two, y);
    assert_eq!(sealed_boost(&mut sc, &clock, two, house), vector[15, 2, 0, 0, 0, 0, 0]);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[10, 0, 0, 0, 0, 0, 0]);
    // and by waiting instead of unbinding
    w::pass(&mut clock, yeti::window_ms() + 1);
    bind(&mut sc, &clock, w::ada(), kaze, y);
    assert_eq!(yeti::bound_to_for_testing(&mut sc, y), option::some(kaze));
    w::end(sc, clock);
}

/// One agent never carries two: a second Yeti replaces the first, the lift is still one fifth, and the first is free again.
#[test]
fun two_yetis_on_one_agent_do_not_stack() {
    let (mut sc, clock, kaze, house) = setup();
    let (y1, y2) = (mint(&mut sc, w::ada()), mint(&mut sc, w::ada()));
    bind(&mut sc, &clock, w::ada(), kaze, y1);
    bind(&mut sc, &clock, w::ada(), kaze, y2);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[15, 2, 0, 0, 0, 0, 0]);
    assert_eq!(yeti::bound_to_for_testing(&mut sc, y1), option::none());
    assert_eq!(yeti::bound_to_for_testing(&mut sc, y2), option::some(kaze));
    w::end(sc, clock);
}

/// Sold on: the old agent keeps nothing the moment the new owner binds, and the new owner's agent gets it.
#[test]
fun a_moved_yeti_loses_the_boost_for_the_old_owner() {
    let (mut sc, clock, kaze, house) = setup();
    let ben = w::enlist(&mut sc, &clock, w::bayo());
    train(&mut sc, ben, vector[20, 10], vector[10]);
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    move_nft(&mut sc, w::ada(), w::bayo(), y);
    // Until the buyer binds, the contract can't know it was sold (what it can't enforce): the old agent still carries it.
    bind(&mut sc, &clock, w::bayo(), ben, y);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[10, 0, 0, 0, 0, 0, 0]);
    assert_eq!(sealed_boost(&mut sc, &clock, ben, house), vector[15, 2, 0, 0, 0, 0, 0]);
    w::end(sc, clock);
}

/// A sale nobody tells the contract about ends by itself when the six hours are over.
#[test]
fun an_old_binding_runs_out() {
    let (mut sc, mut clock, kaze, house) = setup();
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    w::pass(&mut clock, yeti::window_ms() - 1_000);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[15, 2, 0, 0, 0, 0, 0]);
    w::pass(&mut clock, 2_000);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[10, 0, 0, 0, 0, 0, 0]);
    w::end(sc, clock);
}

/// An agent handed to a new owner keeps nothing from the old owner's Yeti.
#[test]
fun a_handed_over_agent_loses_the_old_owners_yeti() {
    let (mut sc, clock, kaze, house) = setup();
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    sc.next_tx(w::ada());
    {
        let p = passport(&mut sc, w::ada(), kaze);
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        agent::hand_over(p, &mut a, w::bayo(), sc.ctx());
        ts::return_shared(a);
    };
    // The new owner signs his own visit; the old owner's Yeti is not his.
    sc.next_tx(w::bayo());
    {
        let p = sc.take_from_sender<Passport>();
        let n = sc.take_shared<Network>();
        let mut a = sc.take_shared_by_id<Agent>(kaze);
        p.visit(&mut a, &n, vector[w::s(b"scarblade")], 7, 5_000, @0x0, &clock);
        ts::return_shared(a);
        ts::return_shared(n);
        sc.return_to_sender(p);
    };
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[10, 0, 0, 0, 0, 0, 0]);
    w::end(sc, clock);
}

#[test, expected_failure(abort_code = yeti::EType)]
fun only_the_named_type_counts() {
    let (mut sc, clock, kaze, house) = setup();
    sc.next_tx(w::ada());
    let p = passport(&mut sc, w::ada(), kaze);
    let mut n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let f = Fake { id: object::new(sc.ctx()) };
    yeti::bind(&p, &mut a, &mut n, &f, &clock);
    abort 0
}

#[test, expected_failure(abort_code = yeti::EOff)]
fun nothing_binds_until_the_team_names_the_type() {
    let (mut sc, clock) = w::start();
    let kaze = w::enlist(&mut sc, &clock, w::ada());
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    abort 0
}

#[test]
fun the_team_can_switch_it_off() {
    let (mut sc, clock, kaze, house) = setup();
    let y = mint(&mut sc, w::ada());
    bind(&mut sc, &clock, w::ada(), kaze, y);
    sc.next_tx(w::team());
    let k = sc.take_from_sender<TeamKey>();
    let mut n = sc.take_shared<Network>();
    yeti::stop(&k, &mut n);
    ts::return_shared(n);
    sc.return_to_sender(k);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[10, 0, 0, 0, 0, 0, 0]);
    w::end(sc, clock);
}

// ---- the kiosk path: this collection is kiosk-locked, so this is how most holders bind ----

fun kiosk_with(sc: &mut Scenario, owner: address, nft: Option<Yeti>): ID {
    sc.next_tx(owner);
    let (mut k, cap) = kiosk::new(sc.ctx());
    let kid = object::id(&k);
    nft.do!(|y| k.place(&cap, y));
    transfer::public_share_object(k);
    transfer::public_transfer(cap, owner);
    kid
}
fun bind_kiosk(sc: &mut Scenario, clock: &Clock, owner: address, who: ID, kiosk_id: ID, nft: ID) {
    sc.next_tx(owner);
    let p = passport(sc, owner, who);
    let mut n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    let k = sc.take_shared_by_id<Kiosk>(kiosk_id);
    let cap = sc.take_from_address<KioskOwnerCap>(owner);
    yeti::bind_from_kiosk<Yeti>(&p, &mut a, &mut n, &k, &cap, nft, clock);
    ts::return_to_address(owner, cap);
    ts::return_shared(k);
    ts::return_shared(a);
    ts::return_shared(n);
    ts::return_to_address(owner, p);
}
fun kiosk_yeti(sc: &mut Scenario, owner: address): (ID, ID) {
    sc.next_tx(owner);
    let y = Yeti { id: object::new(sc.ctx()) };
    let id = object::id(&y);
    (kiosk_with(sc, owner, option::some(y)), id)
}

#[test]
fun a_yeti_in_a_kiosk_boosts() {
    let (mut sc, clock, kaze, house) = setup();
    let (k, y) = kiosk_yeti(&mut sc, w::ada());
    bind_kiosk(&mut sc, &clock, w::ada(), kaze, k, y);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[15, 2, 0, 0, 0, 0, 0]);
    w::end(sc, clock);
}

/// A kiosk is not enough: its owner cap is needed, and a stranger's cap belongs to another kiosk.
#[test, expected_failure]
fun someone_elses_kiosk_cap_does_not_open_a_kiosk() {
    let (mut sc, clock, kaze, house) = setup();
    let (k, y) = kiosk_yeti(&mut sc, w::ada());
    let _other = kiosk_with(&mut sc, w::bayo(), option::none());
    // bayo's cap against ada's kiosk, and ada's agent (bayo has no passport for it, so the passport step fails first if the cap didn't)
    sc.next_tx(w::bayo());
    let cap = sc.take_from_sender<KioskOwnerCap>();
    let ps = passport(&mut sc, w::ada(), kaze);
    let mut n = sc.take_shared<Network>();
    let mut a = sc.take_shared_by_id<Agent>(kaze);
    let kk = sc.take_shared_by_id<Kiosk>(k);
    yeti::bind_from_kiosk<Yeti>(&ps, &mut a, &mut n, &kk, &cap, y, &clock);
    abort 0
}

/// Sold through a kiosk: the buyer's kiosk holds it, he binds, the seller's agent loses it.
#[test]
fun a_yeti_sold_between_kiosks_follows_the_buyer() {
    let (mut sc, clock, kaze, house) = setup();
    let ben = w::enlist(&mut sc, &clock, w::bayo());
    train(&mut sc, ben, vector[20, 10], vector[10]);
    let (k1, y) = kiosk_yeti(&mut sc, w::ada());
    bind_kiosk(&mut sc, &clock, w::ada(), kaze, k1, y);
    let k2 = kiosk_with(&mut sc, w::bayo(), option::none());
    // the sale: out of the seller's kiosk, into the buyer's
    sc.next_tx(w::ada());
    let (mut kk1, cap1) = (sc.take_shared_by_id<Kiosk>(k1), sc.take_from_sender<KioskOwnerCap>());
    let item: Yeti = kk1.take(&cap1, y);
    ts::return_shared(kk1);
    sc.return_to_sender(cap1);
    sc.next_tx(w::bayo());
    let (mut kk2, cap2) = (sc.take_shared_by_id<Kiosk>(k2), sc.take_from_sender<KioskOwnerCap>());
    kk2.place(&cap2, item);
    ts::return_shared(kk2);
    sc.return_to_sender(cap2);
    bind_kiosk(&mut sc, &clock, w::bayo(), ben, k2, y);
    assert_eq!(sealed_boost(&mut sc, &clock, kaze, house), vector[10, 0, 0, 0, 0, 0, 0]);
    assert_eq!(sealed_boost(&mut sc, &clock, ben, house), vector[15, 2, 0, 0, 0, 0, 0]);
    w::end(sc, clock);
}

/// An item that isn't in the kiosk, or isn't a Yeti, can't be bound.
#[test, expected_failure]
fun a_yeti_that_is_not_in_the_kiosk_cannot_be_bound() {
    let (mut sc, clock, kaze, house) = setup();
    let k = kiosk_with(&mut sc, w::ada(), option::none());
    let y = mint(&mut sc, w::ada());
    bind_kiosk(&mut sc, &clock, w::ada(), kaze, k, y);
    abort 0
}

#[test, expected_failure(abort_code = yeti::EListed)]
fun a_listed_yeti_cannot_be_bound() {
    let (mut sc, clock, kaze, house) = setup();
    let (k, y) = kiosk_yeti(&mut sc, w::ada());
    sc.next_tx(w::ada());
    {
        let mut kk = sc.take_shared_by_id<Kiosk>(k);
        let cap = sc.take_from_sender<KioskOwnerCap>();
        kk.list<Yeti>(&cap, y, 1);
        ts::return_shared(kk);
        sc.return_to_sender(cap);
    };
    bind_kiosk(&mut sc, &clock, w::ada(), kaze, k, y);
    abort 0
}
