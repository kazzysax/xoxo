// The same server on a host that starts it for each request, such as Vercel. Nothing lives longer than a request, so its notes are in a small
// database, and a schedule wakes it for the away matches, the evening training and the nightly ratings.
// It reads four values from the host's settings. The first two are secrets and belong nowhere else:
//   SERVER_KEY                  the game server's own key, from data/<network>/server.key on the machine that launched
//   KV_REST_API_URL and _TOKEN  the database (Vercel fills these in when you add one)
//   LAUNCHED                    the public addresses the launch page gives you at the end
//   PAGES                       the game page's address, so that only it may ask
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { network } from '../client/net.mjs';
import { parts, doors, fileDoor, headers, words, MOST } from './main.mjs';
import { Service, No } from './service.mjs';
import { Shared, redis } from './store.mjs';

/** A free plan has four hours of computing a month. Past this many seconds agents stop playing alone, so that owners can still play and train. */
const REST_AFTER = 3 * 3600;

export function hosted(env = process.env, { net, ask, log = console.log, ...how } = {}) {
  const url = env.KV_REST_API_URL ?? env.UPSTASH_REDIS_REST_URL,
    token = env.KV_REST_API_TOKEN ?? env.UPSTASH_REDIS_REST_TOKEN,
    origins = (env.PAGES ?? '').split(',').filter(Boolean),
    missing = [
      !env.SERVER_KEY && 'SERVER_KEY',
      !env.LAUNCHED && !net?.agents && 'LAUNCHED',
      !(url && token) && !ask && 'the database',
    ].filter(Boolean);
  let all, sum;
  const ready = () => {
    if (missing.length) throw new No('XOXO is not live on Sui yet. Still to be set here: ' + missing.join(', '), 503);
    net ??= { ...network(), agents: JSON.parse(env.LAUNCHED) };
    ask ??= redis(url, token);
    return (all ??= parts({ net, signer: Ed25519Keypair.fromSecretKey(env.SERVER_KEY.trim()) }));
  };
  // Each request has its own notes in hand and writes back only what it changed. The games and Sui's own files are shared between them.
  const service = () => new Service({ ...ready(), store: new Shared(ask), log, ...how }).ready();
  const month = () => 'xoxo:cpu:' + new Date().toISOString().slice(0, 7);
  /** Adds the computing this copy of the server used since the last time, in milliseconds. Gives the month's total. */
  const used = async () => {
    const { user, system } = process.cpuUsage(),
      now = (user + system) / 1000,
      [n] = await ask([
        ['INCRBY', month(), Math.max(0, Math.round(now - (sum ?? 0)))],
        ['EXPIRE', month(), 40 * 86_400],
      ]);
    sum = now;
    return n / 1000;
  };
  return {
    /** A page's request: takes a web Request and gives a web Response. */
    async fetch(q) {
      const u = new URL(q.url),
        origin = q.headers.get('origin'),
        say = (code, body, more) =>
          new Response(code === 204 ? null : words(body), { status: code, headers: { ...headers(origin, origins), ...more } });
      if (q.method === 'OPTIONS') return say(204);
      try {
        const file = await fileDoor(ready().files, q.method, u.href); // needs none of the server's notes
        if (file) return say(...file);
        const s = await service(),
          answer = doors(all, s, log),
          out = await answer(q.method, u.pathname + u.search, async () => {
            const b = await q.arrayBuffer();
            if (b.byteLength > MOST) throw new No('That is too much', 413);
            return new TextDecoder().decode(b);
          });
        await s.store.flush();
        if (q.method === 'POST') await used();
        return say(...out);
      } catch (e) {
        if (e instanceof No) return say(e.code, { no: e.message });
        log(u.pathname, e);
        return say(500, { no: 'Something went wrong here. Nothing was lost: results are finished again on the next try' });
      }
    },
    /** The schedule's run. `long` is how many milliseconds of one run it may use for away play, inside what the host allows. */
    async tick({ now = new Date(), long = 180_000 } = {}) {
      if (missing.length) return { waiting: missing };
      const start = Date.now(),
        s = await service(),
        out = await s.tick(now, { until: start + long, rest: (await used()) > REST_AFTER });
      await s.store.flush();
      return { ...out, seconds: Math.round(await used()) };
    },
  };
}
