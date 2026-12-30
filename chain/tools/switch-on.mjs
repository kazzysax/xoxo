// LOFI on or off, signed by the wallet that holds the team key, on your own machine:
//   node tools/switch-on.mjs          then open the address it prints   (switches LOFI ON)
//   node tools/switch-on.mjs --off    the same page, and one signature switches LOFI OFF again
//   add --dry to either: only asks Sui what it would do and cost, from mainnet, read-only. Nothing is signed or changed.
// It reads data/<net>/upgrade.json (the upgraded package, its Lofi object), never launch.json (the first launch, which has no Lofi).
// This program has no key at all, never reads server.key, and the wallet signs. What it keeps (data/<net>/switch.json) is only the
// signed bytes it is waiting on, so a signature is never paid twice (tools/signed.mjs).
// `lofi::turn_on` and `turn_off` take the team key and the Lofi object. No coin moves. Taking coins out never stops.
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { build } from 'esbuild';
import { network, connect, Transaction, NETWORKS } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { lofiPrice } from '../server/price.mjs';
import { writeWhole, digestOf, lookUp, ask } from './signed.mjs';
import { dryRun } from './upgrade.mjs';

/** The first request to a node sometimes fails once; a second one goes through. */
const twice = async f => f().catch(() => f());
const EVERYTHING = { effects: true, events: true, objectTypes: true },
  HOST = '127.0.0.1',
  /** The posted price runs out on Sui after six hours (PRICE_LASTS_MS in lofi.move). Under this age the server keeps it fresh. */
  FRESH_MS = 5 * 3_600_000,
  at = f => fileURLToPath(new URL(f, import.meta.url));

/** The one transaction. `price`, when given, is set in the same signature (the team's `set_price`, never under the floor). */
export function switchTx(net, a, on, sender, price = null) {
  const tx = new Transaction();
  tx.setSender(sender);
  const A = new Agents(null, { ...net, agents: a }),
    coin = a.coin ?? net.lofi;
  if (on && price != null) A.call(tx, 'lofi::set_price', [tx.object(a.teamKey), tx.object(a.vault), tx.pure.u64(price), tx.object.clock()], [coin]);
  A.call(tx, on ? 'lofi::turn_on' : 'lofi::turn_off', [tx.object(a.teamKey), tx.object(a.vault)], [coin]);
  return tx;
}

/** What Lofi says now, and what the market says: what the owner should look at before approving. */
export async function look(client, net, a, { now = Date.now, market = lofiPrice } = {}) {
  const l = await new Agents(client, { ...net, agents: a }).vault(),
    coin = a.coin ?? net.lofi,
    m = await market(coin).catch(() => null),
    price = Number(l.price),
    age = now() - Number(l.price_ms);
  return { on: l.on, price, floor: Number(l.floor), ageHours: +(age / 3_600_000).toFixed(2), market: m, stale: age > FRESH_MS, recipient: l.recipient, burned: String(l.burned) };
}
/** The price to set along with the switch-on: only when the posted one is old, so a purchase right after isn't refused as too old. */
export const priceFor = (v, force) => (v.market != null && (v.stale || force) ? Math.max(v.market, v.floor) : null);

