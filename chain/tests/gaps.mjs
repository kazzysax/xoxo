// How far apart do equal agents finish in each game? Used to set where a clear and a crushing gap begin, so a new game is
// neither harsher nor softer than Scarblade.   node tests/gaps.mjs
import * as kit from '../kit/play.mjs';
import { LISTING } from '../games/listing.mjs';
const gen = [25, 25, 25, 25, 25];
for (const g of LISTING) {
  const G = kit.openGame(g.source).game,
    marks = G.manifest.skills.map(() => 10),
    zero = marks.map(() => 0),
    seat = (kind, mind) => ({ kind, mind, marks, boost: zero, unlocks: 0, gen });
  const born = Array.from({ length: g.kinds }, (_, k) => seat(k, kit.newborn(G, k))),
    all = born.map((x, k) => {
      let y = x;
      for (let s = 0; s < 3; s++) y = { ...y, mind: kit.train(G, y, born, kit.seedFrom('gaps', k, s)).mind };
      return y;
    });
  const n = 2000,
    gaps = [];
  let ties = 0;
  for (let k = 0; k < n; k++) {
    const { scores } = kit.match(
      G,
      Array.from({ length: G.manifest.seats }, (_, j) => all[(k * 3 + j * (1 + (k % 3))) % 10]),
      kit.seedFrom('gap', k),
    );
    scores.forEach((v, i) => scores.slice(i + 1).forEach(w => (v === w ? ties++ : gaps.push(Math.abs(v - w)))));
  }
  const over = m => ((100 * gaps.filter(v => v >= m).length) / gaps.length).toFixed(0) + '%';
  console.log(
    `${g.name}: a gap of ${g.own.margins[0]} is clear (${over(g.own.margins[0])} of pairs), ${g.own.margins[1]} is crushing (${over(g.own.margins[1])}). Equal scores: ${((100 * ties) / (ties + gaps.length)).toFixed(1)}%`,
  );
}
