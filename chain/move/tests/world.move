/// A small world for the tests: the team, the server, two players, a stranger, two games and a house master.
#[test_only, allow(deprecated_usage)]
module agents::world;

use agents::agent::{Self, Agent, Passport};
use agents::file::{Self, File};
use agents::game::{Self, Game};
use agents::network::{Self, Network, ServerKey, TeamKey};
use agents::round::{Self, Round};
use agents::lofi::{Self, Lofi};
use std::string::String;
use sui::clock::{Self, Clock};
use sui::coin::{Self, Coin};
use sui::random::{Self, Random};
use sui::test_scenario::{Self as ts, Scenario};

/// Stands in for LOFI: the contract works with whichever coin the team names at launch.
public struct TLOFI has drop {}
/// Half a cent for one coin.
public fun price(): u64 { 5_000 }
/// The team's lowest price for LOFI.
public fun floor(): u64 { 4_000 }

public fun team(): address { @0xA1 }
public fun server(): address { @0xB2 }
public fun ada(): address { @0xC3 }
public fun bayo(): address { @0xD4 }
public fun stranger(): address { @0xE5 }
public fun one(): u64 { 1_000_000_000 }
public fun day(): u64 { 86_400_000 }

public fun f(n: u8): File { file::new((n as u256) + 1000, vector::tabulate!(32, |_| n), 53) }
public fun h(n: u8): vector<u8> { vector::tabulate!(32, |_| n) }
public fun s(b: vector<u8>): String { b.to_string() }

/// Scarblade's own numbers, from sim/v4/mark-rules.json and combo-rules.json.
public fun sword_rules(kinds: u64): game::Own {
    game::own(
        50, 15, 3, 1, 1, 2, one(), vector[6, 9, 12], vector[20, 50], 3, 5, 3, 9,
        75 * one(), 100, 30, 3 * day(), vector[5, 10, 25, 40], vector[10, 10, 20, 30],
        vector::tabulate!(kinds * 8, |i| (i % 7) as u8),
    )
}
/// A game for four, with the numbers of Lofi of Wall Street.
public fun four_seats(sc: &mut Scenario) {
    let own = game::own(50, 15, 3, 1, 0, 0, 0, vector[6, 9, 12], vector[1500, 5200], 3, 5, 3, 9, 0, 0, 0, 0, vector[], vector[], vector[]);
    add_game(sc, team(), b"ridge-run", b"1.0.0", 4, own, 3);
    review(sc, b"ridge-run@1.0.0", vector[3, 2, 2, 2, 1]);
}
public fun four(sc: &mut Scenario, clock: &Clock): vector<ID> {
    vector[ada(), bayo(), stranger(), @0xF6].map!(|who| enlist(sc, clock, who))
}
public fun plain_rules(): game::Own {
    game::own(100, 100, 2, 0, 0, 0, 0, vector[3, 3, 3], vector[1, 1], 3, 5, 0, 0, 0, 0, 0, 0, vector[], vector[], vector[])
}

public fun start(): (Scenario, Clock) {
    let mut sc = ts::begin(@0x0);
    random::create_for_testing(sc.ctx());
    sc.next_tx(team());
    network::init_for_testing(sc.ctx());
    let mut clock = clock::create_for_testing(sc.ctx());
    clock.set_for_testing(20_000 * day() + 1000);
    sc.next_tx(team());
    {
        let key = sc.take_from_sender<TeamKey>();
        let old = sc.take_from_sender<ServerKey>();
        let mut n = sc.take_shared<Network>();
        key.replace_server(&mut n, server(), sc.ctx());
        key.set_up<TLOFI>(&mut n, price(), floor(), &clock, sc.ctx());
        network::set_kit(&key, &mut n, f(4));
        sc.return_to_sender(key);
        sc.return_to_sender(old);
        ts::return_shared(n);
    };
    sc.next_tx(team());
    {
        let key = sc.take_from_sender<TeamKey>();
        let mut l = sc.take_shared<Lofi<TLOFI>>();
        key.turn_on(&mut l);
        sc.return_to_sender(key);
        ts::return_shared(l);
    };
    add_game(&mut sc, team(), b"scarblade", b"1.0.0", 2, sword_rules(2), 7);
    add_game(&mut sc, team(), b"ice-circuit", b"1.0.0", 2, plain_rules(), 2);
    review(&mut sc, b"scarblade@1.0.0", vector[3, 2, 2, 2, 1]);
    review(&mut sc, b"ice-circuit@1.0.0", vector[4, 3, 4, 5, 5]);
    sc.next_tx(team());
    {
        let key = sc.take_from_sender<TeamKey>();
        let mut n = sc.take_shared<Network>();
        let g = game(&sc, b"scarblade@1.0.0", &n);
        key.add_house(&mut n, &g, s(b"The Monk"), 1, f(200), vector[10, 10, 10, 10, 10], vector[0, 0, 0, 0, 0, 0, 0], 0, &clock, sc.ctx());
        sc.return_to_sender(key);
        ts::return_shared(g);
        ts::return_shared(n);
    };
    sc.next_tx(server());
    (sc, clock)
}

