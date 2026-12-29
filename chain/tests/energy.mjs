// Does energy stop grinding and fixed matches? Book-keeping only, no fights: equal agents win half their matches, and a fixed match is always won by the one being fed.
// The growth sum is the contract's own (tests/growth.mjs holds that one to the design's code).   node tests/energy.mjs
import { Rng, seedFrom } from '../kit/brain.mjs';
import { pair, oneSided } from '../server/pairs.mjs';
const S = [3, 2, 2, 2, 1],
  DAY = 1440,
  cost = l => 100 * (10 + (l >> 1)),
  mean = v => v.reduce((a, b) => a + b, 0) / v.length;
export const ENERGY = {
    full: 100,
    match: 10,
    refill: DAY / 100,
    win: 60,
    loss: 30,
    back: 60,
    rivalDays: 7,
    houseDays: 1,
    below: 10,
  },
  OLD = { slots: 3, win: 200, loss: 100, back: 200, rivalDays: 7, houseDays: 0, below: 99 };
const fresh = (id, o = {}) => ({
    id,
    g: [10, 10, 10, 10, 10],
    p: [0, 0, 0, 0, 0],
    b: [10, 10, 10, 10, 10],
    e: 100,
    at: 0,
    used: 0,
    met: new Map(),
    paid: 0,
    played: 0,
    ...o,
  }),
  level = a => mean(a.g);
function add(a, worth, blame, back, middle, less = worth) {
  const gap = Math.trunc(middle - mean(a.b)),
    help = 100 + Math.min(100, 4 * Math.max(0, gap - 5));
  S.forEach((s, k) => {
    const top = 20 * s;
    if (a.g[k] < top) a.p[k] += Math.trunc((s * (k === blame ? worth - less : worth) * help) / 100);
    if (k === blame) a.p[k] -= Math.trunc(s * back);
    while (a.p[k] < 0) {
      if (a.g[k] <= 10) {
        a.p[k] = 0;
        break;
      }
      a.g[k]--;
      a.p[k] += cost(a.g[k]);
    }
    while (a.g[k] < top && a.p[k] >= cost(a.g[k])) {
      a.p[k] -= cost(a.g[k]);
      a.g[k]++;
    }
    if (a.g[k] > a.b[k]) a.b[k] = a.g[k];
  });
}
const rest = (a, R, now) => {
    const got = Math.floor((now - a.at) / R.refill);
    a.e = Math.min(R.full, a.e + got);
    a.at = a.e === R.full ? now : a.at + got * R.refill;
  },
  may = (a, R, now) => (R.slots ? true : (rest(a, R, now), a.e >= R.match));
