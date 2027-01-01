// What a training saves: the real server on a stand-in for Sui and Walrus that count what is written. Nothing here touches a network:
//   node tests/training.mjs
import { readFileSync } from 'node:fs';
import { Server, WITH_RESULT, planOf } from '../server/server.mjs';
import { Service } from '../server/service.mjs';
import { Shared } from '../server/store.mjs';
import { Files, hashOf, blobIdFromInt } from '../client/files.mjs';
import { checkRound } from '../tools/check.mjs';
import { kitText } from '../tools/launch-steps.mjs';
import { LISTING } from '../games/listing.mjs';
import { fakeRedis } from './fake-redis.mjs';
import * as kit from '../kit/play.mjs';
let bad = 0;
const ok = (what, yes, more = '') => {
  if (!yes) bad++;
  console.log(yes ? 'ok   ' : 'WRONG', what, more);
};
const id = n => '0x' + String(n).padStart(64, '0'),
  NONE = { blob: '0', hash: '', until: 0 },
  bytes = s => new TextEncoder().encode(s),
  day = Math.floor(Date.now() / 86_400_000);

// ---- the stand-in for Walrus: a save is a list of files, and every registration is paid for ----
const saves = new Map(),
  walrus = { paid: 0, labels: 0, broken: 0 };
let n = 0;
const client = {
  walrus: {
    reset() {},
    systemState: async () => ({ committee: { n_shards: 1000 } }),
    encodeQuilt: async ({ blobs }) => ({ quilt: blobs }),
    async writeBlob({ blob, attributes, onStep, resume }) {
      if (attributes) walrus.labels++;
      const at = resume ?? { step: 'registered', blobId: Buffer.from(hashOf(bytes(String(++n))), 'hex').toString('base64url') };
      if (!resume) walrus.paid++;
      await onStep?.(at);
      if (walrus.broken && walrus.broken--) throw new Error('the upload broke off');
      saves.set(at.blobId, new Map(blob.map(b => [b.identifier, b.contents])));
      return { blobId: at.blobId, blobObject: { id: id(n), storage: { end_epoch: 50 } } };
    },
    getBlob: async ({ blobId }) => ({
      files: async ({ identifiers: [i] }) => (saves.get(blobId)?.has(i) ? [{ bytes: async () => saves.get(blobId).get(i) }] : []),
    }),
  },
};
const reader = () => new Files({ client }); // somebody else, who remembers nothing
const files = reader(),
  kitFile = (await files.put([bytes(kitText())]))[0];

// ---- the stand-in for Sui: two games, one agent, and rounds ----
const games = {},
  A = id('a1');
for (const [i, name] of ['scarblade', 'lofi-of-wall-street'].entries()) {
  const l = LISTING.find(x => x.name === name),
    code = bytes(readFileSync(new URL('../games/' + l.file, import.meta.url), 'utf8')),
    G = kit.openGame(new TextDecoder().decode(code)).game,
    saved = await files.put([code, ...kit.KINDS.map((_, k) => kit.newborn(G, k))]);
  games[id('c' + i)] = {
    id: id('c' + i), name, version: l.version, state: 1, review: true, code: saved[0], newborns: saved.slice(1), seats: 2,
    strengths: l.strengths, skills: G.manifest.skills,
    own: { unlock_marks: l.own.unlockMarks ?? [], unlock_skills: l.own.unlockSkills ?? [], session_marks: 3, burns_a_day: 2 },
  };
}
const agent = { id: A, name: 'Kaze', kind: 0, general: [10, 10, 10, 10, 10], diary: NONE, diary_pages: 0, house: false, barred_until: 0, owner: id('0e') },
  book = Object.fromEntries(
    Object.values(games).map(g => [g.name, { mind: g.newborns[0], marks: g.skills.map(() => 0), boost: g.skills.map(() => 0), unlocks: 0, sessions: 0 }]),
  ),
  rounds = new Map(),
  sent = [];
let dies = null; // what goes wrong next: 'after the seed'
const agents = {
  a: { house: [], games: {} },
  game: async g => games[g],
  agent: async () => structuredClone(agent),
  progress: async (_, b) => structuredClone(book[b]),
  round: async r => structuredClone(rounds.get(r)),
  openRound: what => ({ what }),
  tx: () => ({ calls: [] }),
  trained: (tx, r, number, a, g, x) => tx.calls.push([r, number, x]),
};
function server() {
  const s = new Server({ client, agents, files: reader(), kitFile });
  s.send = async tx => {
    if (tx.what) {
      const r = 'round' + sent.length;
      rounds.set(r, {
        kit: kitFile, day, sealed_ms: Date.now(), seed: hashOf(bytes(r)), matches: [],
        sessions: tx.what.sessions.map(x => ({
          game: x.game, book: games[x.game].name, code: games[x.game].code.hash, agent: x.agent, price: x.paid ? '1' : '0', skill: x.skill ?? 255,
          before: book[games[x.game].name].mind, plan: x.plan, general: agent.general, marks: book[games[x.game].name].marks,
          boost: book[games[x.game].name].boost, unlocks: 0, after: NONE, state: 0, mentor: null, mentor_mind: NONE,
        })),
      });
      sent.push('seed');
      return { events: [{ eventType: 'x::round::RoundSealed', json: { round: r } }] };
    }
    if (dies) throw ((dies = null), new Error('the server went down'));
    sent.push('results');
    for (const [r, number, x] of tx.calls) {
      const s = rounds.get(r).sessions[number];
      Object.assign(s, { state: 1, after: x.after });
      book[s.book].mind = x.after;
      agent.diary = x.page;
      agent.diary_pages++;
    }
    return { digest: 'd' + sent.length };
  };
  return s;
}
const ask = await fakeRedis(),
  service = async () => {
    const s = new Service({ server: server(), agents, client, files, log: () => {}, store: new Shared(ask) });
    await s.ready();
    return s;
  },
  cost = async job => {
    const was = [walrus.paid, sent.length];
    const r = await job();
    return [r, walrus.paid - was[0], sent.length - was[1]];
  },
  kept = async () => [...(await ask([['HGETALL', 'xoxo:plans']]))[0]].filter(x => String(x).startsWith('plans/')).length,
  [SWORD, WALL] = Object.keys(games);

