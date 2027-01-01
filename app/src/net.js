// Practice mode: the network, run in this browser. The fights, the training and the lessons are the real kit and the real
// Scarblade from chain/. What they pay is the contract's own rules (chain/move: agent, round, rules, vault), written again here.
// Nothing here is on Sui or Walrus. When the network is launched, this file is what the chain client replaces.
import '../../chain/browser/crypto.mjs';
import * as kit from '../../chain/kit/play.mjs';
import { PARTS } from '../../chain/kit/rating.mjs';
import { run, Mind } from '../../chain/kit/brain.mjs';
import { combosFor, COMBOS } from '../../chain/kit/sword/combos.mjs';
import { game as G, listing } from '../gen/scarblade.mjs';
import { game as W, hashes } from '../gen/wall.mjs';
import { fair } from '../gen/fair.mjs';
import { highlight } from './highlight.js';

export { kit, G };
const SCAR = G;
/** The two games, each with the fingerprint of its file: private matches are only played with the very code Sui has listed. */
export const OWN_CODE = { [hashes.scar]: G, [hashes.wall]: W };
for (const [hash, make] of Object.entries(fair)) { let game; Object.defineProperty(OWN_CODE, hash, { get: () => (game ??= make()), enumerable: true }); }
export const OWN = listing.own, STRENGTHS = listing.strengths;
export const SKILLS = Array.from(G.manifest.skills), MOVES = Array.from(G.manifest.moves), FACTS = Array.from(G.manifest.facts);
export const GENERAL = ['Precision', 'Reaction', 'Nerve', 'Learning', 'Discipline'];
export const KINDS = kit.KINDS;
// the 3D stage's names for the ten, in the kit's order
export const WHO = ['samurai', 'ronin', 'ninja', 'spearman', 'archer', 'mage', 'berserker', 'monk', 'assassin', 'paladin'];
const LOFI_PER = 1_000_000_000;
export const PRICE = { extra: OWN.burnPrice / LOFI_PER, boost: OWN.boostPrice / LOFI_PER };
// rules.move, starting()
export const RULES = { sessionsADay: 1, worth: { session: 1, win: 0.6, loss: 0.3 }, costBase: 10, costStep: 2, reach: 20, rivalBelow: 10, setback: 0.6, houseDays: 1, heal: 3, floor: 10 };
// ENERGY: the numbers of rules.move, starting(). One bar covers every game. There is no daily limit on matches.
export const ENERGY = { full: 100, match: 10, beating: 20, perHour: 100 / 24 }, AWAY = 6; // AWAY: matches he plays on his own, the rest of the bar is his owner's
export const energy = a => Math.min(ENERGY.full, (a.energy?.left ?? ENERGY.full) + Math.max(0, now() - (a.energy?.at ?? 0)) / 3_600_000 * ENERGY.perHour);
const spend = (a, n = ENERGY.match) => { a.energy = { left: Math.max(0, energy(a) - n), at: Math.max(now(), a.energy?.at ?? 0) }; };
export const canPlay = a => energy(a) >= ENERGY.match || (a.bought ?? 0) >= ENERGY.match; // his own first, then the bar he was bought
/** Hours until he has enough for one more match, or until he is full. */
export const restFor = (a, to = ENERGY.match) => Math.max(0, (to - energy(a)) / ENERGY.perHour);
export const cost = level => (RULES.costBase + Math.trunc(level / RULES.costStep)) * 100;
export const ceiling = s => Math.min(100, s * RULES.reach);
// `then` is set only while a match he played on his own is being worked out: it happened at that moment, not now.
let then = null;
export const now = () => then ?? Date.now() + (state.skipped ?? 0) * 86_400_000 + (state.ahead ?? 0);
const atTime = (t, fn) => { then = t; try { return fn(); } finally { then = null; } };
export const today = () => Math.floor(now() / 86_400_000);

const G10 = [10, 10, 10, 10, 10];
const zeros = n => new Array(n).fill(0);
export const b64 = bytes => btoa(String.fromCharCode(...bytes));
const unb64 = s => Buffer.from(Uint8Array.from(atob(s), c => c.charCodeAt(0)));
const unhex = s => Buffer.from(Uint8Array.from(s.match(/../g), h => parseInt(h, 16))); // the browser's small Buffer has no hex reader
const random = () => Buffer.from(crypto.getRandomValues(new Uint8Array(32)));
const sum = a => a.reduce((x, y) => x + y, 0);
export const level = a => Math.trunc(sum(a.general) / 5);
export const gameLevel = p => Math.trunc((sum(p.marks) + sum(p.boost)) / p.marks.length);

