// Version 1.1 of Scarblade and 2.1 of Lofi of Wall Street: the same games, where HOW boosters are arranged counts for more than how many there are.
//   node games/next/make.mjs     writes both files here from the ones that are live. Nothing else in the games changes.
import { readFileSync, writeFileSync } from 'node:fs';
// times: what a mark in a set is worth, in per cent, measured so that a full set gives about the same edge in both games. most: where a skill stops.
const SETS = (words, times, most) => `
// Boosters. Two boosted skills that work together make a set: up to SET marks on each of the two count ${words} times.
// Only his best set counts. Every other booster mark counts a quarter. Trained marks always count in full, and no skill passes ${most}.
const SET = 15, IN_SET = ${times}, LOOSE = 25;
const arranged = (x, sets) => { let m = 0, a = -1, b = -1; for (const [p, q] of sets) { const v = Math.min(x.boost[p], x.boost[q], SET); if (v > m) { m = v; a = p; b = q; } }
  return x.marks.map((v, k) => { const s = k === a || k === b ? m : 0; return Math.min(${most}, v + Math.trunc((s * IN_SET + (x.boost[k] - s) * LOOSE) / 100)); }); };
`;
const once = (t, from, to) => {
  if (t.split(from).length !== 2) throw new Error('The live game no longer holds: ' + from.slice(0, 60));
  return t.replace(from, () => to);
};
const live = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'),
  save = (f, t) => writeFileSync(new URL(f, import.meta.url), t);

let s = live('scarblade.js');
s = once(
  s,
  'const buf = new Int32Array(32);',
  'const buf = new Int32Array(32);' +
    SETS('two and a half', 250, 100) +
    '// In Scarblade a set is the two skills of a combo that he has unlocked.\nconst setsOf = (kind, unlocks) => CO.COMBOS[kind].filter((c, k) => unlocks >> k & 1).map(c => c.skills);',
);
s = once(
  s,
  's.skills = seats.map(x => x.marks.map((v, k) => v + x.boost[k]));',
  's.skills = seats.map(x => arranged(x, setsOf(x.kind, x.unlocks)));',
);
s = once(s, "name: 'Scarblade', version: '1.0.0'", "name: 'Scarblade', version: '1.1.0'");
s = once(s, '  see(s, i) { const n = MI.linFeatures', '  sets: setsOf,\n  see(s, i) { const n = MI.linFeatures');
save('scarblade.js', s);

let w = live('wall-street.js');
w = once(
  w,
  '\ngame = {',
  SETS('twelve', 1200, 250) +
    '// In Lofi of Wall Street any two of the three skills work together, and the third stays plain.\nconst setsOf = () => [[HAGGLE, BUILDER], [BUILDER, LANDLORD], [HAGGLE, LANDLORD]];\ngame = {',
);
w = once(w, 'm: seats.map(x => x.marks.map((v, k) => v + x.boost[k]))', 'm: seats.map(x => arranged(x, setsOf()))');
w = once(w, "name: 'Lofi of Wall Street', version: '2.0.0'", "name: 'Lofi of Wall Street', version: '2.1.0'");
w = once(w, '  see(s, i) {', '  sets: setsOf,\n  see(s, i) {');
save('wall-street.js', w);