// ---- one training ----
let s = await service(),
  [done, paid] = await cost(() => s.alone(() => s.round({ sessions: [{ game: SWORD, agent: A }] })));
ok('a training is one save on Walrus', paid === 1, paid + ' paid for');
ok('and his mind is new', done.sessions.length === 1 && book.scarblade.mind.hash !== games[SWORD].newborns[0].hash);
let x = rounds.get(done.round).sessions[0];
ok('Sui had the fingerprint of the plan before the seed', x.plan.blob === WITH_RESULT && x.plan.hash.length === 64);
ok(
  'mind, diary page and plan are in that one save',
  [x.after.hash, agent.diary.hash, x.plan.hash].every(h => saves.get(blobIdFromInt(BigInt(x.after.blob))).has(h)),
);
ok('no label is paid for on Sui', walrus.labels === 0);
ok('the plan is no longer among the notes', (await kept()) === 0);
const page = await reader().getJson(agent.diary);
ok('his diary page names the plan beside it', page.plan.hash === x.plan.hash && !page.plan.blob);
let c = await checkRound(done.round, { agents, files: reader() });
ok('a stranger trains him again from Sui and Walrus alone, and gets the same mind', c.ok && c.sessions.length === 1);

// ---- a lesson from his owner is in the plan, and still fixed before the seed ----
const m = kit.openGame(readFileSync(new URL('../games/scarblade.js', import.meta.url), 'utf8')).game.manifest,
  move = m.moves.find((_, i) => i !== m.forced);
[done, paid] = await cost(() => s.alone(() => s.round({ sessions: [{ game: SWORD, agent: A, lesson: { when: m.facts[0], move } }] })));
c = await checkRound(done.round, { agents, files: reader() });
ok('with a lesson: one save, and it checks out', paid === 1 && c.ok && (await reader().getJson(planOf(rounds.get(done.round).sessions[0]))).lesson.times === 10);

// ---- the server goes down after the seed: another run finishes the training from the notes ----
dies = 'after the seed';
await s.alone(() => s.round({ sessions: [{ game: SWORD, agent: A }] })).then(() => ok('it went down', false), () => {});
const open = [...rounds.keys()].at(-1);
ok('the plan waits in the notes', (await kept()) === 1 && rounds.get(open).sessions[0].state === 0);
s = await service();
await s.alone(() => s.finish(open));
c = await checkRound(open, { agents, files: reader() });
ok('the next run finishes it, and nothing is lost', rounds.get(open).sessions[0].state === 1 && c.ok && (await kept()) === 0);
await server()
  .finish(await server().open({ sessions: [{ game: SWORD, agent: A }] }))
  .then(() => ok('a plan nobody has was made up', false), e => ok('a plan that is not the pinned one is refused', /not the one pinned/.test(e.message)));

// ---- a round from before this change, with its plan already on Walrus ----
{
  const z = server(),
    plan = (await z.files.put([await z.plan({ game: SWORD, agent: A })]))[0],
    t = await z.send({ what: { sessions: [{ game: SWORD, agent: A, plan }] } });
  await z.finish(t.events[0].json.round);
  c = await checkRound(t.events[0].json.round, { agents, files: reader() });
  ok('an old round still finishes and still checks out', c.ok && c.sessions.length === 1);
}

// ---- the evening: both games in one round ----
[done, paid] = await cost(() => s.alone(() => s.round({ sessions: [{ game: SWORD, agent: A }, { game: WALL, agent: A }] })));
c = await checkRound(done.round, { agents, files: reader() });
const last = await reader().getJson(agent.diary),
  first = await reader().getJson({ ...agent.diary, hash: last.before.hash });
ok('his two games in the evening: one save for both', paid === 1 && c.ok && c.sessions.length === 2);
ok('with both pages in his diary, one after the other', last.number === first.number + 1 && first.game !== last.game);

// ---- an upload that breaks off ----
walrus.broken = 2;
[done, paid] = await cost(() => s.alone(() => s.round({ sessions: [{ game: SWORD, agent: A }] })));
ok('an upload that breaks off twice is paid for once', paid === 1 && done.sessions.length === 1, paid + ' paid for');

// ---- Agentic duel ----
await s.matches.load([id('77')]);
ok('Agentic duel is off until his owner switches it on', s.matches.of(id('77')).away.on === false);
console.log(bad ? bad + ' WRONG' : '\nall ok');
process.exit(bad ? 1 : 0);
