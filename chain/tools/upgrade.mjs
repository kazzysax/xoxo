// The upgrade that closes sealed rounds, on your own machine:   node tools/upgrade.mjs   then open the address it prints.
// The wallet that holds the upgrade cap signs; this program has no key at all, and never reads server.key.
//   node tools/upgrade.mjs --dry    only asks Sui what it would do and cost. Nothing is signed or changed.
// Step 1 upgrades the contract. Step 2 moves the visits signed before it out of the first package's reach.
// Step 3 sets LOFI up OFF: it takes the coin so the first package's `open` can never run, and leaves every purchase shut until the team turns LOFI on.
// It also names the Walrus wallet that gets half of every skill upgrade (read from the server's public /network, never from its key) and
// the one Mystic Yeti type that boosts an agent.
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { build } from 'esbuild';
import { network, connect, Transaction, NETWORKS } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { bytecode } from './launch-steps.mjs';
import { lofiPrice } from '../server/price.mjs';
import { writeWhole, digestOf, lookUp, ask } from './signed.mjs';

const EVERYTHING = { effects: true, events: true, objectTypes: true },
  HOST = '127.0.0.1',
  COMPATIBLE = 0;
/** The collection on Tradeport. The type is read from Sui; the contract keeps its exact name. */
export const YETI = '0xb07b09b016d28f989b6adda8069096da0c0a0ff6490f6e0866858c023b061bee::mystic_yeti::MysticYeti';
/** The agents' server. It tells anyone, on /network, the public address of the wallet that pays for Walrus storage. */
export const SERVER = 'https://xoxo-server.vercel.app';
export async function walrusWallet(url = SERVER) {
  const j = await (await fetch(url + '/network', { signal: AbortSignal.timeout(20_000) })).json();
  if (!/^0x[0-9a-f]{64}$/.test(j.server ?? '')) throw new Error('The server did not give its address');
  return j.server;
}
const at = f => fileURLToPath(new URL(f, import.meta.url));

/** Authorise, upgrade and commit in one transaction. */
export function upgradeTx(code, a, sender) {
  const tx = new Transaction();
  tx.setSender(sender);
  const cap = tx.object(a.upgradeKey),
    ticket = tx.moveCall({
      target: '0x2::package::authorize_upgrade',
      arguments: [cap, tx.pure.u8(COMPATIBLE), tx.pure.vector('u8', code.digest)],
    }),
    receipt = tx.upgrade({ modules: code.modules, dependencies: code.dependencies, package: a.package, ticket });
  tx.moveCall({ target: '0x2::package::commit_upgrade', arguments: [cap, receipt] });
  return tx;
}
/**
 * Step 3: `lofi::set_up` and `yeti::allow`. LOFI stays OFF. The floor is 80% of the price read now, so a falling price can never loosen the
 * 50 dollar limits. `recipient` is where half of each skill upgrade goes (the team can change it later with its key). `yeti` is the type of
 * the NFT that boosts, or null to leave the boost off.
 */
export function setUpTx(net, a, coin, price, recipient, sender, yeti = YETI) {
  const tx = new Transaction();
  tx.setSender(sender);
  const A = new Agents(null, { ...net, agents: a });
  A.call(tx, 'lofi::set_up', [tx.object(a.teamKey), tx.object(a.network), tx.pure.u64(price), tx.pure.u64(Math.floor(price * 0.8)), tx.pure.address(recipient), tx.object.clock()], [coin]);
  if (yeti) A.call(tx, 'yeti::allow', [tx.object(a.teamKey), tx.object(a.network)], [yeti]);
  return tx;
}
/** Everyone's agent that still carries a visit signed with the first package. Read from Sui's public index. */
export async function oldVisits(a, url = 'https://graphql.mainnet.sui.io/graphql') {
  const out = [];
  let after = null;
  for (;;) {
    const r = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          query: `query($after: String) { objects(first: 50, after: $after, filter: { type: "${a.original}::agent::Agent" }) {
            pageInfo { hasNextPage endCursor } nodes { address asMoveObject { contents { json } } } } }`,
          variables: { after },
        }),
        signal: AbortSignal.timeout(30_000),
      }),
      j = await r.json();
    if (!j.data) throw new Error('Sui did not list the agents: ' + JSON.stringify(j.errors));
    for (const n of j.data.objects.nodes) {
      const x = n.asMoveObject.contents.json;
      if (!x.house && x.visit) out.push(n.address);
    }
    if (!j.data.objects.pageInfo.hasNextPage) return out;
    after = j.data.objects.pageInfo.endCursor;
  }
}
function moveTx(client, net, a, ids, sender) {
  const agents = new Agents(client, { ...net, agents: a }),
    tx = agents.tx();
  tx.setSender(sender);
  for (const id of ids) agents.moveVisit(tx, id);
  return tx;
}
/** What Sui says it would cost, in SUI. Nothing is signed. Throws what Sui would refuse it with, incompatibility included. */
export async function dryRun(client, tx) {
  const r = await client.core.simulateTransaction({ transaction: tx, include: { effects: true } }),
    t = r.Transaction ?? r.FailedTransaction;
  if (r.FailedTransaction || !t.status?.success) throw new Error(t.status?.error?.message ?? 'Sui would refuse it');
  const g = t.effects.gasUsed,
    n = x => Number(x) / 1e9;
  return {
    computation: n(g.computationCost),
    storage: n(g.storageCost),
    rebate: n(g.storageRebate),
    total: n(BigInt(g.computationCost) + BigInt(g.storageCost) - BigInt(g.storageRebate)),
  };
}

