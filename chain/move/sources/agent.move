/// The AI agent. He is two objects that belong together:
///  - the Passport, which sits in the player's own wallet and proves who owns him;
///  - the Agent, which holds his skills, record and files, and which the game server may add
///    results to while his owner is away, inside limits the owner signed for.
module agents::agent;

use agents::file::{Self, File};
use agents::game::{Self, Game};
use agents::network::{Self, Network, ServerKey, TeamKey};
use agents::rules::{Self, Rules};
use std::string::String;
use sui::clock::Clock;
use sui::dynamic_field as df;
use sui::event;
use sui::table::{Self, Table};

/// Medals to heal an injury.
const HEAL: u32 = 3;

#[error]
const ENotHis: vector<u8> = b"This passport belongs to another agent";
#[error]
const EName: vector<u8> = b"A name is 1 to 24 characters";
#[error]
const EVisit: vector<u8> = b"The owner hasn't signed for this, or what they signed for is used up";
#[error]
const ETooLong: vector<u8> = b"That is longer than one signature may last";
#[error]
const ETired: vector<u8> = b"He is out of energy. Rest brings it back";
#[error]
const EBarred: vector<u8> = b"This agent is sitting out";
#[error]
const EHouse: vector<u8> = b"House agents have no owner and never train";
#[error]
const EFive: vector<u8> = b"Five numbers from 0 to 100 are needed";
#[error]
const EBusy: vector<u8> = b"He is in a training session. Try again when it's done";
#[error]
const EMarks: vector<u8> = b"One mark is needed for each of the game's own skills";
#[error]
const EToday: vector<u8> = b"That was already done today";
#[error]
const EReason: vector<u8> = b"Say why, in at least ten characters";
#[error]
const EOnlyDown: vector<u8> = b"Taking back a cheat's gains can only lower a skill";
#[error]
const EAppeal: vector<u8> = b"No such bar, or it was already appealed or answered";
#[error]
const EMedal: vector<u8> = b"He needs an injury and three medals to spend on it";
#[error]
const EMoneyInside: vector<u8> = b"Take your LOFI out of him before you hand him over";
#[error]
const EFile: vector<u8> = b"The file isn't one of his";

public struct Passport has key { id: UID, agent: ID, number: u64, name: String, kind: u8 }

public struct Today has copy, drop, store { day: u32, sessions: u8 }

/// What the owner signed for. The server can use it up, and nothing more.
public struct Visit has copy, drop, store {
    until_ms: u64,
    games: vector<String>,
    /// The most he may spend by himself in this visit, in cents. 0 means nothing.
    spend: u64,
    /// A key made fresh in the owner's browser for this visit. The server takes instructions for him
    /// ("play now", "teach him this") only when they are signed with it. It can't move anything on Sui.
    helper: address,
}

public struct Agent has key {
    id: UID,
    owner: address,
    number: u64,
    name: String,
    kind: u8,
    house: bool,
    born_ms: u64,
    /// The five general skills: what training has built. Points are in hundredths.
    general: vector<u8>,
    points: vector<u32>,
    best: vector<u8>,
    /// What he really did lately, measured from replays. This is what people see.
    rating: vector<u8>,
    rated_day: u32,
    counts: File,
    /// His diary: every session, rival and result, on Walrus.
    diary: File,
    diary_pages: u32,
    today: Today,
    /// What was left at `energy_ms`. Rest since then comes on top: see `energy`.
    energy: u16,
    energy_ms: u64,
    /// Energy that was bought with LOFI and not used yet, and the day of the last purchase.
    bought: u16,
    bought_day: u32,
    met: Table<ID, u32>,
    barred_until: u32,
    strikes: u8,
    bars: u32,
    visit: Option<Visit>,
    /// Matches and sessions that were started and not yet finished.
    open: u16,
    /// Started and never delivered. It stays on the record.
    never_finished: u32,
    /// How many games hold boosters of his.
    boosted: u8,
    /// Sessions in which he taught somebody else's agent. It is a thank-you to read, and it earns nothing.
    taught: u32,
    /// The last day on which one of his own sessions counted for a mentor.
    thanked_day: u32,
}

/// His own marks, mind and unlocks in one game. Another game adds its own.
public struct Progress has store {
    game: ID,
    mind: File,
    minds: u32,
    training: bool,
    marks: vector<u16>,
    /// Tenths on the way to the next mark in each skill.
    tenths: vector<u8>,
    boost: vector<u16>,
    landed: vector<u16>,
    unlocks: u32,
    medals: u32,
    sessions: u32,
    wins: u32,
    losses: u32,
    draws: u32,
    /// How often he came first, second, third and so on.
    places: vector<u32>,
    injured_until: u32,
    lesson: Option<u8>,
    day: u32,
    own_today: u8,
    burns_today: u8,
    lessons_today: u8,
    rivals_today: vector<ID>,
}