use fun network::replace_server as TeamKey.replace_server;
use fun network::post_middle as ServerKey.post_middle;
use fun lofi::set_up as TeamKey.set_up;
use fun lofi::turn_on as TeamKey.turn_on;
use fun agent::add_house as TeamKey.add_house;
use fun game::review as TeamKey.review;

public fun add_game(sc: &mut Scenario, who: address, name: vector<u8>, version: vector<u8>, seats: u8, own: game::Own, skills: u64): ID {
    sc.next_tx(who);
    let mut n = sc.take_shared<Network>();
    let g = game::add(&mut n, s(name), s(version), seats, f(1), f(2), vector::tabulate!(skills, |_| s(b"skill")), vector[f(100), f(101)], own, sc.ctx());
    let id = object::id(&g);
    g.list();
    ts::return_shared(n);
    id
}
public fun review(sc: &mut Scenario, key: vector<u8>, strengths: vector<u8>) {
    sc.next_tx(team());
    let team = sc.take_from_sender<TeamKey>();
    let n = sc.take_shared<Network>();
    let mut g = game(sc, key, &n);
    team.review(&mut g, strengths, strengths, f(3), s(b"tested and read by hand"));
    sc.return_to_sender(team);
    ts::return_shared(g);
    ts::return_shared(n);
}
public fun game(sc: &Scenario, key: vector<u8>, n: &Network): Game { sc.take_shared_by_id<Game>(n.game_id(s(key))) }

/// Creates an agent and signs one visit, all in one transaction, the way the app does it.
public fun enlist(sc: &mut Scenario, clock: &Clock, who: address): ID {
    sc.next_tx(who);
    let mut n = sc.take_shared<Network>();
    let (p, mut a) = agent::enlist(&mut n, s(b"Kaze"), 0, clock, sc.ctx());
    p.visit(&mut a, &n, vector[s(b"scarblade"), s(b"ice-circuit"), s(b"ridge-run")], 7, 5_000, @0x0, clock);
    let id = object::id(&a);
    p.settle_in(a, sc.ctx());
    ts::return_shared(n);
    sc.next_tx(server());
    id
}
public fun house_id(sc: &mut Scenario): ID {
    // the only agent that exists right after `start`
    sc.next_tx(server());
    let a = sc.take_shared<Agent>();
    let id = object::id(&a);
    ts::return_shared(a);
    id
}

