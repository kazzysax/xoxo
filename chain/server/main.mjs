// The server a player's page talks to. Run it on a machine that stays on:   npm start
// Or let Vercel run it, one request at a time: api/ holds the two doors, and LAUNCH.md says how.
//   data/<network>/server.key   its own key, made on the first run. It never leaves this machine. It holds a little SUI and WAL to pay for its work, and nobody else's money.
// If the machine is lost, the team names a new server key (see LAUNCH.md) and nothing about any agent changes.
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { network, connect } from '../client/net.mjs';
import { Agents, energyOf } from '../client/agents.mjs';
import { Files, FileGone, blobIdFromInt, blobIdToInt } from '../client/files.mjs';
import { Server } from './server.mjs';
import { Service, No } from './service.mjs';

export function keyIn(dir) {
  mkdirSync(dir, { recursive: true });
  const path = dir + '/server.key';
  if (!existsSync(path)) writeFileSync(path, new Ed25519Keypair().getSecretKey(), { mode: 0o600 });
  return Ed25519Keypair.fromSecretKey(readFileSync(path, 'utf8').trim());
}

/** Everything the server needs that is the same for every request. */
export function parts({ net, signer }) {
  const client = connect(net),
    agents = new Agents(client, net),
    files = new Files({ client, signer, readers: net.readers, epochs: net.saveEpochs ?? net.epochs ?? 30 }), // renewed every night while it runs
    server = new Server({ client, agents, files, signer, kitFile: net.agents.kit });
  return { net, signer, client, agents, files, server };
}

/**
 * GET /file/<blob id>/<sha-256>: one file from Walrus, for the web's own caches to keep for ever. It gives only bytes that have this sha-256
 * and sit in a save under it as their name. Gives [status, answer, headers], or null when the request is for another door.
 */
export async function fileDoor(files, method, url) {
  const { pathname } = new URL(url, 'http://x');
  if (method !== 'GET' || !pathname.startsWith('/file/')) return null;
  const [, id, hash] = /^\/file\/([\w-]{43})\/([0-9a-f]{64})$/.exec(pathname) ?? [],
    vary = { vary: 'origin' }; // the answer to one page must not be kept for another
  if (!id || blobIdFromInt(blobIdToInt(id)) !== id)
    return [404, { no: 'That is not the name of a file', state: 'missing' }, vary];
  try {
    return [
      200,
      await files.door(id, hash, 4_000_000), // a host's answer may hold 4.5 MB
      {
        ...vary,
        'content-type': 'application/octet-stream',
        'x-content-type-options': 'nosniff',
        'cache-control': 'public, max-age=31536000, s-maxage=31536000, immutable',
      },
    ];
  } catch (e) {
    return [e.state === 'missing' ? 404 : 502, { no: e.message, state: e.state ?? 'unreachable' }, vary];
  }
}