// ---- the school and the house agents, exactly as the launch makes them ----
let born, school, house;
function newborns() {
  born ??= KINDS.map((_, k) => kit.newborn(G, k));
  return born;
}
function theSchool() {
  school ??= newborns().map((mind, kind) => ({ name: KINDS[kind] + ', newborn', kind, mind, marks: zeros(SKILLS.length), boost: zeros(SKILLS.length), unlocks: 0, gen: G10 }));
  return school;
}
export function houses() {
  if (house) return house;
  const S = theSchool(), mk = (id, name, kind, mind, general) => ({ id, name, kind, mind, general, marks: zeros(SKILLS.length), boost: zeros(SKILLS.length), unlocks: 0, house: true });
  const monkKind = KINDS.indexOf('Monk');
  let monk = { ...S[monkKind], gen: [60, 60, 60, 60, 60] };
  for (let s = 0; s < 6; s++) monk = { ...monk, mind: kit.train(G, monk, S, kit.seedFrom('house', G.manifest.name, monkKind, s)).mind };
  house = [mk('house-monk', 'The Monk', monkKind, monk.mind, monk.gen)];
  for (const k of [0, 3, 6]) house.push(mk('house-' + k, 'House ' + KINDS[k], k, kit.train(G, S[k], S, kit.seedFrom('house', G.manifest.name, k, 0)).mind, G10));
  return house;
}

// ---- what is kept (this browser only) ----
const KEY = 'xoxo-agents-1';
const blank = () => ({ v: 1, lofi: 0, agents: [], current: null });
export function load() {
  if (typeof REVIEW !== 'undefined' && !REVIEW) return blank(); // the live site never opens a practice agent an old test version left in this browser
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.v === 1 && Array.isArray(s.agents)) return s; } catch {}
  return blank();
}
export let live = false; // true once the page runs on the network itself (live.js): then nothing is kept in this browser
export function goLive(address) { live = true; state.owner = { address }; state.agents = []; state.current = null; state.lofi = 0; }
export const setHouses = list => { house = list.length ? list : house; };
export const newbornMind = kind => b64(newborns()[kind]);
/** A match on the network, ready to be worked out again here: who went in, as Walrus has them, and the dice from Sui. */
export const tapeOf = (seats, seed, code = null) => ({ seats: seats.map(pack), seed, code });
export const state = load();
export let kept = true;
export function save() {
  if (live || (typeof REVIEW !== 'undefined' && !REVIEW)) return;
  try { localStorage.setItem(KEY, JSON.stringify(state)); kept = true; }
  catch { kept = false; }
}
/** One login owns his agents. A practice login has no address, and sees the agents made without one. */
export const mine = () => state.agents.filter(a => (a.owner ?? null) === (state.owner?.address ?? null));
export const current = () => { const m = mine(); return m.find(a => a.id === state.current) ?? m[0] ?? null; };
export const logIn = who => { const a = current(); if (a) leave(a); state.owner = who; state.current = mine()[0]?.id ?? null; save(); };
export const logOut = () => { const a = current(); if (a) leave(a); state.owner = null; state.current = mine()[0]?.id ?? null; save(); };

// ---- making one ----
export function create(name, kind) {
  name = name.trim().slice(0, 24);
  if (!name) throw new Error('Give him a name first.');
  const was = current(); if (was) leave(was);
  const a = {
    owner: state.owner?.address ?? null,
    id: kit.sha(name + '|' + Date.now() + '|' + random().toString('hex')), name, kind, born: Date.now(),
    general: [...G10], points: zeros(5), best: [...G10], rating: [...G10], counts: [], day: 0, sessions: 0, matches: 0, played: 0,
    scar: null, lesson: null, diary: [], log: [],
    p: {
      mind: b64(newborns()[kind]), marks: zeros(SKILLS.length), boost: zeros(SKILLS.length), landed: zeros(OWN.unlockMarks.length),
      unlocks: 0, medals: 0, sessions: 0, wins: 0, losses: 0, draws: 0, injuredUntil: 0, lessonSkill: null,
      day: 0, ownToday: 0, burnsToday: 0, lessonsToday: 0, paidToday: 0, chosenToday: 0, rivalsToday: [], returning: null,
    },
  };
  state.agents.push(a); state.current = a.id; save();
  return a;
}

// ---- the day ----
export function roll(a) {
  const d = today();
  if (a.day < d) { a.day = d; a.sessions = 0; a.matches = 0; a.played = 0; }
  const p = a.p;
  if (p.day < d) { p.day = d; p.ownToday = 0; p.burnsToday = 0; p.lessonsToday = 0; p.paidToday = 0; p.chosenToday = 0; p.rivalsToday = []; }
  return d;
}
export const injured = a => a.p.injuredUntil >= today() && a.p.injuredUntil > 0;
export function left(a) {
  roll(a);
  return {
    session: Math.max(0, 1 - a.p.ownToday),
    extra: 0,
  };
}

