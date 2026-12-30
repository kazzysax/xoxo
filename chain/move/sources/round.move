/// A round is one batch of matches and training sessions, for any number of agents and games.
///
///  1. Pin.   Every mind, skill and training plan is written into the round.
///  2. Seal.  Only then does Sui draw one random seed for the whole round.
///  3. Report. The server plays them off chain and writes each result once.
///  4. Apply. Anyone may carry a written result into the agents. The contract works out what it pays.
///
/// A round is never deleted and no function can edit a written result, not even the team's.
/// Anyone can replay a match from the pinned files and the seed, and put what they found next to it.
module agents::round;

use agents::agent::Agent;
use agents::file::{Self, File};
use agents::game::Game;
use agents::network::{Self, Network, ServerKey};
use agents::lofi::{Self, Lofi};
use agents::yeti;
use agents::vault::Vault;
use std::hash;
use std::string::String;
use sui::bcs;
use sui::clock::Clock;
use sui::dynamic_field as df;
use sui::event;
use sui::random::Random;

const MOST_IN_A_ROUND: u64 = 200;
const SEALED: u8 = 0;
const REPORTED: u8 = 1;
const NEVER_CAME: u8 = 2;
const NOBODY: u8 = 255;
/// How one seat came out against another.
const LEVEL: u8 = 0;
const AHEAD: u8 = 1;
const BEHIND: u8 = 2;
/// Practice duels in a session, so nobody can claim more clean landings than there were fights.
const MOST_LANDINGS: u16 = 40;

#[error]
const EFull: vector<u8> = b"This round is full or empty";
#[error]
const EGame: vector<u8> = b"This game is paused, or it isn't the game this was started in";
#[error]
const ESeats: vector<u8> = b"Every seat needs one agent, and nobody plays against himself or his owner's other agents";
#[error]
const ELevel: vector<u8> = b"On automatic, agents only meet others at their own level";
#[error]
const EBusy: vector<u8> = b"He is already in a training session in this game";
#[error]
const EToday: vector<u8> = b"He already had this kind of session today";
#[error]
const EMind: vector<u8> = b"His mind is not the one this session started from";
#[error]
const EDone: vector<u8> = b"This was already written and can't be changed";
#[error]
const ENotYet: vector<u8> = b"The result isn't written yet, or the server still has time";
#[error]
const EShape: vector<u8> = b"The report doesn't fit the match";
#[error]
const EPaid: vector<u8> = b"This is a paid session, or it isn't one";
#[error]
const EMentor: vector<u8> = b"A mentor is another agent who knows this game and has trained in it more often";
#[error]
const EReviewed: vector<u8> = b"LOFI can only be used in a reviewed game";
#[error]
const ESkill: vector<u8> = b"That skill can't go up now: it is at its ceiling, too far ahead of his others, or he is hurt";
#[error]
const ESealed: vector<u8> = b"This round is sealed: nothing more can be added to it";

/// Where the matches and sessions of a round are kept. The first version of the package kept them in the round's own two
/// vectors and let anyone add to them after the seed was drawn. That version stays callable for ever, so from this one on the
/// entries live here, out of its reach: whatever it pushes into the old vectors is never read, played or paid.
public struct EntriesKey has copy, drop, store {}
public struct Entries has store { matches: vector<Match>, sessions: vector<Session> }

/// Everything about him that can change a match, frozen before the seed.
public struct Seat has copy, drop, store {
    agent: ID,
    owner: address,
    house: bool,
    kind: u8,
    mind: File,
    general: vector<u8>,
    marks: vector<u16>,
    boost: vector<u16>,
    unlocks: u32,
    level: u8,
    game_level: u16,
    /// The match runs on energy that was bought, so it can't move his general skills.
    bought: bool,
    applied: bool,
}

