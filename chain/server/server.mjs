// The match and training server. It plays rounds and writes them down. It can only do what the owner signed for and what the
// contract allows, and it never decides what a result is worth: the contract works that out.
// `finish` reads everything back from Sui and Walrus, so it doubles as crash recovery, and anyone can run the same steps (tools/check.mjs).
import { sha256 } from '@noble/hashes/sha2.js';
import * as kit from '../kit/play.mjs';
import { send, events } from '../client/net.mjs';
import { pair } from './pairs.mjs';
import { seedOf, energyOf, today, SEALED, REPORTED, REVIEWED } from '../client/agents.mjs';

const NONE = f => !f || f.blob === '0';
const pin = f => ({ blob: f.blob, hash: f.hash, until: f.until });
/**
 * A training plan is fixed on Sui by its fingerprint before the seed is drawn, and travels to Walrus in the same save as what came of it. So a training
 * is one save. Sui wants a Walrus id beside the fingerprint, and this one says: look where the trained mind is.
 */
export const WITH_RESULT = '1';
export const planOf = s => (s.plan.blob === WITH_RESULT ? { ...s.after, hash: s.plan.hash } : s.plan);
export const clean = s => ({
  agent: s.agent,
  name: s.name,
  kind: s.kind,
  mind: pin(s.mind),
  marks: s.marks,
  boost: s.boost,
  unlocks: s.unlocks,
  gen: s.gen ?? s.general,
});

/** Opens a game file from Walrus and checks it is the one pinned on Sui. */
export async function openGame(files, code, cache = new Map()) {
  if (!cache.has(code.hash)) cache.set(code.hash, kit.openGame(new TextDecoder().decode(await files.get(code))).game);
  return cache.get(code.hash);
}
/** Which unlocks he may practise: those whose marks he has. */
export function may(own, kinds, kind, marks) {
  const t = own.unlock_marks.length,
    from = (kind % kinds) * t * 2;
  let bits = 0;
  for (let k = 0; k < t; k++)
    if ([0, 1].every(j => marks[own.unlock_skills[from + 2 * k + j]] >= own.unlock_marks[k])) bits |= 1 << k;
  return bits;
}
/** His best skills first, but one mark goes to the skill his next unlock is waiting for. */
export function creditOrder(own, kinds, kind, marks, unlocks, order) {
  const t = own.unlock_marks.length,
    from = (kind % kinds) * t * 2;
  for (let k = 0; k < t; k++)
    if (!((unlocks >> k) & 1)) {
      const two = [0, 1]
        .map(j => own.unlock_skills[from + 2 * k + j])
        .filter(s => marks[s] < own.unlock_marks[k])
        .sort((a, b) => marks[a] - marks[b]);
      if (two.length) return [two[0], ...order.filter(s => s !== two[0])];
      break;
    }
  return order;
}

const duelWords = (rival, mine, his) =>
  mine > his
    ? `He beat ${rival}, ${mine} to ${his}.`
    : mine < his
      ? `${rival} beat him, ${his} to ${mine}. He will study that rival.`
      : `He and ${rival} drew.`;
/** What happened, in words, for one seat of a match record. The rival is whoever came just ahead of him, or the best of the others. */
export function wordsOf({ seats, scores }, i) {
  const { rivalAt, place } = rivalOf(scores, i);
  return seats.length > 2
    ? tableWords(seats, scores, i, place, rivalAt)
    : duelWords(seats[rivalAt].name, scores[i], scores[rivalAt]);
}
export function rivalOf(scores, i) {
  const others = scores.map((v, k) => k).filter(k => k !== i),
    ahead = others.filter(k => scores[k] > scores[i]);
  return {
    place: ahead.length + 1,
    rivalAt: ahead.length ? ahead.sort((a, b) => scores[a] - scores[b])[0] : others.sort((a, b) => scores[b] - scores[a])[0],
  };
}
const PLACES = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'];
const tableWords = (seats, scores, i, place, rival) => {
  const tied = scores.filter(v => v === scores[i]).length > 1,
    n = v => v.toLocaleString('en-US');
  return place === 1
    ? `He came first${tied ? ' together with another' : ''} of ${seats.length}, with ${n(scores[i])}. ${seats[rival].name} was closest, with ${n(scores[rival])}.`
    : `He came ${PLACES[place - 1]} of ${seats.length}, with ${n(scores[i])}. ${seats[rival].name} was just ahead, with ${n(scores[rival])}. He will study that rival.`;
};

