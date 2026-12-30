// How fast files come from Walrus, with a stand-in for the network where every answer takes 150 ms. No Sui and no Walrus needed.
//   node tests/walrus-speed.mjs
// "Before" is the old way of reading, kept here to compare: one reader after another, nothing shared, one file at a time.
import { readFileSync } from 'node:fs';
import { sha256 } from '@noble/hashes/sha2.js';
import * as kit from '../kit/play.mjs';
import { seedOf } from '../client/agents.mjs';
import { Files, FileGone, backOf, besides, blobIdFromInt, hashOf, json, pool, unjson } from '../client/files.mjs';
import { Player } from '../client/player.mjs';
import { fileDoor } from '../server/main.mjs';
import { Matches } from '../server/matches.mjs';
import { ratingOf } from '../server/server.mjs';

const wait = ms => new Promise(f => setTimeout(f, ms)),
  disk = new Map(),
  save = (blob, bytes) => {
    const hash = hashOf(bytes);
    disk.set(blobIdFromInt(BigInt(blob)) + '/' + hash, bytes);
    return { blob: String(blob), hash, until: 99 };
  };
let bad = 0,
  asked = [];
const ok = (what, yes, more = '') => {
    if (!yes) bad++;
    console.log(yes ? 'ok   ' : 'WRONG', what, more);
  },
  timed = async f => {
    const t = Date.now(),
      out = await f();
    return [Date.now() - t, out];
  },
  net = async url => {
    asked.push(url);
    await wait(url.startsWith('http://slow') ? 3000 : 150);
    if (url.startsWith('http://old')) return Response.json({ no: 'Nothing lives here' }, { status: 404 });
    if (url.startsWith('http://dead')) throw new Error('no answer');
    if (url.startsWith('http://liar')) return new Response('something else');
    const b = disk.get(url.split('/').slice(-2).join('/'));
    return b ? new Response(b) : new Response('', { status: 404 });
  },
  A = 'http://walrus',
  files = how => new Files({ readers: [A], fetcher: net, ...how }),
  old = (readers = [A]) => ({
    async get({ blob, hash }) {
      for (const r of readers) {
        const a = await net(`${r}/v1/blobs/by-quilt-id/${blobIdFromInt(BigInt(blob))}/${hash}`),
          b = a.ok && new Uint8Array(await a.arrayBuffer());
        if (b && hashOf(b) === hash) return b;
      }
    },
    async getJson(f) {
      return unjson(await this.get(f));
    },
  }),
  state = p =>
    p.then(
      () => 'read',
      e => (e instanceof FileGone ? e.state : e.message),
    );

// ---- one replay ----
{
  const src = readFileSync(new URL('../games/scarblade.js', import.meta.url)),
    G = kit.openGame(src.toString()).game,
    code = save(1, new Uint8Array(src)),
    z = G.manifest.skills.map(() => 0),
    seats = [0, 1].map(kind => ({
      kind,
      mind: save(2, kit.newborn(G, kind)),
      marks: z,
      boost: z,
      unlocks: 0,
      general: [20, 20, 20, 20, 20],
    })),
    seed = '07'.repeat(32),
    x = kit.match(
      G,
      seats.map(s => ({ ...s, mind: disk.get(blobIdFromInt(2n) + '/' + s.mind.hash), gen: s.general })),
      seedOf(sha256, seed, true, 0),
      [null, null],
    ),
    m = { game: 'g', code: code.hash, seats, scores: x.scores, moves: x.moves, record: save(3, json({ lessons: [null, null] })) };
  const player = new Player({ client: null, net: { agents: { package: '0x1', games: {} }, readers: [A] }, server: 'http://old' });
  player.agents = { round: async () => ({ seed, matches: [m] }), game: async () => ({ name: 'scarblade', code }) };
  player.files.fetcher = net;
  const o = old(),
    [before] = await timed(async () => {
      await o.getJson(m.record);
      await o.get(code);
      await Promise.all(seats.map(s => o.get(s.mind)));
    });
  const [first, film] = await timed(() => player.film('r', 0));
  ok('a replay through a server without the door', film.same && player.files.server === null, `${first} ms, one miss at once`);
  player.files.near.clear();
  player.opened.clear();
  asked = [];
  const [after, again] = await timed(() => player.film('r', 0));
  ok(
    'a replay: reads and playing it',
    again.same && !asked.some(u => u.includes('old')),
    `before ${before} ms, after ${after} ms`,
  );
}