// ---- growth and marks ----
function setBack(a, k, owed) {
  let left = owed, points = a.points[k], lvl = a.general[k];
  while (points < left && lvl > RULES.floor) { left -= points; lvl--; points = cost(lvl); }
  a.points[k] = points > left ? points - left : 0; a.general[k] = lvl;
}
function grow(a, what, blame = kit.NOBODY, strengths = STRENGTHS) {
  if (what === 'session') { if (a.sessions >= RULES.sessionsADay) return false; a.sessions++; }
  else a.matches++; // his energy is what limits matches
  const worth = RULES.worth[what];
  for (let k = 0; k < 5; k++) {
    const s = strengths[k], top = ceiling(s);
    if (blame === k) setBack(a, k, Math.round(s * RULES.setback * 100));
    else if (a.general[k] < top) {
      let points = a.points[k] + Math.round(s * worth * 100), lvl = a.general[k];
      while (lvl < top && points >= cost(lvl)) { points -= cost(lvl); lvl++; }
      a.points[k] = points; a.general[k] = lvl; if (lvl > a.best[k]) a.best[k] = lvl;
    }
  }
  return true;
}
/** A match pays and takes marks in tenths. */
function addTenths(p, k, many) { p.tenths ??= zeros(p.marks.length); let t = p.tenths[k] + many; while (t >= 10) { if (addMark(p, k)) t -= 10; else t = 9; } p.tenths[k] = t; }
function loseTenths(p, k, many) { p.tenths ??= zeros(p.marks.length); const have = p.marks[k] * 10 + p.tenths[k], left = Math.max(0, have - many); p.marks[k] = Math.trunc(left / 10); p.tenths[k] = left % 10; return have - left; }
function addMark(p, k) {
  const n = p.marks.length;
  if (k >= n || p.marks[k] >= OWN.ceiling) return false;
  if (p.marks[k] * n >= sum(p.marks) + OWN.lead * n) return false;
  p.marks[k]++; return true;
}
const pairOf = (kind, tier) => { const from = (kind % listing.kinds) * OWN.unlockMarks.length * 2; return [OWN.unlockSkills[from + 2 * tier], OWN.unlockSkills[from + 2 * tier + 1]]; };
export { pairOf };
/** Which combos he may practise: those whose marks he has. */
const may = (kind, marks) => OWN.unlockMarks.reduce((bits, need, t) => bits | (pairOf(kind, t).every(s => marks[s] >= need) ? 1 << t : 0), 0);
function checkUnlocks(a) {
  const p = a.p;
  OWN.unlockMarks.forEach((need, t) => { if (pairOf(a.kind, t).every(s => p.marks[s] >= need) && p.landed[t] >= OWN.unlockLanded[t]) p.unlocks |= 1 << t; });
}
/** His best skills first, but one mark goes to the skill his next combo is waiting for. (server.mjs, creditOrder) */
function creditOrder(a, order) {
  const p = a.p;
  for (let t = 0; t < OWN.unlockMarks.length; t++)
    if (!((p.unlocks >> t) & 1)) {
      const two = pairOf(a.kind, t).filter(s => p.marks[s] < OWN.unlockMarks[t]).sort((x, y) => p.marks[x] - p.marks[y]);
      if (two.length) return [two[0], ...order.filter(s => s !== two[0])];
      break;
    }
  return order;
}
function seen(a, day, counts) {
  if (a.counts.at(-1)?.day !== day) a.counts.push({ day, counts: {} });
  const t = a.counts.at(-1);
  t.counts = kit.sum([t.counts, structuredClone(counts)]);
  a.counts = a.counts.filter(d => d.day > day - kit.WINDOW);
  a.rating = kit.rate(kit.sum([{}, ...a.counts.map(d => structuredClone(d.counts))]), a.rating);
}
/** A diary page, newest first. Each one carries the fingerprint of the one before, as on Walrus. */
function write(a, page) {
  const full = { number: (a.diary[0]?.number ?? 0) + 1, at: now(), before: a.diary[0]?.id ?? null, ...page };
  full.id = kit.sha(JSON.stringify(full));
  a.diary.unshift(full);
  if (a.diary.length > 60) a.diary.length = 60;
  return full;
}
const seatOf = a => ({ kind: a.kind, mind: unb64(a.p.mind), marks: [...a.p.marks], boost: [...a.p.boost], unlocks: a.p.unlocks, gen: [...a.general] });
const snapshot = a => ({ marks: [...a.p.marks], general: [...a.general], rating: [...a.rating], unlocks: a.p.unlocks, medals: a.p.medals, level: level(a) });