/** Plays a pinned match again from Sui and Walrus alone. Used by the server, and by anyone who wants to check it. */
export async function replayMatch({ files, game, match, seed, lessons, cache, frames = null }) {
  const G = await openGame(files, { ...game.code, hash: match.code }, cache),
    seats = await Promise.all(match.seats.map(async s => ({ ...clean(s), mind: await files.get(s.mind) })));
  // frames collects what the game shows after each beat, copied, because the next beat may change it in place.
  return kit.match(G, seats, seed, lessons, frames && (s => frames.push(JSON.parse(JSON.stringify(G.show(s))))));
}
/** Repeats a pinned training session from Sui and Walrus alone. */
export async function replaySession({ files, game, session, kind, seed, cache, plan: bytes = null }) {
  const G = await openGame(files, { ...game.code, hash: session.code }, cache),
    plan = bytes ? JSON.parse(new TextDecoder().decode(bytes)) : await files.getJson(planOf(session)),
    partners = await Promise.all(plan.partners.map(async p => ({ ...p, mind: await files.get(p.mind) })));
  const me = {
      kind,
      mind: await files.get(session.before),
      marks: session.marks,
      boost: session.boost,
      unlocks: session.unlocks,
      gen: session.general,
    },
    own = game.own,
    kinds = game.newborns.length;
  const r = kit.train(G, me, partners, seed, {
    duels: plan.duels,
    lesson: plan.lesson,
    may: may(own, kinds, kind, session.marks),
    // The mentor's mind as Sui pinned it, not as the plan tells it.
    mentor: session.mentor && { mind: await files.get(session.mentor_mind) },
  });
  return {
    ...r,
    plan,
    credit: creditOrder(own, kinds, kind, session.marks, session.unlocks, r.order).slice(0, Math.max(own.session_marks, 1)),
    landed: r.landed.slice(0, own.unlock_marks.length),
  };
}

/** His last seven days, read back from his own diary on Walrus, and the rating they give. Anyone can run this and must get the same numbers. */
export async function ratingOf(files, agent, day) {
  const days = new Map();
  let f = agent.diary;
  while (!NONE(f)) {
    const p = await files.getJson(f);
    if (p.day <= day - kit.WINDOW) break;
    if (p.day <= day && p.counts) days.set(p.day, kit.sum([days.get(p.day) ?? {}, p.counts]));
    f = p.before && (p.before.blob ? p.before : { ...f, hash: p.before.hash });
  }
  const list = [...days].sort((a, b) => a[0] - b[0]).map(([day, counts]) => ({ day, counts }));
  return { list, rating: kit.rate(kit.sum([{}, ...list.map(d => structuredClone(d.counts))]), agent.rating) };
}