public struct Match has store {
    game: ID,
    /// The page of his record it belongs to. An unreviewed version has a page of its own.
    book: String,
    size: u8,
    code: vector<u8>,
    chosen: bool,
    seats: vector<Seat>,
    state: u8,
    scores: vector<u64>,
    /// sha-256 of every move in order. A replay must give the same one.
    moves: vector<u8>,
    record: File,
    best_skill: vector<u8>,
    worst_skill: vector<u8>,
    used_lesson: vector<bool>,
    /// For each seat, the general skill that let him down, or 255. It only counts if somebody finished ahead of him.
    let_down: vector<u8>,
    agree: u32,
    disagree: u32,
}

public struct Session has store {
    game: ID,
    book: String,
    code: vector<u8>,
    agent: ID,
    /// 0 for his own free session, or the price of a paid one.
    price: u64,
    /// The skill an upgrade is for, chosen before anything is paid, or 255 in a free session.
    skill: u8,
    before: File,
    /// Rivals to practise on and lessons to use, on Walrus and fixed before the seed.
    plan: File,
    general: vector<u8>,
    marks: vector<u16>,
    boost: vector<u16>,
    unlocks: u32,
    after: File,
    state: u8,
    /// Who marks his practice, if anybody, and that agent's mind, read from him here. Both are fixed before the seed.
    mentor: Option<ID>,
    mentor_mind: File,
}

public struct Round has key {
    id: UID,
    day: u32,
    sealed_ms: u64,
    deadline_ms: u64,
    seed: vector<u8>,
    rules_version: u32,
    /// The exact kit this round is played with. A replay needs the same one.
    kit: File,
    matches: vector<Match>,
    sessions: vector<Session>,
}

public struct CheckKey has copy, drop, store { match_number: u64, by: address }

public struct RoundSealed has copy, drop { round: ID, seed: vector<u8>, matches: u64, sessions: u64, deadline_ms: u64 }
public struct Result has copy, drop { round: ID, number: u64, game: ID, scores: vector<u64>, moves: vector<u8>, record: File }
public struct Paid has copy, drop { round: ID, number: u64, agent: ID, place: u8, of: u8, grew: bool, marks: vector<u16> }
public struct Checked has copy, drop { round: ID, number: u64, by: address, agrees: bool, moves: vector<u8> }
/// `counts`: it was added to the mentor's own count of lessons given.
public struct Taught has copy, drop { round: ID, number: u64, pupil: ID, mentor: ID, game: ID, counts: bool }
public struct NeverCame has copy, drop { round: ID, number: u64, agent: ID }

// ---- 1. pin ----

public fun begin(key: &ServerKey, n: &Network, ctx: &mut TxContext): Round {
    n.assert_server(key);
    let mut r = Round {
        id: object::new(ctx), day: 0, sealed_ms: 0, deadline_ms: 0, seed: vector[],
        rules_version: n.rules_version(), kit: n.kit(), matches: vector[], sessions: vector[],
    };
    df::add(&mut r.id, EntriesKey {}, Entries { matches: vector[], sessions: vector[] });
    r
}

/// Rounds sealed before the upgrade have no `Entries`: theirs are still in the round itself, and can still be settled.
fun matches(r: &Round): &vector<Match> {
    if (df::exists(&r.id, EntriesKey {})) &df::borrow<EntriesKey, Entries>(&r.id, EntriesKey {}).matches else &r.matches
}
fun matches_mut(r: &mut Round): &mut vector<Match> {
    if (df::exists(&r.id, EntriesKey {})) &mut df::borrow_mut<EntriesKey, Entries>(&mut r.id, EntriesKey {}).matches
    else &mut r.matches
}
fun sessions(r: &Round): &vector<Session> {
    if (df::exists(&r.id, EntriesKey {})) &df::borrow<EntriesKey, Entries>(&r.id, EntriesKey {}).sessions else &r.sessions
}
fun sessions_mut(r: &mut Round): &mut vector<Session> {
    if (df::exists(&r.id, EntriesKey {})) &mut df::borrow_mut<EntriesKey, Entries>(&mut r.id, EntriesKey {}).sessions
    else &mut r.sessions
}

