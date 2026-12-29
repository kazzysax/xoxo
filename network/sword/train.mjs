// Learning. Practice = policy gradient with a critic (moves `skill`). Sparring by hand = imitation (moves `anchor`).
import { NM, OPEN, CUT, THRUST, SMASH, FEINT, DODGE, PARRY, STEP, KICK, isAttack, legalMask, Rng, seedFrom } from './engine.mjs';
import { Mind, NF, Q, TQ, duel, decide } from './mind.mjs';

export const SESSION_DUELS = 40;
export const COOL = 224;                  // a session ends at 1/8 of its first step size, so the last habit does not win by accident
export const SKILL_CAP = Q + 128;         // practice can never add more than 1.5 bits to one preference
export const ANCHOR_CAP = 6 * Q;
export const TIRED = [256, 96, 32]; // step size of the 1st, 2nd, 3rd session of a day (Q8); a 4th is refused, not charged

class Rec { // one fighter's memory of one duel
  constructor() { this.f = []; this.n = []; this.p = []; this.a = []; this.r = []; this.l = []; this.x = []; }
  push(act, n, pr, a, last, next) { this.x.push(next); this.l.push(last); this.f.push(act.slice(0, n)); this.n.push(n); this.p.push(Float64Array.from(pr)); this.a.push(a); }
  value(out, i, t) { return Math.trunc((out.dmg[i] * t.hunger - out.dmg[1 - i] * t.caution) * 16 / 16) + (out.pos[i] - out.pos[1 - i] - out.self[i]) * 4; } // Q4 hp
  reward(out, i, a, t) { let r = this.value(out, i, t); if (a === t.love1 || a === t.love2) { const foe = out.mv[1 - i]; if (out.dmg[1 - i] <= 1 && (out.dmg[i] >= 3 || isAttack(foe) || foe === KICK)) r += t.flair * 2; } this.r.push(r); } // a loved move only pays when it works
  late(out, i, t) { if (this.r.length) this.r[this.r.length - 1] += this.value(out, i, t); }
  finish(w, t) { this.w = w * 160; }
}
export function learnFromDuel(m, hi, chi, rec, rate) { // hi, chi: skill and critic at training precision
  const { nf } = m, t = m.temper, T = rec.a.length; let G = rec.w;
  for (let k = T - 1; k >= 0; k--) {
    G = Math.trunc(G * t.patience / 256) + rec.r[k];
    const f = rec.f[k], p = rec.p[k], a = rec.a[k];
    let v = 0; for (const x of f) v += chi[x]; v = Math.trunc(v / TQ);
    let adv = G - v; if (adv > 1600) adv = 1600; else if (adv < -1600) adv = -1600;
    const cs = Math.trunc(adv * 20 * rate / 256); for (const x of f) chi[x] += cs;
    const g = Math.trunc(adv * t.learn * rate / 8192);
    for (let b = 0; b < NM; b++) if (p[b] || b === a) {
      const d = Math.trunc(g * ((b === a ? 65536 : 0) - p[b]) / 65536 * LR); if (!d) continue;
      const o = b * nf; for (const x of f) hi[o + x] += d; if (b === rec.l[k]) hi[o + nf - 1] += d; if (rec.x[k] >> b & 1) hi[o + nf - 2] += d;
    }
  }
}
export let LR = 40; export const setLR = v => { LR = v; };
const cap = (v, c) => v > c ? c : v < -c ? -c : v;

// One paid or free practice session: 40 duels against a list of partners. opts.dayIndex = nth session today.
export function practice(m, partners, seed, opts = {}) {
  const rate = opts.rate ?? (opts.dayIndex === undefined ? 256 : TIRED[opts.dayIndex] ?? 0);
  const hi = Float64Array.from(m.skill, v => v * TQ), chi = Float64Array.from(m.critic, v => v * TQ), n = opts.duels ?? SESSION_DUELS;
  const pick = new Rng(seedFrom(seed.toString('hex'), 'partners'));
  let wins = 0;
  for (let g = 0; g < n; g++) {
    const foe = partners[pick.below(partners.length)], rec = new Rec(), seat = g & 1;
    const r = duel(seat ? foe : m, seat ? m : foe, seedFrom(seed.toString('hex'), g), { rec: seat ? [null, rec] : [rec, null], after: opts.after ? x => opts.after(x, seat) : undefined });
    if (r.win === seat) wins++;
    learnFromDuel(m, hi, chi, rec, Math.trunc(rate * (256 - Math.trunc(COOL * g / n)) / 256)); 
    for (let k = 0; k < hi.length; k++) { hi[k] = cap(hi[k], (opts.cap ?? SKILL_CAP) * TQ); m.w[k] = m.anchor[k] * TQ + hi[k]; }
    if (m.mode === 'lin') for (const l of m.lessons) m.w[l.move * NF + l.when] += l.bits * TQ;
  }
  // sleep: skill relaxes toward character. This is what makes returns diminish.
  const pull = opts.noPull ? 0 : m.temper.pull;
  for (let k = 0; k < hi.length; k++) { const v = Math.trunc(hi[k] / TQ); m.skill[k] = v - Math.trunc(v * pull * rate / (1024 * 256)); }
  for (let k = 0; k < chi.length; k++) m.critic[k] = cap(Math.trunc(chi[k] / TQ), 30000);
  m.sessions++; m.sync();
  return wins / n;
}

