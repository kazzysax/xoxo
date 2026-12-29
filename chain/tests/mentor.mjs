// Does a mentor help? Ten fighters train alone, and the same ten train with the mentor the server really gives a beginner: the game's house master,
// until the pupil has trained as much as he has. Everybody then plays the same panel of ten others, with seeds used for nothing else.
//   node tests/mentor.mjs <game 0 or 1> <seed word>     prints one line. results/mentor.txt holds the lines of several words together
import * as kit from '../kit/play.mjs';
import { LISTING } from '../games/listing.mjs';
const [gi, word] = [Number(process.argv[2] ?? 0), process.argv[3] ?? 'one'],
  g = LISTING[gi],
  G = kit.openGame(g.source).game,
  N = G.manifest.seats,
  zero = G.manifest.skills.map(() => 0),
  seat = (kind, mind, gen = [10, 10, 10, 10, 10]) => ({ kind, mind, marks: zero, boost: zero, unlocks: 0, gen }),
  born = kit.KINDS.map((_, k) => seat(k, kit.newborn(G, k))),
  seed = (...x) => kit.seedFrom('mentor-check', word, ...x),
  session = (x, k, s, tag, mentor) => ({
    ...x,
    mind: kit.train(G, x, born, seed(tag, k, s), mentor ? { mentor: { mind: mentor.mind } } : {}).mind,
  });
const MASTER = 7,
  SESSIONS = 6; // the same master as in tools/launch-steps.mjs
let master = seat(MASTER, born[MASTER].mind, [60, 60, 60, 60, 60]);
for (let s = 0; s < SESSIONS; s++)
  master = { ...master, mind: kit.train(G, master, born, kit.seedFrom('house', g.name, MASTER, s)).mind };
const panel = born.map((x, k) => [0, 1, 2].reduce((y, s) => session(y, k, s, 'panel'), x)),
  n = gi ? 300 : 1200;
/** Points in 100 against the panel, 50 is even, for each of the ten fighters. */
const score = X =>
  X.map((x, i) => {
    let a = 0;
    for (let k = 0; k < n; k++) {
      const me = k % N,
        table = Array.from({ length: N }, (_, j) => (j === me ? x : panel[(i + k * 3 + j + 1) % 10])),
        r = kit.match(G, table, seed('test', i, k)).scores;
      r.forEach((v, j) => j !== me && (a += r[me] > v ? 1 : r[me] === v ? 0.5 : 0));
    }
    return (100 * a) / n / (N - 1);
  });
const out = { game: g.name, word, born: score(born), alone: {}, taught: {} };
let A = born,
  T = born;
for (let s = 0; s < 14; s++) {
  A = A.map((x, k) => session(x, k, s, 'day'));
  T = T.map((x, k) => session(x, k, s, 'day', s < SESSIONS ? master : null));
  if ([1, 3, 7, 14].includes(s + 1)) {
    out.alone[s + 1] = score(A);
    out.taught[s + 1] = score(T);
  }
}
console.log(JSON.stringify(out));