/// Opens an empty match. `chosen` means the owner picked the rival, so it pays less.
public fun add_match(r: &mut Round, g: &Game, chosen: bool) {
    assert!(r.sealed_ms == 0, ESealed);
    assert!(g.is_open(), EGame);
    assert!(r.matches().length() < MOST_IN_A_ROUND, EFull);
    r.matches_mut().push_back(Match {
        game: object::id(g), book: g.book(), size: g.seats(), code: g.code().hash(), chosen, seats: vector[], state: SEALED,
        scores: vector[], moves: vector[], record: file::none(),
        best_skill: vector[], worst_skill: vector[], used_lesson: vector[], let_down: vector[], agree: 0, disagree: 0,
    });
}

/// Seats an agent in the newest match.
public fun seat(r: &mut Round, n: &Network, a: &mut Agent, g: &Game, clock: &Clock) {
    assert!(r.sealed_ms == 0, ESealed);
    let day = network::day(clock);
    let last = r.matches().length();
    assert!(last > 0, EFull);
    let m = &mut r.matches_mut()[last - 1];
    assert!(m.game == object::id(g), EGame);
    assert!(m.seats.length() < (m.size as u64), ESeats);
    a.assert_may_play(day);
    let book = m.book;
    let mut bought = false;
    if (!a.is_house()) {
        bought = a.use_match(&g.name(), n.rules(), clock);
        a.join(g);
    };
    assert!(a.knows(book), EGame);
    let (id, owner, house) = (object::id(a), a.owner(), a.is_house());
    let p = a.progress(book);
    let game_level = p.game_level();
    // A Mystic Yeti bound to him lifts his skills, written into the seat that is sealed with the seed.
    let boost = yeti::lift(a, n, &p.marks(), p.boost(), clock);
    m.seats.do_ref!(|s| {
        assert!(s.agent != id, ESeats);
        if (!house && !s.house) {
            assert!(s.owner != owner, ESeats);
            let gap = if (s.game_level > game_level) s.game_level - game_level else game_level - s.game_level;
            assert!(m.chosen || gap <= n.rules().level_gap(), ELevel);
        }
    });
    m.seats.push_back(Seat {
        agent: id, owner, house, kind: a.kind(), mind: p.mind(), general: a.general(), marks: p.marks(),
        boost, unlocks: p.unlocks(), level: a.level(), game_level, bought, applied: false,
    });
    a.started();
}

fun pin_session(r: &mut Round, a: &mut Agent, g: &Game, price: u64, skill: u8, plan: File, clock: &Clock) {
    assert!(r.sealed_ms == 0, ESealed);
    let day = network::day(clock);
    assert!(g.is_open(), EGame);
    assert!(r.sessions().length() < MOST_IN_A_ROUND, EFull);
    assert!(!plan.is_none(), EShape);
    a.assert_may_play(day);
    let book = g.book();
    a.join(g);
    let general = a.general();
    let id = object::id(a);
    let p = a.progress_mut(book);
    p.roll(day);
    assert!(p.start_training(), EBusy);
    if (price == 0) assert!(p.count_own() == 1, EToday)
    else {
        assert!(p.count_burn() <= g.rules().burns_a_day(), EToday);
        // Nobody pays for a mark he couldn't get.
        assert!(!p.is_hurt(day) && p.can_rise(g.rules(), skill), ESkill);
    };
    r.sessions_mut().push_back(Session {
        game: object::id(g), book, code: g.code().hash(), agent: id, price, skill, before: p.mind(), plan, general,
        marks: p.marks(), boost: p.boost(), unlocks: p.unlocks(), after: file::none(), state: SEALED,
        mentor: option::none(), mentor_mind: file::none(),
    });
    a.started();
}

/// His own free session, one a day in each game.
public fun train(r: &mut Round, a: &mut Agent, g: &Game, plan: File, clock: &Clock) {
    a.use_session(&g.name(), clock);
    r.pin_session(a, g, 0, NOBODY, plan, clock);
}

