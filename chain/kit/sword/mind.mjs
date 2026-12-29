// The mind: a linear softmax policy (base 2, fixed point) + a small critic + a habit reader + fixed temperament.
import { NM, MOVES, OPEN, CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY, NOLOAD, PAY, legalMask, Rng, newState, newOut, step, finished, winner, beatTenths, sha256, ENGINE_VERSION } from './engine.mjs';

export const MIND_VERSION = 4;
export const Q = 256;            // 1.0 = one "bit" of preference = twice as likely
export const TQ = 1024;          // extra precision while training
export const FEATURES = ['always', 'near', 'iAmRaised', 'rivalRaised', 'myStaminaLow', 'rivalStaminaLow', 'myPostureLow', 'rivalPostureLow', 'rivalOpen', 'iAmBehind', 'iAmAhead', 'myHpLow', 'rivalHpLow', 'rivalJustAttacked', 'rivalJustDefended', 'iWasJustHurt', 'late', 'myEnergyReady', 'rivalEnergyReady', 'rivalInCombo', 'myComboNext', 'again']; // 'again' applies only to the move I made last beat
export const NF = FEATURES.length;
export const F = Object.fromEntries(FEATURES.map((n, i) => [n, i]));
const isAtk = m => m === CUT || m === THRUST || m === SMASH || m === FEINT || m === ENERGY;
const isDef = m => m === GUARD || m === PARRY || m === DODGE;

// 2^(i/256) in Q16, made with integer square roots only (no Math.pow).
export const EXP2 = (() => {
  const isqrt = n => { let x = 1n << BigInt((n.toString(2).length + 1) >> 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } };
  const S = 60n; const roots = []; let v = 2n << S;
  for (let i = 0; i < 8; i++) { v = isqrt(v << S); roots.push(v); }      // 2^(1/2), 2^(1/4) ... 2^(1/256)
  const t = new Int32Array(256);
  for (let i = 0; i < 256; i++) { let r = 1n << S; for (let b = 0; b < 8; b++) if (i & (128 >> b)) r = (r * roots[b]) >> S; t[i] = Number(r >> (S - 16n)); }
  return t;
})();
const exp2 = q => { const c = q < -4096 ? -4096 : q; const ip = c >> 8; return Math.trunc(EXP2[c & 255] / (1 << -ip)); }; // q <= 0

export function linFeatures(s, i, a) { // writes active feature ids to a, returns count
  const j = 1 - i; let n = 0; const d = s.hp[i] - s.hp[j];
  a[n++] = 0;
  if (s.near) a[n++] = 1; if (s.raised[i]) a[n++] = 2; if (s.raised[j]) a[n++] = 3;
  if (s.st[i] < 30) a[n++] = 4; if (s.st[j] < 30) a[n++] = 5; if (s.po[i] < 40) a[n++] = 6; if (s.po[j] < 40) a[n++] = 7;
  if (s.open[j]) a[n++] = 8; if (d <= -15) a[n++] = 9; if (d >= 15) a[n++] = 10;
  if (s.hp[i] < 30) a[n++] = 11; if (s.hp[j] < 30) a[n++] = 12;
  if (isAtk(s.last[j])) a[n++] = 13; if (isDef(s.last[j])) a[n++] = 14; if (s.hurt[i]) a[n++] = 15; if (s.beat >= 24) a[n++] = 16; if (s.en[i] >= 100) a[n++] = 17; if (s.en[j] >= 100) a[n++] = 18; if (s.next[j]) a[n++] = 19;
  return n;
}
// Tabular rival: one table row per situation (288 rows)
export const NT = 288;
export function tabFeatures(s, i, a) {
  const j = 1 - i, r = s.open[j] ? 2 : s.raised[j], l = isAtk(s.last[j]) ? 1 : isDef(s.last[j]) ? 2 : 0;
  a[0] = ((((((s.near * 2 + s.raised[i]) * 3 + r) * 2 + (s.st[i] < 30 ? 1 : 0)) * 2 + (s.st[j] < 30 ? 1 : 0)) * 2 + (s.po[i] < 40 ? 1 : 0)) * 3 + l);
  return 1;
}
export const NCTX = 7;
const habitCtx = (s, j) => s.raised[j] ? 5 : s.next[j] ? 6 : s.st[j] < 30 ? 4 : s.raised[1 - j] ? 3 : s.near ? (s.hurt[j] ? 2 : 1) : 0;

