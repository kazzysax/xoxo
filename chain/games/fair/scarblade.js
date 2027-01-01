// Built by build-scarblade.mjs from sword/ (a copy of sim/v4). Do not edit.
const M = {}, Buffer = { alloc: () => null, isBuffer: () => false }; // the sword file names Buffer; the plug has none
// ---- engine
{ const box = (() => {
// Sword duel engine. Integers only: no Math.random, no Math.exp, no floats kept.
// Every "beat" both fighters choose one move at the same time; tables decide the result.


const ENGINE_VERSION = 4;
const MOVES = ['CUT', 'THRUST', 'RAISE', 'SMASH', 'FEINT', 'GUARD', 'PARRY', 'DODGE', 'KICK', 'STEP', 'BREATHE', 'ENERGY', 'OPEN'];
const [CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY, OPEN] = MOVES.map((_, i) => i);
const NM = 12; // choosable moves; OPEN is forced on a staggered fighter
const COST = [10, 13, 8, 16, 8, 4, 10, 10, 9, 4, 0, 0, 0];
const RULES = { hp: 100, stamina: 100, posture: 100, maxBeats: 48, stamRegen: 4, postRegen: 2, breatheStam: 30, breathePost: 14, staggerReset: 50, staleDamagePct: 30, staleStamina: 5 }; // same move again: 30% softer and 5 more stamina, up to twice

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
const DMG = [grow(FAR_D, EN_DEALS, FARTAKES), grow(NEAR_D, EN_DEALS, EN_TAKES)], POS = [grow(FAR_P, EN_POS, EN_TPOS), grow(NEAR_P, EN_POS, EN_TPOS)];
// The seven skills, one per move on the fighter boards. Which skill each move uses:
const SKILLS = ['Attack', 'Reach', 'Power', 'Defend', 'Dodge', 'Speed', 'Energy'];
const SKILL_OF = [0, 1, 2, 2, 5, 3, 3, 4, 0, 5, 6, 6, 3];
const NOLOAD = Object.freeze({ off: [new Int32Array(13).fill(100), new Int32Array(13).fill(100)], take: new Int32Array(13).fill(100), all: 100, shake: 100, lean: new Int32Array(13), charge: 100, regen: 0, combos: [] });
// Combos. A combo is a list of moves. A block, parry, dodge, step away or heavy hit breaks the chain, and a break costs balance.
const COMBO = { breakBalance: 6, kick: 7, kickBalance: 14 }; // own balance lost when a follow-up is stopped
// flat copies for speed
const D = new Int32Array(2 * 13 * 13), P = new Int32Array(2 * 13 * 13);
for (let n = 0; n < 2; n++) for (let a = 0; a < 13; a++) for (let b = 0; b < 13; b++) { D[n * 169 + a * 13 + b] = DMG[n][a][b]; P[n * 169 + a * 13 + b] = POS[n][a][b]; }
// quick value of (me, them) in quarter-HP: damage + posture/4, mine minus theirs, and stamina is ignored on purpose
const PAY = new Int32Array(2 * 13 * 13);
for (let n = 0; n < 2; n++) for (let a = 0; a < 13; a++) for (let b = 0; b < 13; b++) PAY[n * 169 + a * 13 + b] = 4 * (D[n * 169 + a * 13 + b] - D[n * 169 + b * 13 + a]) + P[n * 169 + a * 13 + b] - P[n * 169 + b * 13 + a];

// Inside a chain he is carried in: cuts, kicks and heavy hits reach as if near, and a kick lands even on a swinging rival.
const CK = b => b === CUT || b === THRUST || b === SMASH || b === FEINT || b === ENERGY || b === STEP;
const chainN = (n, a) => a === CUT || a === KICK || a === SMASH || a === FEINT ? 1 : n;
const chainD = (n, a, b) => a === KICK && CK(b) ? COMBO.kick : D[chainN(n, a) * 169 + a * 13 + b];
const chainP = (n, a, b) => a === KICK && CK(b) ? COMBO.kickBalance : P[chainN(n, a) * 169 + a * 13 + b];
// Did this step do its job? Uses the plain tables, so skills and LOFI never decide it.
function connects(n, a, b, chain = false) {
  const mine = chain ? chainD(n, a, b) : D[n * 169 + a * 13 + b], his = D[n * 169 + b * 13 + a];
  if (a === CUT || a === THRUST || a === SMASH || a === FEINT || a === ENERGY || a === KICK) return mine >= 3 && his < 12; // a trade is fine; a block, parry, dodge or heavy hit is not
  const hit = isAttack(b) || b === KICK;
  if (a === PARRY || a === DODGE || a === GUARD) return hit && his <= 1;
  if (a === RAISE) return b !== KICK && his < 12; // the wind-up survives a scratch, not a real hit
  return a === OPEN ? false : his < 4;            // STEP and BREATHE
}
const sha256 = (...parts) => { const h = createHash('sha256'); for (const p of parts) h.update(p); return h.digest(); };
function seedFrom(...labels) { return sha256(labels.join('|')); } // 32 bytes, stands in for Sui randomness

// sfc32: add, xor, shift only. Easy to port to Move with u64 and masks.
class Rng {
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

function newState() {
  return { hp: [RULES.hp, RULES.hp], st: [RULES.stamina, RULES.stamina], po: [RULES.posture, RULES.posture], raised: [0, 0], open: [0, 0], last: [OPEN, OPEN], hurt: [0, 0], rep: [0, 0], en: [0, 0], load: [NOLOAD, NOLOAD], prog: [[0, 0, 0, 0], [0, 0, 0, 0]], next: [0, 0], near: 0, beat: 0 };
}
function legalMask(s, i) {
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
const isAttack = m => m === CUT || m === THRUST || m === SMASH || m === FEINT || m === ENERGY;
// Applies both moves. Returns damage dealt by 0 and by 1 (after +-20% seeded roll).
function step(s, m0, m1, rng, out) {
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
const newOut = () => ({ mv: [0, 0], dmg: [0, 0], pos: [0, 0], self: [0, 0], staggered: 0, combo: [-1, -1], stage: [0, 0], done: [-1, -1], broke: [0, 0] });
function finished(s) { return s.hp[0] <= 0 || s.hp[1] <= 0 || s.beat >= RULES.maxBeats; }
function winner(s) { return s.hp[0] === s.hp[1] ? -1 : s.hp[0] > s.hp[1] ? 0 : 1; } // -1 = draw
// Screen time of one beat in tenths of a second (what the viewer sees; not part of the result)
function beatTenths(m0, m1, out) {
  const big = Math.max(out.dmg[0], out.dmg[1]);
  if (out.staggered) return 32;            // slow motion
  if (big >= 13) return 30;
  if (big >= 6) return 21;
  if (m0 === RAISE || m1 === RAISE) return 18;
  return 14;
}

return { CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY, OPEN, ENGINE_VERSION, MOVES, NM, COST, RULES, DMG, SKILLS, SKILL_OF, NOLOAD, COMBO, PAY, chainD, chainP, connects, sha256, seedFrom, Rng, newState, legalMask, isAttack, step, newOut, finished, winner, beatTenths, POS }; })(); M.engine = box; }
// ---- mind
{ const box = (() => {
// The mind: a linear softmax policy (base 2, fixed point) + a small critic + a habit reader + fixed temperament.
const { NM, MOVES, OPEN, CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY, NOLOAD, PAY, legalMask, Rng, newState, newOut, step, finished, winner, beatTenths, sha256, ENGINE_VERSION } = M.engine;

const MIND_VERSION = 4;
const Q = 256;            // 1.0 = one "bit" of preference = twice as likely
const TQ = 1024;          // extra precision while training
const FEATURES = ['always', 'near', 'iAmRaised', 'rivalRaised', 'myStaminaLow', 'rivalStaminaLow', 'myPostureLow', 'rivalPostureLow', 'rivalOpen', 'iAmBehind', 'iAmAhead', 'myHpLow', 'rivalHpLow', 'rivalJustAttacked', 'rivalJustDefended', 'iWasJustHurt', 'late', 'myEnergyReady', 'rivalEnergyReady', 'rivalInCombo', 'myComboNext', 'again']; // 'again' applies only to the move I made last beat
const NF = FEATURES.length;
const F = Object.fromEntries(FEATURES.map((n, i) => [n, i]));
const isAtk = m => m === CUT || m === THRUST || m === SMASH || m === FEINT || m === ENERGY;
const isDef = m => m === GUARD || m === PARRY || m === DODGE;

// 2^(i/256) in Q16, made with integer square roots only (no Math.pow).
const EXP2 = (() => {
  const isqrt = n => { let x = 1n << BigInt((n.toString(2).length + 1) >> 1); for (;;) { const y = (x + n / x) >> 1n; if (y >= x) return x; x = y; } };
  const S = 60n; const roots = []; let v = 2n << S;
  for (let i = 0; i < 8; i++) { v = isqrt(v << S); roots.push(v); }      // 2^(1/2), 2^(1/4) ... 2^(1/256)
  const t = new Int32Array(256);
  for (let i = 0; i < 256; i++) { let r = 1n << S; for (let b = 0; b < 8; b++) if (i & (128 >> b)) r = (r * roots[b]) >> S; t[i] = Number(r >> (S - 16n)); }
  return t;
})();
const exp2 = q => { const c = q < -4096 ? -4096 : q; const ip = c >> 8; return Math.trunc(EXP2[c & 255] / (1 << -ip)); }; // q <= 0

function linFeatures(s, i, a) { // writes active feature ids to a, returns count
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
const NT = 288;
function tabFeatures(s, i, a) {
  const j = 1 - i, r = s.open[j] ? 2 : s.raised[j], l = isAtk(s.last[j]) ? 1 : isDef(s.last[j]) ? 2 : 0;
  a[0] = ((((((s.near * 2 + s.raised[i]) * 3 + r) * 2 + (s.st[i] < 30 ? 1 : 0)) * 2 + (s.st[j] < 30 ? 1 : 0)) * 2 + (s.po[i] < 40 ? 1 : 0)) * 3 + l);
  return 1;
}
const NCTX = 7;
const habitCtx = (s, j) => s.raised[j] ? 5 : s.next[j] ? 6 : s.st[j] < 30 ? 4 : s.raised[1 - j] ? 3 : s.near ? (s.hurt[j] ? 2 : 1) : 0;

// temperament keys, each one byte in the file
const TEMP_KEYS = ['focus', 'instinct', 'learn', 'docility', 'pull', 'hunger', 'caution', 'read', 'forget', 'flair', 'love1', 'love2', 'patience', 'nerve'];

class Mind {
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
const newHabits = () => ({ c: new Int32Array(NCTX * 13), n: new Int32Array(NCTX) });
function observe(h, ctx, move, forget) { // exponential forgetting: counts in Q8
  const base = ctx * 13;
  for (let m = 0; m < 13; m++) h.c[base + m] -= Math.trunc(h.c[base + m] * forget / 256);
  h.c[base + move] += 256; h.n[ctx] = h.n[ctx] - Math.trunc(h.n[ctx] * forget / 256) + 256;
}

const LG = new Int32Array(NM), EX = new Float64Array(NM);
// Fills pr (Q16 probabilities). Returns the chosen move. why (optional) receives explanation parts.
function decide(mind, s, i, habits, rng, act, nAct, pr, why) {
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
function duel(a, b, seed, opts = {}) {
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
function replayHash(minds, seed) { // the receipt: engine version + both mind hashes + seed + every beat
  const [a, b] = minds.map(m => Mind.parse(m)); const r = duel(a, b, seed, { log: true });
  const moves = sha256(Buffer.from(r.log));
  return { moves: moves.toString('hex'), receipt: sha256(Buffer.from([ENGINE_VERSION, MIND_VERSION]), sha256(minds[0]), sha256(minds[1]), seed, Buffer.from(r.log)).toString('hex'), win: r.win };
}

return { MIND_VERSION, Q, TQ, FEATURES, NF, F, EXP2, linFeatures, NT, tabFeatures, NCTX, TEMP_KEYS, Mind, newHabits, decide, duel, replayHash }; })(); M.mind = box; }
// ---- combos
{ const box = (() => {
// The combo list. own = a 4-bit number: which of his four combos a fighter owns (bit 0,1 = two hits, bit 2 = three hits, bit 3 = finisher).
const { CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY } = M.engine;
const TIERS = [{ marks: 5, land: 10, name: 'first pair' }, { marks: 10, land: 10, name: 'second pair' }, { marks: 25, land: 20, name: 'three hits' }, { marks: 40, land: 30, name: 'finisher' }]; // marks in BOTH skills; land = clean landings in training;
const A = 0, R = 1, P = 2, D = 3, G = 4, S = 5, E = 6; // Attack Reach Power Defend doDGe Speed Energy
const tierOwn = v => TIERS.reduce((o, t, k) => o | (v >= t.marks ? 1 << k : 0), 0); // an evenly trained fighter at this level
const COMBOS = [
  /* Samurai     */ [['Return Cut', [PARRY, CUT], D, A], ['Cut and Point', [CUT, THRUST], A, R], ['Answer, Cut, Point', [PARRY, CUT, THRUST], D, R], ['Mirror Fall', [PARRY, CUT, KICK], D, A]],
  /* Ronin       */ [['False Blade', [FEINT, CUT], S, A], ['Boot and Blade', [KICK, THRUST], A, R], ['Twin Storm', [FEINT, CUT, CUT], S, A], ['Crossing Swallows', [KICK, THRUST, CUT], A, R]],
  /* Ninja       */ [['Step and Throw', [STEP, THRUST], S, R], ['Empty Hand', [FEINT, THRUST], S, R], ['Three Lies', [FEINT, STEP, THRUST], S, R], ['Vanishing Star', [DODGE, STEP, THRUST], G, R]],
  /* Spearman    */ [['Slip and Stab', [DODGE, THRUST], G, R], ['Long Step', [STEP, THRUST], S, R], ['Two Tides', [STEP, THRUST, THRUST], S, R], ['Dragon Tail', [THRUST, STEP, THRUST], R, S]],
  /* Archer      */ [['Push and Shoot', [KICK, THRUST], A, R], ['Steady Shot', [BREATHE, THRUST], E, R], ['Running Fire', [STEP, THRUST, THRUST], S, R], ['Turn and Loose', [CUT, STEP, THRUST], A, R]],
  /* Mage Knight */ [['Door of Light', [THRUST, CUT], R, A], ['Spark', [BREATHE, THRUST], E, R], ['Falling Star', [THRUST, CUT, KICK], R, A], ['Comet', [BREATHE, THRUST, THRUST], E, R]],
  /* Berserker   */ [['Charge', [STEP, CUT], S, A], ['Run Through', [THRUST, CUT], R, A], ['Run Down', [STEP, CUT, CUT], S, A], ['Red Mist', [THRUST, CUT, CUT], R, A]],
  /* Monk        */ [['Slip Kick', [DODGE, KICK], G, A], ['Breath and Heel', [BREATHE, KICK], E, A], ['Slip, Palm, Kick', [DODGE, CUT, KICK], G, A], ['Still Water', [BREATHE, DODGE, KICK], E, G]],
  /* Assassin    */ [['Behind You', [DODGE, CUT], G, A], ['Bluff', [FEINT, CUT], S, A], ['Double Down', [FEINT, CUT, CUT], S, A], ['Last Card', [PARRY, CUT, CUT], D, A]],
  /* Paladin     */ [['Shield Shove', [GUARD, KICK], D, A], ['Stand and Swing', [GUARD, CUT], D, A], ['Judgement', [GUARD, KICK, CUT], D, A], ['Cathedral Bell', [GUARD, CUT, KICK], D, A]],
].map(l => l.map(([name, seq, a, b], tier) => ({ name, seq, skills: [a, b], tier })));
// Per cent added to damage and balance damage on the 2nd and 3rd move. ADJ: one number per combo kind and fighter (pairs, three hits, finisher),
// set by tunecombo.mjs at 10, 25 and 50 marks, so no combo list wins too much at any level.
const BONUS = [[0, 10], [0, 10], [0, 10, 25], [0, 10, 40]];
const ADJ = [[7, 10, 19, 0, 27, -6, 5, -30, -16, -29], [-30, 15, -30, -21, -24, 1, 31, -30, -29, -19], [-30, 24, -30, 19, 15, 32, 15, -30, -24, -9]].map(a => Int32Array.from(a));
const seqLen = c => c.seq.length;
function combosFor(id, own) {
  return COMBOS[id].filter((c, k) => own >> k & 1).map(c => { const b = BONUS[c.tier]; const v = c.seq.map((_, i) => i === 0 ? 0 : (i === seqLen(c) - 1 ? b[b.length - 1] : b[1]) + ADJ[Math.max(0, c.tier - 1)][id]); return { ...c, bonus: v }; });
}
// The skill he should work on for his next combo: the weaker of its two skills, or -1. One of his three daily marks goes there.
function goal(id, trained) { let b = -1, need = 1e9; COMBOS[id].forEach(c => { const g = c.skills.map(s => TIERS[c.tier].marks - trained[s]), sum = Math.max(0, g[0]) + Math.max(0, g[1]); if (sum > 0 && sum < need) { need = sum; b = g[0] > g[1] ? c.skills[0] : c.skills[1]; } }); return b; }
// trained = his seven trained marks, WITHOUT boosters. Which combos may he start to practise?
const open = (id, trained) => COMBOS[id].reduce((o, c, k) => o | (c.skills.every(s => trained[s] >= TIERS[c.tier].marks) ? 1 << k : 0), 0);

return { TIERS, tierOwn, COMBOS, BONUS, ADJ, combosFor, goal, open }; })(); M.combos = box; }
// ---- personalities
{ const box = (() => {
// Ten characters. `start` = birth preferences in bits (1 = twice as likely). `t` = temperament, never changes.
const { CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, NM } = M.engine;
const { Mind, NF, F, Q } = M.mind;

// Shared common sense every student is born with (scaled by temperament.instinct / 64).
const SENSE = [
  ['rivalOpen', SMASH, 1.5], ['rivalOpen', CUT, 1.6], ['rivalOpen', RAISE, 1.4], ['rivalOpen', THRUST, 1.2], ['rivalOpen', GUARD, -2.5], ['rivalOpen', PARRY, -2.5], ['rivalOpen', DODGE, -2.5],
  ['myStaminaLow', BREATHE, 2.2], ['myStaminaLow', RAISE, -0.8], ['rivalRaised', GUARD, 0.5], ['rivalRaised', PARRY, 0.9], ['rivalRaised', DODGE, 0.9], ['rivalRaised', STEP, 0.7], ['rivalRaised', BREATHE, -1.6], ['rivalRaised', RAISE, -0.8],
  ['always', BREATHE, -1.4], ['always', CUT, -2.2], ['near', CUT, 2.6], ['always', THRUST, 0.6], ['near', THRUST, -0.6], ['always', STEP, 0.5], ['near', STEP, -1.0], ['always', DODGE, -0.9], ['always', PARRY, -0.5],
  ['rivalJustAttacked', PARRY, 0.4], ['rivalJustAttacked', GUARD, 0.2], ['rivalJustDefended', KICK, 0.6], ['again', CUT, -0.6], ['again', THRUST, -0.6], ['again', PARRY, -0.4], ['again', GUARD, -0.3], ['myPostureLow', GUARD, -0.6], ['myPostureLow', DODGE, 0.4],
];
const T = (focus, instinct, learn, docility, pull, hunger, caution, read, forget, flair, love1, love2, patience, nerve) => ({ focus, instinct, learn, docility, pull, hunger, caution, read, forget, flair, love1, love2, patience, nerve });
//                                                                      focus inst learn doci pull hung caut read forg flair love1  love2  patience nerve
const PERSONAS = [
  { name: 'Avalanche', line: 'One big answer to every question.',        t: T(64, 87, 40, 40, 45, 22, 14, 8, 20, 24, RAISE, SMASH, 215, 150),
    start: [['always', RAISE, 1.5], ['iAmRaised', SMASH, 0.9], ['always', PARRY, -0.8], ['always', KICK, -0.4], ['iAmBehind', RAISE, 0.6]] },
  { name: 'Glacier', line: 'Gives nothing. Waits for you to be tired.',  t: T(66, 100, 34, 30, 45, 16, 18, 8, 20, 16, GUARD, BREATHE, 235, 170),
    start: [['always', GUARD, 1.4], ['always', RAISE, -0.9], ['rivalJustAttacked', PARRY, 0.8], ['rivalStaminaLow', CUT, 1.0], ['rivalStaminaLow', THRUST, 1.0], ['always', BREATHE, 0.5], ['iAmAhead', GUARD, 0.6]] },
  { name: 'Mirror', line: 'Becomes the answer to whoever is in front.',  t: T(56, 37, 60, 80, 20, 18, 18, 22, 40, 6, PARRY, KICK, 215, 128),
    start: [['always', PARRY, 0.3], ['rivalJustAttacked', PARRY, 0.7], ['rivalJustDefended', KICK, 0.7]] },
  { name: 'Trickster', line: 'You saw the sword go up. You saw wrong.',  t: T(56, 40, 52, 45, 30, 18, 16, 14, 30, 30, FEINT, STEP, 205, 128),
    start: [['always', RAISE, 1.3], ['iAmRaised', FEINT, 1.4], ['always', STEP, 0.7], ['always', GUARD, -0.9]] },
  { name: 'Monk', line: 'Breathes. Steps once. Cuts once.',              t: T(78, 42, 36, 60, 45, 16, 20, 10, 20, 12, BREATHE, DODGE, 240, 200),
    start: [['always', DODGE, 1.3], ['always', BREATHE, 0.9], ['rivalRaised', DODGE, 0.6], ['always', RAISE, -0.8], ['always', KICK, -0.5]] },
  { name: 'Gambler', line: 'Losing? Good. Now it gets interesting.',     t: T(44, 51, 64, 50, 25, 24, 8, 6, 60, 20, PARRY, SMASH, 190, 70),
    start: [['always', PARRY, 1.4], ['iAmBehind', RAISE, 1.4], ['iAmBehind', PARRY, 0.7], ['iAmBehind', GUARD, -1.5], ['always', GUARD, -1.0]] },
  { name: 'Shadow', line: 'Never where the last cut landed.',            t: T(64, 85, 40, 45, 45, 16, 22, 14, 25, 24, STEP, THRUST, 220, 150),
    start: [['always', STEP, 0.6], ['always', THRUST, 1.4], ['near', STEP, 0.9], ['near', CUT, -0.7], ['iWasJustHurt', STEP, 0.8], ['always', DODGE, 0.7], ['rivalRaised', STEP, 0.6], ['always', KICK, -0.6]] },
  { name: 'Berserker', line: 'Forward. Always forward.',                 t: T(66, 70, 64, 25, 30, 18, 16, 12, 20, 26, CUT, KICK, 180, 110),
    start: [['always', CUT, 0.5], ['near', CUT, 0.4], ['always', GUARD, -1.6], ['always', DODGE, -1.2], ['always', STEP, 0.5], ['near', STEP, -1.5], ['always', PARRY, -1.0], ['iWasJustHurt', CUT, 0.7], ['again', CUT, 0.4]] },
  { name: 'Scholar', line: 'Writes down everything you do.',             t: T(58, 48, 44, 70, 30, 16, 18, 16, 12, 4, THRUST, PARRY, 230, 140),
    start: [['always', THRUST, 0.8], ['always', GUARD, 0.5], ['late', PARRY, 0.7], ['late', KICK, 0.4]] },
  { name: 'Showman', line: 'Would rather lose well than win ugly.',      t: T(52, 82, 50, 65, 30, 20, 12, 10, 35, 40, KICK, FEINT, 205, 100),
    start: [['always', KICK, 1.1], ['near', KICK, 0.3], ['rivalJustDefended', KICK, 0.6], ['always', STEP, 0.3], ['iAmRaised', FEINT, 0.6], ['iAmAhead', RAISE, 0.9], ['always', GUARD, -0.6]] },
];
function birth(id, mode = 'lin') {
  const p = PERSONAS[id], m = new Mind(id, p.t, 'lin');
  const add = (list, k) => { for (const [f, mv, bits] of list) m.anchor[mv * NF + F[f]] += Math.round(bits * Q * k / 64); };
  add(SENSE, p.t.instinct); add(p.start, 64);
  if (mode === 'lin') return m.sync();
  // same character written into the big table (hp, hurt and late features cannot be expressed there)
  const tab = new Mind(id, p.t, 'tab');
  for (let near = 0; near < 2; near++) for (let me = 0; me < 2; me++) for (let r = 0; r < 3; r++) for (let sl = 0; sl < 2; sl++) for (let rl = 0; rl < 2; rl++) for (let pl = 0; pl < 2; pl++) for (let l = 0; l < 3; l++) {
    const row = ((((((near * 2 + me) * 3 + r) * 2 + sl) * 2 + rl) * 2 + pl) * 3 + l);
    const on = ['always', near && 'near', me && 'iAmRaised', r === 1 && 'rivalRaised', r === 2 && 'rivalOpen', sl && 'myStaminaLow', rl && 'rivalStaminaLow', pl && 'myPostureLow', l === 1 && 'rivalJustAttacked', l === 2 && 'rivalJustDefended'].filter(Boolean);
    for (let a = 0; a < NM; a++) { let v = 0; for (const f of on) v += m.anchor[a * NF + F[f]]; tab.anchor[a * tab.nf + row] = v; }
  }
  return tab.sync();
}
const FIELD = () => PERSONAS.map((_, i) => birth(i));

return { PERSONAS, birth, FIELD }; })(); M.personalities = box; }
// ---- fighters
{ const box = (() => {
// Kazzysax's ten fighters. Each = a weapon (what reach does) + a temperament (how he thinks) + seven skills (how well he does it).
const { CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY, OPEN, SKILL_OF } = M.engine;
const { NF, F, Q } = M.mind;
const { COMBOS, combosFor } = M.combos;
const { birth: born, PERSONAS } = M.personalities;
const P = Object.fromEntries(PERSONAS.map((p, i) => [p.name, i]));
// far / near: damage per cent at that distance. x: extra per cent on single moves. take: per cent of damage taken while doing a move.
// bal: one overall damage number per weapon, set by tune.mjs so that no weapon wins too much.
const FIGHTERS = [
  { name: 'Samurai',     weapon: 'Katana',       mind: 'Mirror',    far: 100, near: 100, x: { [PARRY]: 115 }, take: {} },
  { name: 'Ronin',       weapon: 'Dual katanas', mind: 'Showman',   far: 85,  near: 108, x: { [CUT]: 120, [KICK]: 105 }, take: { [GUARD]: 115 } },
  { name: 'Ninja',       weapon: 'Shuriken',     mind: 'Trickster', far: 125, near: 88,  x: { [FEINT]: 112 }, take: { [DODGE]: 80 } },
  { name: 'Spearman',    weapon: 'Spear',        mind: 'Shadow',    far: 120, near: 88,  x: { [THRUST]: 115 }, take: {} },
  { name: 'Archer',      weapon: 'Bow',          mind: 'Scholar',   far: 122, near: 82,  x: { [THRUST]: 110 }, take: { [STEP]: 70 } },
  { name: 'Mage Knight', weapon: 'Magic sword',  mind: 'Avalanche', far: 100, near: 92,  x: { [ENERGY]: 135 }, take: {} },
  { name: 'Berserker',   weapon: 'Greatsword',   mind: 'Berserker', far: 95,  near: 105, x: { [SMASH]: 125, [CUT]: 106 }, take: { [DODGE]: 115 } },
  { name: 'Monk',        weapon: 'Bare hands',   mind: 'Monk',      far: 50,  near: 108, x: { [KICK]: 130 }, take: { [DODGE]: 60 }, regen: 1 },
  { name: 'Assassin',    weapon: 'Daggers',      mind: 'Gambler',   far: 65,  near: 112, x: { [FEINT]: 120 }, take: { [DODGE]: 70 } },
  { name: 'Paladin',     weapon: 'Hammer',       mind: 'Glacier',   far: 90,  near: 100, x: { [SMASH]: 120 }, take: { [GUARD]: 65, [STEP]: 115 } },
];
const BAL = Int32Array.from([95, 104, 94, 87, 92, 107, 104, 100, 105, 105]);
// How strongly each skill counts: per cent at 100 marks above/below 50. Tuned so +30 in any one skill is worth about the same.
const K = { off: [36, 20, 60, 20, 20, 24, 10], shake: 130, lean: 4 };
const FLAT = v => new Array(7).fill(v);
function loadout(id, sk) {
  const f = FIGHTERS[id], off = [new Int32Array(13), new Int32Array(13)], take = new Int32Array(13), lean = new Int32Array(13), avg = Math.trunc(sk.reduce((a, b) => a + b, 0) / 7);
  for (let m = 0; m < 13; m++) { const k = SKILL_OF[m], up = sk[k] - 50;
    for (let n = 0; n < 2; n++) off[n][m] = Math.trunc(Math.trunc((n ? f.near : f.far) * (f.x[m] ?? 100) / 100) * BAL[id] / 100 * (100 + K.off[k] * up / 50) / 100);
    const def = m === GUARD || m === PARRY || m === DODGE || m === STEP || m === BREATHE;
    take[m] = m === OPEN ? 100 : Math.trunc((f.take[m] ?? 100) * (def ? 100 - 2 * K.off[k] * up / 50 : 100) / 100);
    lean[m] = m === OPEN ? 0 : (sk[k] - avg) * K.lean;
  }
  // Passives keep the quiet skills worth buying: Defend softens every hit, Dodge gives breath, Speed... see README
  const all = Math.trunc(100 - (K.guardAll ?? 0) * (sk[3] - 50) / 50 - (K.dodgeAll ?? 0) * (sk[4] - 50) / 50 - (K.speedAll ?? 0) * (sk[5] - 50) / 50);
  return { off, take, all, shake: Math.trunc(100 + K.shake * (sk[2] - 50) / 50), lean, charge: Math.trunc(100 + 2 * K.off[6] * (sk[6] - 50) / 50), regen: f.regen ?? 0 };
}
function make(id, sk = FLAT(50), own = 0) {
  const m = born(P[FIGHTERS[id].mind]); m.id = id; const w = (f, mv, bits) => { m.anchor[mv * NF + F[f]] += Math.round(bits * Q); };
  w('always', ENERGY, 0.6); w('rivalOpen', ENERGY, 1.2); w('rivalEnergyReady', GUARD, 0.4); w('rivalEnergyReady', DODGE, 0.5); // common sense about the special
  if (FIGHTERS[id].far > 110) { w('near', STEP, 1.0); w('always', THRUST, 0.4); }                                            // long weapons like space
  if (FIGHTERS[id].far < 80) { w('always', STEP, 0.9); w('near', STEP, -1.6); w('always', THRUST, -0.5); }                   // short weapons like closing in
  for (let mv = 0; mv < 12; mv++) w('myComboNext', mv, 2.0);                                                                  // born wanting to finish what he started
  m.own = own; return setSkills(m, sk);
}
function setSkills(m, sk) { m.sk = [...sk]; m.load = loadout(m.id, sk); m.load.combos = combosFor(m.id, m.own ?? 0); return m.sync(); }
const copy = m => { const c = m.clone(); c.sk = [...m.sk]; c.own = m.own; return c; };
const HOUSE = (v = 50, own = 0) => FIGHTERS.map((_, i) => make(i, FLAT(v), own));
const give = (m, own) => { m.own = own; return setSkills(m, m.sk); };

return { FIGHTERS, BAL, K, FLAT, loadout, make, setSkills, copy, HOUSE, give }; })(); M.fighters = box; }
// The sword game behind the plug. Everything above this line is sim/v4, untouched; this part only translates.
const E = M.engine, MI = M.mind, FI = M.fighters, CO = M.combos, W = E.NM; const hc = (s, j) => s.raised[j] ? 5 : s.next[j] ? 6 : s.st[j] < 30 ? 4 : s.raised[1 - j] ? 3 : s.near ? (s.hurt[j] ? 2 : 1) : 0;
const buf = new Int32Array(32);
// Boosters. Two boosted skills that work together make a set: up to SET marks on each of the two count double.
// Only his best set counts. Every other booster mark counts a quarter. Trained marks always count in full, and no skill passes 100.
const SET = 15, IN_SET = 200, LOOSE = 25;
const arranged = (x, sets) => { let m = 0, a = -1, b = -1; for (const [p, q] of sets) { const v = Math.min(x.boost[p], x.boost[q], SET); if (v > m) { m = v; a = p; b = q; } }
  return x.marks.map((v, k) => { const s = k === a || k === b ? m : 0; return Math.min(100, v + Math.trunc((s * IN_SET + (x.boost[k] - s) * LOOSE) / 100)); }); };
// In Scarblade a set is the two skills of a combo that he has unlocked.
// How hard a move hits depends on three things, in this order:
// EDGE: how much further trained he is than his rival in everything, CLASH: in the two moves that meet now (tenths of a per cent a mark),
// READ: whether his move answers the rival's. ALL keeps fights as long as before, and EVEN keeps the ten fighters level with each other.
const EDGE = 17, CLASH = 5, MOST = 300, READ = 70, ALL = 62, EVEN = [104, 99, 98, 105, 100, 93, 95, 111, 100, 98];
const force = (s, i, a, b) => { const j = 1 - i, gap = Math.trunc(EDGE * (s.level[i] - s.level[j]) / 7 + CLASH * (s.marks[i][E.SKILL_OF[a]] - s.marks[j][E.SKILL_OF[b]])), e = Math.max(-MOST, Math.min(MOST, Math.trunc(gap / 10))), w = E.PAY[s.near * 169 + a * 13 + b], r = w > 8 ? 100 + READ : w < -8 ? 100 - READ : 100;
  return Math.trunc((e < 0 ? 10000 / (100 - e) : 100 + e) * r * ALL * EVEN[s.kinds[i]] / 1000000); };
const setsOf = (kind, unlocks) => CO.COMBOS[kind].filter((c, k) => unlocks >> k & 1).map(c => c.skills);
game = {
  manifest: { plug: 1, stage: 'stages/scarblade', prices: [{ id: 'signature', what: 'name and colour your energy move', lofi: 50 }], id: 'scarblade', name: 'Scarblade', version: '1.2.0', facts: MI.FEATURES, moves: E.MOVES, forced: E.OPEN, seats: 2, skills: E.SKILLS, maxBeats: 49, contexts: 7, tags: ['bold', 'bold', 'heavy', 'heavy', 'trick', 'guard', 'guard', 'slip', 'trick', 'move', 'rest', 'heavy', ''] },
  start(seats) { const s = E.newState(); s.out = E.newOut(); s.skills = seats.map(x => arranged(x, setsOf(x.kind, x.unlocks))); s.marks = seats.map(x => x.marks); s.kinds = seats.map(x => x.kind); s.level = s.marks.map(m => m.reduce((a, b) => a + b, 0)); s.load = seats.map((x, i) => { const l = FI.loadout(x.kind, s.skills[i]); l.combos = CO.combosFor(x.kind, x.unlocks); return l; }); return s; },
  sets: setsOf,
  see(s, i) { const n = MI.linFeatures(s, i, buf); return Array.from(buf.subarray(0, n)); },
  seeMove: (s, i) => [[MI.NF - 1, s.last[i] < W ? 1 << s.last[i] : 0], [MI.NF - 2, s.next[i]]],
  open: (s, i) => E.legalMask(s, i),
  lean: (s, i) => s.load[i].lean,
  read: (s, i) => [hc(s, 1 - i), s.open[1 - i]],
  worth: (s, i, a, b) => E.PAY[s.near * 169 + a * 13 + b],
  play(s, m, dice) { const f = [force(s, 0, m[0], m[1]), force(s, 1, m[1], m[0])], was = [0, 1].map(i => s.load[i].off.map(o => o[m[i]])), each = g => { for (const i of [0, 1]) for (const k of [0, 1]) s.load[i].off[k][m[i]] = g(was[i][k], f[i]); };
    each((v, x) => Math.trunc(v * x / 100)); E.step(s, m[0], m[1], { u32: dice }, s.out); each(v => v); return s; },
  over: s => E.finished(s) ? { score: [s.hp[0], s.hp[1]] } : null,
  signal(s, i) { const o = s.out, f = o.mv[1 - i]; return [o.dmg[i], o.dmg[1 - i], o.pos[i] - o.pos[1 - i] - o.self[i], o.dmg[1 - i] <= 1 && (o.dmg[i] >= 3 || E.isAttack(f) || f === E.KICK)]; },
  credit(s, i) { const o = s.out, k = E.SKILL_OF[o.mv[i]]; return o.mv[i] === E.OPEN ? null : [k, 4 * (o.dmg[i] - o.dmg[1 - i]) + o.pos[i] - o.pos[1 - i] - o.self[i] - [1, 5, -14, -5, 0, 4, -4][k]]; },
  lead: (s, i) => s.hp[i] - s.hp[1 - i],
  newborn(kind, nature) { const m = FI.make(kind); return { weights: Array.from(m.anchor), loves: [m.temper.love1, m.temper.love2] }; },
  show: s => ({ hp: s.hp, near: s.near, moves: s.out.mv, combo: s.out.done }),
};
