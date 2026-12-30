// Matchmaking: agents of different owners play each other first, the house only when nobody comes.
// The real Service, the real Server.pairs and the real pair(), on stand-ins for Sui and Walrus: nothing here sends a transaction.
//   node tests/matchmaking.mjs          the notes on disk
//   SHARED=1 node tests/matchmaking.mjs  the notes in the stand-in for the database, as on Vercel
import { rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Server } from '../server/server.mjs';
import { Service } from '../server/service.mjs';
import { Shared } from '../server/store.mjs';
import { fakeRedis } from './fake-redis.mjs';
import { today, REVIEWED } from '../client/agents.mjs';

const NOW = Date.now(),
  DAY = today(NOW),
  rules = {
    rival_below: 10,
    same_rival_days: 7,
    same_house_days: 1,
    level_gap: 5,
    full_energy: 100,
    match_energy: 10,
    refill_ms: 864_000,
  },
  hex = n => '0x' + n.toString(16).padStart(64, '0'),
  HOUSE = [hex(901), hex(902)],
  GAME = 'game1';
let bad = 0;
const ok = (what, yes, more = '') => {
  if (!yes) bad++;
  console.log(yes ? 'ok   ' : 'WRONG', what, more);
};

/** One world: agents, a server that plays nothing for real, and a Service on a fresh store. */
async function world({ lobbyWait = 400 } = {}) {
  const people = {},
    played = [],
    mk = (n, owner, o = {}) =>
      (people[hex(n)] = {
        id: hex(n),
        owner,
        name: 'A' + n,
        house: false,
        general: [20, 20, 20, 20, 20],
        barred_until: 0,
        visit: { until_ms: String(NOW + 3_600_000), games: ['g'] },
        energy: 100,
        energy_ms: String(NOW),
        bought: 0,
        ...o,
      });
  HOUSE.forEach((h, i) => (people[h] = { ...mk(901 + i, 'house'), house: true, visit: null, general: [20, 20, 20, 20, 20] }));
  const agents = {
      a: { house: HOUSE.map(agent => ({ agent })) },
      agent: async id => people[id],
      rules: async () => rules,
      progress: async id => ({ marks: people[id].marks ?? [5, 5, 5], boost: [0, 0, 0] }),
      round: async () => ({ matches: [] }),
    },
    server = Object.create(Server.prototype);
  Object.assign(server, {
    agents,
    games: new Map(),
    game: async () => ({ name: 'g', seats: 2, own: { rival_below: 5 } }),
    open: async what => {
      played.push(what);
      return 'round' + played.length;
    },
    finish: async id => ({
      round: id,
      sessions: [],
      matches: played[Number(id.slice(5)) - 1].matches.map((m, number) => ({ number, scores: [1, 0], full: { record: { seats: [] }, game: GAME } })),
    }),
  });
  const dir = tmpdir() + '/xoxo-lobby-' + Math.random().toString(36).slice(2),
    shared = process.env.SHARED ? { store: new Shared(await fakeRedis()) } : {};
  if (existsSync(dir)) rmSync(dir, { recursive: true });
  const svc = new Service({ server, agents, dir, log: () => {}, lobbyWait, lobbyPoll: 20, ...shared });
  await svc.ready();
  svc.game = async () => ({ name: 'g', seats: 2 });
  svc.know = async id => people[id];
  svc.owner = async (_, r) => people[r.agent];
  svc.matches.load = async () => {};
  svc.matches.add = () => {};
  svc.matches.forget = () => {};
  svc.matches.of = () => ({ away: { on: true, games: null, keep: 0 }, asked: 0, turn: 0, trained: 0 });
  svc.matches.save = () => {};
  // What a test sets in the notes is saved, so a store that is read again for each request still has it.
  svc.set = async f => (f(svc.state), svc.save(), await svc.store.flush());
  const play = a => svc.play({ agent: a, body: { game: 'game1' } }),
    seats = () => played.map(p => p.matches.map(m => m.agents));
  return { svc, mk, people, played, play, seats, dir };
}
const isHouse = id => HOUSE.includes(id);
const time = async f => {
  const t = Date.now(),
    r = await f();
  return [r, Date.now() - t];
};

