/// Games that plug in. Adding one is free and open to anyone. Until the team has reviewed it,
/// a game can be played but changes no general skill and takes no LOFI.
/// One version of a game never changes: new code or new prices means a new version and a new review.
module agents::game;

use agents::file::File;
use agents::network::{Self, Network, TeamKey, Waiting};
use std::string::String;
use sui::clock::Clock;
use sui::event;

const NEW: u8 = 0;
const REVIEWED: u8 = 1;
const PAUSED: u8 = 2;
/// 1 LOFI. The network sets this price, so a skill costs the same to upgrade in every game.
const UPGRADE_PRICE: u64 = 1_000_000_000;

#[error]
const EName: vector<u8> = b"A name is 3 to 40 small letters, digits or hyphens";
#[error]
const ETaken: vector<u8> = b"That name belongs to another builder, or that version is already listed";
#[error]
const EShape: vector<u8> = b"Something is missing: code, 3D scene, seats, skills or newborn minds";
#[error]
const ENumbers: vector<u8> = b"A number in the game's own rules is out of range";
#[error]
const EStrength: vector<u8> = b"Strengths are five numbers from 0 to 5, never above what the test gave";
#[error]
const EReason: vector<u8> = b"Say why, in at least ten characters";
#[error]
const EReviewed: vector<u8> = b"This game already had its first review. Publish a change instead";
#[error]
const ENothingPending: vector<u8> = b"No change is waiting";

/// The game's own marks, set by its builder. All prices are in the network's coin and nothing else.
public struct Own has copy, drop, store {
    ceiling: u16,
    lead: u16,
    session_marks: u8,
    lesson_marks: u8,
    burn_marks: u8,
    burns_a_day: u8,
    burn_price: u64,
    /// Tenths of a mark for a close, clear and crushing win, and the margins where clear and crushing begin.
    win_marks: vector<u8>,
    margins: vector<u64>,
    /// Tenths of a mark for beating a rival the owner picked himself.
    chosen_marks: u8,
    rival_below: u16,
    /// Tenths of a mark a loss takes, and a crushing one.
    loss_marks: u8,
    crushed_marks: u8,
    boost_price: u64,
    boost_most: u16,
    boost_each: u16,
    boost_wait_ms: u64,
    /// Unlocks, like combos: marks needed in both skills, then clean landings in training.
    unlock_marks: vector<u16>,
    unlock_landed: vector<u16>,
    /// Two skills for every kind and tier, in order: kind 0 tier 0, kind 0 tier 1, ...
    unlock_skills: vector<u8>,
}

public struct Game has key {
    id: UID,
    name: String,
    version: String,
    builder: address,
    seats: u8,
    /// The rules file everybody replays, and the 3D scene. Both live on Walrus.
    code: File,
    stage: File,
    skills: vector<String>,
    /// The mind every new agent of a kind starts with, so nobody can bring in a mind of their own.
    newborns: vector<File>,
    own: Own,
    state: u8,
    tested: vector<u8>,
    strengths: vector<u8>,
    /// The review itself, so anyone can run the test again.
    review: Option<File>,
    note: String,
    waiting: Option<Waiting<vector<u8>>>,
}

public struct GameAdded has copy, drop { game: ID, name: String, version: String, builder: address }
public struct GameReviewed has copy, drop { game: ID, strengths: vector<u8>, tested: vector<u8>, note: String }
public struct ReviewChangePublished has copy, drop { game: ID, strengths: vector<u8>, counts_from_ms: u64, note: String }
public struct GamePaused has copy, drop { game: ID, paused: bool, reason: String }