// ---- training ----
/** One session: forty practice duels (fifteen if paid for), and a lesson from you if you give one. */
export function train(a, { lesson = null, paid = false } = {}) {
  const day = roll(a), p = a.p;
  if (!paid && p.ownToday >= 1) throw new Error('He has had today’s session. The next one is tomorrow.');
  if (paid && p.burnsToday >= OWN.burnsADay) throw new Error('No more extra sessions today.');
  if (paid && state.lofi < PRICE.extra) throw new Error('Not enough LOFI for an extra session.');
  const before = snapshot(a);
  const scar = a.scar && a.scar.left > 0 ? a.scar : null; // half his practice is against the rival who beat him
  const school = theSchool();
  const rival = scar && { ...scar.seat, mind: unb64(scar.seat.mind) };
  const partners = scar ? school.flatMap(s => [rival, s]) : school;
  const l = lesson ? { when: lesson.when, move: lesson.move, times: 10 } : null;
  const seed = random(), duels = paid ? 15 : 40;
  const r = kit.train(G, seatOf(a), partners, seed, { duels, lesson: l, may: may(a.kind, p.marks) });
  const credit = creditOrder(a, r.order).slice(0, Math.max(OWN.sessionMarks, 1));

  if (paid) { p.burnsToday++; state.lofi -= PRICE.extra; } else p.ownToday++;
  p.mind = b64(r.mind); p.sessions++;
  if (!paid) grow(a, 'session');
  const marked = [];
  let lessonMark = null;
  if (!injured(a)) {
    let n = paid ? OWN.burnMarks : OWN.sessionMarks;
    for (const k of new Set(credit)) if (n > 0 && addMark(p, k)) { marked.push(k); n--; }
    if (!paid && r.taught?.kept && ++p.lessonsToday === 1) {
      const k = credit[0];
      for (let i = 0; i < OWN.lessonMarks; i++) if (addMark(p, k)) lessonMark = k;
      p.lessonSkill = k;
    }
  }
  if (r.taught?.kept) a.lesson = { when: l.when, move: l.move };
  if (!paid) r.landed.slice(0, p.landed.length).forEach((v, t) => { p.landed[t] = Math.min(10_000, p.landed[t] + Math.min(v, 40)); });
  checkUnlocks(a);
  seen(a, day, r.counts);
  if (scar) a.scar = scar.left > 1 ? { ...scar, left: scar.left - 1 } : null;
  const wins = Math.round(r.wins * duels);
  const result = { kind: 'session', duels, wins, paid, taught: r.taught, lesson: l, marked, lessonMark, scar: scar?.name ?? null, before, after: snapshot(a) };
  result.page = write(a, {
    kind: 'session',
    words: `${scar ? `Half of today’s practice was against ${scar.name}, who beat me.` : 'I practised with the school.'} I won ${wins} of ${duels}.${
      l ? ` You showed me: ${MOVE_SAY[MOVES[l.move]]} when ${FACT_SAY[FACTS[l.when]].toLowerCase()}. ${r.taught.kept ? 'I tried it and kept it.' : 'I tried it, won less, and left it.'}` : ''
    }`,
  });
  save();
  return result;
}

// ---- duels ----
/** Plays the same fight again beat by beat, with what each of them was looking at, for the 3D stage. */
function film(seats, seed, code = null) {
  const G = code ? OWN_CODE[String(code).replace(/^0x/, '')] : SCAR; if (!G) throw new Error('This page does not have that version of Scarblade');
  const state0 = G.start(seats.map(s => ({ kind: s.kind, marks: [...s.marks], boost: [...s.boost], unlocks: s.unlocks })));
  const minds = seats.map(s => kit.natureOf(s.kind)).map((t, i) => Mind.from(Buffer.from(seats[i].mind), t));
  const snap = s => ({ near: s.near, raised: [...s.raised], open: [...s.open], hp: [...s.hp], en: [...s.en] });
  let pre = snap(state0), last = null;
  const beats = [];
  const r = run(G, minds, seats.map(s => ({ kind: s.kind, marks: s.marks, boost: s.boost, unlocks: s.unlocks, gen: s.gen })), Buffer.from(seed), {
    beat: (s, d) => {
      const o = s.out, B = { m: [...o.mv], dmg: [...o.dmg], pos: [...o.pos], stag: o.staggered, pre, near: s.near, raised: [...s.raised], hp: [...s.hp], st: [...s.st], po: [...s.po], en: [...s.en], combo: [...o.combo], stage: [...o.stage], done: [...o.done], broke: [...o.broke] };
      // why he did it, read from his own mind: how much each thing he saw pushed him to that move
      B.why = d.map((x, i) => {
        if (x.forced || !x.p) return null;
        const m = minds[i], nf = m.nf, legal = [];
        for (let k = 0; k < m.nm; k++) if (x.p[k] > 0) legal.push(k);
        const parts = x.facts.map(f => [f, Math.trunc((m.w[x.move * nf + f] - legal.reduce((t, k) => t + m.w[k * nf + f], 0) / (legal.length || 1)) / 1024)]);
        return { move: x.move, p: x.p[x.move] / 65536, habit: 0, ctx: 0, parts, seen: 0, top: 0 };
      });
      // the choices he weighed: his three likeliest moves and always the one he made, in per cent
      B.odds = d.map(x => {
        if (x.forced || !x.p) return null;
        const top = Array.from(x.p, (v, k) => [k, Math.round((v / 65536) * 100)]).sort((a, b) => b[1] - a[1]);
        const three = top.slice(0, 3);
        if (!three.some(([k]) => k === x.move)) three[2] = top.find(([k]) => k === x.move);
        return three;
      });
      B.saw = d.map(x => (x.forced ? [] : x.facts));
      beats.push(B); last = s; pre = snap(s);
    },
  });
  const low = Math.min(0, ...r.score);
  return { beats, last, scores: r.score.map(v => v - low) };
}
export const combosOf = kind => COMBOS[kind];
/** What the 3D stage needs to show a fight. */
const recOf = (seats, names, shot) => ({
  who: seats.map(s => WHO[s.kind]), names, beats: shot.beats, win: shot.scores[0] > shot.scores[1] ? 0 : shot.scores[1] > shot.scores[0] ? 1 : -1, hp: [...shot.last.hp], ko: shot.last.hp.some(v => v <= 0),
  combos: seats.map(s => combosFor(s.kind, s.unlocks).map(c => ({ name: c.name, seq: c.seq, tier: c.tier }))), sk: seats.map(s => s.marks.map((v, k) => v + s.boost[k])),
});

