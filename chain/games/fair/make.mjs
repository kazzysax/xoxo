// Makes the versions where training decides: node games/fair/make.mjs
//   scarblade.js    1.2.0, from games/next/scarblade.js   (1.1.0)
//   wall-street.js  2.1.0, from games/wall-street.js      (2.0.0)
// In the versions before, marks hardly counted: an agent 12 levels up won only 2 Scarblade fights in 3, and in Lofi of Wall Street marks made no difference.
// Here the gap between two agents counts, not the mark itself, so it means the same at level 2 as at level 40. What they choose settles the close ones.
import { readFileSync, writeFileSync } from 'node:fs';
const at = f => new URL(f, import.meta.url),
  once = (text, a, b) => {
    if (text.split(a).length !== 2) throw new Error('Not there exactly once: ' + a.slice(0, 60));
    return text.replace(a, () => b);
  };

let s = readFileSync(at('../next/scarblade.js'), 'utf8');
s = once(
  s,
  'const setsOf = (kind',
  `// How hard a move hits depends on three things, in this order:
// EDGE: how much further trained he is than his rival in everything, CLASH: in the two moves that meet now (tenths of a per cent a mark),
// READ: whether his move answers the rival's. ALL keeps fights as long as before, and EVEN keeps the ten fighters level with each other.
const EDGE = 17, CLASH = 5, MOST = 300, READ = 70, ALL = 62, EVEN = [104, 99, 98, 105, 100, 93, 95, 111, 100, 98];
const force = (s, i, a, b) => { const j = 1 - i, gap = Math.trunc(EDGE * (s.level[i] - s.level[j]) / 7 + CLASH * (s.marks[i][E.SKILL_OF[a]] - s.marks[j][E.SKILL_OF[b]])), e = Math.max(-MOST, Math.min(MOST, Math.trunc(gap / 10))), w = E.PAY[s.near * 169 + a * 13 + b], r = w > 8 ? 100 + READ : w < -8 ? 100 - READ : 100;
  return Math.trunc((e < 0 ? 10000 / (100 - e) : 100 + e) * r * ALL * EVEN[s.kinds[i]] / 1000000); };
const setsOf = (kind`,
);
s = once(
  s,
  's.skills = seats.map(x => arranged(x, setsOf(x.kind, x.unlocks)));',
  's.skills = seats.map(x => arranged(x, setsOf(x.kind, x.unlocks))); s.marks = seats.map(x => x.marks); s.kinds = seats.map(x => x.kind); s.level = s.marks.map(m => m.reduce((a, b) => a + b, 0));',
);
s = once(
  s,
  'play(s, m, dice) { E.step(s, m[0], m[1], { u32: dice }, s.out); return s; }',
  `play(s, m, dice) { const f = [force(s, 0, m[0], m[1]), force(s, 1, m[1], m[0])], was = [0, 1].map(i => s.load[i].off.map(o => o[m[i]])), each = g => { for (const i of [0, 1]) for (const k of [0, 1]) s.load[i].off[k][m[i]] = g(was[i][k], f[i]); };
    each((v, x) => Math.trunc(v * x / 100)); E.step(s, m[0], m[1], { u32: dice }, s.out); each(v => v); return s; }`,
);
writeFileSync(at('scarblade.js'), once(s, "version: '1.1.0'", "version: '1.2.0'"));

let w = readFileSync(at('../wall-street.js'), 'utf8');
w = once(w, 'm: seats.map(x => x.marks.map((v, k) => v + x.boost[k])), sig', 'm: edges(seats.map(x => x.marks.map((v, k) => v + T(x.boost[k] / 4)))), sig');
w = once(
  w,
  'const size = d =>',
  `// Trained marks count in full and boosters a quarter, so LOFI can't buy what practice gives. What a mark is worth here is how far he is ahead of the rest of the table in it: in thousandths of a price, a mark. Nobody gets more than MOST.
const EDGE = [25, 25, 70], MOST = 700;
const edges = all => all.map((x, i) => x.map((v, k) => { let o = 0; for (let j = 0; j < all.length; j++) if (j !== i) o += all[j][k]; return cl(T(EDGE[k] * (v * (all.length - 1) - o) / (all.length - 1)), -MOST, MOST); }));
const size = d =>`,
);
writeFileSync(at('wall-street.js'), once(w, "version: '2.0.0'", "version: '2.1.0'"));