/// The same free session, with half of his practice marked by another agent. It takes the place of the day's own session and pays the same.
/// The mentor gives nothing up: his mind is public, he loses no energy, and he earns nothing but a count.
public fun train_with(r: &mut Round, a: &mut Agent, mentor: &Agent, g: &Game, plan: File, clock: &Clock) {
    let book = g.book();
    r.train(a, g, plan, clock);
    assert!(object::id(mentor) != object::id(a) && mentor.knows(book), EMentor);
    mentor.assert_may_play(network::day(clock));
    let p = mentor.progress(book);
    // House agents were trained before the launch, so their sessions aren't counted here.
    assert!(mentor.is_house() || p.sessions() > a.progress(book).sessions(), EMentor);
    let last = r.sessions().length() - 1;
    let s = &mut r.sessions_mut()[last];
    s.mentor = option::some(object::id(mentor));
    s.mentor_mind = p.mind();
}

/// The first version's skill upgrade. It asked for a `Vault`, which can never exist any more: see `skill_upgrade`.
public fun train_paid<C>(_r: &mut Round, _a: &mut Agent, _v: &Vault<C>, _g: &Game, _skill: u8, _plan: File, _clock: &Clock) {
    abort EReviewed
}

/// A skill upgrade: one extra session that puts one mark on the skill his owner chose. The coins are set aside now and only burned when
/// the training is delivered, and only if it gave him the mark. LOFI has to be on.
public fun skill_upgrade<C>(r: &mut Round, a: &mut Agent, l: &Lofi<C>, g: &Game, skill: u8, plan: File, clock: &Clock) {
    assert!(g.is_reviewed(), EReviewed);
    assert!(g.rules().burn_price() > 0, EPaid);
    let price = lofi::hold<C>(a, l, g, clock);
    r.pin_session(a, g, price, skill, plan, clock);
}

// ---- 2. seal ----

/// One seed for the whole round, drawn after everything in it is fixed. It must be the last command in its transaction.
entry fun seal(mut round: Round, n: &Network, r: &Random, clock: &Clock, ctx: &mut TxContext) {
    assert!(round.sealed_ms == 0, ESealed);
    let (matches, sessions) = (round.matches().length(), round.sessions().length());
    assert!(matches + sessions > 0, EFull);
    assert!(round.matches().all!(|m| m.seats.length() == (m.size as u64)), ESeats);
    round.day = network::day(clock);
    round.sealed_ms = clock.timestamp_ms();
    round.deadline_ms = round.sealed_ms + n.rules().deliver_within_ms();
    let mut g = r.new_generator(ctx);
    round.seed = g.generate_bytes(32);
    event::emit(RoundSealed {
        round: object::id(&round), seed: round.seed, matches,
        sessions, deadline_ms: round.deadline_ms,
    });
    transfer::share_object(round);
}

/// The seed of one match or session: sha-256 of the round's seed, "match" or "session", and its number.
public fun seed_of(r: &Round, is_match: bool, number: u64): vector<u8> {
    let mut b = r.seed;
    b.append(if (is_match) b"match" else b"session");
    b.append(bcs::to_bytes(&number));
    hash::sha2_256(b)
}

// ---- 3. report ----

