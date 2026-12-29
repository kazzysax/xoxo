// Sword duel engine. Integers only: no Math.random, no Math.exp, no floats kept.
// Every "beat" both fighters choose one move at the same time; tables decide the result.
import { createHash } from 'node:crypto';

export const ENGINE_VERSION = 4;
export const MOVES = ['CUT', 'THRUST', 'RAISE', 'SMASH', 'FEINT', 'GUARD', 'PARRY', 'DODGE', 'KICK', 'STEP', 'BREATHE', 'ENERGY', 'OPEN'];
export const [CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY, OPEN] = MOVES.map((_, i) => i);
export const NM = 12; // choosable moves; OPEN is forced on a staggered fighter
export const COST = [10, 13, 8, 16, 8, 4, 10, 10, 9, 4, 0, 0, 0];
export const RULES = { hp: 100, stamina: 100, posture: 100, maxBeats: 48, stamRegen: 4, postRegen: 2, breatheStam: 30, breathePost: 14, staggerReset: 50, staleDamagePct: 30, staleStamina: 5 }; // same move again: 30% softer and 5 more stamina, up to twice

// DMG[near][me][them] = damage I deal; POS = posture damage I deal. Row order = MOVES.
//            CUT THR RAI SMA FEI GUA PAR DOD KIC STE BRE OPE
const NEAR_D = [
  /*CUT    */[3,  8,  9,  5,  5,  1,  0,  3,  9,  0, 11, 13],
  /*THRUST */[3,  5,  7,  5,  4,  1,  0,  0,  6,  8,  8, 10],
  /*RAISE  */[0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
  /*SMASH  */[20, 20, 22, 13, 12, 7,  0,  0, 20,  0, 24, 30],
  /*FEINT  */[6,  6, 10,  4,  5,  1, 13, 12,  9,  7, 11, 14],
  /*GUARD  */[0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
  /*PARRY  */[10, 9,  0, 15,  0,  0,  0,  0,  0,  0,  0,  0],
  /*DODGE  */[0,  9,  0, 12,  0,  0,  0,  0,  7,  0,  0,  0],
  /*KICK   */[0,  0,  7,  0,  0,  7, 10,  0,  3,  0,  7,  8],
  /*STEP   */[0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
  /*BREATHE*/[0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0],
  /*OPEN   */[0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0,  0]];
const FAR_D = [
  [0, 0, 0, 4, 4, 0, 0, 0, 0, 9, 0, 0],
  [9, 5, 9, 6, 6, 1, 0, 0, 9, 10, 10, 13],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [14, 14, 15, 10, 9, 5, 0, 0, 14, 16, 17, 22],
  [5, 5, 7, 4, 4, 1, 9, 8, 7, 8, 8, 11],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 4, 0, 13, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 3, 0, 9, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]];
const NEAR_P = [
  [8, 6, 4, 0, 4, 10, 0, 4, 6, 0, 6, 0],
  [4, 4, 4, 0, 4, 7, 0, 0, 5, 5, 5, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [18, 18, 20, 20, 12, 42, 0, 0, 18, 0, 20, 0],
  [4, 4, 6, 0, 4, 6, 16, 10, 6, 5, 6, 0],
  [2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [26, 22, 0, 44, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 10, 0, 20, 0, 0, 0, 0, 12, 0, 0, 0],
  [0, 0, 20, 0, 0, 38, 26, 0, 6, 0, 12, 0],
  [0, 0, 0, 10, 0, 0, 0, 0, 5, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]];
// ENERGY: the charged special. Strong anywhere, blocked by GUARD, slipped by DODGE.
//               CUT THR RAI SMA FEI GUA PAR DOD KIC STE BRE ENE OPE
const EN_DEALS = [22, 22, 24, 20, 22,  9, 15,  3, 22, 11, 24, 12, 30], EN_POS = [16, 16, 18, 14, 16, 24, 12, 0, 16, 6, 16, 10, 0];
const EN_TAKES = [ 5,  6,  0,  9,  4,  0,  0,  0,  0,  0,  0], EN_TPOS = [4, 4, 0, 10, 4, 0, 0, 0, 4, 0, 0];
const grow = (t, row, col) => { const o = t.map((r, m) => [...r.slice(0, 11), m < 11 ? col[m] : 0, r[11]]); o.splice(11, 0, row); return o; };
const FAR_P = NEAR_P.map((r, m) => m === CUT || m === KICK ? r.map((v, o) => o === STEP ? 6 : 0) : r.map(v => Math.trunc(v * 7 / 10)));
const FARTAKES = EN_TAKES.map((v, m) => m === 0 ? 0 : v);
export const DMG = [grow(FAR_D, EN_DEALS, FARTAKES), grow(NEAR_D, EN_DEALS, EN_TAKES)], POS = [grow(FAR_P, EN_POS, EN_TPOS), grow(NEAR_P, EN_POS, EN_TPOS)];
// The seven skills, one per move on the fighter boards. Which skill each move uses:
export const SKILLS = ['Attack', 'Reach', 'Power', 'Defend', 'Dodge', 'Speed', 'Energy'];
export const SKILL_OF = [0, 1, 2, 2, 5, 3, 3, 4, 0, 5, 6, 6, 3];
export const NOLOAD = Object.freeze({ off: [new Int32Array(13).fill(100), new Int32Array(13).fill(100)], take: new Int32Array(13).fill(100), all: 100, shake: 100, lean: new Int32Array(13), charge: 100, regen: 0, combos: [] });
// Combos. A combo is a list of moves. A block, parry, dodge, step away or heavy hit breaks the chain, and a break costs balance.
export const COMBO = { breakBalance: 6, kick: 7, kickBalance: 14 }; // own balance lost when a follow-up is stopped
// flat copies for speed
const D = new Int32Array(2 * 13 * 13), P = new Int32Array(2 * 13 * 13);
for (let n = 0; n < 2; n++) for (let a = 0; a < 13; a++) for (let b = 0; b < 13; b++) { D[n * 169 + a * 13 + b] = DMG[n][a][b]; P[n * 169 + a * 13 + b] = POS[n][a][b]; }
// quick value of (me, them) in quarter-HP: damage + posture/4, mine minus theirs, and stamina is ignored on purpose
export const PAY = new Int32Array(2 * 13 * 13);
for (let n = 0; n < 2; n++) for (let a = 0; a < 13; a++) for (let b = 0; b < 13; b++) PAY[n * 169 + a * 13 + b] = 4 * (D[n * 169 + a * 13 + b] - D[n * 169 + b * 13 + a]) + P[n * 169 + a * 13 + b] - P[n * 169 + b * 13 + a];

// Inside a chain he is carried in: cuts, kicks and heavy hits reach as if near, and a kick lands even on a swinging rival.
const CK = b => b === CUT || b === THRUST || b === SMASH || b === FEINT || b === ENERGY || b === STEP;
const chainN = (n, a) => a === CUT || a === KICK || a === SMASH || a === FEINT ? 1 : n;
export const chainD = (n, a, b) => a === KICK && CK(b) ? COMBO.kick : D[chainN(n, a) * 169 + a * 13 + b];
export const chainP = (n, a, b) => a === KICK && CK(b) ? COMBO.kickBalance : P[chainN(n, a) * 169 + a * 13 + b];
// Did this step do its job? Uses the plain tables, so skills and LOFI never decide it.
export function connects(n, a, b, chain = false) {
  const mine = chain ? chainD(n, a, b) : D[n * 169 + a * 13 + b], his = D[n * 169 + b * 13 + a];
  if (a === CUT || a === THRUST || a === SMASH || a === FEINT || a === ENERGY || a === KICK) return mine >= 3 && his < 12; // a trade is fine; a block, parry, dodge or heavy hit is not
  const hit = isAttack(b) || b === KICK;
  if (a === PARRY || a === DODGE || a === GUARD) return hit && his <= 1;
  if (a === RAISE) return b !== KICK && his < 12; // the wind-up survives a scratch, not a real hit
  return a === OPEN ? false : his < 4;            // STEP and BREATHE
}
export const sha256 = (...parts) => { const h = createHash('sha256'); for (const p of parts) h.update(p); return h.digest(); };
export function seedFrom(...labels) { return sha256(labels.join('|')); } // 32 bytes, stands in for Sui randomness

// sfc32: add, xor, shift only. Easy to port to Move with u64 and masks.
export class Rng {
  constructor(seed32) {
    const h = Buffer.isBuffer(seed32) || seed32 instanceof Uint8Array ? Buffer.from(seed32) : sha256(String(seed32));
    this.a = (h.readUInt32LE(0) ^ h.readUInt32LE(16)) >>> 0; this.b = (h.readUInt32LE(4) ^ h.readUInt32LE(20)) >>> 0;
    this.c = (h.readUInt32LE(8) ^ h.readUInt32LE(24)) >>> 0; this.d = (h.readUInt32LE(12) ^ h.readUInt32LE(28)) >>> 0;
    for (let i = 0; i < 12; i++) this.u32();
  }
  u32() {
    const t = (((this.a + this.b) >>> 0) + this.d) >>> 0;
    this.d = (this.d + 1) >>> 0;
    this.a = (this.b ^ (this.b >>> 9)) >>> 0;
    this.b = (this.c + ((this.c << 3) >>> 0)) >>> 0;
    this.c = (((this.c << 21) | (this.c >>> 11)) >>> 0);
    this.c = (this.c + t) >>> 0;
    return t;
  }
  below(n) { return this.u32() % n; } // n is tiny; modulo bias < 2^-20
}

export function newState() {
  return { hp: [RULES.hp, RULES.hp], st: [RULES.stamina, RULES.stamina], po: [RULES.posture, RULES.posture], raised: [0, 0], open: [0, 0], last: [OPEN, OPEN], hurt: [0, 0], rep: [0, 0], en: [0, 0], load: [NOLOAD, NOLOAD], prog: [[0, 0, 0, 0], [0, 0, 0, 0]], next: [0, 0], near: 0, beat: 0 };
}
export function legalMask(s, i) {
  if (s.open[i]) return 0;
  const st = s.st[i];
  if (s.raised[i]) return (st >= COST[SMASH] ? 1 << SMASH : 0) | 1 << FEINT;
  let m = 1 << BREATHE; if (s.en[i] >= 100) m |= 1 << ENERGY;
  if (st >= COST[CUT] && s.near) m |= 1 << CUT;
  if (st >= COST[CUT] && !s.near) m |= 1 << CUT; // an early cut catches someone stepping in
  if (st >= COST[THRUST]) m |= 1 << THRUST;
  if (st >= COST[RAISE] + COST[FEINT]) m |= 1 << RAISE;
  if (st >= COST[GUARD]) m |= 1 << GUARD;
  if (st >= COST[PARRY]) m |= 1 << PARRY;
  if (st >= COST[DODGE]) m |= 1 << DODGE;
  if (st >= COST[KICK] && (s.near || s.next[i] >> KICK & 1)) m |= 1 << KICK;
  if (st >= COST[STEP]) m |= 1 << STEP;
  return m;
}
export const isAttack = m => m === CUT || m === THRUST || m === SMASH || m === FEINT || m === ENERGY;
// Applies both moves. Returns damage dealt by 0 and by 1 (after +-20% seeded roll).
export function step(s, m0, m1, rng, out) {
  const n = s.near, k = n * 169, m = [m0, m1]; out.mv[0] = m0; out.mv[1] = m1;
  let staggered = 0;
  const r = rng.u32();
  // which combo step is this? bonus = the best one it continues
  const bon = [0, 0], cont = [false, false];
  for (let i = 0; i < 2; i++) { out.combo[i] = -1; out.stage[i] = 0; const L = s.load[i].combos; for (let c = 0; c < L.length; c++) { const g = s.prog[i][c]; if (g && L[c].seq[g] === m[i]) { cont[i] = true; if (out.combo[i] < 0 || L[c].bonus[g] >= bon[i]) { bon[i] = L[c].bonus[g]; out.combo[i] = c; out.stage[i] = g; } } } }
  for (let i = 0; i < 2; i++) s.rep[i] = !cont[i] && m[i] === s.last[i] && m[i] !== BREATHE && m[i] !== STEP && m[i] !== OPEN ? Math.min(2, s.rep[i] + 1) : 0;
  for (let i = 0; i < 2; i++) {
    const a = m[i], b = m[1 - i];
    let d = cont[i] ? chainD(n, a, b) : D[k + a * 13 + b], q = cont[i] ? chainP(n, a, b) : P[k + a * 13 + b];
    const A = s.load[i], B = s.load[1 - i];                                  // weapon and the seven skills
d = d ? Math.max(1, Math.trunc((d * A.off[n][a] * B.take[b] / 100 * B.all + 5000) / 10000)) : 0; q = Math.trunc((q * A.off[n][a] * B.take[b] / 100 * A.shake + 5000) / 10000);
    if (s.rep[i]) { const f = 100 - RULES.staleDamagePct * s.rep[i]; d = Math.trunc(d * f / 100); q = Math.trunc(q * f / 100); }
    if (bon[i]) { d = Math.trunc((d * (100 + bon[i]) + 50) / 100) || (d ? 1 : 0); q = Math.trunc((q * (100 + bon[i]) + 50) / 100); }
    if (d > 1) d = Math.max(1, Math.trunc((d * (80 + ((r >>> (i * 8)) & 255) % 41) + 50) / 100));
    out.dmg[i] = d; out.pos[i] = q;
    // overcommitting costs your own balance
    out.self[i] = a === PARRY && !isAttack(b) && b !== KICK ? 10 : a === SMASH && (b === DODGE || (b === STEP && n)) ? 10 : 0;
  }
  for (let i = 0; i < 2; i++) {
    const a = m[i], b = m[1 - i];
    s.hp[i] = Math.max(0, s.hp[i] - out.dmg[1 - i]);
    s.en[i] = a === ENERGY ? 0 : Math.min(100, s.en[i] + Math.trunc((3 + Math.trunc((out.dmg[0] + out.dmg[1]) / 2) + (a === BREATHE ? 8 : 0)) * s.load[i].charge / 100));
    s.hurt[i] = out.dmg[1 - i] >= 4 ? 1 : 0;
    s.st[i] = Math.min(RULES.stamina, Math.max(0, s.st[i] - COST[a] - RULES.staleStamina * s.rep[i]) + RULES.stamRegen + s.load[i].regen + (a === BREATHE ? RULES.breatheStam : a === OPEN ? 12 : a === STEP ? 4 : 0));
    let p = s.po[i] - out.pos[1 - i] - out.self[i];
    s.raised[i] = a === RAISE && b !== KICK ? 1 : 0;
    if (a !== RAISE) s.raised[i] = 0;
    if (p <= 0) { s.open[i] = 1; s.raised[i] = 0; s.po[i] = RULES.staggerReset; staggered |= 1 << i; }
    else { s.open[i] = 0; s.po[i] = Math.min(RULES.posture, p + RULES.postRegen + (a === BREATHE ? RULES.breathePost : 0)); }
    s.last[i] = a;
  }
  // move every chain on, or break it
  for (let i = 0; i < 2; i++) { const L = s.load[i].combos, G = s.prog[i]; s.next[i] = 0; out.done[i] = -1; out.broke[i] = 0; if (!L.length) continue;
    const ok = connects(n, m[i], m[1 - i], cont[i]) && !s.open[i]; let any = false;
    for (let c = 0; c < L.length; c++) { const q = L[c].seq; let fresh = true;
      if (G[c]) { if (q[G[c]] === m[i]) { fresh = false; if (ok) { any = true; if (++G[c] === q.length) { G[c] = 0; if (out.done[i] < 0 || q.length > L[out.done[i]].seq.length) out.done[i] = c; } } else G[c] = 0; } else G[c] = 0; }
      if (fresh && ok && q[0] === m[i]) G[c] = 1;
      if (G[c]) s.next[i] |= 1 << q[G[c]]; }
    if (cont[i] && !any) { out.broke[i] = 1; if (!s.open[i]) { s.po[i] -= COMBO.breakBalance; if (s.po[i] < 1) s.po[i] = 1; } }
  }
  // distance
  const carried = !n && ((cont[0] && chainN(0, m0)) || (cont[1] && chainN(0, m1))); // a chained close move brings them together
  if (m0 === STEP || m1 === STEP) s.near = n ? 0 : 1;
  else if (!n && (m0 === SMASH || m1 === SMASH || m0 === FEINT || m1 === FEINT)) s.near = 1;
  else if (carried) s.near = 1;
  else if (n && ((m0 === KICK && out.dmg[0]) || (m1 === KICK && out.dmg[1]))) s.near = 0;
  s.beat++;
  out.staggered = staggered;
  return out;
}
export const newOut = () => ({ mv: [0, 0], dmg: [0, 0], pos: [0, 0], self: [0, 0], staggered: 0, combo: [-1, -1], stage: [0, 0], done: [-1, -1], broke: [0, 0] });
export function finished(s) { return s.hp[0] <= 0 || s.hp[1] <= 0 || s.beat >= RULES.maxBeats; }
export function winner(s) { return s.hp[0] === s.hp[1] ? -1 : s.hp[0] > s.hp[1] ? 0 : 1; } // -1 = draw
// Screen time of one beat in tenths of a second (what the viewer sees; not part of the result)
export function beatTenths(m0, m1, out) {
  const big = Math.max(out.dmg[0], out.dmg[1]);
  if (out.staggered) return 32;            // slow motion
  if (big >= 13) return 30;
  if (big >= 6) return 21;
  if (m0 === RAISE || m1 === RAISE) return 18;
  return 14;
}