public fun own(
    ceiling: u16, lead: u16, session_marks: u8, lesson_marks: u8,
    burn_marks: u8, burns_a_day: u8, burn_price: u64,
    win_marks: vector<u8>, margins: vector<u64>,
    chosen_marks: u8, rival_below: u16, loss_marks: u8, crushed_marks: u8,
    boost_price: u64, boost_most: u16, boost_each: u16, boost_wait_ms: u64,
    unlock_marks: vector<u16>, unlock_landed: vector<u16>, unlock_skills: vector<u8>,
): Own {
    assert!(ceiling >= 1 && ceiling <= 100 && lead >= 1, ENumbers);
    assert!(session_marks <= 10 && lesson_marks <= 3 && burn_marks <= 3 && burns_a_day <= 5, ENumbers);
    assert!(win_marks.length() == 3 && margins.length() == 2 && margins[0] <= margins[1], ENumbers);
    assert!(win_marks.all!(|m| *m <= 30) && chosen_marks <= 30 && loss_marks <= 30 && crushed_marks <= 50, ENumbers);
    assert!(boost_each <= boost_most && boost_most <= 1000 && boost_wait_ms <= 30 * 86_400_000, ENumbers);
    // Trained marks and boosters together can't pass 100 in one skill.
    assert!(ceiling + boost_each <= 100, ENumbers);
    // A skill upgrade is one mark for 1 LOFI in every game, and a booster can't be free by mistake.
    assert!(burns_a_day == 0 || (burn_price == UPGRADE_PRICE && burn_marks == 1), ENumbers);
    assert!(boost_most == 0 || boost_price > 0, ENumbers);
    assert!(unlock_marks.length() == unlock_landed.length() && unlock_marks.length() <= 32, ENumbers);
    Own {
        ceiling, lead, session_marks, lesson_marks, burn_marks, burns_a_day, burn_price, win_marks,
        margins, chosen_marks, rival_below, loss_marks, crushed_marks,
        boost_price, boost_most, boost_each, boost_wait_ms, unlock_marks, unlock_landed, unlock_skills,
    }
}

/// Anyone, for free. The code, the 3D scene and the newborn minds must already be on Walrus.
/// Finish with `list` in the same signature.
public fun add(
    n: &mut Network, name: String, version: String, seats: u8, code: File, stage: File,
    skills: vector<String>, newborns: vector<File>, own: Own, ctx: &mut TxContext,
): Game {
    assert!(good_name(&name), EName);
    let v = version.length();
    assert!(v >= 1 && v <= 20, EName);
    let me = ctx.sender();
    let names = network::names(n);
    if (names.contains(name)) assert!(names[name] == me, ETaken) else names.add(name, me);
    let mut key = name;
    key.append(b"@".to_string());
    key.append(version);
    assert!(!network::is_listed(n, key), ETaken);
    assert!(seats >= 2 && seats <= 8 && !code.is_none() && !stage.is_none(), EShape);
    assert!(skills.length() >= 1 && skills.length() <= 12, EShape);
    assert!(newborns.length() >= 1 && newborns.length() <= 64, EShape);
    let tiers = own.unlock_marks.length();
    if (tiers > 0) assert!(own.unlock_skills.length() == newborns.length() * tiers * 2, EShape);
    let many = skills.length();
    assert!(own.unlock_skills.all!(|s| (*s as u64) < many), EShape);
    let game = Game {
        id: object::new(ctx), name, version, builder: me, seats, code, stage, skills, newborns, own,
        state: NEW, tested: vector[0, 0, 0, 0, 0], strengths: vector[0, 0, 0, 0, 0],
        review: option::none(), note: b"".to_string(), waiting: option::none(),
    };
    let id = object::id(&game);
    network::list(n, key, id);
    event::emit(GameAdded { game: id, name, version, builder: me });
    game
}

public fun list(g: Game) { transfer::share_object(g) }

// ---- the team's review ----

fun check_strengths(tested: &vector<u8>, strengths: &vector<u8>) {
    assert!(tested.length() == 5 && strengths.length() == 5, EStrength);
    5u64.do!(|k| assert!(tested[k] <= 5 && strengths[k] <= tested[k], EStrength));
}

/// The first review counts at once: it takes nothing away from anybody.
public fun review(_: &TeamKey, g: &mut Game, tested: vector<u8>, strengths: vector<u8>, report: File, note: String) {
    assert!(g.review.is_none(), EReviewed);
    assert!(note.length() >= 10, EReason);
    check_strengths(&tested, &strengths);
    g.tested = tested;
    g.strengths = strengths;
    g.review = option::some(report);
    g.note = note;
    if (g.state == NEW) g.state = REVIEWED;
    event::emit(GameReviewed { game: object::id(g), strengths, tested, note });
}

/// Later changes are published a day ahead, like every other rule.
public fun propose_strengths(_: &TeamKey, g: &mut Game, strengths: vector<u8>, note: String, clock: &Clock) {
    assert!(note.length() >= 10, EReason);
    check_strengths(&g.tested, &strengths);
    let w = network::waiting(strengths, clock);
    event::emit(ReviewChangePublished { game: object::id(g), strengths, counts_from_ms: w.counts_from(), note });
    g.note = note;
    g.waiting = option::some(w);
}