// ---- past matches: a.log[], newest first ----
// { id, at, game: 'scar'|'wall', away, seen, result: 'won'|'lost'|'drew', place, rivals: [{ name, kind }], scores, hl: { title, line, from, to }, tape }
// A duel keeps only who went in and the dice (about 3 KB), and is worked out again when somebody watches it.
export const KEEP = 30;
const DAY = 86_400_000, HOUR = 3_600_000;
const pack = s => ({ kind: s.kind, mind: b64(s.mind), marks: [...s.marks], boost: [...s.boost], unlocks: s.unlocks, gen: [...s.gen] });
const unpack = s => ({ ...s, mind: unb64(s.mind) });
function keep(a, m) { a.log ??= []; a.log.push(m); a.log.sort((x, y) => y.at - x.at); a.log.length = Math.min(a.log.length, KEEP); return m; }
const spot = (rec, me) => { try { return highlight(rec, me); } catch (e) { console.error(e); return { title: 'The last moves', line: 'How it ended.', from: Math.max(0, rec.beats.length - 4), to: rec.beats.length - 1 }; } };
/** Every past match, newest first. Fights saved before the log existed are at the end, with their whole recording. */
export function matches(a) {
  const old = (a.fights ?? []).map((f, i) => ({ id: 'old-' + i, at: f.at, game: 'scar', away: false, seen: true, result: f.result, place: null, rivals: [{ name: f.rival, kind: f.kind }], scores: f.scores, hl: spot(f.rec), tape: null, rec: f.rec }));
  return [...(a.log ?? []), ...old].slice(0, KEEP);
}
/** The recording of a past duel, worked out again from the same two and the same dice. It must end as it did, or it isn't shown. */
export function replay(a, m) {
  if (m.rec) return structuredClone(m.rec);
  const seats = m.tape.seats.map(unpack), shot = film(seats, unhex(m.tape.seed), m.tape.code);
  if (shot.scores.some((v, i) => v !== m.scores[i])) throw new Error('The game has changed since this match, so it can’t be shown again.');
  return recOf(seats, [a.name, m.rivals[0].name], shot);
}
/** A match that is being played right now, from who sits in it and Sui's dice: the same fight the server is writing down. */
export function fresh(m) { const shot = film(m.seats, unhex(m.seed), m.code); return { rec: recOf(m.seats, m.seats.map(s => s.name), shot), scores: shot.scores }; }
export const unseen = a => (a.log ?? []).filter(m => !m.seen);
export function sawAll(a) { const l = unseen(a); l.forEach(m => { m.seen = true; }); if (l.length) save(); return l; }

export function rivalFor(a, chosen) {
  const H = houses();
  if (chosen) return H.find(h => h.id === chosen);
  const mine = gameLevel(a.p), five = sum(a.general);
  const far = h => Math.abs(gameLevel(h) - mine) * 1000 + Math.abs(sum(h.general) - five);
  const near = Math.min(...H.map(far)); let same = H.filter(h => far(h) === near);
  if (same.some(h => h.kind !== a.kind)) same = same.filter(h => h.kind !== a.kind); // equally fair: don't put him against his own double
  return same[parseInt(kit.sha(a.id + today() + a.diary.length + a.p.wins + a.p.losses).slice(0, 8), 16) % same.length];
}