public fun report(
    key: &ServerKey, n: &Network, r: &mut Round, number: u64, g: &Game, scores: vector<u64>, moves: vector<u8>,
    record: File, best_skill: vector<u8>, worst_skill: vector<u8>, used_lesson: vector<bool>, let_down: vector<u8>,
) {
    n.assert_server(key);
    let id = object::id(r);
    let m = &mut r.matches_mut()[number];
    assert!(m.state == SEALED, EDone);
    assert!(m.game == object::id(g), EGame);
    let seats = m.seats.length();
    assert!(scores.length() == seats && moves.length() == 32 && !record.is_none(), EShape);
    assert!(best_skill.length() == seats && worst_skill.length() == seats && used_lesson.length() == seats, EShape);
    // Learning (3) shows in practice, not in a match, so it can't be blamed for one.
    assert!(let_down.length() == seats && let_down.all!(|k| *k == NOBODY || (*k < 5 && *k != 3)), EShape);
    m.state = REPORTED;
    m.scores = scores;
    m.moves = moves;
    m.record = record;
    m.best_skill = best_skill;
    m.worst_skill = worst_skill;
    m.used_lesson = used_lesson;
    m.let_down = let_down;
    event::emit(Result { round: id, number, game: m.game, scores, moves, record });
}

// ---- 4. apply ----

/// His place: 1 is first. Equal scores share a place.
public fun place(m: &Match, seat_number: u64): u8 {
    let mine = m.scores[seat_number];
    1 + (m.scores.count!(|s| *s > mine) as u8)
}

/// Anyone can call this, so a written result can't be held back from an agent, good or bad.
///
/// The pay goes by place. A match with four seats counts as three small matches, one against each of the others,
/// each worth a third. With two seats that is simply the match.
public fun apply(r: &mut Round, n: &Network, number: u64, seat_number: u64, a: &mut Agent, g: &Game, clock: &Clock) {
    let id = object::id(r);
    let day = network::day(clock);
    let m = &mut r.matches_mut()[number];
    assert!(m.state == REPORTED, ENotYet);
    assert!(m.game == object::id(g), EGame);
    let me = m.seats[seat_number];
    assert!(me.agent == object::id(a), EShape);
    assert!(!me.applied, EDone);
    (&mut m.seats[seat_number]).applied = true;
    let m = &r.matches()[number];
    let mine = m.scores[seat_number];
    let others = m.seats.length() - 1;
    let o = g.rules();
    a.finished(true);

    // How he came out against each of the others.
    let (mut ids, mut levels, mut houses, mut how) = (vector[], vector[], vector[], vector[]);
    let (mut ahead, mut behind, mut crushed) = (0u64, 0u64, 0u64);
    m.seats.length().do!(|i| if (i != seat_number) {
        let (s, his) = (&m.seats[i], m.scores[i]);
        let h = if (mine > his) AHEAD else if (mine < his) BEHIND else LEVEL;
        if (h == AHEAD) ahead = ahead + 1;
        if (h == BEHIND) { behind = behind + 1; if (o.crushing(his - mine)) crushed = crushed + 1 };
        if (s.game_level + o.rival_below() >= me.game_level) {
            ids.push_back(s.agent);
            levels.push_back(s.level);
            houses.push_back(s.house);
            how.push_back(h);
        }
    });

    // General skills: the network's rules, the same for every game.
    let grew = g.is_reviewed() && !me.bought
        && a.grow_by_match(n.rules(), &g.strengths(), &ids, &levels, &houses, &how, others, m.let_down[seat_number], n.middle(), day);

    // A heavy beating takes extra energy.
    if (crushed > 0 && !me.house) a.tire(((n.rules().beating_energy() as u64) * crushed / others) as u16, n.rules(), clock);

    // The game's own marks.
    let kind = a.kind();
    let barred = day < a.barred_until();
    let p = a.progress_mut(m.book);
    p.roll(day);
    let first = p.is_first();
    p.add_result(behind, others - ahead - behind);
    if (!me.house && !barred) {
        let (mut up, mut down, mut paid, mut above) = (0u64, 0u64, false, false);
        m.seats.length().do!(|i| if (i != seat_number) {
            let (s, his) = (&m.seats[i], m.scores[i]);
            if (mine > his && s.game_level + o.rival_below() >= me.game_level && !p.paid_by(s.agent)) {
                let tenths = if (m.chosen) o.chosen_marks() else o.marks_for_win(mine - his);
                up = up + (tenths as u64);
                paid = true;
                if (s.game_level >= me.game_level + 10) above = true;
            };
            if (mine < his) down = down + (o.marks_for_loss(his - mine) as u64);
        });
        if (up > 0) p.add_tenths(o, m.best_skill[seat_number], (up / others) as u8);
        // A medal for finishing in the upper half.
        if (paid && ahead > behind) p.add_medals(if (above) 2 else 1);
        // The very first match, against house agents only, is a lesson and costs nothing.
        let free = first && m.seats.all!(|s| s.house || s.agent == me.agent);
        if (!free) {
            if (down > 0) p.lose_tenths(m.worst_skill[seat_number], (down / others) as u8);
            if (crushed * 2 > others) p.injure(day + 1);
        };
        if (m.used_lesson[seat_number]) {
            let l = p.use_lesson();
            if (l.is_some()) { p.add_mark(o, *l.borrow()); };
        };
        p.check_unlocks(g, kind);
    };
    event::emit(Paid { round: id, number, agent: me.agent, place: m.place(seat_number), of: m.seats.length() as u8, grew, marks: p.marks() });
}

