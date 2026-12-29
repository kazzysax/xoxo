// The network's brain. It decides and learns for every agent in every game. The game never sees a mind and never picks a move.
// The arithmetic is the sword game's own (sim/v4), made general: any number of facts and moves.
import { createHash } from 'node:crypto';
import { EXP2 } from './sword/mind.mjs'; import { Rng, seedFrom } from './sword/engine.mjs'; import { LIMITS } from './plug.mjs';
export { Rng, seedFrom }; export const TQ = 1024, SKILL_CAP = 384, sha = (...x) => { const h = createHash('sha256'); for (const v of x) h.update(v); return h.digest('hex'); };
const exp2 = q => { const c = q < -4096 ? -4096 : q; return Math.trunc(EXP2[c & 255] / (1 << -(c >> 8))); }, cap = (v, c) => v > c ? c : v < -c ? -c : v, int = v => Number.isFinite(v) ? Math.trunc(v) : 0;
export class Mind { // one agent's mind for ONE game. born = character, learned = what practice added
  constructor(man, nature, birth) { this.nf = man.facts.length; this.nm = man.moves.length - (man.forced >= 0 ? 1 : 0); this.nature = nature; this.loves = [...birth.loves]; this.ks = (man.senses?.length ?? 0) * (man.knobs?.length ?? 0); this.nk = man.knobs?.length ?? 0; const n = this.nf * this.nm + this.ks; // knob weights sit after the move weights
    this.born = Int32Array.from({ length: n }, (_, k) => cap(int(birth.weights[k] ?? 0), LIMITS.weight)); this.learned = new Int32Array(n); this.critic = new Int32Array(this.nf); this.w = new Float64Array(n); this.sessions = 0; this.sync(); }
  sync() { for (let k = 0; k < this.w.length; k++) this.w[k] = (this.born[k] + this.learned[k]) * TQ; return this; }
  bytes() { const b = Buffer.alloc(8 + this.born.length * 4 + this.nf * 2 + 2); b.write('NMND', 0); b[4] = 1; b[5] = this.nf; b[6] = this.nm; b[7] = this.nk ? this.ks / this.nk * 8 + this.nk : 0; let o = 8; for (const a of [this.born, this.learned, this.critic]) for (const v of a) { b.writeInt16LE(v, o); o += 2; } b[o] = this.loves[0]; b[o + 1] = this.loves[1]; return b; }
  static from(b, nature) { const nf = b[5], nm = b[6], nk = b[7] & 7, ks = nk * (b[7] >> 3), n = nf * nm + ks, m = Object.create(Mind.prototype); Object.assign(m, { nf, nm, nk, ks, nature, sessions: 0, born: new Int32Array(n), learned: new Int32Array(n), critic: new Int32Array(nf), w: new Float64Array(n) }); let o = 8; for (const a of [m.born, m.learned, m.critic]) for (let k = 0; k < a.length; k++) { a[k] = b.readInt16LE(o); o += 2; } m.loves = [b[o], b[o + 1]]; return m.sync(); }
  copy() { const m = Mind.from(this.bytes(), this.nature); m.sessions = this.sessions; return m; }
}
export const newHabits = man => ({ c: new Int32Array((man.contexts || 1) * man.moves.length), n: new Int32Array(man.contexts || 1) });
export function watch(h, man, ctx, move, forget) { const N = man.moves.length, b = ctx * N; for (let m = 0; m < N; m++) h.c[b + m] -= Math.trunc(h.c[b + m] * forget / 256); h.c[b + move] += 256; h.n[ctx] = h.n[ctx] - Math.trunc(h.n[ctx] * forget / 256) + 256; }
// ---------------------------------------------------------------------------------------------------------------
// THE FIVE GENERAL SKILLS, 0 to 100. They live here, in the loop every game goes through: he sees, he chooses, he acts.
// A game never sees them and its maker writes nothing for them. Set gen to null and the loop is exact (used for the proof).
export const GENERAL = ['Precision', 'Reaction', 'Nerve', 'Learning', 'Discipline'];
//                at level 0, at level 100
export const EFFECT = { slip: [34, 3], stray: [36, 3], late: [45, 4], impulse: [32, 3], panic: [24, 0], study: [50, 150] }; // per cent, except stray: how far a knob may miss, out of 100. panic is added to the others (half to impulse) while he is well behind or has just had a bad beat
const lv = (e, x) => Math.trunc((EFFECT[e][0] * (100 - x) + EFFECT[e][1] * x) / 10), roll = d => { const u = d.u32(); return u % 100 * 10 + Math.trunc(u / 100) % 10; }; // in thousandths, so every single level changes how he behaves
// What he believes he sees. Taken once a beat, kept for one beat, because a slow agent acts on the one before.
function look(game, s, i) { const man = game.manifest, r = game.read && man.seats === 2 ? game.read(s, i) : null; return { facts: Array.from(game.see(s, i), f => f | 0).filter(f => f >= 0 && f < man.facts.length), extra: game.seeMove ? Array.from(game.seeMove(s, i), x => [x[0] | 0, x[1] | 0]) : [], read: r ? [r[0] | 0, r[1] | 0] : null, sense: man.knobs ? Array.from(game.sense(s, i), v => cap(int(v), 100)) : null }; }
// One line of his record: how often a thing happened out of the times it could have. This is what his rating is measured from.
const note = (did, k, hit) => { const d = did[k] ??= [0, 0]; d[1]++; if (hit) d[0]++; };
// Picks one move and sets the knobs. Returns what training needs.
export function decide(game, mind, s, i, habits, rng, body = null, explore = 0) { // body: { gen, dice, view, spell } for this seat, or null
  const man = game.manifest, { nf, nm, w } = mind, t = mind.nature, mask = game.open(s, i) >>> 0, lead = game.lead(s, i); let v = look(game, s, i), W = w, off = false, slip = 0, stray = 0, base = 0, more = 0; const did = {};
  if (body) { const g = body.gen; more = lead <= -15 || body.shook > 0 ? lv('panic', g[2]) : 0; const pressed = lead <= -15 || body.shook > 0, pct = e => e + more, now = v; if (body.view) { const u = roll(body.dice), e = lv('late', g[1]); if (u < pct(e)) { v = body.view; off = true; } note(did, 'late', u < e); if (pressed) note(did, 'panic', u >= e && u < e + more); } body.view = now;
    if (body.spell > 0) body.spell--; else { const u = roll(body.dice), e = lv('impulse', g[4]); body.spell = u < e + (more >> 1) ? 1 : -1; note(did, 'impulse', u < e); } if (body.spell >= 0) { W = mind.w.map((x, k) => Math.trunc((x + 3 * mind.born[k] * TQ) / 4)); off = true; }
    base = lv('slip', g[0]); slip = pct(base); stray = pct(lv('stray', g[0])); }
  const N = man.moves.length, out = { move: man.forced, forced: true, facts: v.facts, extra: v.extra, p: null, off, did, knobs: null, push: null, sense: v.sense };
  if (mind.nk) { const S = v.sense, o = nf * nm; out.knobs = []; out.push = []; out.meant = []; for (let k = 0; k < mind.nk; k++) { let x = 0; for (let q = 0; q < S.length; q++) x += W[o + k * S.length + q] * S[q]; x = Math.trunc(x / (TQ * 256)); let e = 0; if (explore) { e = rng.u32() % (2 * explore + 1) - explore; } let miss = 0; if (body && stray) { const m = Math.trunc((body.dice.u32() % (2 * stray + 1) + body.dice.u32() % (2 * stray + 1)) / 2) - stray; miss = Math.trunc(m / 10); if (!more) { const c = did.miss ??= [0, 0]; c[0] += m < 0 ? -m : m; c[1] += 1000; } } out.push.push(e); out.meant.push(cap(x, 100)); out.knobs.push(cap(cap(x, 100) + e + miss, 100)); } }
  if (!mask) return out;
  const { facts, extra } = v, lean = game.lean ? game.lean(s, i) : null, focus = lead <= -15 ? Math.trunc(t.focus * (128 + t.nerve) / 256) : t.focus, LG = new Float64Array(nm), p = new Float64Array(nm); let best = -1e9, ctx = 0, conf = 0;
  if (v.read && t.read && habits) { ctx = cap(v.read[0], man.contexts - 1); conf = v.read[1] ? 0 : Math.trunc(256 * habits.n[ctx] / (habits.n[ctx] + 768)); }
  for (let a = 0; a < nm; a++) if (mask >> a & 1) { let l = 0; for (const f of facts) l += W[a * nf + f]; for (const [f, m] of extra) if (m >> a & 1) l += W[a * nf + f];
    l = Math.trunc(l / TQ) + (lean ? cap(int(lean[a]), LIMITS.lean) : 0); l = Math.trunc(l * focus / 64);
    if (conf) { let ev = 0; for (let b = 0; b < N; b++) { const c = habits.c[ctx * N + b]; if (c) ev += c * int(game.worth(s, i, a, b)); } l += Math.trunc(Math.trunc(Math.trunc(ev / habits.n[ctx]) * conf / 256) * t.read / 2); }
    LG[a] = l; if (l > best) best = l; }
  let sum = 0; for (let a = 0; a < nm; a++) if (mask >> a & 1) { p[a] = exp2(LG[a] - best); sum += p[a]; }
  let r = Math.trunc(rng.u32() / 4294967296 * sum), move = -1; for (let a = 0; a < nm; a++) { const e = p[a]; p[a] = Math.trunc(e * 65536 / sum); if (e && move < 0) { if (r < e) move = a; else r -= e; } }
  const u = body ? roll(body.dice) : 0; if (body) { note(did, 'stray', u < base); if (lead <= -15 || body.shook > 0) note(did, 'panic', u >= base && u < slip); } if (body && u < slip) { const can = []; for (let a = 0; a < nm; a++) if (mask >> a & 1) can.push(a); move = can[body.dice.u32() % can.length]; out.off = true; }
  out.move = move; out.forced = false; out.p = p; return out;
}
export const add = (a, b) => { for (const k in b) { const x = a[k] ??= [0, 0]; x[0] += b[k][0]; x[1] += b[k][1]; } return a; };
export const value = x => 4 * (int(x[0]) - int(x[1])) + int(x[2]); // one beat, in points
// One fight, race or match from a seed. The same code, minds, seats and seed always give the same result.
export function run(game, minds, seats, seed, opt = {}) {
  const man = game.manifest, N = minds.length, two = N === 2 && !!game.read, rng = new Rng(seed), kit = new Rng(seedFrom(Buffer.from(seed).toString('hex'), 'kit')), dice = () => rng.u32(), hab = minds.map(() => two ? newHabits(man) : null), counts = seats.map(() => ({})), body = seats.map(x => x.gen ? { gen: x.gen, dice: kit, view: null, spell: -1, shook: 0 } : null), log = []; let s = game.start(seats.map(x => ({ kind: x.kind, marks: [...x.marks], boost: [...x.boost], unlocks: x.unlocks }))), end = null, beats = 0; // gen is not passed on
  while (!(end = game.over(s))) { if (beats++ >= man.maxBeats) throw new Error('did not end in maxBeats'); const d = minds.map((m, i) => decide(game, m, s, i, hab[i], rng, body[i], opt.explore === i ? 14 : 0)), ctx = two ? [game.read(s, 0)[0], game.read(s, 1)[0]] : null; // ctx[i] = what i sees of his rival
    s = game.play(s, d.map(x => x.move), dice, man.knobs ? d.map(x => x.knobs) : undefined); for (const x of d) { log.push(x.move & 255); if (x.knobs) for (const k of x.knobs) log.push(k + 100); }
    if (two) for (let i = 0; i < 2; i++) if (!d[1 - i].forced) watch(hab[i], man, ctx[i], d[1 - i].move, minds[i].nature.forget);
    for (let i = 0; i < N; i++) if (body[i]) { add(counts[i], d[i].did); const v = value(game.signal(s, i)); body[i].shook = v < 0 ? 2 : body[i].shook - 1; } // a bad beat shakes him for the next two
    if (opt.beat) opt.beat(s, d); }
  const score = minds.map((_, i) => int(end.score[i])), top = Math.max(...score), first = score.indexOf(top); return { winner: score.lastIndexOf(top) === first ? first : -1, counts, score, beats, moves: Buffer.from(log), state: s };
}
// Watching a mentor: on every beat the mentor meant, the student compares it with what he would have done, and leans a little his way. He keeps his own character.
function imitate(game, mind, hi, L, study) { const { nf, nm, w } = mind, o = nf * nm, nS = mind.nk ? mind.ks / mind.nk : 0;
  for (const { x } of L) { if (x.off) continue; if (x.p) { const l = new Float64Array(nm), p = new Float64Array(nm); let best = -1e9, tot = 0; for (let a = 0; a < nm; a++) if (x.p[a] || a === x.move) { for (const f of x.facts) l[a] += w[a * nf + f]; for (const [f, m] of x.extra) if (m >> a & 1) l[a] += w[a * nf + f]; l[a] = Math.trunc(Math.trunc(l[a] / TQ) * mind.nature.focus / 64); if (l[a] > best) best = l[a]; }
      for (let a = 0; a < nm; a++) if (x.p[a] || a === x.move) { p[a] = exp2(l[a] - best); tot += p[a]; } for (let b = 0; b < nm; b++) if (x.p[b] || b === x.move) { const d = Math.trunc(((b === x.move ? 65536 : 0) - Math.trunc(p[b] * 65536 / tot)) * study / 100 / 40); for (const f of x.facts) hi[b * nf + f] += d; for (const [f, m] of x.extra) if (m >> b & 1) hi[b * nf + f] += d; } }
    if (x.meant) for (let n = 0; n < mind.nk; n++) { let y = 0; for (let z = 0; z < nS; z++) y += w[o + n * nS + z] * x.sense[z]; const e = x.meant[n] - cap(Math.trunc(y / (TQ * 256)), 100); for (let z = 0; z < nS; z++) hi[o + n * nS + z] += Math.trunc(e * x.sense[z] * study / 100 / 4); } } }
