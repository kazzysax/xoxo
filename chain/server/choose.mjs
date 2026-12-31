// Which boosters would help him most, worked out in private matches against his equal. Nothing here is written down or counts for anything.
// The page does the same while his owner is there (`decide` in app/src/live.js); this is for when nobody is.
import * as kit from '../kit/play.mjs';

/** More wins first, then the bigger lead: one booster rarely turns a whole match. */
export const better = (x, y) => y.win - x.win || y.more - x.more;

/**
 * game: an opened game. me: his seat as `match` takes it. lot: how many boosters he can pay for and still carry. each: the most on one skill.
 * Tries every skill, the game's own sets and pairs of his best three, all with the same dice. Gives { best, tried, matches }, and `best` is
 * { list: [[skill, marks], ...], win, base, more } with wins in per cent, or null when nothing does better than what he has.
 */
export function choose(game, me, { lot, each, seed = 'choose' }) {
  const seats = game.manifest.seats,
    many = lot < 4 ? 160 : 60; // a small sum makes a small difference, so it takes more matches to see
  let tried = 0,
    matches = 0;
  const run = boost => {
      let w = 0,
        lead = 0;
      for (let i = 0; i < many; i++) {
        const at = i % seats,
          { scores } = kit.match(
            game,
            Array.from({ length: seats }, (_, k) => (k === at ? { ...me, boost } : me)),
            kit.seedFrom(seed, i),
          );
        scores.forEach((v, k) => {
          if (k === at) return;
          w += scores[at] > v ? 1 : scores[at] === v ? 0.5 : 0;
          lead += scores[at] - v;
        });
        matches++;
      }
      return { win: (100 * w) / (many * (seats - 1)), lead: lead / many };
    },
    base = run(me.boost),
    free = k => Math.max(0, each - me.boost[k]),
    look = list => {
      list = list.filter(x => x[1] > 0);
      if (!list.length) return null;
      tried++;
      const boost = [...me.boost];
      for (const [k, n] of list) boost[k] += n;
      const r = run(boost);
      return { list, win: r.win, base: base.win, more: r.lead - base.lead };
    },
    ones = me.marks
      .map((_, k) => look([[k, Math.min(lot, free(k))]]))
      .filter(Boolean)
      .sort(better),
    [a, b, c] = ones.map(x => x.list[0][0]),
    seen = new Set(),
    pairs = (lot > 1 ? [...(game.sets?.(me.kind, me.unlocks) ?? []), [a, b], [a, c]] : []).filter(([x, y]) => {
      const key = Math.min(x, y) + ' ' + Math.max(x, y);
      return x !== y && x !== undefined && y !== undefined && !seen.has(key) && !!seen.add(key);
    }),
    all = [
      ...ones,
      ...pairs.map(([x, y]) =>
        look([
          [x, Math.min(Math.ceil(lot / 2), free(x))],
          [y, Math.min(Math.floor(lot / 2), free(y))],
        ]),
      ),
    ]
      .filter(Boolean)
      .sort(better),
    best = all.find(r => r.win > r.base || (r.win === r.base && r.more > 0)) ?? null;
  return { best, tried, matches };
}