// Sparring by hand. teacher = {script}. The fighter faces you and studies your seat: "in that spot, you did that".
// only = a feature id: write the lesson on that one fact (used by the "teach this move" drill), so the rest of his game is untouched.
export function imitate(m, s, i, move, target = 'anchor', gain = 256, only = -1) {
  const mask = legalMask(s, i); if (!mask || !(mask >> move & 1)) return;
  const act = new Int32Array(24), pr = new Float64Array(NM), n = m.feat(s, i, act);
  decide(m, s, i, null, ZERO, act, n, pr, null);
  const arr = m[target], C = target === 'anchor' ? ANCHOR_CAP : SKILL_CAP;
  for (let a = 0; a < NM; a++) if (mask >> a & 1) {
    const d = Math.trunc(((a === move ? 65536 : 0) - pr[a]) * m.temper.docility * gain / (65536 * 256)); if (!d) continue;
    const again = a === s.last[i] ? 1 : 0;
    if (s.next[i] >> a & 1 && (only < 0 || only === m.nf - 2)) { const x = a * m.nf + m.nf - 2; arr[x] = cap(arr[x] + d, C); m.w[x] = (m.anchor[x] + m.skill[x]) * TQ; }
    for (let k = 0; k < n + again; k++) { if (only >= 0 && (k >= n || act[k] !== only)) continue; const x = a * m.nf + (k < n ? act[k] : m.nf - 1); arr[x] = cap(arr[x] + d, C); m.w[x] = (m.anchor[x] + m.skill[x]) * TQ; }
  }
}
// Scar practice: half the partners are the real rival who beat you, half the usual house. A scar is good for 3 of these.
export const SCAR_SESSIONS = 3;
export const scarPartners = (rival, house) => [...house.map(() => rival), ...house];
// Healing a scar: 3 scar sessions, then what they changed is written into the anchor, so later practice cannot wash it out.
export const SCAR_KEEP = Q; // one scar moves one preference by at most 1 bit for good
export function healScar(m, rival, house, tag, keep = true) {
  const before = Int32Array.from(m.skill);
  for (let d = 0; d < SCAR_SESSIONS; d++) practice(m, scarPartners(rival, house), seedFrom(tag, 'scar', d));
  if (keep) for (let k = 0; k < before.length; k++) { const d = cap(m.skill[k] - before[k], SCAR_KEEP); const a = cap(m.anchor[k] + d, ANCHOR_CAP); m.skill[k] -= a - m.anchor[k]; m.anchor[k] = a; }
  return m.sync();
}
const ZERO = { u32: () => 0 };
// opts.copyAll = true copies every move (the first version; it made fighters weaker, see README).
export function spar(m, teacher, exchanges, seed, opts = {}) {
  const foe = opts.foe ?? m; let done = 0, g = 0;
  while (done < exchanges) {
    const seat = g & 1; let before = null, mv = OPEN;
    const script = { script: (s, i, rng) => { before = structuredClone(s); return mv = teacher.script(s, i, rng); } };
    const after = out => { if (!before || mv === OPEN || done >= exchanges) { before = null; return; }
      const v = 4 * (out.dmg[seat] - out.dmg[1 - seat]) + out.pos[seat] - out.pos[1 - seat] - out.self[seat];
      const gain = opts.copyAll ? 256 : v > 4 ? 256 : v >= -4 ? 96 : 0; // worked / neutral / got punished
      if (gain) imitate(m, before, seat, mv, 'anchor', gain); done++; before = null; };
    duel(seat ? foe : script, seat ? script : foe, seedFrom(seed.toString('hex'), 'spar', g++), { after });
  }
  m.spars++; m.sync(); return done;
}