// ---- diaries: two pages in each save, as when an agent plays twice in one round ----
const write = (count, first, hints = true) => {
  let last = null;
  for (let n = 1; n <= count; n++) {
    const blob = first + (n >> 1),
      near = last && (last.file.blob === String(blob) ? { hash: last.file.hash } : last.file),
      page = {
        kind: 'match',
        round: 'r',
        item: n,
        day: 5,
        number: n,
        before: near,
        ...(hints ? { back: backOf(last?.page, near) } : {}),
      };
    last = { page, file: save(blob, json(page)) };
  }
  return last.file;
};
{
  const file = write(40, 100),
    plain = write(40, 200, false),
    all = async (f, most, x = files()) => {
      const out = [];
      for await (const p of x.diary(f, most)) out.push(p.number);
      return out.join();
    },
    want = Array.from({ length: 20 }, (_, i) => 40 - i).join();
  const [before, a] = await timed(async () => {
    const out = [],
      o = old();
    for (let f = file; f && out.length < 20;) {
      const p = await o.getJson(f);
      out.push(p.number);
      f = p.before && besides(f, p.before);
    }
    return out.join();
  });
  asked = [];
  const [after, b] = await timed(() => all(file, 20));
  ok('20 diary pages', a === want && b === want && asked.length === 20, `before ${before} ms, after ${after} ms`);
  ok('old pages are still read one by one', (await all(plain, 5)) === '40,39,38,37,36');
  ok('a mixed diary ends at its first page', (await all(file)).endsWith(',3,2,1'));
  // a page that is gone: the ones before it are given, then the reason
  const x = files(),
    seen = [],
    gone = unjson(disk.get(blobIdFromInt(BigInt(file.blob)) + '/' + file.hash)).back[2];
  disk.delete(blobIdFromInt(BigInt(gone.blob)) + '/' + gone.hash);
  const why = await state(
    (async () => {
      for await (const p of x.diary(file)) seen.push(p.number);
    })(),
  );
  ok('a gone page stops the reading there', why === 'missing' && seen.join() === '40,39,38,37', seen.join());
}
{
  const file = write(20, 300),
    m = new Matches({
      store: { load: async k => k.map(() => ({ fresh: true, list: [] })), save() {} },
      agents: { agent: async () => ({ diary: file }) },
      files: files(),
    }),
    got = [];
  let now = 0,
    most = 0;
  m.fetch = async (_, n) => {
    most = Math.max(most, ++now);
    await wait(150);
    now--;
    got.push(n);
  };
  const [ms] = await timed(async () => (await m.rebuild('a')).done);
  ok('a lost match list of 20', got.length === 20 && most === 8 && !m.of('a').fresh, `${ms} ms, ${most} at a time`);
  const r = await ratingOf(files(), { diary: write(3, 400), rating: null }, 20);
  ok('a diary older than the week gives no days', r.list.length === 0);
  ok('the pool keeps the order', (await pool([3, 1, 2], async n => (await wait(n), n * 2), 2)).join() === '6,2,4');
}

// ---- readers ----
{
  const f = save(500, json('hello')),
    none = { blob: '500', hash: 'a'.repeat(64) },
    two = ['http://slow', A];
  const [before] = await timed(() => old(two).get(f)),
    [after] = await timed(() => files({ readers: two }).get(f));
  ok('a slow first reader', after < 700, `before ${before} ms, after ${after} ms`);
  const o = old();
  asked = [];
  await Promise.all([1, 2, 3, 4, 5].map(() => o.get(f)));
  const n = asked.length,
    x = files();
  asked = [];
  await Promise.all([1, 2, 3, 4, 5].map(() => x.get(f)));
  ok('5 callers for one file', asked.length === 1 && !x.flying.size, `before ${n} requests, after ${asked.length}`);
  ok('wrong bytes are refused', (await state(files({ readers: ['http://liar'] }).get(f))) === 'changed');
  ok('and the next reader is asked', (await state(files({ readers: ['http://liar', A] }).get(f))) === 'read');
  ok('a file nobody has', (await state(files({ readers: ['http://dead', A] }).get(none))) === 'missing');
  ok('nobody answers', (await state(files({ readers: ['http://dead'], server: 'http://old' }).get(f))) === 'unreachable');
  const late = files();
  late.epoch = async () => 9;
  ok(
    'its time ran out, for the caller who knows the date',
    (await Promise.all([late.get({ ...none, until: 9 }), late.get(none)].map(state))).join() === 'expired,missing',
  );
  const straight = b => ({ walrus: { getBlob: async () => ({ files: async () => (b ? [{ bytes: async () => b }] : []) }) } });
  ok(
    'from the storage nodes',
    (await state(files({ readers: ['http://dead'], client: straight(json('hello')) }).get(f))) === 'read',
  );
  ok('checked there too', (await state(files({ readers: ['http://dead'], client: straight(json('bye')) }).get(f))) === 'changed');
  const box = new Map(),
    cache = { get: async k => box.get(k), set: async (k, b) => void box.set(k, b) };
  await files({ cache }).get(f);
  asked = [];
  ok('the browser keeps it', (await state(files({ cache }).get(f))) === 'read' && !asked.length && box.size === 1);
  box.set([...box.keys()][0], json('broken'));
  ok('and what it kept is checked', (await state(files({ cache }).get(f))) === 'read' && asked.length === 1);
}

// ---- the server's door ----
{
  const f = save(600, json('hello')),
    x = files(),
    id = blobIdFromInt(600n),
    go = (path, y = x) => fileDoor(y, 'GET', path),
    [code, body, head] = await go(`/file/${id}/${f.hash}`);
  ok(
    'the door gives the bytes',
    code === 200 && hashOf(body) === f.hash && /immutable/.test(head['cache-control']) && !x.near.size,
  );
  const lost = await go(`/file/${id}/${'a'.repeat(64)}`),
    down = await go(`/file/${id}/${f.hash}`, files({ readers: ['http://dead'] })),
    lie = await go(`/file/${id}/${f.hash}`, files({ readers: ['http://liar'] }));
  ok(
    'and says no without caching it',
    lost[0] === 404 && down[0] === 502 && lie[0] === 502 && ![lost, down, lie].some(a => a[2]['cache-control']),
  );
  asked = [];
  const odd = [
    `/file/${id}/${f.hash}0`,
    `/file/${id.slice(1)}/${f.hash}`,
    `/file/http://x/${f.hash}`,
    `/file/${id.slice(0, 42)}B/${f.hash}`,
  ];
  ok('names that are none ask nobody', (await Promise.all(odd.map(p => go(p)))).every(a => a[0] === 404) && !asked.length);
  const big = save(601, new Uint8Array(4_000_001));
  ok('nor anything too big', (await go(`/file/${blobIdFromInt(601n)}/${big.hash}`))[0] === 502);
  ok('other doors are left alone', (await go('/agents')) === null);
}
console.log(bad ? bad + ' WRONG' : 'Everything works.');
process.exit(bad ? 1 : 0);