export class Server {
  constructor({ client, agents, files, signer, kitFile, log = () => {} }) {
    Object.assign(this, { client, agents, files, signer, kitFile, log });
    this.cache = new Map();
    this.games = new Map();
    this.known = new Set();
  }
  async game(id) {
    if (!this.games.has(id)) this.games.set(id, await this.agents.game(id));
    return this.games.get(id);
  }
  book(g) {
    return g.review ? g.name : `${g.name}@${g.version}`;
  }
  send(tx) {
    return send(this.client, this.signer, tx);
  }
  /** His newest diary page. If its time on Walrus ran out, he goes on without it: the next page still names it, so the gap can be seen. */
  async page(agent) {
    if (NONE(agent.diary)) return null;
    try {
      return await this.files.getJson(agent.diary);
    } catch (e) {
      if (e.state !== 'expired' && e.state !== 'missing') throw e;
      this.log(agent.name, 'has a diary page that is gone:', e.message);
      return null;
    }
  }
  /** Before anything is pinned: every mind that will play must be readable now. */
  async ready(game, ids) {
    const book = this.book(await this.game(game));
    await Promise.all(
      ids.map(async id => {
        const p = await this.agents.progress(id, book);
        if (p)
          await this.files.get(p.mind).catch(e => {
            const a = new Error(
              e.state === 'unreachable'
                ? e.message
                : `One of these minds can't be read from Walrus any more. Its owner can start it over as a newborn. ${e.message}`,
            );
            a.said = a.message;
            a.lost = id;
            a.state = e.state;
            throw a;
          });
      }),
    );
  }

  /**
   * Opens a round. matches: [{ game, agents: [id, id], chosen }]; sessions: [{ game, agent, lesson, paid, skill, mentor }].
   * A lesson is { when, move } by the game's own fact and move names. Everything is pinned on Sui before the seed exists.
   * keep: is given the training plans, { fingerprint: text }, and has them safe before anything is sent. `finish` asks for them again.
   */
  async open({ matches = [], sessions = [] }, keep = async plans => void (this.plans = { ...this.plans, ...plans })) {
    await Promise.all([
      ...matches.map(m => this.ready(m.game, m.agents)),
      ...sessions.map(s => this.ready(s.game, [s.agent, s.mentor].filter(Boolean))),
    ]);
    const texts = (await Promise.all(sessions.map(s => this.plan(s)))).map(p => JSON.stringify(p)),
      names = texts.map(t => kit.sha(new TextEncoder().encode(t)));
    if (texts.length) await keep(Object.fromEntries(names.map((n, i) => [n, texts[i]])));
    const t = await this.send(
      this.agents.openRound({
        matches,
        sessions: sessions.map((s, i) => ({ ...s, plan: { blob: WITH_RESULT, hash: names[i], until: 0 } })),
      }),
    );
    return events(t, 'RoundSealed')[0].json.round;
  }

  async plan({ game, agent, lesson, paid, mentor }) {
    const g = await this.game(game),
      G = await openGame(this.files, g.code, this.cache),
      a = await this.agents.agent(agent),
      last = await this.page(a),
      m = G.manifest;
    const zero = m.skills.map(() => 0),
      school = g.newborns.map((mind, kind) => ({
        agent: null,
        name: kit.KINDS[kind] + ', newborn',
        kind,
        mind: pin(mind),
        marks: zero,
        boost: zero,
        unlocks: 0,
        gen: [10, 10, 10, 10, 10],
      }));
    const scar = last?.scar?.game === this.book(g) && last.scar.left > 0 ? last.scar : null; // half his practice is against the exact rival who beat him
    const l = lesson && {
      when: typeof lesson.when === 'string' ? m.facts.indexOf(lesson.when) : lesson.when,
      move: typeof lesson.move === 'string' ? m.moves.indexOf(lesson.move) : lesson.move,
      times: 10,
    };
    if (l && (!m.facts[l.when] || !m.moves[l.move] || l.move === m.forced)) throw new Error('No such fact or move in this game');
    const guide = mentor && (await Promise.all([this.agents.agent(mentor), this.agents.progress(mentor, this.book(g))]));
    return {
      v: 1,
      what: 'plan',
      agent,
      name: a.name,
      game: `${g.name}@${g.version}`,
      code: g.code.hash,
      kit: this.kitFile.hash,
      duels: paid ? 15 : 40,
      lesson: l ?? null,
      mentor: guide ? { agent: mentor, name: guide[0].name, house: guide[0].house, mind: pin(guide[1].mind) } : null,
      scar: scar && { name: scar.rival.name, round: scar.round, left: scar.left },
      partners: scar ? school.flatMap(p => [scar.rival, p]) : school,
      words: scar ? `Half of today's practice is against ${scar.rival.name}, who beat him.` : 'Practice with the school.',
    };
  }