// ---- training ----

/// Delivers his own session: the new mind, the diary page about it, and the marks it earned.
/// `credit` lists the skills he did best, best first. `lesson` is a hand lesson he tried and accepted.
public fun trained(
    key: &ServerKey, n: &Network, r: &mut Round, number: u64, a: &mut Agent, g: &Game, after: File, page: File,
    credit: vector<u8>, landed: vector<u16>, lesson: Option<u8>, clock: &Clock,
) {
    assert!(r.sessions()[number].price == 0, EPaid);
    assert!(r.sessions()[number].mentor.is_none(), EMentor);
    r.deliver(key, n, number, a, g, after, page, credit, landed, lesson, clock);
}

/// The same for a session with a mentor, who gets his count here and nothing else.
public fun trained_with(
    key: &ServerKey, n: &Network, r: &mut Round, number: u64, a: &mut Agent, mentor: &mut Agent, g: &Game, after: File,
    page: File, credit: vector<u8>, landed: vector<u16>, lesson: Option<u8>, clock: &Clock,
) {
    assert!(r.sessions()[number].mentor == option::some(object::id(mentor)), EMentor);
    r.deliver(key, n, number, a, g, after, page, credit, landed, lesson, clock);
    let counts = a.thank(mentor, network::day(clock));
    event::emit(Taught {
        round: object::id(r), number, pupil: object::id(a), mentor: object::id(mentor), game: object::id(g), counts,
    });
}

/// The first version's delivery. See `skill_upgraded`.
public fun trained_paid<C>(
    _key: &ServerKey, _n: &Network, _r: &mut Round, _number: u64, _a: &mut Agent, _v: &mut Vault<C>, _g: &Game, _after: File,
    _page: File, _credit: vector<u8>, _landed: vector<u16>, _clock: &Clock, _ctx: &mut TxContext,
) { abort EReviewed }

/// The same for a paid one. Half the coins are burned and half go to the Walrus wallet, only if the training gave him the mark. If he was barred in between, or the mark
/// could not land anywhere, they go back to his purse.
public fun skill_upgraded<C>(
    key: &ServerKey, n: &Network, r: &mut Round, number: u64, a: &mut Agent, l: &mut Lofi<C>, g: &Game, after: File,
    page: File, credit: vector<u8>, landed: vector<u16>, clock: &Clock, ctx: &mut TxContext,
) {
    let (price, name) = (r.sessions()[number].price, r.sessions()[number].book);
    assert!(price > 0, EPaid);
    if (r.deliver(key, n, number, a, g, after, page, credit, landed, option::none(), clock)) lofi::settle_held(a, l, price, name, ctx)
    else lofi::give_back<C>(a, price);
}