/** `them` are the others at his table, each with `won`: true if he finished ahead of that one. The pay goes by place, as in the contract. */
function result(a, them, R, d, r, middle) {
  a.played++;
  if (!R.slots) a.e -= R.match;
  else if (a.used >= R.slots) return;
  let worth = 0,
    lost = 0;
  for (const rival of them) {
    const days = rival.house ? R.houseDays : R.rivalDays;
    if (rival.level < level(a) - R.below || (rival.won && d - (a.met.get(rival.id) ?? -99) < days)) continue;
    if (rival.won) a.met.set(rival.id, d);
    else lost++;
    worth += rival.won ? R.win : R.loss;
    a.parts = (a.parts ?? 0) + 1 / them.length;
    if (!rival.house) {
      const v = (a.score ??= new Map()).get(rival.id) ?? a.score.set(rival.id, [0, 0]).get(rival.id);
      v[rival.won ? 0 : 1]++;
    }
  }
  if (!worth) return;
  a.used++;
  a.paid++;
  const n = them.length;
  add(a, worth / n, lost && r.u32() % 4 ? [0, 1, 2, 4][r.u32() % 4] : -1, (R.back * lost) / n, middle, (lost * R.loss) / n);
}
const houses = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 20, 20, 20, 20, 30, 30, 30, 30, 40, 40, 40, 40].map((l, i) => ({
  id: 'h' + i,
  house: true,
  g: [l, l, l, l, l],
}));
/** want: matches he tries for each day. ring: agents who always lose to `star`. clever: the worst case, a ring whose agents are kept near his level by honest play. */
export function run({
  R,
  honest = 200,
  wants = () => 10,
  ring = 0,
  days = 90,
  starWants = 10,
  tag = 'x',
  clever = true,
  seats = 2,
}) {
  const r = new Rng(seedFrom('energy', tag, honest, ring)),
    A = Array.from({ length: honest }, (_, i) => fresh('a' + i, { want: wants(i) })),
    star = ring ? fresh('star', { want: starWants }) : null,
    feed = Array.from({ length: ring }, (_, i) => fresh('f' + i, { want: 0 })),
    at = {};
  for (let d = 1; d <= days; d++) {
    const all = [...A, ...(star ? [star] : [])],
      lv = A.map(level).sort((x, y) => x - y),
      middle = lv[lv.length >> 1];
    for (const a of [...all, ...feed]) {
      a.used = 0;
      a.left = typeof a.want === 'function' ? a.want(d) : a.want;
      add(a, 100, -1, 0, middle);
    }
    const most = Math.max(...all.map(a => a.left));
    for (let k = 0; k < most; k++) {
      const now = d * DAY + 480 + k * 5,
        pool = A.filter(a => a.left > k && may(a, R, now))
          .map(a => [level(a) + (r.u32() % 100) / 25, a])
          .sort((x, y) => x[0] - y[0])
          .map(v => v[1]);
      if (star && star.left > k && may(star, R, now)) {
        const f = feed
          .filter(
            x =>
              may(x, R, now) && d - (star.met.get(x.id) ?? -99) >= R.rivalDays && (clever || level(x) >= level(star) - R.below),
          )
          .sort((x, y) => (star.met.get(x.id) ?? -99) - (star.met.get(y.id) ?? -99))
          .slice(0, seats - 1);
        if (f.length === seats - 1) {
          const me = { id: 'star', level: level(star), won: false },
            seen = f.map(x => ({ id: x.id, level: clever ? level(star) : level(x), won: true }));
          star.fixed = (star.fixed ?? 0) + 1;
          result(star, seen, R, d, r, middle);
          // The feeders lose to him, and share the other places.
          f.forEach((x, i) =>
            result(
              x,
              [me, ...f.filter(y => y !== x).map(y => ({ id: y.id, level: level(y), won: f.indexOf(y) > i }))],
              R,
              d,
              r,
              middle,
            ),
          );
        } else {
          pool.push(star);
          pool.sort((x, y) => level(x) - level(y));
        }
      }
      // The server's own pairing.
      const seen = a => ({
          id: a.id,
          owner: a.id,
          house: !!a.house,
          five: Math.floor(level(a)),
          mark: 0,
          met: Object.fromEntries(a.met ?? []),
          left: a.house ? 0 : 1,
        }),
        by = new Map([...pool, ...houses].map(a => [a.id, a]));
      const rules = { below: Math.min(R.below, 10), markBelow: 5, rivalDays: R.rivalDays || 1, houseDays: 1, gap: 5, seats };
      for (const ids of pair([...pool, ...houses].map(seen), d, rules)) {
        const T = ids.map(x => by.get(x)),
          luck = seats === 2 ? (r.u32() & 1 ? [1, 0] : [0, 1]) : T.map(() => r.u32()),
          at = T.map(level);
        T.forEach((x, i) => {
          if (!x.house)
            result(
              x,
              T.flatMap((y, k) => (y === x ? [] : [{ id: y.id, house: y.house, level: at[k], won: luck[i] > luck[k] }])),
              R,
              d,
              r,
              middle,
            );
        });
      }
    }
    if ([7, 30, 60, 90, 180].includes(d))
      at[d] = { all: A.map(level), star: star && level(star), by: A.map(a => [a.want, level(a), a.played / d]) };
  }
  return { at, star, A };
}
if (import.meta.url === new URL(process.argv[1], 'file://').href) {
  const f = v => v.toFixed(1).padStart(5);
  console.log(
    'GRINDING. 200 agents, fifths of them try for 3, 6, 10, 20 and 100 matches a day. Matches played a day, and level on day 30, 60, 90, 180',
  );
  for (const [name, R] of [
    ['energy, pay by energy', ENERGY],
    ['three paying a day (old)', OLD],
    ['energy, but full pay each match', { ...ENERGY, win: 200, loss: 100, back: 200 }],
  ]) {
    const o = run({ R, wants: i => [3, 6, 10, 20, 100][i % 5], days: 180, tag: 'grind' });
    console.log(name);
    for (const w of [3, 6, 10, 20, 100]) {
      const g = d => o.at[d].by.filter(x => x[0] === w);
      console.log(
        `  tries ${String(w).padStart(3)}: plays ${f(mean(g(180).map(x => x[2])))} | ${[30, 60, 90, 180].map(d => f(mean(g(d).map(x => x[1])))).join(' ')}`,
      );
    }
  }
  const repeats = a => oneSided(Object.fromEntries(a.score ?? [])); // the share the server's nightly look uses
  console.log(
    '\nFIXED MATCHES. Among 100 honest agents, one is fed wins by his own ring whenever it pays. The worst case: the ring is kept near his level.',
  );
  for (const [name, R, seats] of [
    ['two seats, energy alone', { ...ENERGY, rivalDays: 0 }, 2],
    ['two seats, same rival pays once a week', ENERGY, 2],
    ['four seats, energy alone', { ...ENERGY, rivalDays: 0 }, 4],
    ['four seats, same rival pays once a week', ENERGY, 4],
  ])
    for (const ring of [3, 10, 25, 70]) {
      const v = [0, 1].map(i => {
          const o = run({ R, ring, seats, honest: 100, days: 60, tag: 'ring' + i }),
            mid = d => o.at[d].all.sort((x, y) => x - y)[50],
            h = o.A.map(repeats).sort((x, y) => x - y);
          return [o.at[30].star, mid(30), o.at[60].star, mid(60), o.star.fixed / o.star.played, repeats(o.star), h.at(-1)];
        }),
        m = k => mean(v.map(x => x[k]));
      console.log(
        `  ${name.padEnd(43)} ring of ${String(ring).padStart(2)}: day 30 ${f(m(0))} against ${f(m(1))} | day 60 ${f(m(2))} against ${f(m(3))} | ${(100 * m(4)).toFixed(0)}% of his matches fixed | one-sided wins ${m(5).toFixed(2)}, highest honest ${m(6).toFixed(2)}`,
      );
    }
  console.log('\nSMALL NETWORK. Everyone spends all his energy. Level on day 30, and share of matches that paid');
  for (const seats of [2, 4])
    for (const honest of [1, 5, 20, 200]) {
      const o = run({ R: ENERGY, honest, seats, days: 30, tag: 'small' });
      console.log(
        `  ${seats} seats, ${String(honest).padStart(3)} agents: ${mean(o.at[30].all).toFixed(1)}, ${(100 * mean(o.A.map(a => a.parts / a.played))).toFixed(0)}%`,
      );
    }
}