export function duel(a, chosenId = null, { away = false } = {}) {
  const day = roll(a), p = a.p;
  if (!canPlay(a)) throw new Error('He’s out of energy. Rest fills it up again.');
  const h = rivalFor(a, chosenId), chosen = !!chosenId;
  const before = snapshot(a), me = seatOf(a);
  const them = { kind: h.kind, mind: Buffer.from(h.mind), marks: [...h.marks], boost: [...h.boost], unlocks: h.unlocks, gen: [...h.general] };
  const seats = [me, them], seed = random();
  const tape = { seats: seats.map(pack), seed: seed.toString('hex') };
  const x = kit.match(G, seats, seed, [a.lesson, null]);
  const shot = film(seats, seed);
  const [s0, s1] = x.scores, winner = s0 > s1 ? 0 : s1 > s0 ? 1 : -1, margin = Math.abs(s0 - s1);
  const won = winner === 0, lost = winner === 1;
  const first = p.wins + p.losses + p.draws === 0;
  const myLevel = gameLevel(p), theirLevel = gameLevel(h);
  a.played++; spend(a);
  // beating the same house agent builds core skills once a day (another player's agent, once a week). A loss always teaches.
  a.met ??= {}; const fresh = (a.met[h.id] ?? -99) + RULES.houseDays <= day; if (won && fresh) a.met[h.id] = day;
  const grew = (!won || fresh) && grow(a, won ? 'win' : 'loss', lost ? x.blame[0] : kit.NOBODY);
  if (won) p.wins++; else if (lost) p.losses++; else p.draws++;
  const got = [], gone = [];
  let medals = 0, hurt = false, lessonMark = null;
  if (won) {
    if (!p.rivalsToday.includes(h.id)) { // each rival pays marks once a day
      p.rivalsToday.push(h.id); const n = chosen ? OWN.chosenMarks : margin >= OWN.margins[1] ? OWN.winMarks[2] : margin >= OWN.margins[0] ? OWN.winMarks[1] : OWN.winMarks[0];
      addTenths(p, x.best[0], n); got.push({ k: x.best[0], n }); medals = theirLevel >= myLevel + 10 ? 2 : 1; p.medals += medals;
    }
  } else if (lost) {
    const crushed = margin >= OWN.margins[1]; if (crushed) spend(a, ENERGY.beating);
    if (!first) { const n = loseTenths(p, x.worst[0], crushed ? OWN.crushedMarks : OWN.lossMarks); if (n) gone.push({ k: x.worst[0], n }); if (crushed) { p.injuredUntil = day + 1; hurt = true; } }
  }
  if (x.used[0] && p.lessonSkill !== null) { if (addMark(p, p.lessonSkill)) lessonMark = p.lessonSkill; p.lessonSkill = null; }
  checkUnlocks(a);
  seen(a, day, x.counts[0]);
  if (lost) a.scar = { name: h.name, id: h.id, left: 3, seat: { name: h.name, kind: h.kind, mind: b64(h.mind), marks: [...h.marks], boost: [...h.boost], unlocks: h.unlocks, gen: [...h.general] } };
  else if (won && a.scar?.id === h.id) a.scar = null;

  const why = bestMoment(shot.beats);
  const rec = recOf(seats, [a.name, h.name], shot);
  const result = { kind: 'match', rec, rival: { id: h.id, name: h.name, kind: h.kind }, chosen, scores: x.scores, won, lost, got, gone, medals, hurt, lessonMark, grew, free: lost && first, before, after: snapshot(a), seed: seed.toString('hex') };
  result.page = write(a, {
    kind: 'match', rival: h.name, result: won ? 'won' : lost ? 'lost' : 'drew',
    words: won ? `I beat ${h.name}, ${s0} to ${s1}.` : lost ? `${h.name} beat me, ${s1} to ${s0}. I’ll study that rival.` : `${h.name} and I drew.`,
    why,
  });
  if (shot.scores.some((v, i) => v !== x.scores[i])) console.error('the recording and the match disagree');
  result.entry = keep(a, { id: result.page.id.slice(0, 12), at: now(), game: 'scar', away, seen: !away, result: result.page.result, place: null, rivals: [{ name: h.name, kind: h.kind }], scores: [...x.scores], hl: spot(rec), tape });
  save();
  return result;
}
/** The hardest blow he landed, and what he saw that pushed him to it. Null if nothing stands out. */
function bestMoment(beats) {
  let best = null;
  for (const b of beats) if (b.why[0] && b.dmg[0] > (best?.dmg ?? 0)) {
    const top = b.why[0].parts.filter(([f]) => FACTS[f] !== 'always' && FACTS[f] !== 'again').sort((x, y) => y[1] - x[1])[0];
    if (top && top[1] > 40) best = { dmg: b.dmg[0], fact: FACTS[top[0]], move: MOVES[b.why[0].move] };
  }
  return best && `${WHY_SAY[best.fact]}, so I chose to ${MOVE_SAY[best.move]}. It took ${best.dmg} health.`;
}

/** On his own: his training, then a few matches. He keeps the rest of the bar for his owner. */
export function ownDay(a) {
  const out = [];
  if (left(a).session) out.push(train(a));
  for (let i = 0; i < AWAY && canPlay(a); i++) out.push(duel(a));
  return out;
}