// 1. Two owners press Play at about the same time: they meet, with no house agent.
{
  const w = await world({ lobbyWait: 2000 });
  w.mk(1, 'ann');
  w.mk(2, 'bob');
  const [[x, y], ms] = await time(() => Promise.all([w.play(hex(1)), w.play(hex(2))]));
  const s = w.seats();
  ok('two owners at once: one match, the two of them', s.length === 1 && s[0][0].length === 2 && !s[0][0].some(isHouse), JSON.stringify(s));
  ok('both get the same round', x.round === y.round, `${x.round} ${y.round}`);
  ok('nobody waited out the whole wait', ms < 1500, ms + ' ms');
  ok('the lobby is empty afterwards', Object.keys(await w.svc.store.load(['lobby'], () => ({ lobby: {} })).then(([d]) => d.lobby)).length === 0);
}

// 2. One player alone: waits a little, then plays a house agent. He never waits longer than the wait.
{
  const w = await world({ lobbyWait: 300 });
  w.mk(1, 'ann');
  const [d, ms] = await time(() => w.play(hex(1)));
  const s = w.seats();
  ok('alone: falls back to a house agent', s.length === 1 && s[0][0].some(isHouse), JSON.stringify(s));
  ok('and waited about the wait, not much more', ms >= 250 && ms < 1500, ms + ' ms');
  ok('he gets the result of his own round', d.round === 'round1');
}

// 3. A waiting agent is picked up by a later arrival, who does not wait at all.
{
  const w = await world({ lobbyWait: 3000 });
  w.mk(1, 'ann');
  w.mk(2, 'bob');
  const first = w.play(hex(1));
  await new Promise(r => setTimeout(r, 200));
  const [d, ms] = await time(() => w.play(hex(2)));
  const x = await first;
  ok('late arrival meets the waiting agent at once', ms < 1000 && !w.seats()[0][0].some(isHouse), ms + ' ms');
  ok('the waiter is told, and gets the same round', x.round === d.round && x.matched === true);
}

// 4. Same owner, too far apart in level, or met today: all go to the house.
for (const [what, fix] of [
  ['same owner', w => w.mk(2, 'ann')],
  ['level too far apart', w => w.mk(2, 'bob', { marks: [40, 40, 40] })],
  ['met today', w => (w.mk(2, 'bob'), w.svc.set(st => (st.met = { [hex(1)]: { [hex(2)]: DAY }, [hex(2)]: { [hex(1)]: DAY } })))],
  ['met 3 days ago', w => (w.mk(2, 'bob'), w.svc.set(st => (st.met = { [hex(1)]: { [hex(2)]: DAY - 3 }, [hex(2)]: { [hex(1)]: DAY - 3 } })))],
  ['no energy for a match', w => w.mk(2, 'bob', { energy: 0 })],
  ['visit ended', w => w.mk(2, 'bob', { visit: { until_ms: String(NOW - 1000), games: ['g'] } })],
  ['barred', w => w.mk(2, 'bob', { barred_until: DAY + 3 })],
]) {
  const w = await world({ lobbyWait: 250 });
  w.mk(1, 'ann');
  await fix(w);
  const ps = [w.play(hex(1))];
  // The second agent only waits in the lobby when he can play at all; otherwise only the first presses Play.
  if (!['no energy for a match', 'visit ended', 'barred'].includes(what)) ps.push(w.play(hex(2)));
  await Promise.all(ps.map(p => p.catch(() => null)));
  const s = w.seats().flat();
  ok(`${what}: nobody is paired with him, the house plays`, s.length >= 1 && s.every(t => t.some(isHouse)), JSON.stringify(s));
}

// 5. A waiter who meets a rival met 10 days ago may play him again.
{
  const w = await world({ lobbyWait: 2000 });
  w.mk(1, 'ann');
  w.mk(2, 'bob');
  await w.svc.set(st => (st.met = { [hex(1)]: { [hex(2)]: DAY - 10 }, [hex(2)]: { [hex(1)]: DAY - 10 } }));
  await Promise.all([w.play(hex(1)), w.play(hex(2))]);
  ok('a rival met long ago is fine', w.seats().length === 1 && !w.seats()[0][0].some(isHouse));
}