public struct Bar has store {
    reason: String,
    evidence: File,
    from_day: u32,
    until_day: u32,
    taken: vector<u8>,
    appeal: Option<String>,
    answer: Option<String>,
    lifted: bool,
}

public struct GameKey has copy, drop, store { name: String }
public struct BarKey has copy, drop, store { number: u32 }
public struct PurseKey has copy, drop, store {}
/// Where a visit is kept. The first version of the package kept it in `Agent.visit`, and its round functions, which stay callable
/// for ever, let anyone spend it. They find nothing there now, so they can't touch an agent's energy, training or purse.
public struct VisitKey has copy, drop, store {}
/// Who signed it, so it never passes on with the agent to a new owner.
public struct Signed has copy, drop, store { owner: address, visit: Visit }

public struct Enlisted has copy, drop { agent: ID, passport: ID, owner: address, name: String, kind: u8 }
public struct HandedOver has copy, drop { agent: ID, from: address, to: address }
public struct VisitSigned has copy, drop { agent: ID, until_ms: u64, spend: u64 }
public struct JoinedGame has copy, drop { agent: ID, game: ID, name: String }
public struct MindSaved has copy, drop { agent: ID, game: ID, number: u32, before: File, after: File }
public struct StartedOver has copy, drop { agent: ID, game: ID, before: File, after: File }
public struct DiarySaved has copy, drop { agent: ID, page: u32, file: File }
public struct Rated has copy, drop { agent: ID, rating: vector<u8>, general: vector<u8>, counts: File }
public struct Grew has copy, drop { agent: ID, general: vector<u8> }
public struct Barred has copy, drop { agent: ID, number: u32, reason: String, evidence: File, until_day: u32 }
public struct Appealed has copy, drop { agent: ID, number: u32, words: String }
public struct AppealAnswered has copy, drop { agent: ID, number: u32, lifted: bool, words: String }

// ---- creation ----

fun build(n: &mut Network, name: String, kind: u8, owner: address, house: bool, clock: &Clock, ctx: &mut TxContext): Agent {
    let l = name.length();
    assert!(l >= 1 && l <= 24, EName);
    Agent {
        id: object::new(ctx), owner, number: network::next_agent(n), name, kind, house,
        born_ms: clock.timestamp_ms(),
        general: vector[10, 10, 10, 10, 10], points: vector[0, 0, 0, 0, 0], best: vector[10, 10, 10, 10, 10],
        rating: vector[10, 10, 10, 10, 10], rated_day: 0, counts: file::none(),
        diary: file::none(), diary_pages: 0,
        today: Today { day: network::day(clock), sessions: 0 },
        energy: n.rules().full_energy(), energy_ms: clock.timestamp_ms(), bought: 0, bought_day: 0,
        met: table::new(ctx), barred_until: 0, strikes: 0, bars: 0, visit: option::none(),
        open: 0, never_finished: 0, boosted: 0, taught: 0, thanked_day: 0,
    }
}

/// A new agent. Free. Finish with `settle_in` in the same signature.
public fun enlist(n: &mut Network, name: String, kind: u8, clock: &Clock, ctx: &mut TxContext): (Passport, Agent) {
    let a = build(n, name, kind, ctx.sender(), false, clock, ctx);
    let p = Passport { id: object::new(ctx), agent: object::id(&a), number: a.number, name, kind };
    event::emit(Enlisted { agent: object::id(&a), passport: object::id(&p), owner: ctx.sender(), name, kind });
    (p, a)
}

public fun settle_in(p: Passport, a: Agent, ctx: &TxContext) {
    p.assert_his(&a);
    transfer::transfer(p, ctx.sender());
    transfer::share_object(a);
}

/// House agents fill every level so nobody waits for a rival. Their minds and marks are fixed for good.
public fun add_house(
    _: &TeamKey, n: &mut Network, g: &Game, name: String, kind: u8, mind: File,
    general: vector<u8>, marks: vector<u16>, unlocks: u32, clock: &Clock, ctx: &mut TxContext,
) {
    let mut a = build(n, name, kind, @0x0, true, clock, ctx);
    assert_five(&general);
    a.general = general;
    a.best = general;
    a.rating = general;
    a.join(g);
    let p = a.progress_mut(g.book());
    assert!(marks.length() == g.skill_count(), EMarks);
    p.mind = mind;
    p.marks = marks;
    p.unlocks = unlocks;
    event::emit(Enlisted { agent: object::id(&a), passport: object::id_from_address(@0x0), owner: @0x0, name, kind });
    transfer::share_object(a);
}

