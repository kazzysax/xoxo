// One agent teaching another. The pupil plays his own practice matches and the mentor marks every choice he makes: "here I would have done this".
// The pupil leans towards it. Watching a mentor play was tried first and taught nothing (results/mentor.txt): the pupil has to meet his own mistakes.
// What the mentor passes on is only what practice taught him. The pupil's character stays his own, so two pupils of one mentor stay different.
import { run, add, seedFrom, TQ, SKILL_CAP } from './brain.mjs';
import { EXP2 } from './sword/mind.mjs';

/** How many of the session's practice matches are marked. The rest are ordinary practice. */
export const MARKED = 20;

const exp2 = q => {
  const c = q < -4096 ? -4096 : q;
  return Math.trunc(EXP2[c & 255] / (1 << -(c >> 8)));
};
const cap = (v, c) => (v > c ? c : v < -c ? -c : v);

/** How likely each open move is with these weights, in 65536ths, for what the pupil saw on this beat. The same sum as in brain.mjs. */
function chances(w, nf, nm, focus, x) {
  const l = new Float64Array(nm),
    p = new Float64Array(nm);
  let best = -1e9,
    sum = 0;
  for (let a = 0; a < nm; a++)
    if (x.p[a] || a === x.move) {
      let v = 0;
      for (const f of x.facts) v += w[a * nf + f];
      for (const [f, m] of x.extra) if ((m >> a) & 1) v += w[a * nf + f];
      l[a] = Math.trunc((Math.trunc(v / TQ) * focus) / 64);
      if (l[a] > best) best = l[a];
    }
  for (let a = 0; a < nm; a++)
    if (x.p[a] || a === x.move) {
      p[a] = exp2(l[a] - best);
      sum += p[a];
    }
  for (let a = 0; a < nm; a++) p[a] = Math.trunc((p[a] * 65536) / sum);
  return p;
}

/**
 * The marked part of a session. Changes `mind`, the pupil's. `mentor` is a mind of the same game.
 * Returns how many of them he won. How much sticks depends on the pupil's Learning, as in ordinary practice.
 */
export function mark(game, mind, seat, mentor, partners, seed, { matches = MARKED, counts = null, beat = null } = {}) {
  const { nf, nm, nk, ks } = mind,
    N = game.manifest.seats,
    focus = mind.nature.focus,
    study = seat.gen ? 50 + seat.gen[3] : 100,
    hi = Float64Array.from(mind.learned, v => v * TQ),
    his = Float64Array.from(mind.born, (v, k) => (v + mentor.learned[k]) * TQ),
    o = nf * nm,
    nS = nk ? ks / nk : 0;
  const lean = x => {
    if (x.p && !x.forced) {
      const want = chances(his, nf, nm, focus, x),
        does = chances(mind.w, nf, nm, focus, x);
      for (let b = 0; b < nm; b++) {
        const d = Math.trunc(((want[b] - does[b]) * study) / 480);
        if (!d) continue;
        for (const f of x.facts) hi[b * nf + f] += d;
        for (const [f, m] of x.extra) if ((m >> b) & 1) hi[b * nf + f] += d;
      }
    }
    if (nk && x.sense)
      for (let n = 0; n < nk; n++) {
        const at = w => {
          let v = 0;
          for (let z = 0; z < nS; z++) v += w[o + n * nS + z] * x.sense[z];
          return cap(Math.trunc(v / (TQ * 256)), 100);
        };
        const e = at(his) - at(mind.w);
        for (let z = 0; z < nS; z++) hi[o + n * nS + z] += Math.trunc((e * x.sense[z] * study) / 400);
      }
  };
  let wins = 0;
  for (let g = 0; g < matches; g++) {
    const me = g % N;
    let t = g * (N - 1);
    const table = Array.from({ length: N }, (_, j) => (j === me ? { mind, seat } : partners[t++ % partners.length]));
    const r = run(
      game,
      table.map(x => x.mind),
      table.map(x => x.seat),
      seedFrom(seed, 'mark', g),
      {
        beat: (s, d) => {
          lean(d[me]);
          if (counts) add(counts, d[me].did);
          beat?.(s, me);
        },
      },
    );
    if (r.winner === me) wins++;
    for (let k = 0; k < hi.length; k++) {
      hi[k] = cap(hi[k], SKILL_CAP * TQ);
      mind.w[k] = mind.born[k] * TQ + hi[k];
    }
  }
  for (let k = 0; k < hi.length; k++) mind.learned[k] = Math.trunc(hi[k] / TQ);
  mind.sync();
  return wins;
}