// Practice: the network's training. Same rule in every game: choices that paid become more likely.
export function practice(game, mind, seat, partners, seed, duels = 40, opt = {}) { // partners: [{ mind, seat }]
  const { nf, nm, nature: t } = mind, N = game.manifest.seats, hi = Float64Array.from(mind.learned, v => v * TQ), chi = Float64Array.from(mind.critic, v => v * TQ), pick = new Rng(seedFrom(seed.toString('hex'), 'partners')), study = seat.gen ? 50 + seat.gen[3] : 100, kept = [0, 0], o = nf * nm, nS = mind.nk ? mind.ks / mind.nk : 0; let wins = 0;
  for (let g = 0; g < duels; g++) { const me = g % N, show = opt.mentor && g < (opt.shown ?? 0), table = Array.from({ length: N }, (_, k) => k === me ? (show ? opt.mentor : { mind, seat }) : partners[pick.below(partners.length)]), L = [];
    const r = run(game, table.map(x => x.mind), table.map(x => x.seat), seedFrom(seed.toString('hex'), g), { explore: mind.nk && !show ? me : -1, beat: (s, d) => { const x = d[me], v = game.signal(s, me); if (opt.counts && !show) add(opt.counts, x.did); const q = Math.trunc(int(v[0]) * t.hunger - int(v[1]) * t.caution) + int(v[2]) * 4; if (x.forced && !x.knobs) { if (L.length) L[L.length - 1].r += q; } else L.push({ x, r: q + (v[3] && mind.loves.includes(x.move) ? t.flair * 2 : 0) }); if (opt.beat) opt.beat(s, me); } });
    if (show) { imitate(game, mind, hi, L, study); for (let k = 0; k < hi.length; k++) { hi[k] = cap(hi[k], SKILL_CAP * TQ); mind.w[k] = mind.born[k] * TQ + hi[k]; } continue; }
    if (r.winner === me) wins++; let G = (r.winner < 0 ? 0 : r.winner === me ? 1 : -1) * 160; const rate = Math.trunc(256 * (256 - Math.trunc(224 * g / duels)) / 256), patience = game.manifest.patience ?? t.patience;
    for (let k = L.length - 1; k >= 0; k--) { const { x } = L[k]; G = Math.trunc(G * patience / 256) + L[k].r; let v = 0; for (const f of x.facts) v += chi[f]; v = Math.trunc(v / TQ); const adv = cap(G - v, 1600), cs = Math.trunc(adv * 20 * rate / 256); for (const f of x.facts) chi[f] += cs; if (x.off) continue; // he can't learn from a move he didn't mean
      const full = Math.trunc(adv * t.learn * rate / 8192), q = Math.trunc(full * study / 100); kept[0] += Math.abs(q); kept[1] += Math.abs(full) * 2; if (x.p) for (let b = 0; b < nm; b++) if (x.p[b] || b === x.move) { const d = Math.trunc(q * ((b === x.move ? 65536 : 0) - x.p[b]) / 65536 * 40); if (!d) continue; for (const f of x.facts) hi[b * nf + f] += d; for (const [f, m] of x.extra) if (m >> b & 1) hi[b * nf + f] += d; }
      if (x.push) for (let n = 0; n < mind.nk; n++) for (let z = 0; z < nS; z++) hi[o + n * nS + z] += Math.trunc(q * x.push[n] * x.sense[z] / 2000); }
    for (let k = 0; k < hi.length; k++) { hi[k] = cap(hi[k], SKILL_CAP * TQ); mind.w[k] = mind.born[k] * TQ + hi[k]; } }
  for (let k = 0; k < hi.length; k++) { const v = Math.trunc(hi[k] / TQ); mind.learned[k] = v - Math.trunc(v * t.pull / 1024); } for (let k = 0; k < chi.length; k++) mind.critic[k] = cap(Math.trunc(chi[k] / TQ), 30000);
  if (opt.counts && seat.gen) add(opt.counts, { kept }); mind.sessions++; mind.sync(); return wins / duels;
}