// ---- the owner ----

/// One signature that covers the whole visit: which games, for how long, and how much he may spend by himself.
/// How much he plays is set by his energy, not by the signature. A new visit replaces the old one.
public fun visit(
    p: &Passport, a: &mut Agent, n: &Network, games: vector<String>, days: u8,
    spend: u64, helper: address, clock: &Clock,
) {
    p.assert_his(a);
    assert!(days >= 1 && days <= n.rules().longest_visit(), ETooLong);
    assert!(games.length() >= 1 && games.length() <= 20, EVisit);
    let until_ms = clock.timestamp_ms() + (days as u64) * 86_400_000;
    a.visit = option::none();
    a.keep_visit(Visit { until_ms, games, spend, helper });
    event::emit(VisitSigned { agent: object::id(a), until_ms, spend });
}

/// The owner can stop everything at any time.
public fun end_visit(p: &Passport, a: &mut Agent) {
    p.assert_his(a);
    a.drop_visit();
}

/// Moves a visit signed with the first version of the package to where only this one can use it. Anyone may call it, since it
/// changes nothing the owner signed for. The server does it for every agent that needs it.
public fun move_visit(a: &mut Agent) {
    if (a.visit.is_some()) {
        let v = a.visit.extract();
        a.keep_visit(v);
    }
}

fun keep_visit(a: &mut Agent, visit: Visit) {
    let signed = Signed { owner: a.owner, visit };
    if (df::exists(&a.id, VisitKey {})) *df::borrow_mut(&mut a.id, VisitKey {}) = signed
    else df::add(&mut a.id, VisitKey {}, signed);
}
fun drop_visit(a: &mut Agent) {
    a.visit = option::none();
    if (df::exists(&a.id, VisitKey {})) { let _: Signed = df::remove(&mut a.id, VisitKey {}); };
}
/// The visit his present owner signed, run out or not.
public fun visit_of(a: &Agent): Option<Visit> {
    if (a.visit.is_some()) return a.visit;
    if (!df::exists(&a.id, VisitKey {})) return option::none();
    let s: &Signed = df::borrow(&a.id, VisitKey {});
    if (s.owner == a.owner) option::some(s.visit) else option::none()
}

public fun heal(p: &Passport, a: &mut Agent, game_name: String, clock: &Clock) {
    p.assert_his(a);
    let g = a.progress_mut(game_name);
    assert!(g.medals >= HEAL && g.injured_until >= network::day(clock), EMedal);
    g.medals = g.medals - HEAL;
    g.injured_until = 0;
}

/// If a mind can no longer be read from Walrus, the owner can start it over as a newborn. His marks,
/// record and general skills stay. The old mind's fingerprint stays in the history.
public fun start_over(p: &Passport, a: &mut Agent, g: &Game) {
    p.assert_his(a);
    let (id, kind) = (object::id(a), a.kind);
    let q = a.progress_mut(g.book());
    assert!(!q.training, EBusy);
    let before = q.mind;
    q.mind = g.newborn(kind);
    q.minds = q.minds + 1;
    event::emit(StartedOver { agent: id, game: object::id(g), before, after: q.mind });
}

/// Hand him to someone else. The new owner starts with a clean slate of permissions, and no LOFI goes along.
public fun hand_over(mut p: Passport, a: &mut Agent, to: address, ctx: &TxContext) {
    p.assert_his(a);
    assert!(!df::exists(&a.id, PurseKey {}) && a.boosted == 0, EMoneyInside);
    a.drop_visit();
    a.owner = to;
    p.name = a.name;
    event::emit(HandedOver { agent: object::id(a), from: ctx.sender(), to });
    transfer::transfer(p, to);
}

public fun appeal(p: &Passport, a: &mut Agent, number: u32, words: String) {
    p.assert_his(a);
    assert!(words.length() >= 10 && words.length() <= 2000, EReason);
    assert!(number < a.bars, EAppeal);
    let id = object::id(a);
    let b: &mut Bar = df::borrow_mut(&mut a.id, BarKey { number });
    assert!(b.appeal.is_none() && b.answer.is_none(), EAppeal);
    b.appeal = option::some(words);
    event::emit(Appealed { agent: id, number, words });
}

// ---- the team: proven cheats ----