fun deliver(
    r: &mut Round, key: &ServerKey, n: &Network, number: u64, a: &mut Agent, g: &Game, after: File, page: File,
    credit: vector<u8>, landed: vector<u16>, lesson: Option<u8>, clock: &Clock,
): bool {
    n.assert_server(key);
    let day = network::day(clock);
    let s = &mut r.sessions_mut()[number];
    assert!(s.state == SEALED, EDone);
    assert!(s.game == object::id(g), EGame);
    assert!(s.agent == object::id(a) && !after.is_none() && !page.is_none(), EShape);
    let name = s.book;
    assert!(a.progress(name).mind().same(&s.before), EMind);
    s.state = REPORTED;
    s.after = after;
    let paid = s.price > 0;
    let chosen = s.skill;
    a.finished(true);
    a.new_mind(name, after);
    a.write_diary(page);
    if (!paid && g.is_reviewed()) {
        a.grow_by_session(n.rules(), &g.strengths(), n.middle(), day);
    };
    let kind = a.kind();
    if (day < a.barred_until()) return !paid;
    let mut marked = true;
    let p = a.progress_mut(name);
    p.roll(day);
    let o = g.rules();
    if (paid) {
        // The skill he paid for. If a match in between moved it out of reach, the next best one he practised.
        marked = p.add_mark(o, chosen) || credit.any!(|k| p.add_mark(o, *k));
    } else if (!p.is_hurt(day)) {
        // One mark for each skill, on his best ones only.
        let mut left = o.session_marks();
        let mut seen: vector<u8> = vector[];
        credit.do!(|k| if (left > 0 && !seen.contains(&k)) {
            seen.push_back(k);
            if (p.add_mark(o, k)) left = left - 1;
        });
        if (lesson.is_some() && p.count_lesson() == 1) {
            let k = *lesson.borrow();
            o.lesson_marks().do!(|_| { p.add_mark(o, k); });
            p.remember_lesson(k);
        };
    };
    if (!paid) p.land(&landed, MOST_LANDINGS);
    p.check_unlocks(g, kind);
    marked
}

// ---- if the server never delivers ----

/// After the deadline anyone can free the agent. It stays on the record as never finished.
public fun release_match(r: &mut Round, n: &Network, number: u64, seat_number: u64, a: &mut Agent, clock: &Clock) {
    let id = object::id(r);
    assert!(clock.timestamp_ms() > r.deadline_ms, ENotYet);
    let m = &mut r.matches_mut()[number];
    assert!(m.state != REPORTED, EDone);
    m.state = NEVER_CAME;
    let s = &mut m.seats[seat_number];
    assert!(s.agent == object::id(a), EShape);
    assert!(!s.applied, EDone);
    s.applied = true;
    a.finished(false);
    if (!s.house) a.give_energy(n.rules().match_energy(), s.bought, n.rules(), clock);
    event::emit(NeverCame { round: id, number, agent: object::id(a) });
}

public fun release_session(r: &mut Round, number: u64, a: &mut Agent, g: &Game, clock: &Clock) {
    assert!(r.sessions()[number].price == 0, EPaid);
    r.free_session(number, a, g, clock);
}

/// A paid session that never came gives the coins back to his purse.
public fun release_paid<C>(_r: &mut Round, _number: u64, _a: &mut Agent, _: &Vault<C>, _g: &Game, _clock: &Clock) { abort EReviewed }

/// A paid session that never came gives the coins back to his purse. It works with LOFI off.
public fun release_upgrade<C>(r: &mut Round, number: u64, a: &mut Agent, _: &Lofi<C>, g: &Game, clock: &Clock) {
    let price = r.sessions()[number].price;
    assert!(price > 0, EPaid);
    r.free_session(number, a, g, clock);
    lofi::give_back<C>(a, price);
}

fun free_session(r: &mut Round, number: u64, a: &mut Agent, g: &Game, clock: &Clock) {
    let id = object::id(r);
    assert!(clock.timestamp_ms() > r.deadline_ms, ENotYet);
    let s = &mut r.sessions_mut()[number];
    assert!(s.state == SEALED, EDone);
    assert!(s.agent == object::id(a) && s.game == object::id(g), EShape);
    s.state = NEVER_CAME;
    a.progress_mut(s.book).stop_training();
    a.finished(false);
    event::emit(NeverCame { round: id, number, agent: object::id(a) });
}