/// Opens and seals a round with one match, as the server.
public fun draw(sc: &mut Scenario, clock: &Clock, key: vector<u8>, x: ID, y: ID, chosen: bool): ID {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let r = sc.take_shared<Random>();
    let mut a = sc.take_shared_by_id<Agent>(x);
    let mut b = sc.take_shared_by_id<Agent>(y);
    let mut round = round::begin(&sk, &n, sc.ctx());
    let id = object::id(&round);
    round.add_match(&g, chosen);
    round.seat(&n, &mut a, &g, clock);
    round.seat(&n, &mut b, &g, clock);
    round.seal_for_testing(&n, &r, clock, sc.ctx());
    ts::return_shared(a);
    ts::return_shared(b);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(sk);
    sc.next_tx(server());
    id
}
/// The same for a table of any size.
public fun draw_table(sc: &mut Scenario, clock: &Clock, key: vector<u8>, who: vector<ID>, chosen: bool): ID {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let r = sc.take_shared<Random>();
    let mut round = round::begin(&sk, &n, sc.ctx());
    let id = object::id(&round);
    round.add_match(&g, chosen);
    who.do!(|x| {
        let mut a = sc.take_shared_by_id<Agent>(x);
        round.seat(&n, &mut a, &g, clock);
        ts::return_shared(a);
    });
    round.seal_for_testing(&n, &r, clock, sc.ctx());
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(sk);
    sc.next_tx(server());
    id
}
/// A whole match at a table of any size. `let_down` names a skill for each seat, or 255.
public fun play_table(sc: &mut Scenario, clock: &Clock, key: vector<u8>, who: vector<ID>, scores: vector<u64>, let_down: vector<u8>): ID {
    let r = draw_table(sc, clock, key, who, false);
    let (best, worst) = (who.map_ref!(|_| 0u8), who.map_ref!(|_| 1u8));
    write_blaming(sc, key, r, scores, best, worst, let_down);
    who.length().do!(|i| carry(sc, clock, key, r, i, who[i]));
    r
}
public fun write(sc: &mut Scenario, key: vector<u8>, round: ID, scores: vector<u64>, best: vector<u8>, worst: vector<u8>) {
    write_blaming(sc, key, round, scores, best, worst, vector[255, 255])
}
public fun write_blaming(sc: &mut Scenario, key: vector<u8>, round: ID, scores: vector<u64>, best: vector<u8>, worst: vector<u8>, let_down: vector<u8>) {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let mut r = sc.take_shared_by_id<Round>(round);
    round::report(&sk, &n, &mut r, 0, &g, scores, h(9), f(9), best, worst, let_down.map_ref!(|_| false), let_down);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(sk);
}
public fun energy(sc: &mut Scenario, clock: &Clock, who: ID): u16 {
    sc.next_tx(stranger());
    let n = sc.take_shared<Network>();
    let a = sc.take_shared_by_id<Agent>(who);
    let e = a.energy(n.rules(), clock);
    ts::return_shared(a);
    ts::return_shared(n);
    e
}
public fun middle(sc: &mut Scenario, clock: &Clock, m: u16) {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let mut n = sc.take_shared<Network>();
    sk.post_middle(&mut n, m, clock);
    ts::return_shared(n);
    sc.return_to_sender(sk);
}
public fun carry(sc: &mut Scenario, clock: &Clock, key: vector<u8>, round: ID, seat: u64, who: ID) {
    sc.next_tx(stranger()); // on purpose: anyone may do this
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let mut r = sc.take_shared_by_id<Round>(round);
    let mut a = sc.take_shared_by_id<Agent>(who);
    r.apply(&n, 0, seat, &mut a, &g, clock);
    ts::return_shared(a);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.next_tx(server());
}
/// A whole match from start to finish.
public fun play(sc: &mut Scenario, clock: &Clock, key: vector<u8>, x: ID, y: ID, scores: vector<u64>): ID {
    let r = draw(sc, clock, key, x, y, false);
    write(sc, key, r, scores, vector[0, 1], vector[1, 0]);
    carry(sc, clock, key, r, 0, x);
    carry(sc, clock, key, r, 1, y);
    r
}

public fun plan(sc: &mut Scenario, clock: &Clock, key: vector<u8>, who: ID): ID {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let r = sc.take_shared<Random>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    let mut round = round::begin(&sk, &n, sc.ctx());
    let id = object::id(&round);
    round.train(&mut a, &g, f(50), clock);
    round.seal_for_testing(&n, &r, clock, sc.ctx());
    ts::return_shared(a);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(sk);
    sc.next_tx(server());
    id
}
public fun deliver(sc: &mut Scenario, clock: &Clock, key: vector<u8>, round: ID, who: ID, mind: u8, credit: vector<u8>, landed: vector<u16>, lesson: Option<u8>) {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let mut r = sc.take_shared_by_id<Round>(round);
    let mut a = sc.take_shared_by_id<Agent>(who);
    round::trained(&sk, &n, &mut r, 0, &mut a, &g, f(mind), f(mind + 1), credit, landed, lesson, clock);
    ts::return_shared(a);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(sk);
}
/// A session with a mentor: pinned, sealed, and delivered in `deliver_with`.
public fun plan_with(sc: &mut Scenario, clock: &Clock, key: vector<u8>, who: ID, mentor: ID): ID {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let r = sc.take_shared<Random>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    let m = sc.take_shared_by_id<Agent>(mentor);
    let mut round = round::begin(&sk, &n, sc.ctx());
    let id = object::id(&round);
    round.train_with(&mut a, &m, &g, f(50), clock);
    round.seal_for_testing(&n, &r, clock, sc.ctx());
    ts::return_shared(a);
    ts::return_shared(m);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(sk);
    sc.next_tx(server());
    id
}
public fun deliver_with(sc: &mut Scenario, clock: &Clock, key: vector<u8>, round: ID, who: ID, mentor: ID, mind: u8, credit: vector<u8>) {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let g = game(sc, key, &n);
    let mut r = sc.take_shared_by_id<Round>(round);
    let mut a = sc.take_shared_by_id<Agent>(who);
    let mut m = sc.take_shared_by_id<Agent>(mentor);
    round::trained_with(&sk, &n, &mut r, 0, &mut a, &mut m, &g, f(mind), f(mind + 1), credit, vector[], option::none(), clock);
    ts::return_shared(a);
    ts::return_shared(m);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(n);
    sc.return_to_sender(sk);
}
public fun practise(sc: &mut Scenario, clock: &Clock, key: vector<u8>, who: ID, mind: u8, credit: vector<u8>) {
    let r = plan(sc, clock, key, who);
    deliver(sc, clock, key, r, who, mind, credit, vector[], option::none());
}
public fun plan_paid(sc: &mut Scenario, clock: &Clock, who: ID, skill: u8): ID {
    fresh(sc, clock);
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let v = sc.take_shared<Lofi<TLOFI>>();
    let g = game(sc, b"scarblade@1.0.0", &n);
    let r = sc.take_shared<Random>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    let mut round = round::begin(&sk, &n, sc.ctx());
    let id = object::id(&round);
    round.skill_upgrade<TLOFI>(&mut a, &v, &g, skill, f(50), clock);
    round.seal_for_testing(&n, &r, clock, sc.ctx());
    ts::return_shared(a);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(v);
    ts::return_shared(n);
    sc.return_to_sender(sk);
    sc.next_tx(server());
    id
}
public fun deliver_paid(sc: &mut Scenario, clock: &Clock, round: ID, who: ID, mind: u8) {
    sc.next_tx(server());
    let sk = sc.take_from_sender<ServerKey>();
    let n = sc.take_shared<Network>();
    let mut v = sc.take_shared<Lofi<TLOFI>>();
    let g = game(sc, b"scarblade@1.0.0", &n);
    let mut r = sc.take_shared_by_id<Round>(round);
    let mut a = sc.take_shared_by_id<Agent>(who);
    round::skill_upgraded<TLOFI>(&sk, &n, &mut r, 0, &mut a, &mut v, &g, f(mind), f(mind + 1), vector[2, 3], vector[], clock, sc.ctx());
    ts::return_shared(a);
    ts::return_shared(r);
    ts::return_shared(g);
    ts::return_shared(v);
    ts::return_shared(n);
    sc.return_to_sender(sk);
}