  /** Plays whatever a round still owes, saves it on Walrus, then writes results, minds and diaries on Sui in one transaction. Safe to run twice.
   * A very big round is written in several parts, each complete in itself. plans: gives back a plan that `open` gave to `keep`. */
  async finish(id, plans = async hash => this.plans?.[hash]) {
    const r = await this.agents.round(id);
    if (r.kit.hash !== this.kitFile.hash) throw new Error('This round was pinned with another version of the kit');
    const day = r.day,
      at = Number(r.sealed_ms),
      out = { round: id, matches: [], sessions: [] },
      pages = [],
      jobs = [],
      agents = new Map(),
      diary = new Map(),
      get = async a => {
        if (!agents.has(a)) agents.set(a, await this.agents.agent(a));
        return agents.get(a);
      };
    // The newest page of each agent in this round. A second page in the same save points at the first by its fingerprint.
    const write = async (a, page) => {
      const who = await get(a),
        before = diary.has(a)
          ? diary.get(a)
          : { page: await this.page(who), file: NONE(who.diary) ? null : pin(who.diary), n: who.diary_pages };
      const p = {
          ...page,
          v: 1,
          what: 'page',
          agent: a,
          name: who.name,
          number: before.n + 1,
          before: before.file,
          day,
          round: id,
          scar: page.scar === undefined ? (before.page?.scar ?? null) : page.scar,
          lesson: page.lesson === undefined ? (before.page?.lesson ?? null) : page.lesson,
        },
        bytes = new TextEncoder().encode(JSON.stringify(p));
      diary.set(a, { page: p, file: { hash: kit.sha(bytes) }, n: before.n + 1 });
      pages.push(bytes);
      return pages.length - 1;
    };
    const owed = r.matches.map((m, number) => ({ m, number })).filter(x => x.m.state === SEALED);
    const room = await this.files.most(),
      // One transaction can hold about this many seats and Walrus files.
      full = more => pages.length + more + 1 > room || pages.length > 330 || chairs + more > 220;
    let more = false,
      chairs = 0;
    for (const { m, number } of owed) {
      if (full(m.seats.length)) {
        more = true;
        break;
      }
      chairs += m.seats.length;
      const g = await this.game(m.game),
        who = await Promise.all(m.seats.map(s => get(s.agent))),
        lessons = await Promise.all(
          m.seats.map(async (s, i) =>
            s.house ? null : ((diary.get(s.agent)?.page ?? (await this.page(who[i])))?.lesson?.[m.book] ?? null),
          ),
        );
      const frames = this.frames ? [] : null;
      const x = await replayMatch({
        frames,
        files: this.files,
        game: g,
        match: m,
        seed: seedOf(sha256, r.seed, true, number),
        lessons,
        cache: this.cache,
      });
      const seats = m.seats.map((s, i) => ({ ...clean(s), name: who[i].name, house: s.house })),
        top = Math.max(...x.scores),
        first = x.scores.indexOf(top),
        winner = x.scores.lastIndexOf(top) === first ? first : -1;
      const record = {
        v: 2,
        what: 'match',
        round: id,
        number,
        at,
        game: `${g.name}@${g.version}`,
        code: m.code,
        kit: r.kit.hash,
        day,
        seed: Buffer.from(seedOf(sha256, r.seed, true, number)).toString('hex'),
        seats,
        lessons,
        scores: x.scores,
        winner,
        places: x.scores.map(v => 1 + x.scores.filter(w => w > v).length),
        beats: x.beats,
        counts: x.counts,
        blame: x.blame,
        moves: x.moves,
        log: x.log,
        story: x.story,
      };
      const recordAt = pages.push(new TextEncoder().encode(JSON.stringify(record))) - 1;
      const diaries = [];
      for (let i = 0; i < seats.length; i++)
        if (!m.seats[i].house) {
          // The rival he remembers: whoever came just ahead of him, or, if nobody did, the best of the others.
          const mine = x.scores[i],
            { rivalAt, place } = rivalOf(x.scores, i),
            rival = seats[rivalAt],
            won = winner === i,
            lost = place > 1,
            old = diary.get(m.seats[i].agent)?.page ?? (await this.page(who[i])),
            scar = old?.scar && seats.findIndex(s => s.agent === old.scar.rival.agent);
          diaries.push([
            i,
            await write(m.seats[i].agent, {
              kind: 'match',
              at,
              item: number,
              game: m.book,
              record: kit.sha(pages[recordAt]),
              rival: rival.name,
              counts: x.counts[i],
              result: won ? 'won' : lost ? 'lost' : 'drew',
              place,
              of: seats.length,
              scores: x.scores,
              words: wordsOf({ seats, scores: x.scores }, i),
              scar: lost
                ? { game: m.book, rival, round: id, number, left: 3 }
                : scar >= 0 && mine > x.scores[scar]
                  ? null
                  : undefined,
            }),
          ]);
        }
      jobs.push({ kind: 'match', number, m, g, x, record: recordAt, diaries });
      out.matches.push({ number, scores: x.scores, winner, names: seats.map(s => s.name) });
      // For the server's own match list. Not part of what a page is sent.
      Object.defineProperty(out.matches.at(-1), 'full', { value: { record, frames, game: m.game }, enumerable: false });
    }
    for (const [number, s] of r.sessions.entries())
      if (s.state === SEALED) {
        if (full(3)) {
          more = true;
          break;
        }
        chairs += 2;
        // A plan that isn't on Walrus yet is saved with the results. One from before that rule was saved first.
        const own = s.plan.blob === WITH_RESULT,
          plan = own ? new TextEncoder().encode((await plans(s.plan.hash)) ?? '') : null;
        if (own && kit.sha(plan) !== s.plan.hash) throw new Error('The plan of training ' + number + ' is not the one pinned on Sui');
        const g = await this.game(s.game),
          a = await get(s.agent),
          x = await replaySession({
            plan,
            files: this.files,
            game: g,
            session: s,
            kind: a.kind,
            seed: seedOf(sha256, r.seed, false, number),
            cache: this.cache,
          }),
          old = diary.get(s.agent)?.page ?? (await this.page(a));
        if (own) pages.push(plan);
        pages.push(x.mind);
        const mind = pages.length - 1,
          scar = old?.scar && x.plan.scar ? (old.scar.left > 1 ? { ...old.scar, left: old.scar.left - 1 } : null) : undefined,
          G = await openGame(this.files, g.code, this.cache),
          l = x.plan.lesson,
          mentor = s.mentor && {
            agent: s.mentor,
            name: (await get(s.mentor)).name,
            house: (await get(s.mentor)).house,
            mind: pin(s.mentor_mind),
            ...x.mentored,
          };
        const page = await write(s.agent, {
          kind: 'session',
          at,
          item: number,
          game: s.book,
          plan: own ? { hash: s.plan.hash } : pin(s.plan), // without a blob: in the same save as this page
          from: pin(s.before),
          mind: kit.sha(x.mind),
          wins: x.wins,
          counts: x.counts,
          taught: x.taught,
          ...(mentor ? { mentor } : {}),
          scar,
          lesson: x.taught?.kept ? { ...old?.lesson, [s.book]: l } : undefined,
          words: `${x.plan.words} He won ${Math.round(x.wins * x.plan.duels)} of ${x.plan.duels}.${s.price === '0' ? '' : ` This was an upgrade of ${G.manifest.skills[s.skill]}.`}${l ? ` You showed him: ${G.manifest.moves[l.move]} when ${G.manifest.facts[l.when]}. ${x.taught.kept ? 'He tried it and kept it.' : 'He tried it, won less, and left it.'}` : ''}${mentor ? (mentor.kept ? ` ${a.name} learned from ${mentor.name}.` : ` ${mentor.name} taught him too, but his own way won more, so he kept that.`) : ''}`,
        });
        jobs.push({ kind: 'session', number, s, g, x, mind, page });
        out.sessions.push({ number, agent: a.name, wins: x.wins, taught: x.taught, ...(mentor ? { mentor } : {}) });
      }

    if (jobs.length) {
      const saved = await this.files.put(pages),
        tx = this.agents.tx();
      for (const j of jobs)
        if (j.kind === 'match') {
          this.agents.report(tx, id, j.number, j.m.game, { ...j.x, record: saved[j.record] });
          for (const [, p] of j.diaries) this.agents.saveDiary(tx, j.m.seats[j.diaries.find(d => d[1] === p)[0]].agent, saved[p]);
          j.m.seats.forEach((s, i) => this.agents.apply(tx, id, j.number, i, s.agent, j.m.game));
        } else {
          const lessonSkill = j.x.taught?.kept ? j.x.credit[0] : null;
          this.agents.trained(tx, id, j.number, j.s.agent, j.s.game, {
            after: saved[j.mind],
            page: saved[j.page],
            credit: j.x.credit,
            landed: j.x.landed,
            lesson: lessonSkill,
            paid: j.s.price !== '0',
            mentor: j.s.mentor,
          });
        }
      out.digest = (await this.send(tx)).digest;
      if (more) {
        const rest = await this.finish(id, plans);
        out.matches.push(...rest.matches);
        out.sessions.push(...rest.sessions);
      }
    } else {
      // everything was written; carry over anything that wasn't applied yet
      const tx = this.agents.tx();
      let some = false;
      r.matches.forEach((m, n) => {
        if (m.state === REPORTED)
          m.seats.forEach((s, i) => {
            if (!s.applied) {
              some = true;
              this.agents.apply(tx, id, n, i, s.agent, m.game);
            }
          });
      });
      if (some) out.digest = (await this.send(tx)).digest;
    }
    return out;
  }