// ---- while his owner is away ----
// First after 20 minutes, then one every 30 while he has energy, at most six in any 24 hours, in the games his owner picked.
// Each match gets the moment it would have happened: his energy, his diary and the log all use that moment.
export const TRIP = { first: 20 * 60_000, every: 30 * 60_000, most: AWAY, longest: 5 * DAY }; // five days fill the log
export const awayOf = a => (a.away ??= { on: false, games: { scar: true, wall: true } });
/** The page is closed, or another agent is called: from here on he's alone. */
export function leave(a) { if (live) return; delete a.back; a.leftAt ??= now(); save(); }
/** His owner is here again, but in the middle of something: his time alone ended now, and he tells about it later. */
export function returned(a) { if (a.leftAt) { a.back ??= now(); save(); } }
const awayToday = (a, t) => (a.log ?? []).filter(m => m.away && m.at > t - DAY && m.at <= t).length;
/** Plays what he'd have played. wall() gives (a) => { game, record, report } or null; card between matches lets the page breathe. */
export async function catchUp(a, { wall = async () => null, breathe = () => new Promise(r => setTimeout(r, 0)) } = {}) {
  const out = [], w = awayOf(a), end = a.back ?? now();
  if (w.on && a.leftAt && end - a.leftAt >= TRIP.first) {
    let t = a.next ?? Math.max(a.leftAt, end - TRIP.longest) + TRIP.first, table;
    for (; t <= end; t += TRIP.every) {
      if (awayToday(a, t) >= TRIP.most || !atTime(t, () => canPlay(a))) continue;
      a.next = t + TRIP.every; // if the page closes half way, he goes on from here and plays nothing twice
      const L = ['scar', 'wall'].filter(g => w.games[g]); let g = L[(w.turn ?? 0) % L.length] ?? 'scar', played = null;
      w.turn = ((w.turn ?? 0) + 1) % 2;
      await breathe();
      if (g === 'wall') {
        table ??= (await wall()) ?? false;
        if (table) try { const x = await table(a, Math.floor(t / DAY)); played = atTime(t, () => fromGame(a, x.game, x.record, x.report, { away: true })).entry; } catch (e) { console.error(e); table = false; }
      }
      played ??= atTime(t, () => duel(a, null, { away: true })).entry;
      out.push(played);
    }
  }
  delete a.leftAt; delete a.next; delete a.back; save();
  return out;
}

// ---- other games ----
/** What another game hands back after he played there: its own record, kept beside him, and a report of what happened.
    The network, not the game, turns the report into core skill. One energy bar covers every game. */
export function fromGame(a, game, record, report, { away = false } = {}) {
  const day = roll(a), before = snapshot(a); (a.games ??= {})[game.id] = record; let entry = null;
  if (report) {
    const s = report.what === 'session';
    grow(a, report.what, report.blame ?? kit.NOBODY, report.strengths ?? game.strengths);
    if (!s) { a.played++; spend(a); }
    // a game only speaks for the core skills it trains: chances at a skill it gives no strength to say nothing about him
    if (report.counts) { const say = PARTS.flatMap((ks, i) => ((report.strengths ?? game.strengths)[i] ? ks : [])); seen(a, day, Object.fromEntries(Object.entries(report.counts).filter(([k]) => say.includes(k)))); }
    const d = record.diary?.[0], nth = ['', 'first', 'second', 'third', 'last'][report.place];
    write(a, { kind: 'game', game: game.name, words: s ? `I practised ${game.name}. I won ${d.after}% of private matches after it, ${d.before}% before.` : report.place === 1 ? `I won at ${game.name}, worth ${d.worth.toLocaleString('en')} at the end.` : `I came ${nth} of four at ${game.name}.` });
    if (!s) { // his own seat is the first one
      const m = report.match ?? null, id = kit.sha(game.id + now() + (m?.seed ?? '') + a.played).slice(0, 12);
      entry = keep(a, { id, at: now(), game: 'wall', away, seen: !away, result: report.place === 1 ? 'won' : m && m.winner < 0 ? 'drew' : 'lost', place: report.place, rivals: (m?.names ?? []).slice(1).map((name, i) => ({ name, kind: i + 1 })), scores: m ? [...m.score] : d ? [d.worth] : [], hl: m?.hl ?? null, tape: m });
    }
  }
  save();
  return { before, after: snapshot(a), entry };
}
/** His own record in another game, or null if he's new there. */
export const forGame = (a, id) => (a.games?.[id] ? structuredClone(a.games[id]) : null);

// ---- LOFI ----
export function boost(a, k) {
  const p = a.p;
  if (p.returning) throw new Error('His boosters are on their way back. Collect them first.');
  if (state.lofi < PRICE.boost) throw new Error('Not enough LOFI. A booster mark costs ' + PRICE.boost + '.');
  if (p.boost[k] >= OWN.boostEach) throw new Error(`A skill takes ${OWN.boostEach} booster marks at most.`);
  if (sum(p.boost) >= OWN.boostMost) throw new Error(`He can carry ${OWN.boostMost} booster marks at most.`);
  state.lofi -= PRICE.boost; p.boost[k]++; save();
}
export function askBack(a) {
  const p = a.p, n = sum(p.boost);
  if (!n || p.returning) return;
  p.returning = { amount: n * PRICE.boost, readyAt: now() + OWN.boostWaitMs };
  p.boost = zeros(SKILLS.length); save();
}
export function collect(a) {
  const r = a.p.returning;
  if (!r || now() < r.readyAt) return;
  state.lofi += r.amount; a.p.returning = null; save();
}
export function heal(a) {
  if (!injured(a) || a.p.medals < RULES.heal) return;
  a.p.medals -= RULES.heal; a.p.injuredUntil = 0; save();
}