public fun adopt_strengths(g: &mut Game, clock: &Clock) {
    assert!(g.waiting.is_some(), ENothingPending);
    g.strengths = g.waiting.extract().open_waiting(clock);
    event::emit(GameReviewed { game: object::id(g), strengths: g.strengths, tested: g.tested, note: g.note });
}

/// A broken game is stopped at once. Nobody loses marks, and boosters can still be taken back.
public fun pause(_: &TeamKey, g: &mut Game, paused: bool, reason: String) {
    assert!(reason.length() >= 10, EReason);
    g.state = if (paused) PAUSED else if (g.review.is_some()) REVIEWED else NEW;
    g.note = reason;
    event::emit(GamePaused { game: object::id(g), paused, reason });
}

fun good_name(s: &String): bool {
    let b = s.as_bytes();
    let l = b.length();
    l >= 3 && l <= 40 && b.all!(|c| (*c >= 97 && *c <= 122) || (*c >= 48 && *c <= 57) || *c == 45)
}

// ---- reading ----

public fun name(g: &Game): String { g.name }
/// Where an agent's record in this game is kept. Reviewed versions share one page, named after the game.
/// An unreviewed version gets a page of its own, so nothing earned there leaks into the real one.
public fun book(g: &Game): String {
    if (g.review.is_some()) return g.name;
    let mut b = g.name;
    b.append(b"@".to_string());
    b.append(g.version);
    b
}
public fun version(g: &Game): String { g.version }
public fun builder(g: &Game): address { g.builder }
public fun seats(g: &Game): u8 { g.seats }
public fun code(g: &Game): File { g.code }
public fun stage(g: &Game): File { g.stage }
public fun strengths(g: &Game): vector<u8> { g.strengths }
public fun is_open(g: &Game): bool { g.state != PAUSED }
public fun is_reviewed(g: &Game): bool { g.state == REVIEWED }
public fun skill_count(g: &Game): u64 { g.skills.length() }
public fun newborn(g: &Game, kind: u8): File { g.newborns[(kind as u64) % g.newborns.length()] }
public fun rules(g: &Game): &Own { &g.own }

public(package) fun ceiling(o: &Own): u16 { o.ceiling }
public(package) fun lead(o: &Own): u16 { o.lead }
public(package) fun session_marks(o: &Own): u8 { o.session_marks }
public(package) fun lesson_marks(o: &Own): u8 { o.lesson_marks }
public(package) fun burns_a_day(o: &Own): u8 { o.burns_a_day }
public(package) fun burn_price(o: &Own): u64 { o.burn_price }
public(package) fun chosen_marks(o: &Own): u8 { o.chosen_marks }
public(package) fun rival_below(o: &Own): u16 { o.rival_below }
public(package) fun boost_price(o: &Own): u64 { o.boost_price }
public(package) fun boost_most(o: &Own): u16 { o.boost_most }
public(package) fun boost_each(o: &Own): u16 { o.boost_each }
public(package) fun boost_wait_ms(o: &Own): u64 { o.boost_wait_ms }
public(package) fun crushing(o: &Own, margin: u64): bool { margin >= o.margins[1] }
public(package) fun marks_for_win(o: &Own, margin: u64): u8 {
    if (margin >= o.margins[1]) o.win_marks[2] else if (margin >= o.margins[0]) o.win_marks[1] else o.win_marks[0]
}
public(package) fun marks_for_loss(o: &Own, margin: u64): u8 {
    if (o.crushing(margin)) o.crushed_marks else o.loss_marks
}
/// Which unlocks this agent has earned, given his marks and clean landings. Boosters never count.
public(package) fun earned(g: &Game, kind: u8, marks: &vector<u16>, landed: &vector<u16>): u32 {
    let o = &g.own;
    let tiers = o.unlock_marks.length();
    let from = ((kind as u64) % g.newborns.length()) * tiers * 2;
    let mut bits = 0u32;
    tiers.do!(|t| {
        let a = o.unlock_skills[from + t * 2] as u64;
        let b = o.unlock_skills[from + t * 2 + 1] as u64;
        let need = o.unlock_marks[t];
        if (marks[a] >= need && marks[b] >= need && landed[t] >= o.unlock_landed[t]) bits = bits | (1 << (t as u8));
    });
    bits
}
public(package) fun tiers(o: &Own): u64 { o.unlock_marks.length() }
