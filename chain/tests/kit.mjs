// The kit against the design's own code, move for move: matches, training and "who let him down" must be the same.
// It needs the design folder beside this one:  node tests/kit.mjs ../network
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import * as kit from '../kit/play.mjs';
const N = new URL((process.argv[2] ?? '../network').replace(/\/?$/, '/'), pathToFileURL(process.cwd() + '/')),
  B = await import(new URL('brain.mjs', N)),
  P = await import(new URL('passport.mjs', N)),
  S = await import(new URL('sandbox.mjs', N)),
  L = await import(new URL('rating.mjs', N));
const src = readFileSync(new URL('games/scarblade.js', N), 'utf8'),
  G = S.load(src).game,
  H = kit.openGame(readFileSync(new URL('../games/scarblade.js', import.meta.url), 'utf8')).game,
  z = [0, 0, 0, 0, 0, 0, 0];
let bad = 0,
  n = 0;
for (let k = 0; k < 300; k++) {
  const seed = B.seedFrom('kit', k),
    gen = [10 + (k % 60), 20, 10 + (k % 30), 10, 40],
    who = [k % 10, (k * 3 + 1) % 10],
    seats = who.map(kind => ({ kind, mind: kit.newborn(H, kind), marks: z, boost: z, unlocks: 0, gen })),
    a = kit.match(H, seats, seed),
    b = B.run(
      G,
      who.map(i => new B.Mind(G.manifest, kit.natureOf(i), G.newborn(i, kit.natureOf(i)))),
      who.map(kind => ({ kind, marks: z, boost: z, unlocks: 0, gen })),
      seed,
    );
  n++;
  const blame = b.score.map((_, i) => (b.winner < 0 || b.winner === i ? 255 : (P.letDown(b.counts[i], gen) ?? 255)));
  if (
    a.moves !== B.sha(b.moves) ||
    JSON.stringify(a.counts) !== JSON.stringify(b.counts) ||
    a.blame.join() !== blame.join() ||
    JSON.stringify(kit.rate(a.counts[0], gen)) !== JSON.stringify(L.rate(b.counts[0], gen))
  )
    bad++;
}
for (let kind = 0; kind < 10; kind++) {
  const seed = B.seedFrom('train', kind),
    gen = [10, 10, 10, 10, 10],
    nat = kit.natureOf(kind),
    born = k => new B.Mind(G.manifest, kit.natureOf(k), G.newborn(k, kit.natureOf(k))),
    m = born(kind),
    c = {};
  B.practice(
    G,
    m,
    { kind, marks: z, boost: z, unlocks: 0, gen },
    [1, 2, 3].map(k => ({ mind: born(k), seat: { kind: k, marks: z, boost: z, unlocks: 0, gen } })),
    seed,
    40,
    { counts: c },
  );
  const r = kit.train(
    H,
    { kind, mind: kit.newborn(H, kind), marks: z, boost: z, unlocks: 0, gen },
    [1, 2, 3].map(k => ({ kind: k, mind: kit.newborn(H, k), marks: z, boost: z, unlocks: 0, gen })),
    seed,
  );
  n++;
  if (kit.sha(r.mind) !== kit.sha(m.bytes()) || JSON.stringify(r.counts) !== JSON.stringify(c)) bad++;
}
console.log(bad ? `${bad} of ${n} DIFFERENT` : `${n} of ${n} the same as the design's own code`);
process.exit(bad ? 1 : 0);