// ---- words ----
export const FACT_SAY = { always: 'Any time', near: 'We are close', iAmRaised: 'My weapon is up', rivalRaised: 'His weapon is up', myStaminaLow: 'I am tired', rivalStaminaLow: 'He is tired', myPostureLow: 'My balance is going', rivalPostureLow: 'His balance is going', rivalOpen: 'He is wide open', iAmBehind: 'I am behind', iAmAhead: 'I am ahead', myHpLow: 'I am almost beaten', rivalHpLow: 'He is almost beaten', rivalJustAttacked: 'He just attacked', rivalJustDefended: 'He just defended', iWasJustHurt: 'That one hurt', late: 'The fight runs long', myEnergyReady: 'My energy is full', rivalEnergyReady: 'His energy is full', rivalInCombo: 'He is in a combo', myComboNext: 'My combo is open', again: 'I just did that' };
// the same facts, in his own voice
export const WHY_SAY = { near: 'We were close', iAmRaised: 'My weapon was up', rivalRaised: 'My rival raised his weapon', myStaminaLow: 'I was tired', rivalStaminaLow: 'My rival was tired', myPostureLow: 'My balance was going', rivalPostureLow: 'His balance was going', rivalOpen: 'My rival was wide open', iAmBehind: 'I was behind', iAmAhead: 'I was ahead', myHpLow: 'I was almost beaten', rivalHpLow: 'My rival was almost beaten', rivalJustAttacked: 'My rival had just attacked', rivalJustDefended: 'My rival had just defended', iWasJustHurt: 'That last one hurt', late: 'The fight had run long', myEnergyReady: 'My energy was full', rivalEnergyReady: 'His energy was full', rivalInCombo: 'My rival was in a combo', myComboNext: 'My combo was open' };
export const MOVE_NAME = { CUT: 'Cut', THRUST: 'Lunge', RAISE: 'Wind up', SMASH: 'Smash', FEINT: 'Feint', GUARD: 'Guard', PARRY: 'Parry', DODGE: 'Dodge', KICK: 'Kick', STEP: 'Step', BREATHE: 'Breathe', ENERGY: 'Energy slash', OPEN: 'Stagger' };
export const MOVE_SAY = { CUT: 'cut', THRUST: 'lunge', RAISE: 'wind up a big one', SMASH: 'smash', FEINT: 'fake, then strike', GUARD: 'guard', PARRY: 'parry', DODGE: 'slip away', KICK: 'kick', STEP: 'step', BREATHE: 'catch breath', ENERGY: 'let my energy go', OPEN: 'stagger' };

/** A bout in his head: his own mind against a house rival, played by the real engine. It pays nothing and nothing is kept. */
export function muse(a) {
  const H = houses(), h = H[a.diary.length % H.length], seed = kit.seedFrom('muse', a.id, a.diary.length);
  return film([seatOf(a), { kind: h.kind, mind: Buffer.from(h.mind), marks: [...h.marks], boost: [...h.boost], unlocks: h.unlocks, gen: [...h.general] }], seed);
}

// ---- upgrades: 1 LOFI raises one of his skills in this game by one, twice a day, and that LOFI is burnt ----
const UPS = 2;
export const upsLeft = a => Math.max(0, UPS - (a.p.upDay === today() ? a.p.ups ?? 0 : 0));
export function upgrade(a, k) {
  if (!upsLeft(a)) throw new Error('He’s had both of today’s upgrades here.'); if (state.lofi < 1) throw new Error('Not enough LOFI. An upgrade costs 1.'); if (a.p.marks[k] >= OWN.ceiling) throw new Error('That skill is as high as it goes.');
  a.p.ups = (a.p.upDay === today() ? a.p.ups ?? 0 : 0) + 1; a.p.upDay = today(); a.p.marks[k]++; state.lofi -= 1; save();
}

// ---- energy: 10 LOFI fills the bar, once a day, and that LOFI is burnt ----
export const FILL = 10, filled = a => a.filled === today();
export function fill(a) {
  if (filled(a)) throw new Error('His energy was already filled today.'); if (energy(a) >= ENERGY.full) throw new Error('He’s fully rested.'); if (state.lofi < FILL) throw new Error('Not enough LOFI. A full bar costs 10.');
  a.filled = today(); a.energy = { left: ENERGY.full, at: now() }; state.lofi -= FILL; save();
}