/// Bars the agent, never his owner or the game's builder. What he gained by cheating is taken back.
/// He keeps his owner, and the owner keeps every bit of LOFI.
public fun bar(
    _: &TeamKey, n: &Network, a: &mut Agent, reason: String, evidence: File,
    general_before: vector<u8>, clock: &Clock,
) {
    assert!(reason.length() >= 10 && reason.length() <= 2000, EReason);
    assert_five(&general_before);
    let mut taken = vector[];
    5u64.do!(|k| {
        assert!(general_before[k] <= a.general[k], EOnlyDown);
        taken.push_back(a.general[k] - general_before[k]);
    });
    let from_day = network::day(clock);
    let until_day = later(a.barred_until, from_day + n.rules().bar_days(a.strikes));
    a.general = general_before;
    a.points = vector[0, 0, 0, 0, 0];
    a.strikes = if (a.strikes < 200) a.strikes + 1 else a.strikes;
    a.barred_until = until_day;
    a.drop_visit();
    let number = a.bars;
    a.bars = number + 1;
    df::add(&mut a.id, BarKey { number }, Bar {
        reason, evidence, from_day, until_day, taken,
        appeal: option::none(), answer: option::none(), lifted: false,
    });
    event::emit(Barred { agent: object::id(a), number, reason, evidence, until_day });
}

/// The answer to an appeal is public too. Lifting a bar gives back what was taken.
public fun answer_appeal(_: &TeamKey, a: &mut Agent, number: u32, lift: bool, words: String) {
    assert!(words.length() >= 10 && words.length() <= 2000, EReason);
    assert!(number < a.bars, EAppeal);
    let b: &mut Bar = df::borrow_mut(&mut a.id, BarKey { number });
    assert!(b.appeal.is_some() && b.answer.is_none(), EAppeal);
    b.answer = option::some(words);
    b.lifted = lift;
    if (lift) {
        let taken = b.taken;
        5u64.do!(|k| {
            let v = a.general[k] + taken[k];
            *(&mut a.general[k]) = if (v > rules::top()) rules::top() else v;
        });
        a.strikes = a.strikes - 1;
        // Any other bar that was not lifted still counts.
        let mut until = 0;
        a.bars.do!(|i| {
            let o: &Bar = df::borrow(&a.id, BarKey { number: i });
            if (!o.lifted) until = later(until, o.until_day);
        });
        a.barred_until = until;
    };
    event::emit(AppealAnswered { agent: object::id(a), number, lifted: lift, words });
}

// ---- the server: files and ratings ----

/// A new page in his diary. The page lists the one before it, so nothing can be dropped quietly.
public fun save_diary(key: &ServerKey, n: &Network, a: &mut Agent, page: File) {
    n.assert_server(key);
    a.write_diary(page);
}

public(package) fun write_diary(a: &mut Agent, page: File) {
    a.diary = page;
    a.diary_pages = a.diary_pages + 1;
    event::emit(DiarySaved { agent: object::id(a), page: a.diary_pages, file: page });
}

/// His rating is what he really did in the last seven days. Once a day, with the counts it came from.
/// It never moves his training: if it did, one lucky week would become permanent.
public fun rate(key: &ServerKey, n: &Network, a: &mut Agent, rating: vector<u8>, counts: File, clock: &Clock) {
    n.assert_server(key);
    assert!(!a.house, EHouse);
    assert_five(&rating);
    let day = network::day(clock);
    assert!(a.rated_day < day && !counts.is_none(), EToday);
    a.rated_day = day;
    a.rating = rating;
    a.counts = counts;
    event::emit(Rated { agent: object::id(a), rating, general: a.general, counts });
}

/// Walrus storage was paid for longer. The file itself can't change here.
public fun renewed(key: &ServerKey, n: &Network, a: &mut Agent, blob: u256, until: u32) {
    n.assert_server(key);
    let mut found = false;
    if (a.diary.blob() == blob) { a.diary.renew(until); found = true };
    if (a.counts.blob() == blob) { a.counts.renew(until); found = true };
    assert!(found, EFile);
}
public fun mind_renewed(key: &ServerKey, n: &Network, a: &mut Agent, game_name: String, until: u32) {
    n.assert_server(key);
    a.progress_mut(game_name).mind.renew(until);
}

// ---- joining a game ----

/// His first mind in a game is the game's own newborn mind for his kind. Nobody can bring one.
public(package) fun join(a: &mut Agent, g: &Game) {
    let key = GameKey { name: g.book() };
    let kind = a.kind;
    if (df::exists(&a.id, key)) {
        let p: &mut Progress = df::borrow_mut(&mut a.id, key);
        p.game = object::id(g);
        // A newer version may have more skills or unlocks than the one he knew.
        while (p.marks.length() < g.skill_count()) { p.marks.push_back(0); p.tenths.push_back(0); p.boost.push_back(0) };
        while (p.landed.length() < g.rules().tiers()) p.landed.push_back(0);
        return
    };
    let zeros = vector::tabulate!(g.skill_count(), |_| 0u16);
    df::add(&mut a.id, key, Progress {
        game: object::id(g), mind: g.newborn(kind), minds: 0, training: false,
        marks: zeros, tenths: zeros.map!(|_| 0u8), boost: zeros, landed: vector::tabulate!(g.rules().tiers(), |_| 0u16),
        unlocks: 0, medals: 0, sessions: 0, wins: 0, losses: 0, draws: 0, places: vector[], injured_until: 0,
        lesson: option::none(), day: 0, own_today: 0, burns_today: 0, lessons_today: 0,
        rivals_today: vector[],
    });
    event::emit(JoinedGame { agent: object::id(a), game: object::id(g), name: g.name() });
}

