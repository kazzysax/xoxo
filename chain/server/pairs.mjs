// Who plays whom. Used by the server, and by tests/energy.mjs to test the same pairing on a whole network.
// Each agent: { id, owner, house, five, mark, met, left }
//   five  average of his general skills      mark  his level in this game, boosters included
//   met   { rival id: the day they last met }  left  matches he still wants
/** A rival pays only when he isn't far below him, and not again too soon. The contract holds the same rule. */
const pays = (a, b, day, r) =>
  b.five + r.below >= a.five &&
  b.mark + r.markBelow >= a.mark &&
  day - (a.met[b.id] ?? -999) >= (b.house ? r.houseDays : r.rivalDays);

/**
 * Seats people of about the same level who still pay each other, then house agents near his level, then whoever is closest.
 * A game with more than two seats fills its table the same way, one chair at a time, and everybody must fit everybody.
 * Returns lists of ids, one list for each match.
 */
export function pair(list, day, r) {
  const seats = r.seats ?? 2;
  const homes = list.filter(x => x.house),
    people = list.filter(x => !x.house && x.left > 0),
    out = [],
    sit = t => {
      out.push(t.map(a => a.id));
      for (const a of t)
        if (!a.house) {
          for (const b of t) if (b !== a) a.met[b.id] = day;
          a.left--;
        }
    };
  for (let turn = Math.max(0, ...people.map(x => x.left)); turn > 0; turn--) {
    const pool = people.filter(x => x.left >= turn).sort((x, y) => x.mark - y.mark || x.five - y.five || (x.id < y.id ? -1 : 1));
    while (pool.length) {
      const a = pool.shift(),
        at = [a],
        near = pool.slice(0, 60),
        far = h => Math.abs(h.mark - a.mark) + Math.abs(h.five - a.five),
        by = v => v.sort((x, y) => far(x) - far(y) || (x.id < y.id ? -1 : 1))[0];
      while (at.length < seats) {
        const free = h => !at.includes(h),
          guests = at.filter(x => !x.house),
          fits = near.filter(b => free(b) && guests.every(x => b.owner !== x.owner && Math.abs(b.mark - x.mark) <= r.gap)),
          b =
            by(fits.filter(b => guests.every(x => pays(x, b, day, r) && pays(b, x, day, r)))) ??
            by(homes.filter(h => free(h) && guests.every(x => pays(x, h, day, r)))) ??
            by(fits.filter(b => guests.every(x => x.met[b.id] !== day))) ??
            by(homes.filter(h => free(h) && guests.every(x => x.met[h.id] !== day))) ??
            by(homes.filter(free));
        if (!b) break;
        at.push(b);
      }
      if (at.length < seats) continue;
      for (const b of at.slice(1)) if (!b.house) pool.splice(pool.indexOf(b), 1);
      sit(at);
    }
  }
  return out;
}

/**
 * The sign of a feeding ring: how much of what he won came from rivals he has beaten five times or more without ever losing.
 * Between equals that is rare. `score` is { rival: [won, lost] }. It's a reason for a person to look, never a verdict.
 */
export function oneSided(score) {
  let all = 0,
    odd = 0;
  for (const [won, lost] of Object.values(score)) {
    all += won;
    if (won >= 5 && !lost) odd += won;
  }
  return all < 20 ? 0 : odd / all;
}
