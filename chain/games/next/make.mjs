// Version 1.1 of Scarblade: the same game, where HOW boosters are arranged counts for more than how many there are.
// Lofi of Wall Street stays as it is: a player's own skills there move the result by 2 or 3 per cent at most, so boosters can't do more either.
//   node games/next/make.mjs     writes the file here from the one that is live. Nothing else in the game changes.
import { readFileSync, writeFileSync } from 'node:fs';
const SETS = `
// Boosters. Two boosted skills that work together make a set: up to SET marks on each of the two count double.
// Only his best set counts. Every other booster mark counts a quarter. Trained marks always count in full, and no skill passes 100.
const SET = 15, IN_SET = 200, LOOSE = 25;
const arranged = (x, sets) => { let m = 0, a = -1, b = -1; for (const [p, q] of sets) { const v = Math.min(x.boost[p], x.boost[q], SET); if (v > m) { m = v; a = p; b = q; } }
  return x.marks.map((v, k) => { const s = k === a || k === b ? m : 0; return Math.min(100, v + Math.trunc((s * IN_SET + (x.boost[k] - s) * LOOSE) / 100)); }); };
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
    SETS +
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
