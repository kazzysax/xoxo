// The server as Vercel runs it: several copies at once, nothing kept in any of them, and every request goes to whichever copy comes next.
// The database is a stand-in in this process, and Sui and Walrus are the local ones.
import http from 'node:http';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { network, connect } from '../client/net.mjs';
import { Player } from '../client/player.mjs';
import { hosted } from '../server/hosted.mjs';
import { Shared, toFields, fromFields } from '../server/store.mjs';
import { fakeRedis } from './fake-redis.mjs';
const net = network('localnet'),
  { [`scarblade@1.0.0`]: SWORD, [`lofi-of-wall-street@2.0.0`]: WALL } = net.agents.games,
  ask = await fakeRedis(),
  page = 'https://page.example',
  env = { SERVER_KEY: net.throwaway.server, LAUNCHED: '{}', PAGES: page },
  told = [];
let bad = 0;
const ok = (what, yes, more = '') => {
  if (!yes) bad++;
  console.log(yes ? 'ok   ' : 'WRONG', what, more);
};
// ---- before the launch ----
const early = hosted({ PAGES: page });
let r = await early.fetch(new Request('https://x/network', { headers: { origin: page } }));
ok(
  'before the launch it says what is missing',
  r.status === 503 && r.headers.get('access-control-allow-origin') === page,
  (await r.json()).no,
);
ok('and the schedule does nothing', (await early.tick()).waiting.length === 3);
// ---- the notes ----
const doc = {
  fresh: true,
  away: { on: true },
  list: [
    { round: 'b', number: 0, at: 2 },
    { round: 'a', number: 1, at: 1 },
  ],
};
ok(
  'notes come back as they were',
  JSON.stringify(fromFields(toFields(doc), { list: [] })) === JSON.stringify({ list: doc.list, fresh: true, away: { on: true } }),
);
{
  const [A, B] = [new Shared(ask, { name: 't' }), new Shared(ask, { name: 't' })],
    fresh = () => ({ seen: 0, list: [] }),
    [a] = await A.load(['x'], fresh),
    [b] = await B.load(['x'], fresh);
  a.seen = 7;
  b.list.push(doc.list[0]);
  (A.save('x', a), B.save('x', b));
  await Promise.all([A.flush(), B.flush()]);
  const [c] = await new Shared(ask, { name: 't' }).load(['x'], fresh);
  ok("two requests at once keep each other's changes", c.list.length === 1 && c.seen === 7);
  a.seen = 9;
  A.save('x', a);
  await A.flush();
  const [d] = await new Shared(ask, { name: 't' }).load(['x'], fresh);
  ok('a later change to one field leaves the others alone', d.seen === 9 && d.list.length === 1);
  let inside = 0,
    most = 0;
  await Promise.all(
    Array.from({ length: 5 }, () =>
      new Shared(ask, { name: 't' }).alone(async () => {
        most = Math.max(most, ++inside);
        await new Promise(f => setTimeout(f, 30));
        inside--;
      }),
    ),
  );
  ok('one at a time at the wallet', most === 1);
  await ask([['SET', 't:wallet', 'crashed', 'NX', 'PX', 400]]);
  const t = Date.now();
  await new Shared(ask, { name: 't' }).alone(async () => {});
  ok('a crashed copy lets go of the wallet by itself', Date.now() - t >= 350, Date.now() - t + ' ms');
  await ask([['SET', 't:wallet', 'long', 'NX', 'PX', 5000]]);
  const busy = await new Shared(ask, { name: 't', wait: 500 }).alone(async () => {}).catch(e => e.message);
  ok('nobody waits for ever', /Try again/.test(busy), busy);
}
// ---- three copies ----
const copies = Array.from({ length: 3 }, () =>
  hosted(env, {
    net: structuredClone(net),
    ask,
    log: (...x) => told.push(x.map(String).join(' ')),
    quiet: 0,
    market: async () => 5000,
    every: 0,
  }),
);
let turn = 0;
const web = http.createServer(async (q, s) => {
  const parts = [];
  for await (const c of q) parts.push(c);
  const a = await copies[turn++ % 3].fetch(
    new Request('https://x' + q.url, {
      method: q.method,
      headers: { origin: page },
      ...(parts.length ? { body: Buffer.concat(parts) } : {}),
    }),
  );
  s.writeHead(a.status, Object.fromEntries(a.headers));
  s.end(Buffer.from(await a.arrayBuffer()));
});
await new Promise(f => web.listen(0, '127.0.0.1', f));
const server = 'http://127.0.0.1:' + web.address().port,
  client = connect(net),
  person = () => {
    const k = new Ed25519Keypair();
    return new Player({
      client,
      net,
      server,
      wallet: {
        address: k.toSuiAddress(),
        sign: async () => {
          throw new Error('his wallet is empty');
        },
        signBytes: async b => (await k.signTransaction(b)).signature,
      },
    });
  },
  names = ['Ada', 'Bola', 'Chi'],
  people = names.map(person),
  made = [];
