// Strategy with boosters. An agent tries every set he could make in private matches and keeps the one that wins most, against one rival or against his own equal.
import { match, seedFrom } from './play.mjs';

/**
 * game: an opened game that has sets. me, rival: seats as `match` takes them; no rival means a copy of himself without boosters.
 * marks: how many booster marks he has to place, each: the most on one skill. Gives { best, tried, without }, each with `win` in per cent.
 */
export function plan(game, me, { rival = null, marks = 30, each = 30, matches = 60, seed = 'plan' } = {}) {
  const zero = me.marks.map(() => 0),
    foe = rival ?? { ...me, boost: zero },
    N = game.manifest.seats,
    win = boost => {
      let w = 0;
      for (let g = 0; g < matches; g++) {
        const at = g % N,
          { scores } = match(
            game,
            Array.from({ length: N }, (_, i) => (i === at ? { ...me, boost } : foe)),
            seedFrom(seed, g),
          );
        scores.forEach((v, i) => i !== at && (w += scores[at] > v ? 1 : scores[at] === v ? 0.5 : 0));
      }
      return Math.round((1000 * w) / matches / (N - 1)) / 10;
    },
    seen = new Set(),
    tried = [];
  for (const [a, b] of game.sets?.(me.kind, me.unlocks) ?? []) {
    const key = Math.min(a, b) + ' ' + Math.max(a, b);
    if (a === b || seen.has(key)) continue;
    seen.add(key);
    const boost = [...zero];
    boost[a] = Math.min(each, Math.ceil(marks / 2));
    boost[b] = Math.min(each, Math.floor(marks / 2));
    tried.push({
      skills: [a, b],
      boosts: [
        [a, boost[a]],
        [b, boost[b]],
      ].filter(x => x[1]),
      win: win(boost),
    });
  }
  tried.sort((x, y) => y.win - x.win);
  return { best: tried[0] ?? null, tried, without: win(zero) };
}