// temperament keys, each one byte in the file
export const TEMP_KEYS = ['focus', 'instinct', 'learn', 'docility', 'pull', 'hunger', 'caution', 'read', 'forget', 'flair', 'love1', 'love2', 'patience', 'nerve'];

export class Mind {
  constructor(id, temper, mode = 'lin') {
    this.id = id; this.temper = { ...temper }; this.mode = mode;
    this.nf = mode === 'lin' ? NF : NT + 1; this.feat = mode === 'lin' ? linFeatures : tabFeatures;
    this.anchor = new Int32Array(NM * this.nf);   // character: born with it, moved only by the owner's hand
    this.skill = new Int32Array(NM * this.nf);    // what practice added, capped and pulled back to the anchor
    this.critic = new Int32Array(this.nf);
    this.lessons = [];                            // [{when, move, bits}] max 5
    this.sessions = 0; this.spars = 0; this.parent = Buffer.alloc(32);
    this.w = new Int32Array(NM * this.nf);        // working copy in Q*TQ
    this.useHabit = true; this.load = NOLOAD; this.sync();
  }
  sync() {
    for (let k = 0; k < this.w.length; k++) this.w[k] = (this.anchor[k] + this.skill[k]) * TQ;
    if (this.mode === 'lin') for (const l of this.lessons) this.w[l.move * NF + l.when] += l.bits * TQ;
    return this;
  }
  clone() { const m = new Mind(this.id, this.temper, this.mode); m.anchor.set(this.anchor); m.skill.set(this.skill); m.critic.set(this.critic); m.lessons = this.lessons.map(l => ({ ...l })); m.sessions = this.sessions; m.spars = this.spars; m.parent = Buffer.from(this.parent); m.useHabit = this.useHabit; m.load = this.load; return m.sync(); }
  // File: "LFMD" ver mode id lessonCount | sessions u16 spars u16 | parent 32 | temper 14 | anchor i16 | skill i16 | critic i16 | lessons 5x4
  serialize() {
    const n = NM * this.nf, b = Buffer.alloc(12 + 32 + TEMP_KEYS.length + n * 4 + this.nf * 2 + 20); let o = 0;
    b.write('LFMD', 0); b[4] = MIND_VERSION; b[5] = this.mode === 'lin' ? 0 : 1; b[6] = this.id; b[7] = this.lessons.length; b.writeUInt16LE(this.sessions, 8); b.writeUInt16LE(this.spars, 10); o = 12;
    this.parent.copy(b, o); o += 32;
    for (const k of TEMP_KEYS) b[o++] = this.temper[k];
    for (const arr of [this.anchor, this.skill, this.critic]) for (const v of arr) { b.writeInt16LE(v, o); o += 2; }
    this.lessons.forEach((l, i) => { b[o + i * 4] = l.when; b[o + i * 4 + 1] = l.move; b.writeInt16LE(l.bits, o + i * 4 + 2); });
    return b;
  }
  static parse(b) {
    if (b.toString('latin1', 0, 4) !== 'LFMD' || b[4] !== MIND_VERSION) throw new Error('not a mind file');
    const t = {}; let o = 44; for (const k of TEMP_KEYS) t[k] = b[o++];
    const m = new Mind(b[6], t, b[5] ? 'tab' : 'lin'); m.sessions = b.readUInt16LE(8); m.spars = b.readUInt16LE(10); m.parent = Buffer.from(b.subarray(12, 44));
    for (const arr of [m.anchor, m.skill, m.critic]) for (let i = 0; i < arr.length; i++) { arr[i] = b.readInt16LE(o); o += 2; }
    for (let i = 0; i < b[7]; i++) m.lessons.push({ when: b[o + i * 4], move: b[o + i * 4 + 1], bits: b.readInt16LE(o + i * 4 + 2) });
    return m.sync();
  }
  hash() { return sha256(this.serialize()); }
}