for (const [i, p] of people.entries()) made.push((await p.create({ name: names[i], kind: i })).agent);
ok('three players made agents, each through other copies', made.length === 3 && turn >= 6, turn + ' requests');
let once;
const real = people[0].ask.bind(people[0]);
people[0].ask = (path, b) => ((once = [path, b]), real(path, b));
const t0 = Date.now(),
  [a, b, c, set] = await Promise.all([
    people[0].play(made[0], SWORD),
    people[1].play(made[1], WALL),
    people[2].train(made[2], SWORD),
    people[1].away(made[1], { keep: 20 }),
  ]);
people[0].ask = real;
ok(
  'two matches and a training at the same moment',
  a.matches.length === 1 && b.matches.length === 1 && c.sessions.length === 1,
  ((Date.now() - t0) / 1000).toFixed(0) + ' s',
);
const again = await real(...once).then(
  () => 'played',
  e => e.message,
);
ok('the same request to another copy is refused', /already used/.test(again), again);
const him = await (await fetch(server + '/agent?id=' + made[1])).json();
ok('a setting changed during a match is still there', set.keep === 20 && him.away.keep === 20);
const lists = await Promise.all(people.map((p, i) => p.matches(made[i])));
ok('and the matches are in the lists', lists[0].matches.length >= 1 && lists[1].matches.some(m => m.round === b.round));
ok('a page can replay it', (await people[0].film(a.round, 0)).same);
// ---- the schedule ----
const noon = new Date();
noon.setUTCHours(12);
const day = await copies[1].tick({ now: noon });
ok('the schedule plays for everybody who is away', day.away?.matches >= 2, JSON.stringify(day));
const later = (await people[0].matches(made[0])).matches[0];
ok('and the page sees it as an away match', later.away && later.new);
// A copy dies after the results are on Sui: the next run of the schedule finishes the round.
{
  const S = (await import('../server/service.mjs')).Service.prototype,
    keep = S.finish;
  S.finish = async () => {
    throw new Error('the copy died');
  };
  await people[2].play(made[2], WALL).catch(() => {});
  S.finish = keep;
  const before = (await people[2].matches(made[2])).matches.length;
  await copies[2].tick({ now: noon, long: 0 });
  const after = (await people[2].matches(made[2])).matches.length;
  ok('a copy died in the middle of a match, and the next run finished it', after === before + 1, `${before} to ${after}`);
}
const night = new Date();
night.setUTCHours(23, 10);
const n = await copies[0].tick({ now: night });
ok(
  'at night everybody is rated, once',
  n.night?.ratings.length === 3 && !(await copies[1].tick({ now: night })).night,
  JSON.stringify(n).slice(0, 160),
);
const [cpu] = await ask([['INCRBY', 'xoxo:cpu:' + new Date().toISOString().slice(0, 7), 3 * 3600 * 1000]]);
const tired = await copies[2].tick({ now: noon });
ok(
  'near the end of the free computing, nobody plays alone, and owners still can',
  !tired.away && (await people[1].play(made[1], SWORD)).matches.length === 1,
  `${(cpu / 1000 - 10800).toFixed(0)} s used by this test`,
);
ok(
  'nothing went wrong on the way',
  !told.filter(x => !/the copy died|can't move that far or that soon/.test(x)).length,
  told.join(' | ').slice(0, 400),
);
console.log(`      ${ask.sent} database commands for ${turn} requests and 6 runs`);
web.close();
console.log(bad ? bad + ' WRONG' : 'Everything works.');
process.exit(bad ? 1 : 0);
