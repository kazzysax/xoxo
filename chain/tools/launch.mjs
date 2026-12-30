// The launch, on your own machine:   npm run launch    then open the address it prints, in the browser that has your Sui wallet.
// Your wallet signs; this program never sees its key. It makes one key of its own, for the game server, in data/<network>/server.key.
// Stop it any time: it remembers how far it got.
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync, existsSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { build } from 'esbuild';
import { network, connect, send, NETWORKS } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { Files } from '../client/files.mjs';
import { keyIn } from '../server/main.mjs';
import { lofiPrice } from '../server/price.mjs';
import { walFor } from './money.mjs';
import { upload } from './upload.mjs';
import * as L from './launch-steps.mjs';
import { writeWhole, digestOf, lookUp, ask } from './signed.mjs';

const EVERYTHING = { effects: true, events: true, objectTypes: true };
const GIFT = 500_000_000n,
  SAVES = 100, // how many saves on Walrus the server can make before it needs more WAL
  HOST = '127.0.0.1';
export async function launcher({
  net = network(),
  dir = fileURLToPath(new URL(`../data/${net.name}`, import.meta.url)),
  port = 4173,
  finish = null,
  market = lofiPrice,
  now = Date.now,
  client = connect(net),
  direct = net.relay ? connect({ ...net, relay: null }) : null,
  prepare = L.prepare,
} = {}) {
  const server = keyIn(dir),
    path = dir + '/launch.json',
    state = existsSync(path) ? JSON.parse(readFileSync(path)) : { stage: 0 },
    save = () => writeWhole(path, JSON.stringify(state, null, 1));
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
      need: 2.5,
      // Not asked while a step is pending: the pending state must reach the page even with the network down.
      wal: net.wal && state.stage < 1 && !state.pending ? Number((await walNeed()).whole) / 1e9 : 0,
      saves: SAVES,
      files: state.saved?.length ?? 0,
      lofi: !!state.a?.vault && !state.a.lofiOff,
      ...(state.pending ? { pending: { n: state.pending.n, digest: state.pending.digest, note } } : {}),
      ...(state.stage === 3 ? { launched: JSON.stringify(state.a), key: dir + '/server.key' } : {}),
    }),
    files = new Files({ client, signer: server, readers: net.readers, epochs: net.epochs ?? 30 });
  let ready;
  const prepared = () => (ready ??= prepare()),
    wrong = m => {
      throw Object.assign(new Error(m), { plain: true });
    };
  /** The public addresses, for the server and the page. */
  const write = () => {
    if (finish) return finish(state.a);
    NETWORKS[net.name].agents = state.a;
    writeWhole(fileURLToPath(new URL('../networks.json', import.meta.url)), JSON.stringify(NETWORKS, null, 2));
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
  /** One thing at a time: two clicks, or two tabs, never send or spend side by side. */
  let queue = Promise.resolve(),
    note = 'It was signed, but it is not known yet what became of it.';
  const alone = job => {
    const r = queue.then(job);
    queue = r.catch(() => {});
    return r;
  };
  const due = n => (n === 1 ? state.stage === 0 : n === 2 ? state.stage === 2 : n === 3 && state.stage === 3 && (!state.a.vault || state.a.lofiOff));
  const noPending = () => {
    if (state.pending) wrong('A signed step is still waiting for Sui. Press "Check again"; do not sign anything new');
  };
  /** The step is over, one way or the other: kept in the history with its signature. */
  const close = outcome => {
    (state.history ??= []).push({ ...state.pending, outcome });
    delete state.pending;
  };
  /** It ran on Sui. Until everything below has worked it stays pending, so trying again never asks for a signature. */
  async function finishStep(r) {
    if (r.FailedTransaction) {
      const why = r.FailedTransaction.status.error?.message ?? 'Sui refused it';
      close('failed: ' + why);
      save();
      wrong(why);
    }
    const { n, digest } = state.pending,
      t = r.Transaction,
      a = n === 1 ? L.addresses(t) : structuredClone(state.a);
    if (n === 2) {
      L.readSetUp(t, a);
      a.kit = state.saved[prepared().kit];
      await check(a);
    } else if (n === 3) L.readSwitchOn(t, a, net.lofi);
    const before = structuredClone(state);
    state.a = a;
    try {
      if (n > 1) write();
      state.stage = n === 1 ? 1 : 3;
      state['digest' + n] = digest;
      close('done');
      save();
    } catch (e) {
      // Nothing moved on: memory must say the same as the disk, which still says pending.
      for (const k of Object.keys(state)) delete state[k];
      Object.assign(state, before);
      throw e;
    }
  }
  /** Looks the pending digest up on Sui and goes on from what it says. `again` sends the very same signed bytes once more. */
  async function resume(again = false) {
    if (!state.pending) return view();
    const p = state.pending;
    let got = await ask(client, p, { now, mark: save });
    if (got.wait && again) {
      // The same bytes and signature have the same digest, so Sui can run them once only.
      try {
        await client.core.executeTransaction({
          transaction: Uint8Array.from(Buffer.from(p.bytes, 'base64')),
          signatures: [p.signature],
          signal: AbortSignal.timeout(30_000),
        });
        got = { result: await client.waitForTransaction({ digest: p.digest, include: EVERYTHING }) };
      } catch (e) {
        got = { wait: `${got.wait} Sending the same one again did not get an answer (${e.message}).` };
      }
    }
    if (got.result) await finishStep(got.result);
    else if (got.dead) {
      close('never ran: ' + got.dead);
      save();
      wrong(`That signature never ran and never can: ${got.dead}. Nothing was paid. Sign the step again`);
    } else note = got.wait;
    return view();
  }
  const run = {
    'GET /state': async () => view(),
    'GET /balance': async (_, q) => {
      const of = coinType => client.core.getBalance({ owner: q.of, coinType }).then(b => Number(b.balance.balance) / 1e9);
      return { sui: await of('0x2::sui::SUI'), wal: net.wal ? await of(net.wal) : 0 };
    },
    'GET /lofi': async () => ({ price: (await lofi()).price / 1e6, coin: net.lofi }),
    'POST /build': async ({ n, sender, price }) => {
      noPending();
      if (n === 3) {
        if (state.stage !== 3 || (state.a.vault && !state.a.lofiOff)) wrong('LOFI is already on, or the launch is not finished yet');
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
    'POST /signed': ({ n, bytes, signature }) =>
      alone(async () => {
        const digest = digestOf(bytes);
        if (state.pending) {
          if (state.pending.digest !== digest)
            wrong('An earlier signature for a step is still waiting, so this new one was not sent');
          return resume();
        }
        if (!due(n)) wrong('That step is already done, or not ready yet, so this signature was not sent');
        state.pending = { n, digest, bytes, signature, at: now() };
        try {
          save(); // on disk before it goes anywhere
        } catch (e) {
          delete state.pending;
          throw e;
        }
        try {
          let r = await client.core.executeTransaction({
            transaction: Uint8Array.from(Buffer.from(bytes, 'base64')),
            signatures: [signature],
            signal: AbortSignal.timeout(30_000),
          });
          if (r.Transaction) r = await client.waitForTransaction({ digest, include: EVERYTHING });
          else r = await lookUp(client, digest).catch(() => r);
          await finishStep(r);
        } catch (e) {
          if (!state.pending) throw e;
          console.error(e);
          note = `Something went wrong after signing (${e.message}). Do not sign again: press "Check again".`;
        }
        return view();
      }),
    'POST /resume': ({ again }) => alone(() => resume(again === true)),
    'POST /files': () =>
      alone(async () => {
        if (state.stage !== 1) wrong('Do step 1 first');
        if (net.walExchange && !state.swapped) {
          await walFor(client, server, net, 0.3);
          state.swapped = true;
          save();
        }
        if (!state.saved) {
          state.saved = await upload({
            client,
            direct,
            signer: server,
            files,
            list: prepared().files,
            epochs: files.epochs,
            records: (state.uploads ??= {}),
            save,
            now,
          });
          save(); // paid for: from here on, only reading it back can fail
        }
        const again = new Files({ client, readers: net.readers });
        for (const f of state.saved) await again.get(f);
        state.stage = 2;
        save();
        return view();
      }),
  };
  /** Reads the network back from Sui and compares it with what is on this machine. */
  async function check(a) {
    const A = new Agents(client, { ...net, agents: a }),
      p = prepared();
    for (const g of p.games) {
      const on = await A.game(a.games[`${g.name}@${g.version}`]);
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