// Habit book about one rival: counts per context and move. Lives for one duel, or is loaded from a saved rival note.
export const newHabits = () => ({ c: new Int32Array(NCTX * 13), n: new Int32Array(NCTX) });
function observe(h, ctx, move, forget) { // exponential forgetting: counts in Q8
  const base = ctx * 13;
  for (let m = 0; m < 13; m++) h.c[base + m] -= Math.trunc(h.c[base + m] * forget / 256);
  h.c[base + move] += 256; h.n[ctx] = h.n[ctx] - Math.trunc(h.n[ctx] * forget / 256) + 256;
}

const LG = new Int32Array(NM), EX = new Float64Array(NM);
// Fills pr (Q16 probabilities). Returns the chosen move. why (optional) receives explanation parts.
export function decide(mind, s, i, habits, rng, act, nAct, pr, why) {
  const mask = legalMask(s, i); if (!mask) return OPEN;
  const { w, nf } = mind, t = mind.temper; let best = -1e9;
  const focus = s.hp[1 - i] - s.hp[i] >= 15 ? Math.trunc(t.focus * (128 + t.nerve) / 256) : t.focus; // nerve: calmer or wilder when losing
  let conf = 0, ctx = 0, mean = 0; const near = s.near * 169;
  const HB = why ? new Int32Array(NM) : null;
  if (mind.useHabit && t.read && habits) {
    const j = 1 - i; ctx = habitCtx(s, j); conf = s.open[j] ? 0 : Math.trunc(256 * habits.n[ctx] / (habits.n[ctx] + 768));
  }
  for (let a = 0; a < NM; a++) if (mask >> a & 1) {
    let l = a === s.last[i] ? w[a * nf + nf - 1] : 0; if (s.next[i] >> a & 1) l += w[a * nf + nf - 2]; for (let k = 0; k < nAct; k++) l += w[a * nf + act[k]];
    l = Math.trunc(l / TQ) + mind.load.lean[a]; l = Math.trunc(l * focus / 64);
    if (conf) { // expected quarter-HP against the rival's habit
      let ev = 0; for (let b = 0; b < 13; b++) ev += habits.c[ctx * 13 + b] * PAY[near + a * 13 + b];
      ev = Math.trunc(ev / habits.n[ctx]);
      const add = Math.trunc(Math.trunc(ev * conf / 256) * t.read / 2); l += add; if (HB) HB[a] = add;
    }
    LG[a] = l; if (l > best) best = l;
  }
  let sum = 0;
  for (let a = 0; a < NM; a++) if (mask >> a & 1) { EX[a] = exp2(LG[a] - best); sum += EX[a]; } else EX[a] = 0;
  let r = Math.trunc(rng.u32() / 4294967296 * sum), pick = -1; // u32 * sum < 2^53, exact
  for (let a = 0; a < NM; a++) { if (pr) pr[a] = Math.trunc(EX[a] * 65536 / sum); if (EX[a] && pick < 0) { if (r < EX[a]) pick = a; else r -= EX[a]; } }
  if (why) { why.ctx = ctx; why.conf = conf; why.habitBits = HB ? HB[pick] : 0; why.pick = pick; why.parts = Array.from(act.slice(0, nAct), f => { let t = 0, c = 0; for (let a = 0; a < NM; a++) if (mask >> a & 1) { t += w[a * nf + f]; c++; } return [f, Math.trunc((w[pick * nf + f] - t / c) / TQ)]; }); }
  return pick;
}