// ---- what the round module may do ----

public(package) fun assert_may_play(a: &Agent, day: u32) { assert!(day >= a.barred_until, EBarred); }

fun live_visit(a: &mut Agent, game_name: &String, clock: &Clock): &mut Visit {
    assert!(!a.house, EHouse);
    a.move_visit();
    assert!(a.visit_of().is_some(), EVisit);
    let s: &mut Signed = df::borrow_mut(&mut a.id, VisitKey {});
    let v = &mut s.visit;
    assert!(clock.timestamp_ms() < v.until_ms && v.games.contains(game_name), EVisit);
    v
}
/// His owner signed for this game, and he has the energy. There is no other limit on matches.
/// Returns true when the match runs on energy that was bought. Such a match counts in its game, but it never moves the five
/// general skills: LOFI can't buy those.
public(package) fun use_match(a: &mut Agent, game_name: &String, r: &Rules, clock: &Clock): bool {
    a.live_visit(game_name, clock);
    a.rest(r, clock);
    let cost = r.match_energy();
    if (a.energy >= cost) { a.energy = a.energy - cost; return false };
    assert!(a.bought >= cost, ETired);
    a.bought = a.bought - cost;
    true
}
public(package) fun use_session(a: &mut Agent, game_name: &String, clock: &Clock) { a.live_visit(game_name, clock); }

/// Adds the rest since the last look. A part of a point is never lost: the clock only moves by whole points.
fun rest(a: &mut Agent, r: &Rules, clock: &Clock) {
    let now = clock.timestamp_ms();
    let points = (now - a.energy_ms) / r.refill_ms();
    let e = (a.energy as u64) + points;
    if (e >= (r.full_energy() as u64)) { a.energy = r.full_energy(); a.energy_ms = now }
    else { a.energy = e as u16; a.energy_ms = a.energy_ms + points * r.refill_ms() };
}
/// A heavy beating.
public(package) fun tire(a: &mut Agent, points: u16, r: &Rules, clock: &Clock) {
    a.rest(r, clock);
    a.energy = if (a.energy > points) a.energy - points else 0;
}
/// For a match that never came.
public(package) fun give_energy(a: &mut Agent, points: u16, bought: bool, r: &Rules, clock: &Clock) {
    if (bought) { a.bought = (a.bought + points).min(r.full_energy()); return };
    a.rest(r, clock);
    a.energy = (a.energy + points).min(r.full_energy());
}
/// Something he buys by himself in this game, in cents.
public(package) fun use_spend(a: &mut Agent, game_name: &String, cents: u64, clock: &Clock) {
    let v = a.live_visit(game_name, clock);
    assert!(cents <= v.spend, EVisit);
    v.spend = v.spend - cents;
}
/// The same for something that belongs to no game.
public(package) fun use_spend_anywhere(a: &mut Agent, cents: u64, clock: &Clock) {
    let v = a.visit_of();
    assert!(v.is_some(), EVisit);
    let first = v.borrow().games[0];
    a.use_spend(&first, cents, clock);
}
/// A bar he bought. It lies beside his own energy and is used after it. See `use_match` for what it can't do.
public(package) fun buy_energy(a: &mut Agent, r: &Rules, day: u32) {
    assert!(!a.house, EHouse);
    assert!(a.bought_day < day, EToday);
    a.bought_day = day;
    a.bought = r.full_energy();
}
public(package) fun started(a: &mut Agent) { a.open = a.open + 1; }
public(package) fun finished(a: &mut Agent, delivered: bool) {
    a.open = a.open - 1;
    if (!delivered) a.never_finished = a.never_finished + 1;
}
/// Counts one lesson for the mentor: only for another owner's agent, and once a day for each pupil. Returns whether it counted.
public(package) fun thank(pupil: &mut Agent, mentor: &mut Agent, day: u32): bool {
    if (pupil.owner == mentor.owner || pupil.thanked_day >= day) return false;
    pupil.thanked_day = day;
    mentor.taught = mentor.taught + 1;
    true
}
/// How he came out against one other seat, and no skill to blame.
const AHEAD: u8 = 1;
const BEHIND: u8 = 2;
const NO_SKILL: u8 = 255;

