// The part of the kit that everybody must be able to repeat: a match, a training session and a hand lesson.
// Nothing here knows about Sui, Walrus, owners or LOFI. Give it the same pinned input and it gives the same bytes back.
import { load } from './sandbox.mjs';
import { Mind, run, practice, decide, value, seedFrom, sha, TQ, Rng } from './brain.mjs';
import { LIMITS } from './plug.mjs';
import { PERSONAS } from './sword/personalities.mjs';
import { FIGHTERS } from './sword/fighters.mjs';
import { rate, sum, WINDOW } from './rating.mjs';
import { letDown } from './letdown.mjs';
import { mark, MARKED } from './mentor.mjs';

export { sha, seedFrom, rate, sum, WINDOW };
export const NOBODY = 255;
export const KINDS = FIGHTERS.map(f => f.name);
export const natureOf = kind => PERSONAS.find(p => p.name === FIGHTERS[kind % FIGHTERS.length].mind).t;
export const openGame = source => load(source);

/** The mind every new agent of this kind starts with in this game. */
export const newborn = (game, kind) => new Mind(game.manifest, natureOf(kind), game.newborn(kind, natureOf(kind))).bytes();

/** Two agents of the same game and kind start equal, so a player's seat is all that is pinned: who, mind, marks, boosters, unlocks, the five. */
const sit = s => ({
  mind: Mind.from(Buffer.from(s.mind), natureOf(s.kind)),
  seat: { kind: s.kind, marks: s.marks, boost: s.boost, unlocks: s.unlocks, gen: s.gen },
});

const sharpest = (sum, tried, sign) => {
  let k = 0,
    best = -Infinity;
  sum.forEach((v, i) => {
    if (tried[i] && sign * v > best) {
      best = sign * v;
      k = i;
    }
  });
  return k;
};
const crediting = (game, n) => {
  const size = game.manifest.skills.length,
    sum = Array.from({ length: n }, () => new Array(size).fill(0)),
    tried = Array.from({ length: n }, () => new Array(size).fill(0));
  return {
    sum,
    tried,
    note(s, i, to = i) {
      const c = game.credit?.(s, i);
      if (c) {
        sum[to][c[0]] += Math.trunc(c[1]);
        tried[to][c[0]]++;
      }
    },
  };
};

/**
 * Plays one match. `lessons[i]` is the hand lesson seat i carries, or null.
 * `story` tells it beat by beat for each seat: the move he chose (-1 when he had no choice), how far ahead he was after it, and what it was worth to him.
 */
export function match(game, seats, seed, lessons = [], watch = null) {
  const P = seats.map(sit),
    c = crediting(game, P.length),
    used = P.map(() => false),
    story = { move: P.map(() => []), lead: P.map(() => []), value: P.map(() => []) };
  const r = run(
    game,
    P.map(p => p.mind),
    P.map(p => p.seat),
    Buffer.from(seed),
    {
      beat: (s, d) => {
        watch?.(
          s,
          d.map(x => x.move),
        );
        d.forEach((x, i) => {
          story.move[i].push(x.forced ? -1 : x.move);
          story.lead[i].push(Math.max(-100, Math.min(100, Math.trunc(game.lead(s, i)))));
          story.value[i].push(value(game.signal(s, i)));
          c.note(s, i);
          const l = lessons[i];
          if (l && !x.off && !x.forced && x.move === l.move && x.facts.includes(l.when)) used[i] = true;
        });
      },
    },
  );
  // Scores go on chain as whole numbers from zero up. Only the order and the gap count, so the lowest is lifted to zero when it is below.
  const low = Math.min(0, ...r.score);
  // counts: what each of them did, for his rating. blame: for whoever somebody finished ahead of, the general skill that let him down.
  return {
    counts: r.counts,
    blame: P.map((p, i) =>
      !p.seat.gen || !r.score.some(v => v > r.score[i]) ? NOBODY : (letDown(r.counts[i], p.seat.gen) ?? NOBODY),
    ),
    scores: r.score.map(v => v - low),
    moves: sha(r.moves),
    beats: r.beats,
    log: r.moves.toString('base64'),
    best: c.sum.map((v, i) => sharpest(v, c.tried[i], 1)),
    worst: c.sum.map((v, i) => sharpest(v, c.tried[i], -1)),
    used,
    story,
  };
}

