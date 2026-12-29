// The launch, on your own machine:   npm run launch    then open the address it prints, in the browser that has your Sui wallet.
// Your wallet signs; this program never sees its key. It makes one key of its own, for the game server, in data/<network>/server.key.
// Stop it any time: it remembers how far it got.
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { build } from 'esbuild';
import { network, connect, send, NETWORKS } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { Files } from '../client/files.mjs';
import { keyIn } from '../server/main.mjs';
import { lofiPrice } from '../server/price.mjs';
import { walFor } from './money.mjs';
import * as L from './launch-steps.mjs';

const GIFT = 1_000_000_000n,
  SAVES = 100, // how many saves on Walrus the server can make before it needs more WAL
  HOST = '127.0.0.1';
export async function launcher({
  net = network(),
  dir = fileURLToPath(new URL(`../data/${net.name}`, import.meta.url)),
  port = 4173,
  finish = null,
  market = lofiPrice,
} = {}) {
  const client = connect(net),
    server = keyIn(dir),
    path = dir + '/launch.json',
    state = existsSync(path) ? JSON.parse(readFileSync(path)) : { stage: 0 },
    save = () => writeFileSync(path, JSON.stringify(state, null, 1));
  // What Walrus asks today for the launch files, for a year, and for the server's first saves.
  const walNeed = async () => {
    const [launch, save] = await Promise.all(
      [
        [400_000, net.epochs],
        [130_000, net.saveEpochs ?? net.epochs],
      ].map(async ([size, epochs]) => (await client.walrus.storageCost(size, epochs ?? 30)).totalCost),
    );
    return { least: (BigInt(launch) * 6n) / 5n, whole: (BigInt(launch) * 6n) / 5n + BigInt(save) * BigInt(SAVES) };
  };
  const cost = 1.55,
    view = async () => ({
      stage: state.stage,
      network: net.name,
      cost,
      gift: Number(GIFT) / 1e9,
      need: 3,
      wal: net.wal && state.stage < 1 ? Number((await walNeed()).whole) / 1e9 : 0,
      saves: SAVES,
      files: state.saved?.length ?? 0,
      lofi: !!state.a?.vault,
      ...(state.stage === 3 ? { launched: JSON.stringify(state.a), key: dir + '/server.key' } : {}),
    }),
    files = new Files({ client, signer: server, readers: net.readers, epochs: net.epochs ?? 30 });
  let ready;
  const prepared = () => (ready ??= L.prepare()),
    wrong = m => {
      throw Object.assign(new Error(m), { plain: true });
    };
  /** The public addresses, for the server and the page. */
  const write = () => {
    if (finish) return finish(state.a);
    NETWORKS[net.name].agents = state.a;
    writeFileSync(new URL('../networks.json', import.meta.url), JSON.stringify(NETWORKS, null, 2));
  };
  let priced;
  /** What LOFI is worth now, read once a minute, after making sure on Sui that this is the coin the sums are made for. */
  const lofi = async () => {
    if (priced && Date.now() - priced.at < 60_000) return priced;
    const m = (await client.core.getCoinMetadata({ coinType: net.lofi })).coinMetadata;
    if (m?.decimals !== 9) wrong('Sui does not know this coin as LOFI with 9 decimals, so nothing was made');
    const price = await market(net.lofi).catch(e => wrong('No safe price for LOFI right now: ' + e.message));
    return (priced = { at: Date.now(), price });
  };
  const run = {
    'GET /state': async () => view(),
    'GET /balance': async (_, q) => {
      const of = coinType => client.core.getBalance({ owner: q.of, coinType }).then(b => Number(b.balance.balance) / 1e9);
      return { sui: await of('0x2::sui::SUI'), wal: net.wal ? await of(net.wal) : 0 };
    },
    'GET /lofi': async () => ({ price: (await lofi()).price / 1e6, coin: net.lofi }),
    'POST /build': async ({ n, sender, price }) => {
      if (n === 3) {
        if (state.stage !== 3 || state.a.vault) wrong('LOFI is already on, or the launch is not finished yet');
        if (Math.round(price * 1e6) !== (await lofi()).price) wrong('The price has just moved. Read it again, then sign');
      } else if (n !== state.stage + 1 && !(n === 2 && state.stage === 2)) wrong('That step is already done, or not ready yet');
      const tx =
        n === 1
          ? L.publish(L.bytecode(), sender, {
              to: server.toSuiAddress(),
              amount: GIFT,
              ...(net.wal ? { wal: (await walNeed()).whole, walType: net.wal } : {}),
            })
          : n === 2
            ? L.setUp(net, state.a, prepared(), state.saved, server.toSuiAddress(), sender)
            : L.switchOn(net, state.a, net.lofi, (await lofi()).price, sender);
      await tx
        .build({ client })
        .catch(e =>
          wrong(
            /[Nn]o valid gas|insufficient|balance/i.test(e.message)
              ? `There is not enough SUI${n === 1 && net.wal ? ' or WAL' : ''} in this wallet`
              : e.message,
          ),
        );
      return { json: await tx.toJSON({ client }) };
    },
    'POST /signed': async ({ n, bytes, signature }) => {
      const r = await client.core.executeTransaction({
        transaction: Uint8Array.from(Buffer.from(bytes, 'base64')),
        signatures: [signature],
      });
      if (r.FailedTransaction) wrong(r.FailedTransaction.status.error?.message ?? 'Sui refused it');
      const t = (
        await client.waitForTransaction({
          digest: r.Transaction.digest,
          include: { effects: true, events: true, objectTypes: true },
        })
      ).Transaction;
      if (n === 1) {
        state.a = L.addresses(t);
        state.stage = 1;
      } else if (n === 2) {
        L.readSetUp(t, state.a);
        state.a.kit = state.saved[prepared().kit];
        await check();
        state.stage = 3;
        write();
      } else {
        L.readSwitchOn(t, state.a, net.lofi);
        write();
      }
      state['digest' + n] = r.Transaction.digest;
      save();
      return view();
    },
    'POST /files': async () => {
      if (state.stage !== 1) wrong('Do step 1 first');
      if (net.walExchange && !state.swapped) {
        await walFor(client, server, net, 0.5);
        state.swapped = true;
        save();
      }
      state.saved = await files.put(prepared().files);
      const again = new Files({ client, readers: net.readers });
      for (const f of state.saved) await again.get(f);
      state.stage = 2;
      save();
      return view();
    },
  };
  /** Reads the network back from Sui and compares it with what is on this machine. */
  async function check() {
    const A = new Agents(client, { ...net, agents: state.a }),
      p = prepared();
    for (const g of p.games) {
      const on = await A.game(state.a.games[`${g.name}@${g.version}`]);
      if (on.code.hash !== state.saved[g.code].hash || on.state !== 1 || on.strengths.join() !== g.strengths.join())
        throw new Error('What is on Sui is not what was sent');
    }
  }
  const pass = randomUUID(),
    page =
      `window.PASS=${JSON.stringify(pass)};` +
      (
        await build({
          entryPoints: [fileURLToPath(new URL('../launch/page.mjs', import.meta.url))],
          bundle: true,
          format: 'esm',
          write: false,
          logLevel: 'error',
        })
      ).outputFiles[0].text;
  const web = http.createServer(async (q, r) => {
    const u = new URL(q.url, 'http://x'),
      out = (code, type, body) => {
        r.writeHead(code, { 'content-type': type });
        r.end(body);
      };
    // Only the page this program served may ask. Another website open in the same browser can't read the pass, and a made-up host name is refused.
    const own = `http://${HOST}:${web.address().port}`;
    if (q.headers.host !== own.slice(7) || (q.method === 'POST' && q.headers['x-pass'] !== pass))
      return out(403, 'text/plain', 'No');
    if (u.pathname === '/') return out(200, 'text/html', readFileSync(new URL('../launch/page.html', import.meta.url)));
    if (u.pathname === '/page.js') return out(200, 'text/javascript', page);
    try {
      const f = run[`${q.method} ${u.pathname}`];
      if (!f) return out(404, 'text/plain', 'Nothing here');
      const parts = [];
      for await (const c of q) parts.push(c);
      out(
        200,
        'application/json',
        JSON.stringify(await f(parts.length ? JSON.parse(Buffer.concat(parts)) : {}, Object.fromEntries(u.searchParams))),
      );
    } catch (e) {
      if (!e.plain) console.error(e);
      out(200, 'application/json', JSON.stringify({ no: e.said ?? e.message }));
    }
  });
  await new Promise(ok => web.listen(port, HOST, ok));
  return { port: web.address().port, server: server.toSuiAddress(), state, stop: () => web.close() };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const l = await launcher();
  console.log(`Open http://${HOST}:${l.port} in the browser that has your Sui wallet.`);
}