export async function switcher({
  net = network(),
  from = at(`../data/${net.name}/upgrade.json`),
  dir = at(`../data/${net.name}`),
  port = 4175,
  client = connect(net),
  on = true,
  setPrice = true,
  finish = null,
  now = Date.now,
  market = lofiPrice,
} = {}) {
  mkdirSync(dir, { recursive: true });
  const path = dir + '/switch.json',
    source = JSON.parse(readFileSync(from)),
    state = existsSync(path) ? JSON.parse(readFileSync(path)) : { a: source.a },
    save = () => writeWhole(path, JSON.stringify(state, null, 1)),
    wrong = m => {
      throw Object.assign(new Error(m), { plain: true });
    };
  if (!state.a.vault) wrong('This state has no Lofi object: the upgrade (step 3) is not done');
  // What the live state says wins over what a file remembers.
  if (source.a.package !== state.a.package || source.a.vault !== state.a.vault) state.a = { ...state.a, package: source.a.package, vault: source.a.vault, added: source.a.added };
  let note = 'It was signed, but it is not known yet what became of it.';
  const view = () => ({
    on,
    network: net.name,
    package: state.a.package,
    lofi: state.a.vault,
    ...(state.pending ? { pending: { n: state.pending.n, digest: state.pending.digest, note } } : {}),
    ...(state.done ? { done: state.done, launched: JSON.stringify(state.a) } : {}),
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
    const a = { ...structuredClone(state.a), lofiOff: !state.pending.on },
      was = state.pending.on;
    if (finish) finish(a);
    else {
      NETWORKS[net.name] = { ...NETWORKS[net.name], agents: a };
      writeWhole(at('../networks.json'), JSON.stringify(NETWORKS, null, 2));
    }
    state.a = a;
    state.done = was ? 'on' : 'off';
    close('done');
    save();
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
      wrong(`That signature never ran and never can: ${got.dead}. Nothing was paid. Sign again`);
    } else note = got.wait;
    return view();
  }
  const run = {
    'GET /state': async () => view(),
    'POST /build': async ({ sender }) => {
      if (state.pending) wrong('A signed step is still waiting for Sui. Press "Check again"; do not sign anything new');
      const { object } = await twice(() => client.core.getObject({ objectId: state.a.teamKey }));
      if ((object.owner?.AddressOwner ?? object.owner?.address) !== sender) wrong('This wallet does not hold the team key. Connect the one that does');
      const v = await twice(() => look(client, net, state.a, { now, market }));
      if (v.on === on) wrong(`LOFI is already ${on ? 'on' : 'off'} on Sui. Nothing to sign`);
      const price = on && setPrice ? priceFor(v, false) : null,
        tx = switchTx(net, state.a, on, sender, price),
        cost = await twice(() => dryRun(client, tx)).catch(e => wrong('Sui would refuse this, so there is nothing to sign: ' + e.message));
      return { json: await tx.toJSON({ client }), cost, look: v, setPrice: price };
    },
    'POST /signed': ({ bytes, signature }) =>
      alone(async () => {
        const digest = digestOf(bytes);
        if (state.pending) {
          if (state.pending.digest !== digest) wrong('An earlier signature is still waiting, so this new one was not sent');
          return resume();
        }
        if ((await look(client, net, state.a, { now, market: async () => null })).on === on)
          wrong(`LOFI is already ${on ? 'on' : 'off'}, so this signature was not sent`);
        state.pending = { n: 1, on, digest, bytes, signature, at: now() };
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
      (await build({ entryPoints: [at('../launch/switch-page.mjs')], bundle: true, format: 'esm', write: false, logLevel: 'error' })).outputFiles[0].text;
  const web = http.createServer(async (q, r) => {
    const u = new URL(q.url, 'http://x'),
      out = (code, type, body) => {
        r.writeHead(code, { 'content-type': type });
        r.end(body);
      };
    const own = `http://${HOST}:${web.address().port}`;
    if (q.headers.host !== own.slice(7) || (q.method === 'POST' && q.headers['x-pass'] !== pass)) return out(403, 'text/plain', 'No');
    if (u.pathname === '/') return out(200, 'text/html', readFileSync(at('../launch/switch.html')));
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
  const net = network(),
    on = !process.argv.includes('--off'),
    from = at(`../data/${net.name}/upgrade.json`);
  if (process.argv.includes('--dry')) {
    const client = connect(net),
      { a } = JSON.parse(readFileSync(from)),
      { object } = await client.core.getObject({ objectId: a.teamKey }),
      sender = object.owner.AddressOwner,
      v = await twice(() => look(client, net, a));
    console.log('state read from:', from);
    console.log('package:', a.package, '\nLofi object:', a.vault, '\nteam key holder (must sign):', sender);
    console.log('LOFI now:', v.on ? 'ON' : 'OFF', '| posted price (millionths of $):', v.price, '| floor:', v.floor, '| posted', v.ageHours, 'hours ago');
    console.log('market price now:', v.market ?? 'unavailable', '| half of skill upgrades goes to:', v.recipient);
    const price = on ? priceFor(v, false) : null;
    if (on && v.market == null) console.log('WARNING: no market price (the two lists must agree). Fix that before switching on if the posted price is old.');
    if (on && v.stale && price == null) console.log('WARNING: posted price is old and no market price: purchases would be refused until the server posts one.');
    if (price != null) console.log('This signature will also set the price to', price, '(the posted one is older than 5 hours).');
    if (v.on === on) console.log(`LOFI is already ${on ? 'on' : 'off'}: the page would refuse to build this.`);
    const tx = switchTx(net, a, on, sender, price);
    console.log(`${on ? 'turn ON' : 'turn OFF'} (dry run, nothing signed), cost in SUI:`, await dryRun(client, tx));
    const bal = await client.core.getBalance({ owner: sender }).catch(() => null);
    if (bal) console.log('SUI in that wallet:', Number(bal.balance?.balance ?? bal.totalBalance ?? 0) / 1e9);
  } else {
    const l = await switcher({ net, on });
    console.log(`Open http://${HOST}:${l.port} in the browser that has your Sui wallet (LOFI ${on ? 'ON' : 'OFF'}).`);
  }
}