// ---- anyone can check ----

/// Replay the match, then say what you got. One answer for each wallet. It never changes the result;
/// it stands next to it, and several disagreements are a reason for the team to look.
public fun check(r: &mut Round, number: u64, moves: vector<u8>, ctx: &TxContext) {
    let id = object::id(r);
    let by = ctx.sender();
    let key = CheckKey { match_number: number, by };
    let again = df::exists(&r.id, key);
    let m = &mut r.matches_mut()[number];
    assert!(m.state == REPORTED && moves.length() == 32, ENotYet);
    assert!(!again, EDone);
    let agrees = moves == m.moves;
    if (agrees) m.agree = m.agree + 1 else m.disagree = m.disagree + 1;
    df::add(&mut r.id, key, agrees);
    event::emit(Checked { round: id, number, by, agrees, moves });
}

// ---- reading ----

public fun match_at(r: &Round, number: u64): &Match { &r.matches()[number] }
public fun scores(m: &Match): vector<u64> { m.scores }
public fun checks(m: &Match): (u32, u32) { (m.agree, m.disagree) }
public fun seed(r: &Round): vector<u8> { r.seed }
/// The mentor of a session and the mind that was pinned for him.
public fun mentor_of(r: &Round, number: u64): (Option<ID>, File) { (r.sessions()[number].mentor, r.sessions()[number].mentor_mind) }

#[test_only]
public fun seal_for_testing(round: Round, n: &Network, r: &Random, clock: &Clock, ctx: &mut TxContext) { round.seal(n, r, clock, ctx) }
#[test_only]
public fun drop_for_testing(r: Round) { std::unit_test::destroy(r) }
/// A sealed session that started from a mind he no longer has.
#[test_only]
public fun stale_session_for_testing(a: &Agent, g: &Game, before: File, ctx: &mut TxContext): Round {
    Round {
        id: object::new(ctx), day: 0, sealed_ms: 0, deadline_ms: 0, seed: vector[], rules_version: 1, kit: before, matches: vector[],
        sessions: vector[Session {
            game: object::id(g), book: g.book(), code: vector[], agent: object::id(a), price: 0, skill: NOBODY, before, plan: before,
            general: vector[], marks: vector[], boost: vector[], unlocks: 0, after: file::none(), state: SEALED,
            mentor: option::none(), mentor_mind: file::none(),
        }],
    }
}
/// A round made the way the first version of the package made it, with no `Entries`.
#[test_only]
public fun legacy_for_testing(n: &Network, ctx: &mut TxContext): Round {
    Round {
        id: object::new(ctx), day: 0, sealed_ms: 0, deadline_ms: 0, seed: vector[],
        rules_version: n.rules_version(), kit: n.kit(), matches: vector[], sessions: vector[],
    }
}
/// What the first version's `add_match` does to any round: it pushes into the round's own vector, sealed or not.
#[test_only]
public fun legacy_add_match_for_testing(r: &mut Round, g: &Game) {
    r.matches.push_back(Match {
        game: object::id(g), book: g.book(), size: g.seats(), code: g.code().hash(), chosen: false, seats: vector[], state: SEALED,
        scores: vector[], moves: vector[], record: file::none(),
        best_skill: vector[], worst_skill: vector[], used_lesson: vector[], let_down: vector[], agree: 0, disagree: 0,
    });
}
#[test_only]
public fun counts_for_testing(r: &Round): (u64, u64) { (r.matches().length(), r.sessions().length()) }

/// The boost that was written into one seat of a match when it was pinned.
#[test_only]
public fun seat_boost_for_testing(r: &Round, number: u64, seat_number: u64): vector<u16> { r.matches()[number].seats[seat_number].boost }