/** A full table for practice: him in seat `me`, and the same rival in every other seat. */
const table = (game, me, him, foe) => Array.from({ length: game.manifest.seats }, (_, i) => (i === me ? him : foe));
/** Shows him one answer: when he sees `when`, do `move`. Ten times, against a real rival. It goes into his character, on that one fact only. */
function show(game, mind, seat, foe, lesson, seed) {
  const { nf, nm } = mind,
    t = mind.nature;
  let shown = 0;
  const wrapped = {
    ...game,
    open: (s, i) => {
      if (i === 0 && shown < lesson.times) teach(s);
      return game.open(s, i);
    },
  };
  function teach(s) {
    const mask = game.open(s, 0) >>> 0;
    if (!((mask >> lesson.move) & 1)) return;
    if (!Array.from(game.see(s, 0)).includes(lesson.when)) return;
    const d = decide(game, mind, s, 0, null, new Rng(seedFrom(seed, 'look', shown)));
    shown++;
    for (let a = 0; a < nm; a++)
      if ((mask >> a) & 1) {
        const x = a * nf + lesson.when,
          v = mind.born[x] + Math.trunc((((a === lesson.move ? 65536 : 0) - d.p[a]) * t.docility * 1024) / (65536 * 256));
        mind.born[x] = v > LIMITS.weight ? LIMITS.weight : v < -LIMITS.weight ? -LIMITS.weight : v;
        mind.w[x] = (mind.born[x] + mind.learned[x]) * TQ;
      }
  }
  for (let g = 0; shown < lesson.times && g < 60; g++)
    run(wrapped, table(game, 0, mind, foe.mind), table(game, 0, seat, foe.seat), seedFrom(seed, 'show', g));
  mind.sync();
  return shown;
}
const winsIn = (game, mind, seat, foes, n, seed) => {
  // Two points for each seat he finished ahead of, one for a tie, shared by the number of rivals.
  const N = game.manifest.seats;
  let w = 0;
  for (let g = 0; g < n; g++) {
    const f = foes[g % foes.length],
      me = g % N,
      r = run(game, table(game, me, mind, f.mind), table(game, me, seat, f.seat), seedFrom(seed, 'try', g));
    r.score.forEach((v, i) => i !== me && (w += r.score[me] > v ? 2 : r.score[me] === v ? 1 : 0));
  }
  return w / (N - 1);
};

/**
 * One training session.
 * me: his pinned seat. partners: pinned seats to practise on. lesson: { when, move, times } or null, tested on `partners[0]`.
 * mentor: { mind } of an agent who knows this game, or null. Then he also does the session with half of it marked by that agent, and keeps the better result.
 */
export function train(
  game,
  me,
  partners,
  seed,
  { duels = 40, lesson = null, may = 0, tries = 200, mentor = null, compare = 100 } = {},
) {
  const hex = Buffer.from(seed).toString('hex'),
    P = partners.map(sit),
    start = sit(me);
  let { mind, seat } = start;
  seat = { ...seat, unlocks: seat.unlocks | may };
  let taught = null;
  if (lesson) {
    // he tries it in private duels and refuses it if he wins less with it
    const pupil = mind.copy(),
      shown = show(game, pupil, seat, P[0], lesson, hex),
      before = winsIn(game, mind, seat, [P[0]], tries, hex),
      after = winsIn(game, pupil, seat, [P[0]], tries, hex);
    taught = { shown, before: (50 * before) / tries, after: (50 * after) / tries, kept: shown > 0 && after >= before };
    if (taught.kept) mind = pupil;
  }
  /** The practice itself, on `m`. With a teacher, the first half of it is marked by him. */
  const practise = (m, teacher) => {
    const counts = {},
      c = crediting(game, 1),
      landed = new Array(32).fill(0),
      beat = (s, i) => {
        c.note(s, i, 0);
        const k = game.show(s).combo?.[i] ?? -1;
        if (k >= 0) landed[k]++;
      },
      marked = teacher ? Math.min(MARKED, duels >> 1) : 0,
      first = marked && mark(game, m, seat, teacher, P, hex, { matches: marked, counts, beat }),
      rest = practice(game, m, seat, P, Buffer.from(seed), duels - marked, { counts, beat }),
      order = c.sum[0]
        .map((v, k) => [v, k])
        .filter(([, k]) => c.tried[0][k])
        .sort((a, b) => b[0] - a[0] || a[1] - b[1])
        .map(x => x[1]);
    return { mind: m, counts, wins: marked ? (first + rest * (duels - marked)) / duels : rest, order, landed };
  };
  const pupil = mentor && mind.copy(),
    teacher = mentor && sit({ ...me, mind: mentor.mind }).mind;
  let mentored = null,
    done = practise(mind, compare ? null : teacher);
  if (pupil && compare) {
    // A mentor who knows no more than he does would hold him back. So he does the session both ways, tries both in private, and keeps the better one.
    const guided = practise(pupil, teacher),
      alone = winsIn(game, done.mind, seat, P, compare, hex),
      led = winsIn(game, pupil, seat, P, compare, hex);
    mentored = { alone: (50 * alone) / compare, with: (50 * led) / compare, kept: led >= alone };
    if (mentored.kept) done = guided;
  }
  return { ...done, mind: done.mind.bytes(), taught, ...(mentor ? { mentored } : {}) };
}