  async round(what) {
    return this.finish(await this.open(what));
  }

  /**
   * Finds rivals for these agents, as many matches as `want` says and their energy allows.
   * `met` is what the server remembers of who met whom: { agent: { rival: day } }. If it's lost, only the pairing gets worse: the contract keeps its own list.
   */
  async pairs(game, ids, houses, { want = 1, met = {}, now = Date.now(), seats = null } = {}) {
    const g = await this.game(game),
      book = this.book(g),
      rules = await this.agents.rules(),
      d = today(now),
      sum = v => v.reduce((x, y) => x + y, 0);
    const list = await Promise.all(
      [...ids, ...houses].map(async id => {
        const [a, p] = await Promise.all([this.agents.agent(id), this.agents.progress(id, book)]),
          v = a.visit,
          on = !a.house && a.barred_until <= d && v && Number(v.until_ms) > now && v.games.includes(g.name);
        if (a.house && !p) return null;
        return {
          id,
          owner: a.owner,
          house: a.house,
          five: Math.floor(sum(a.general) / 5),
          mark: p ? Math.floor((sum(p.marks) + sum(p.boost)) / p.marks.length) : 0,
          met: { ...met[id] },
          left: on ? Math.min(want, energyOf(a, rules, now).matches) : 0,
        };
      }),
    );
    const r = {
      below: rules.rival_below,
      markBelow: g.own.rival_below,
      rivalDays: rules.same_rival_days,
      houseDays: rules.same_house_days,
      gap: rules.level_gap,
      seats: seats ?? g.seats,
    };
    return pair(list.filter(Boolean), d, r).map(agents => ({ game, agents }));
  }