/// His own daily session raises the five once a day, whichever game it was in.
public(package) fun grow_by_session(a: &mut Agent, r: &Rules, strengths: &vector<u8>, middle: u16, day: u32): bool {
    if (!a.may_grow(strengths, day)) return false;
    if (a.today.day < day) a.today = Today { day, sessions: 0 };
    if (a.today.sessions >= r.sessions_a_day()) return false;
    a.today.sessions = a.today.sessions + 1;
    a.add_points(r, strengths, r.session_worth() as u32, 0, 1, NO_SKILL, middle);
    true
}

/// A match with any number of seats counts as one small match against each of the others, all together worth one.
/// Whoever came out ahead of him teaches him, so a rematch is worth winning. Coming out ahead of the same rival
/// pays again only after a while. `how` says how he came out against each of `rivals`, and `others` is how many
/// there were, also those too far below him to be in the list.
public(package) fun grow_by_match(
    a: &mut Agent, r: &Rules, strengths: &vector<u8>, rivals: &vector<ID>, levels: &vector<u8>, houses: &vector<bool>,
    how: &vector<u8>, others: u64, blame: u8, middle: u16, day: u32,
): bool {
    if (!a.may_grow(strengths, day)) return false;
    let mine = a.level() as u16;
    let mut worth = 0u32;
    let mut back = 0u32;
    rivals.length().do!(|i| if ((levels[i] as u16) + (r.rival_below() as u16) >= mine) {
        if (how[i] != AHEAD) {
            if (how[i] == BEHIND) back = back + (r.setback() as u32);
            worth = worth + (r.loss_worth() as u32);
        } else {
            let id = rivals[i];
            let days = if (houses[i]) r.same_house_days() else r.same_rival_days();
            if (!a.met.contains(id)) { a.met.add(id, day); worth = worth + (r.win_worth() as u32) }
            else if (a.met[id] + days <= day) { *(&mut a.met[id]) = day; worth = worth + (r.win_worth() as u32) };
        }
    });
    if (worth == 0) return false;
    // The skill that let him down learns nothing from the seats that beat him. It goes back instead.
    let lost = if (r.setback() == 0) 0 else back / (r.setback() as u32) * (r.loss_worth() as u32);
    a.add_points(r, strengths, worth, lost, others as u32, blame, middle);
    if (blame != NO_SKILL && back > 0) {
        let k = blame as u64;
        a.set_back(k, (strengths[k] as u32) * back / (others as u32), r);
    };
    true
}

fun may_grow(a: &Agent, strengths: &vector<u8>, day: u32): bool {
    !a.house && day >= a.barred_until && !strengths.all!(|s| *s == 0)
}

/// `worth` is for `parts` seats together. The blamed skill gets `less` of it.
fun add_points(a: &mut Agent, r: &Rules, strengths: &vector<u8>, worth: u32, less: u32, parts: u32, blame: u8, middle: u16) {
    let mut his_best = 0u16;
    a.best.do_ref!(|b| his_best = his_best + (*b as u16));
    let help = r.help(middle, his_best);
    5u64.do!(|k| {
        let s = strengths[k];
        let top = r.ceiling(s);
        if (a.general[k] < top) {
            let w = if (blame as u64 == k) worth - less else worth;
            let got = (s as u32) * w * help / 100 / parts;
            let mut points = a.points[k] + got;
            let mut level = a.general[k];
            while (level < top && points >= r.cost(level)) { points = points - r.cost(level); level = level + 1 };
            *(&mut a.points[k]) = points;
            *(&mut a.general[k]) = level;
            if (level > a.best[k]) *(&mut a.best[k]) = level;
        }
    });
    event::emit(Grew { agent: object::id(a), general: a.general });
}

/// Takes points off one skill. Under zero he drops a level and owes the rest from there, never under the floor.
fun set_back(a: &mut Agent, k: u64, owed: u32, r: &Rules) {
    let mut left = owed;
    let mut points = a.points[k];
    let mut level = a.general[k];
    while (points < left && level > r.floor()) { left = left - points; level = level - 1; points = r.cost(level) };
    *(&mut a.points[k]) = if (points > left) points - left else 0;
    *(&mut a.general[k]) = level;
}

// ---- one game's marks ----

public(package) fun roll(p: &mut Progress, day: u32) {
    if (p.day < day) {
        p.day = day;
        p.own_today = 0;
        p.burns_today = 0;
        p.lessons_today = 0;
        p.rivals_today = vector[];
    }
}