// One duel. a and b are Minds or {script:(state,seat,rng)=>move}. opts: log, record0/1 (training buffers), habits
const ACT = [new Int32Array(24), new Int32Array(24)], PR = [new Float64Array(NM), new Float64Array(NM)];
export function duel(a, b, seed, opts = {}) {
  const rng = new Rng(seed), s = newState([a, b]), out = newOut(), f = [a, b];
  const hab = [opts.habits?.[0] ?? newHabits(), opts.habits?.[1] ?? newHabits()]; // hab[i] = what i knows about the other
  const log = opts.log ? [] : null; const mv = [0, 0]; let tenths = 0, leads = 0, lead = 0, maxDef = [0, 0], big = [0, 0];
  const mix = opts.mix; s.load[0] = a.load ?? NOLOAD; s.load[1] = b.load ?? NOLOAD;
  while (!finished(s)) {
    for (let i = 0; i < 2; i++) {
      const x = f[i];
      if (x.script) { mv[i] = s.open[i] ? OPEN : x.script(s, i, rng); if (opts.watch) opts.watch(i, s, mv[i]); }
      else { const n = x.feat(s, i, ACT[i]); const why = opts.why ? {} : null; mv[i] = decide(x, s, i, hab[i], rng, ACT[i], n, PR[i], why); if (why && mv[i] !== OPEN) opts.why(i, s, mv[i], why, PR[i], hab[i]);
        const rec = opts.rec?.[i]; if (rec && mv[i] !== OPEN) rec.push(ACT[i], n, PR[i], mv[i], s.last[i], s.next[i]); }
    }
    const ctx0 = habitCtx(s, 1), ctx1 = habitCtx(s, 0);
    if (mix) { mix(0, s, mv[0]); mix(1, s, mv[1]); }
    step(s, mv[0], mv[1], rng, out);
    if (opts.after) opts.after(out, s);
    if (mv[1] !== OPEN && !f[0].script) observe(hab[0], ctx0, mv[1], f[0].temper.forget);
    if (mv[0] !== OPEN && !f[1].script) observe(hab[1], ctx1, mv[0], f[1].temper.forget);
    for (let i = 0; i < 2; i++) { const rec = opts.rec?.[i]; if (rec && mv[i] !== OPEN) rec.reward(out, i, mv[i], f[i].temper); else if (rec) rec.late(out, i, f[i].temper); }
    tenths += beatTenths(mv[0], mv[1], out);
    const d = s.hp[0] - s.hp[1]; if (d && Math.sign(d) !== lead) { if (lead) leads++; lead = Math.sign(d); }
    if (-d > maxDef[0]) maxDef[0] = -d; if (d > maxDef[1]) maxDef[1] = d;
    if (log) log.push(s.beat, s.near, mv[0], mv[1], s.hp[0], s.hp[1], s.st[0], s.st[1], s.po[0], s.po[1], out.dmg[0], out.dmg[1], out.staggered);
  }
  const win = winner(s);
  if (opts.rec) for (let i = 0; i < 2; i++) opts.rec[i]?.finish(win < 0 ? 0 : win === i ? 1 : -1, f[i].temper);
  return { win, beats: s.beat, hp: [s.hp[0], s.hp[1]], tenths, leads, comeback: win < 0 ? 0 : maxDef[win], log, ko: s.hp[0] <= 0 || s.hp[1] <= 0, habits: hab };
}
export function replayHash(minds, seed) { // the receipt: engine version + both mind hashes + seed + every beat
  const [a, b] = minds.map(m => Mind.parse(m)); const r = duel(a, b, seed, { log: true });
  const moves = sha256(Buffer.from(r.log));
  return { moves: moves.toString('hex'), receipt: sha256(Buffer.from([ENGINE_VERSION, MIND_VERSION]), sha256(minds[0]), sha256(minds[1]), seed, Buffer.from(r.log)).toString('hex'), win: r.win };
}