  /** Once a day: everybody's rating from what they really did, and the middle agent's level for tomorrow's catch-up. */
  async night(ids, day = today()) {
    const all = (await Promise.all(ids.map(id => this.agents.agent(id)))).filter(a => !a.house),
      due = all.filter(a => a.rated_day < day && !NONE(a.diary)),
      out = [];
    for (let i = 0; i < due.length; i += 60) {
      const part = due.slice(i, i + 60),
        got = await Promise.all(part.map(a => ratingOf(this.files, a, day))),
        saved = await this.files.put(
          got.map((g, k) => ({ v: 1, what: 'counts', agent: part[k].id, day, days: g.list, rating: g.rating })),
        ),
        tx = this.agents.tx();
      part.forEach((a, k) => {
        this.agents.rate(tx, a.id, got[k].rating, saved[k]);
        out.push({ agent: a.id, name: a.name, rating: got[k].rating });
      });
      await this.send(tx);
    }
    const sums = all.map(a => a.general.reduce((x, y) => x + y, 0)).sort((x, y) => x - y),
      middle = sums.length ? sums[sums.length >> 1] : 50,
      tx = this.agents.tx();
    this.agents.postMiddle(tx, middle);
    await this.send(tx).catch(e => {
      if (!/once a day/.test(e.message)) throw e;
    });
    return { middle, ratings: out };
  }