/// Whether the ceiling and the lead over his other skills allow one more mark.
public(package) fun can_rise(p: &Progress, o: &game::Own, skill: u8): bool {
    let k = skill as u64;
    let n = p.marks.length();
    if (k >= n || p.marks[k] >= o.ceiling()) return false;
    let mut sum = 0u64;
    p.marks.do_ref!(|m| sum = sum + (*m as u64));
    (p.marks[k] as u64) * n < sum + (o.lead() as u64) * n
}
/// One mark, if it is allowed.
public(package) fun add_mark(p: &mut Progress, o: &game::Own, skill: u8): bool {
    if (!p.can_rise(o, skill)) return false;
    let k = skill as u64;
    *(&mut p.marks[k]) = p.marks[k] + 1;
    true
}

/// A win pays in tenths. Ten of them make a mark, if the ceiling and the lead allow one more.
public(package) fun add_tenths(p: &mut Progress, o: &game::Own, skill: u8, many: u8) {
    let k = skill as u64;
    if (k >= p.marks.length()) return;
    let mut t = p.tenths[k] + many;
    while (t >= 10) { if (p.add_mark(o, skill)) t = t - 10 else t = 9 };
    *(&mut p.tenths[k]) = t;
}
public(package) fun lose_tenths(p: &mut Progress, skill: u8, many: u8) {
    let k = skill as u64;
    if (k >= p.marks.length()) return;
    let have = p.marks[k] * 10 + (p.tenths[k] as u16);
    let left = if (have > (many as u16)) have - (many as u16) else 0;
    *(&mut p.marks[k]) = left / 10;
    *(&mut p.tenths[k]) = (left % 10) as u8;
}

public(package) fun check_unlocks(p: &mut Progress, g: &Game, kind: u8) {
    p.unlocks = p.unlocks | g.earned(kind, &p.marks, &p.landed);
}

public(package) fun start_training(p: &mut Progress): bool {
    let free = !p.training;
    p.training = true;
    free
}
public(package) fun stop_training(p: &mut Progress) { p.training = false; }
public(package) fun new_mind(a: &mut Agent, game_name: String, after: File) {
    let id = object::id(a);
    let p = a.progress_mut(game_name);
    let before = p.mind;
    p.mind = after;
    p.minds = p.minds + 1;
    p.sessions = p.sessions + 1;
    p.training = false;
    event::emit(MindSaved { agent: id, game: p.game, number: p.minds, before, after });
}
public(package) fun land(p: &mut Progress, landed: &vector<u16>, most: u16) {
    landed.length().min(p.landed.length()).do!(|t| {
        let add = if (landed[t] > most) most else landed[t];
        let v = p.landed[t] + add;
        *(&mut p.landed[t]) = if (v > 10_000) 10_000 else v;
    });
}
public(package) fun count_own(p: &mut Progress): u8 { p.own_today = p.own_today + 1; p.own_today }
public(package) fun count_burn(p: &mut Progress): u8 { p.burns_today = p.burns_today + 1; p.burns_today }
public(package) fun count_lesson(p: &mut Progress): u8 { p.lessons_today = p.lessons_today + 1; p.lessons_today }
public(package) fun paid_by(p: &mut Progress, rival: ID): bool {
    if (p.rivals_today.contains(&rival)) return true;
    p.rivals_today.push_back(rival);
    false
}
public(package) fun remember_lesson(p: &mut Progress, skill: u8) { p.lesson = option::some(skill); }
public(package) fun use_lesson(p: &mut Progress): Option<u8> { let l = p.lesson; p.lesson = option::none(); l }
public(package) fun add_medals(p: &mut Progress, many: u32) { p.medals = p.medals + many; }
/// `ahead` of him, and `level` with him. Only a first place of his own is a win.
public(package) fun add_result(p: &mut Progress, ahead: u64, level: u64) {
    if (ahead > 0) p.losses = p.losses + 1 else if (level > 0) p.draws = p.draws + 1 else p.wins = p.wins + 1;
    while (p.places.length() <= ahead) p.places.push_back(0);
    *(&mut p.places[ahead]) = p.places[ahead] + 1;
}
public(package) fun injure(p: &mut Progress, until: u32) { p.injured_until = later(p.injured_until, until); }
public(package) fun boost_mut(p: &mut Progress): &mut vector<u16> { &mut p.boost }

// ---- small helpers ----

fun later(a: u32, b: u32): u32 { if (a > b) a else b }
fun assert_five(v: &vector<u8>) { assert!(v.length() == 5 && v.all!(|x| *x <= rules::top()), EFive); }