/** What a page can ask. Gives a function that takes a request and returns [status, answer]. */
export function doors({ net, signer, client, agents, files, server }, service, log = console.log) {
  const read = {
      // What the page needs to start: public addresses, games and house agents.
      'GET /network': async () => ({
        network: net.name,
        agents: net.agents,
        readers: net.readers,
        server: signer.toSuiAddress(),
        known: service.state.agents.length,
      }),
      'GET /agents': async () => ({ agents: service.state.agents }),
      'GET /agent': async q => {
        const a = await agents.agent(q.id).catch(() => {
            throw new No('There is no such agent', 404);
          }),
          games = {};
        for (const id of Object.values(net.agents.games)) {
          const g = await server.game(id),
            book = server.book(g),
            p = await agents.progress(q.id, book);
          if (p) games[book] = { ...p, health: await files.health(p.mind) };
        }
        const bars = await Promise.all(Array.from({ length: a.bars }, (_, n) => agents.barRecord(q.id, n))),
          { general, points, ...shown } = a;
        return {
          ...shown,
          energy: energyOf(a, await agents.rules()),
          away: await service.awayOf(a),
          bars,
          games,
          diaryHealth: a.diary.blob === '0' ? null : await files.health(a.diary),
        };
      },
      // His diary, newest page first, straight from Walrus. A page that can't be read says why and the reading stops there.
      'GET /diary': async q => {
        const a = await agents.agent(q.id),
          pages = [];
        let gone = null;
        try {
          for await (const p of files.diary(a.diary, Math.min(+(q.pages ?? 20), 60))) pages.push(p);
        } catch (e) {
          if (!(e instanceof FileGone)) throw e;
          gone = { state: e.state, words: e.message };
        }
        return { pages, gone, written: a.diary_pages };
      },
      // His matches with their highlights, newest first. The format is in MATCH-RECORDS.md.
      'GET /matches': q => service.list(q),
      // Who can teach in a game: ?game=<id>, and &agent=<id> for those who can teach him today.
      'GET /mentors': q => service.mentors(q),
      'GET /round': async q => {
        const r = await agents.round(q.id);
        return { ...r, matches: r.matches.map(m => ({ ...m, record: m.record })) };
      },
      'GET /health': async () => {
        const [sui, wal] = await Promise.all([client.core.getBalance({ owner: signer.toSuiAddress() }), service.wal()]);
        return {
          ok: true,
          sui: Number(sui.balance.balance) / 1e9,
          wal,
          saves: await service.saves(),
          open: service.state.open.length,
        };
      },
    },
    write = {
      'POST /know': async b => {
        const a = await service.know(b.agent);
        return { agent: a.id, name: a.name };
      },
      'POST /play': b => service.play(b),
      'POST /train': b => service.train(b),
      'POST /buys': b => service.buys(b),
      'POST /away': b => service.away(b),
      'POST /seen': b => service.look(b),
      'POST /gift': b => service.gift(b),
    };
  return async (method, url, text) => {
    const at = new URL(url, 'http://x'),
      name = `${method} ${at.pathname}`;
    try {
      if (method === 'OPTIONS') return [204, null];
      const file = await fileDoor(files, method, url);
      if (file) return file;
      if (read[name]) return [200, await read[name](Object.fromEntries(at.searchParams))];
      if (!write[name]) throw new No('Nothing lives here', 404);
      let body;
      try {
        body = JSON.parse(await text());
      } catch (e) {
        throw e instanceof No ? e : new No('That is not JSON');
      }
      return [200, await write[name](body)];
    } catch (e) {
      if (e instanceof No) return [e.code, { no: e.message }];
      if (e.said && (e.lost || e.said !== e.message)) return [409, { no: e.said }];
      log(name, e);
      return [500, { no: 'Something went wrong here. Nothing was lost: results are finished again on the next try' }];
    }
  };
}
export const MOST = 40_000; // bytes in one request
export const headers = (origin, origins) => ({
  'content-type': 'application/json',
  'cache-control': 'no-store',
  ...(origins.includes(origin)
    ? { 'access-control-allow-origin': origin, vary: 'origin', 'access-control-allow-headers': 'content-type' }
    : {}),
});
export const words = body =>
  body instanceof Uint8Array
    ? body
    : JSON.stringify(body, (_, v) =>
        typeof v === 'bigint' ? v.toString() : v instanceof Uint8Array ? Buffer.from(v).toString('base64') : v,
      );

export async function start({
  net = network(),
  signer,
  dir,
  port = +(process.env.PORT ?? 8787),
  origins = (process.env.PAGES ?? 'http://localhost:5173').split(','),
  every = 5 * 60_000,
  log = console.log,
  ...day // quiet, every, closing, market and so on: see Service
}) {
  const all = parts({ net, signer }),
    { server, agents, files, client } = all,
    service = await new Service({ ...all, dir, log, ...day.day, ...day }).ready(),
    answer = doors(all, service, log);
  const web = http.createServer(async (q, r) => {
    const [code, body, more] = await answer(q.method, q.url, async () => {
      const parts = [];
      let size = 0;
      for await (const c of q) {
        if ((size += c.length) > MOST) throw new No('That is too much', 413);
        parts.push(c);
      }
      return Buffer.concat(parts);
    });
    r.writeHead(code, { ...headers(q.headers.origin, origins), ...more });
    r.end(words(body));
  });
  const beat = every
    ? setInterval(
        () =>
          service
            .tick()
            .then(o => Object.keys(o).length && log(JSON.stringify(o)))
            .catch(e => log('tick', e.message)),
        every,
      )
    : null;
  service.tick().catch(e => log('tick', e.message));
  return new Promise(ok =>
    web.listen(port, () =>
      ok({
        service,
        server,
        agents,
        files,
        client,
        port: web.address().port,
        stop: () => {
          clearInterval(beat);
          web.close();
        },
      }),
    ),
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const net = network(),
    dir = fileURLToPath(new URL(`../data/${net.name}`, import.meta.url)),
    signer = keyIn(dir);
  if (!net.agents?.serverKey) {
    console.log('This network has not been launched yet. See LAUNCH.md');
    process.exit(1);
  }
  const s = await start({ net, signer, dir });
  console.log(`The agents' server is on http://localhost:${s.port}, playing as ${signer.toSuiAddress()}`);
  const h = await (await fetch(`http://127.0.0.1:${s.port}/health`)).json();
  console.log(
    `It has ${h.sui.toFixed(2)} SUI and ${h.wal.toFixed(2)} WAL, enough for about ${h.saves} more saves. Send SUI and WAL to that address when they run low.`,
  );
}