public fun coins(sc: &mut Scenario, _clock: &Clock, amount: u64): Coin<TLOFI> { coin::mint_for_testing(amount, sc.ctx()) }
/// Today's price again, because an old one buys nothing.
public fun fresh(sc: &mut Scenario, clock: &Clock) { set_price(sc, clock, price()) }
public fun set_price(sc: &mut Scenario, clock: &Clock, price: u64) {
    sc.next_tx(team());
    let key = sc.take_from_sender<TeamKey>();
    let mut v = sc.take_shared<Lofi<TLOFI>>();
    lofi::set_price(&key, &mut v, price, clock);
    ts::return_shared(v);
    sc.return_to_sender(key);
}
public fun fill(sc: &mut Scenario, clock: &Clock, owner: address, who: ID, amount: u64) {
    fresh(sc, clock);
    sc.next_tx(owner);
    let c = coins(sc, clock, amount);
    let p = sc.take_from_sender<Passport>();
    let v = sc.take_shared<Lofi<TLOFI>>();
    let mut a = sc.take_shared_by_id<Agent>(who);
    lofi::fill(&p, &mut a, &v, c, clock);
    ts::return_shared(a);
    ts::return_shared(v);
    sc.return_to_sender(p);
}
public fun boost(sc: &mut Scenario, clock: &Clock, owner: address, who: ID, skill: u8, marks: u16, amount: u64) {
    fresh(sc, clock);
    sc.next_tx(owner);
    let c = coins(sc, clock, amount);
    let p = sc.take_from_sender<Passport>();
    let v = sc.take_shared<Lofi<TLOFI>>();
    let n = sc.take_shared<Network>();
    let g = game(sc, b"scarblade@1.0.0", &n);
    let mut a = sc.take_shared_by_id<Agent>(who);
    lofi::boost(&p, &mut a, &v, &g, skill, marks, c, clock);
    ts::return_shared(a);
    ts::return_shared(g);
    ts::return_shared(n);
    ts::return_shared(v);
    sc.return_to_sender(p);
}

/// Look at an agent without changing him.
public macro fun with<$R>($sc: &mut Scenario, $id: ID, $f: |&Agent| -> $R): $R {
    let sc = $sc;
    sc.next_tx(server());
    let a = sc.take_shared_by_id<Agent>($id);
    let r = $f(&a);
    ts::return_shared(a);
    r
}
public macro fun look($sc: &mut Scenario, $id: ID, $f: |&Agent|) {
    let sc = $sc;
    sc.next_tx(server());
    let a = sc.take_shared_by_id<Agent>($id);
    $f(&a);
    ts::return_shared(a);
}
public fun pass(clock: &mut Clock, ms: u64) { let t = clock.timestamp_ms() + ms; clock.set_for_testing(t); }
public fun end(sc: Scenario, clock: Clock) { clock.destroy_for_testing(); sc.end(); }
public fun burn<T>(c: Coin<T>): u64 { coin::burn_for_testing(c) }