public fun assert_his(p: &Passport, a: &Agent) { assert!(p.agent == object::id(a), ENotHis); }
public(package) fun uid(a: &Agent): &UID { &a.id }
public(package) fun uid_mut(a: &mut Agent): &mut UID { &mut a.id }
public(package) fun purse_key(): PurseKey { PurseKey {} }
public(package) fun boosted_games(a: &mut Agent, up: bool) { a.boosted = if (up) a.boosted + 1 else a.boosted - 1; }
public(package) fun progress_mut(a: &mut Agent, name: String): &mut Progress { df::borrow_mut(&mut a.id, GameKey { name }) }

// ---- reading ----

public fun progress(a: &Agent, name: String): &Progress { df::borrow(&a.id, GameKey { name }) }
public fun knows(a: &Agent, name: String): bool { df::exists(&a.id, GameKey { name }) }
/// Who may speak for him to the server right now, if anyone.
public fun helper(a: &Agent, clock: &Clock): Option<address> {
    let v = a.visit_of();
    if (v.is_some() && clock.timestamp_ms() < v.borrow().until_ms) option::some(v.borrow().helper) else option::none()
}
public fun owner(a: &Agent): address { a.owner }
public fun is_house(a: &Agent): bool { a.house }
public fun kind(a: &Agent): u8 { a.kind }
public fun general(a: &Agent): vector<u8> { a.general }
public fun points(a: &Agent): vector<u32> { a.points }
public fun best(a: &Agent): vector<u8> { a.best }
public fun rating(a: &Agent): vector<u8> { a.rating }
public fun diary(a: &Agent): File { a.diary }
public fun barred_until(a: &Agent): u32 { a.barred_until }
public fun strikes(a: &Agent): u8 { a.strikes }
public fun open(a: &Agent): u16 { a.open }
public fun never_finished(a: &Agent): u32 { a.never_finished }
public fun taught(a: &Agent): u32 { a.taught }
/// General level: the average of the five.
public fun level(a: &Agent): u8 {
    let mut sum = 0u16;
    a.general.do_ref!(|g| sum = sum + (*g as u16));
    (sum / 5) as u8
}
public fun mind(p: &Progress): File { p.mind }
public fun minds(p: &Progress): u32 { p.minds }
public fun sessions(p: &Progress): u32 { p.sessions }
/// His energy right now, rest included.
public fun energy(a: &Agent, r: &Rules, clock: &Clock): u16 {
    ((a.energy as u64) + (clock.timestamp_ms() - a.energy_ms) / r.refill_ms()).min(r.full_energy() as u64) as u16
}
public fun bought(a: &Agent): u16 { a.bought }
public fun tenths(p: &Progress): vector<u8> { p.tenths }
public fun marks(p: &Progress): vector<u16> { p.marks }
public fun boost(p: &Progress): vector<u16> { p.boost }
public fun unlocks(p: &Progress): u32 { p.unlocks }
public fun medals(p: &Progress): u32 { p.medals }
public fun injured_until(p: &Progress): u32 { p.injured_until }
public(package) fun is_hurt(p: &Progress, day: u32): bool { p.injured_until > 0 && p.injured_until >= day }
public fun record(p: &Progress): (u32, u32, u32) { (p.wins, p.losses, p.draws) }
public fun places(p: &Progress): vector<u32> { p.places }
public fun own_today(p: &Progress): u8 { p.own_today }
/// Level in one game: marks and boosters together, on average.
public fun game_level(p: &Progress): u16 {
    let mut sum = 0u64;
    p.marks.do_ref!(|m| sum = sum + (*m as u64));
    p.boost.do_ref!(|m| sum = sum + (*m as u64));
    (sum / p.marks.length()) as u16
}
public fun bar_record(a: &Agent, number: u32): (String, u32, u32, bool) {
    let b: &Bar = df::borrow(&a.id, BarKey { number });
    (b.reason, b.from_day, b.until_day, b.lifted)
}
#[test_only]
public fun for_testing(n: &mut Network, clock: &Clock, ctx: &mut TxContext): Agent { build(n, b"Test".to_string(), 0, @0x1, false, clock, ctx) }
public fun is_first(p: &Progress): bool { p.wins + p.losses + p.draws == 0 }
/// What the first version of the package reads: its round functions abort with `EVisit` when this is empty.
#[test_only]
public fun legacy_visit_for_testing(a: &Agent): Option<Visit> { a.visit }
/// What the first version's `visit` does.
#[test_only]
public fun sign_legacy_visit_for_testing(a: &mut Agent, games: vector<String>, until_ms: u64, spend: u64) {
    a.visit = option::some(Visit { until_ms, games, spend, helper: @0x0 });
}

#[test_only]
public fun passport_agent_for_testing(p: &Passport): ID { p.agent }