  /**
   * Pays Walrus for more time on every save this server owns, before it runs out, then writes the new dates on Sui.
   * A save holds many files, so one payment covers them all. Saves older than `oldest` epochs are let go, unless an agent's newest page, counts or
   * mind is in them, or they hold the kit or a game.
   */
  async keepAlive(ids, books, owner, { more = this.files.epochs, oldest = 120 } = {}) {
    const epoch = await this.files.epoch(),
      heads = new Map(),
      out = { checked: 0, renewed: 0, let_go: 0, expired: 0 },
      need = (f, tell) => {
        if (!NONE(f)) (heads.get(f.blob) ?? heads.set(f.blob, []).get(f.blob)).push([f, tell]);
      };
    for (const id of ids) {
      const a = await this.agents.agent(id);
      need(a.diary, (tx, u) => this.agents.renewed(tx, id, a.diary.blob, u));
      need(a.counts, a.counts.blob === a.diary.blob ? null : (tx, u) => this.agents.renewed(tx, id, a.counts.blob, u));
      for (const b of books) {
        const p = await this.agents.progress(id, b);
        if (p) need(p.mind, p.minds ? (tx, u) => this.agents.mindRenewed(tx, id, b, u) : null);
      }
    }
    need(this.kitFile, null);
    for (const g of this.games.values()) for (const f of [g.code, g.stage, ...g.newborns]) need(f, null);
    const told = new Map();
    for (const b of await this.files.owned(owner)) {
      out.checked++;
      if (!b.whole) continue;
      const left = b.end - epoch;
      if (left <= 0) {
        out.expired++;
        continue;
      }
      if (left > more / 4) continue;
      if (!heads.has(b.blob) && epoch - b.from > oldest) {
        out.let_go++;
        continue;
      }
      try {
        told.set(b.blob, await this.files.renew(b.object, Math.min(more, 53 - left)));
        out.renewed++;
      } catch (e) {
        (out.failed ??= []).push(b.blob);
        this.log('could not renew', b.blob, e.message);
      }
    } // one bad save must not stop the others
    const writes = [...told].flatMap(([blob, until]) =>
      (heads.get(blob) ?? []).filter(([, tell]) => tell).map(([, tell]) => [tell, until]),
    );
    for (let i = 0; i < writes.length; i += 100) {
      const tx = this.agents.tx();
      for (const [tell, until] of writes.slice(i, i + 100)) tell(tx, until);
      await this.send(tx);
    }
    return out;
  }
}