export async function upgrader({
  net = network(),
  from = at(`../data/${net.name}/launch.json`),
  dir = at(`../data/${net.name}`),
  port = 4174,
  client = connect(net),
  code = bytecode(),
  list = oldVisits,
  finish = null,
  now = Date.now,
  market = lofiPrice,
  recipient = null,
  yeti = YETI,
} = {}) {
  mkdirSync(dir, { recursive: true });
  const path = dir + '/upgrade.json',
    state = existsSync(path) ? JSON.parse(readFileSync(path)) : { stage: 0, a: JSON.parse(readFileSync(from)).a },
    save = () => writeWhole(path, JSON.stringify(state, null, 1)),
    wrong = m => {
      throw Object.assign(new Error(m), { plain: true });
    };
  /** The new addresses, for the server and the page. */
  const write = a => {
    if (finish) return finish(a);
    NETWORKS[net.name] = { ...NETWORKS[net.name], agents: a };
    writeWhole(at('../networks.json'), JSON.stringify(NETWORKS, null, 2));
  };
  let note = 'It was signed, but it is not known yet what became of it.';
  const view = () => ({
    stage: state.stage,
    did: state.did ?? [],
    network: net.name,
    package: state.a.package,
    ...(state.pending ? { pending: { n: state.pending.n, digest: state.pending.digest, note } } : {}),
    ...(state.stage ? { launched: JSON.stringify(state.a) } : {}),
  });
  let queue = Promise.resolve();
  const alone = job => {
    const r = queue.then(job);
    queue = r.catch(() => {});
    return r;
  };
  const close = outcome => {
    (state.history ??= []).push({ ...state.pending, outcome });
    delete state.pending;
  };
  function finishStep(r) {
    if (r.FailedTransaction) {
      const why = r.FailedTransaction.status.error?.message ?? 'Sui refused it';
      close('failed: ' + why);
      save();
      wrong(why);
    }
    const { n } = state.pending,
      a = structuredClone(state.a);
    if (n === 3) {
      a.vault = Object.entries(r.Transaction.objectTypes ?? {}).find(([, y]) => y.includes('::lofi::Lofi<'))[0];
      a.lofiOff = true;
      a.coin = state.pending.coin ?? a.coin;
      write(a);
    }
    if (n === 1) {
      a.package = r.Transaction.effects.changedObjects.find(o => o.outputState === 'PackageWrite').objectId;
      a.added = a.package; // the types this upgrade brought are named after it for ever
      write(a);
    }
    const before = structuredClone(state);
    state.a = a;
    state.stage = Math.max(state.stage, n);
    (state.did ??= []).push(n);
    close('done');
    try {
      save();
    } catch (e) {
      for (const k of Object.keys(state)) delete state[k];
      Object.assign(state, before);
      throw e;
    }
  }
  async function resume(again = false) {
    if (!state.pending) return view();
    const p = state.pending;
    let got = await ask(client, p, { now, mark: save });
    if (got.wait && again) {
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
    if (got.result) finishStep(got.result);
    else if (got.dead) {
      close('never ran: ' + got.dead);
      save();
      wrong(`That signature never ran and never can: ${got.dead}. Nothing was paid. Sign the step again`);
    } else note = got.wait;
    return view();
  }
  const transaction = async (n, sender) => {
    if (n === 1) {
      const { object } = await client.core.getObject({ objectId: state.a.upgradeKey });
      if ((object.owner?.AddressOwner ?? object.owner?.address) !== sender)
        wrong('This wallet does not hold the upgrade cap. Connect the one that launched the contract');
      return { tx: upgradeTx(code, state.a, sender) };
    }
    if (n === 3) {
      const { object } = await client.core.getObject({ objectId: state.a.teamKey });
      if ((object.owner?.AddressOwner ?? object.owner?.address) !== sender) wrong('This wallet does not hold the team key');
      const coin = net.lofi,
        price = await market(coin).catch(e => wrong('No safe price for LOFI right now: ' + e.message));
      const to = recipient ?? (await walrusWallet().catch(e => wrong('The server did not say which wallet pays for Walrus: ' + e.message)));
      return { tx: setUpTx(net, state.a, coin, price, to, sender, yeti), coin, recipient: to };
    }
    const ids = (await list(state.a)).slice(0, 500);
    return { tx: ids.length ? moveTx(client, net, state.a, ids, sender) : null, agents: ids.length };
  };
  const did = n => (state.did ?? []).includes(n),
    due = n => (n === 1 && state.stage === 0) || (n === 2 && state.stage >= 1 && !did(2)) || (n === 3 && state.stage >= 1 && !did(3));
  const run = {
    'GET /state': async () => view(),
    'POST /build': async ({ n, sender }) => {
      if (state.pending) wrong('A signed step is still waiting for Sui. Press "Check again"; do not sign anything new');
      if (!due(n)) wrong('That step is already done, or not ready yet');
      const { tx, agents, coin, recipient: to } = await transaction(n, sender);
      if (coin) state.coin = coin;
      if (!tx) return { nothing: true };
      const cost = await dryRun(client, tx).catch(e => wrong('Sui would refuse this, so there is nothing to sign: ' + e.message));
      return { json: await tx.toJSON({ client }), cost, agents, recipient: to };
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
          finishStep(r);
        } catch (e) {
          if (!state.pending) throw e;
          console.error(e);
          note = `Something went wrong after signing (${e.message}). Do not sign again: press "Check again".`;
        }
        return view();
      }),
    'POST /resume': ({ again }) => alone(() => resume(again === true)),
  };
  const pass = randomUUID(),
    page =
      `window.PASS=${JSON.stringify(pass)};` +
      (
        await build({
          entryPoints: [at('../launch/upgrade-page.mjs')],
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
    const own = `http://${HOST}:${web.address().port}`;
    if (q.headers.host !== own.slice(7) || (q.method === 'POST' && q.headers['x-pass'] !== pass))
      return out(403, 'text/plain', 'No');
    if (u.pathname === '/') return out(200, 'text/html', readFileSync(at('../launch/upgrade.html')));
    if (u.pathname === '/page.js') return out(200, 'text/javascript', page);
    try {
      const f = run[`${q.method} ${u.pathname}`];
      if (!f) return out(404, 'text/plain', 'Nothing here');
      const parts = [];
      for await (const c of q) parts.push(c);
      out(200, 'application/json', JSON.stringify(await f(parts.length ? JSON.parse(Buffer.concat(parts)) : {})));
    } catch (e) {
      if (!e.plain) console.error(e);
      out(200, 'application/json', JSON.stringify({ no: e.said ?? e.message }));
    }
  });
  await new Promise(ok => web.listen(port, HOST, ok));
  return { port: web.address().port, state, run, stop: () => web.close() };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = k => process.argv.find(x => x.startsWith(k + '='))?.slice(k.length + 1),
    net = network(),
    from = arg('--from') ?? at(`../data/${net.name}/launch.json`);
  if (process.argv.includes('--dry')) {
    const client = connect(net),
      { a } = JSON.parse(readFileSync(from)),
      { object } = await client.core.getObject({ objectId: a.upgradeKey }),
      sender = object.owner.AddressOwner;
    console.log('upgrade cap holder:', sender);
    console.log('step 1, cost in SUI:', await dryRun(client, upgradeTx(bytecode(), a, sender)));
    console.log('step 2, visits to move:', (await oldVisits(a)).length);
    console.log('step 3 (LOFI set up, off; Walrus wallet; Yeti type) is built after step 1, from the new package, so it is priced on the page.');
    console.log('step 3 will send half of every skill upgrade to:', await walrusWallet().catch(e => 'unknown (' + e.message + ')'));
  } else {
    const l = await upgrader({ net, from });
    console.log(`Open http://${HOST}:${l.port} in the browser that has your Sui wallet.`);
  }
}