// 6. The wait can be switched off: straight to the house, as before.
{
  const w = await world({ lobbyWait: 0 });
  w.mk(1, 'ann');
  const [, ms] = await time(() => w.play(hex(1)));
  ok('no wait: house at once', ms < 300 && w.seats()[0][0].some(isHouse), ms + ' ms');
}

// 7. Picking a rival by hand is untouched.
{
  const w = await world();
  w.mk(1, 'ann');
  w.mk(2, 'bob');
  const [, ms] = await time(() => w.svc.play({ agent: hex(1), body: { game: 'game1', rival: hex(2) } }).catch(e => e));
  ok('a hand-picked rival never waits', ms < 300);
}

// 8. The away tick: real agents of different owners are paired first, also across groups of 30; whoever is left gets a house agent.
{
  const w = await world({ lobbyWait: 0 }),
    long = { visit: { until_ms: String(NOW + 3 * 86_400_000), games: ['g'] } };
  // Group 1 is 29 agents of one owner and one other. Group 2 is 15 owners of their own. The x's can only meet others in group 2.
  const ids = [];
  for (let i = 1; i <= 45; i++) {
    w.mk(i, i <= 29 ? 'x' : 'o' + i, long);
    ids.push(hex(i));
  }
  await w.svc.set(st => (st.agents = ids));
  w.svc.agents.a.games = { g: 'game1' };
  w.svc.server.game = async () => ({ name: 'g', seats: 2, state: REVIEWED, strengths: [1], own: { rival_below: 5 } });
  w.svc.server.book = () => 'g';
  await w.svc.awayPlay(DAY, false, Infinity);
  const s = w.seats().flat(),
    houses = s.filter(t => t.some(isHouse)),
    reals = s.filter(t => !t.some(isHouse)),
    owner = id => w.people[id].owner;
  ok('away: 16 real matches and 13 against the house', reals.length === 16 && houses.length === 13, `${reals.length} real, ${houses.length} house`);
  ok('away: nobody plays his own owner', reals.every(t => new Set(t.map(owner)).size === 2));
  ok('away: everybody plays exactly once', new Set(s.flat().filter(id => !isHouse(id))).size === 45 && s.flat().filter(id => !isHouse(id)).length === 45);
}

// 9. A waiter in the lobby is paired by the away tick with an away agent of another owner.
{
  const w = await world({ lobbyWait: 3000 });
  w.mk(1, 'ann'); // active
  w.mk(2, 'bob'); // away
  await w.svc.set(st => (st.agents = [hex(2)]));
  w.svc.agents.a.games = { g: 'game1' };
  w.svc.server.game = async () => ({ name: 'g', seats: 2, state: REVIEWED, strengths: [1], own: { rival_below: 5 } });
  w.svc.server.book = () => 'g';
  w.people[hex(2)].visit = { until_ms: String(NOW + 3 * 86_400_000), games: ['g'] };
  const first = w.play(hex(1));
  await new Promise(r => setTimeout(r, 150));
  await w.svc.awayPlay(DAY, false, Infinity);
  const x = await first;
  ok('away tick pairs the waiting player with the away agent', x.matched === true && w.seats().length === 1 && !w.seats()[0][0].some(isHouse), JSON.stringify(w.seats()));
}

// 10. The default wait is one minute (in ms), and it fits in the function's 300 s limit.
{
  const w = await world({}), d = new Service({ server: w.svc.server, agents: w.svc.agents, dir: tmpdir() + '/xoxo-lobby-default-' + Math.random().toString(36).slice(2), log: () => {} });
  ok('the lobby waits 60 s by default', d.lobbyWait === 60_000, String(d.lobbyWait));
}

console.log(bad ? `\n${bad} WRONG` : '\nall ok');
process.exit(bad ? 1 : 0);
