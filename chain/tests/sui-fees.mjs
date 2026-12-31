// Who pays Sui when a player buys something: the real server and the real player, on a stand-in for Sui that only moves coins and keeps a purse.
// Nothing here touches a network:  node tests/sui-fees.mjs
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { Transaction } from '@mysten/sui/transactions';
import { fromBase64 } from '@mysten/sui/utils';
import { bcs } from '@mysten/sui/bcs';
import { doors } from '../server/main.mjs';
import { Service, FEES } from '../server/service.mjs';
import { Shared } from '../server/store.mjs';
import { Agents } from '../client/agents.mjs';
import { Player } from '../client/player.mjs';
import { fakeRedis } from './fake-redis.mjs';
import { readFileSync } from 'node:fs';
import * as kit from '../kit/play.mjs';
let bad = 0;
const ok = (what, yes, more = '') => {
    if (!yes) bad++;
    console.log(yes ? 'ok   ' : 'WRONG', what, more);
  },
  no = async (what, why, f) => {
    try {
      await f();
      ok(what + ' was allowed', false);
    } catch (e) {
      ok(what + ': refused', why.test(e.message), '| ' + e.message);
    }
  };
const signer = new Ed25519Keypair(),
  key = new Ed25519Keypair(),
  me = key.toSuiAddress(),
  srv = signer.toSuiAddress(),
  id = n => '0x' + String(n).padStart(64, '0'),
  SUI = '0x' + '2'.padStart(64, '0') + '::sui::SUI',
  A = id('a1'),
  PASS = id('b2'),
  GAME = id('c3'),
  HOUR = 3_600_000;

// ---- the stand-in for Sui ----
const sui = { [me]: 0, [srv]: 1e9 },
  txs = new Map(),
  posted = [];
let price = { price: 6000n, price_ms: BigInt(Date.now() - 9 * HOUR), floor: 100n, upgrade_burn: 1_000_000_000n },
  market = 6000,
  marks = [5, 5, 5, 5, 5, 5, 5],
  boost = [0, 0, 0, 0, 0, 0, 0],
  boosts = 0,
  spent = 0, // cents
  purse = 300_000_000_000n,
  visit = null,
  breaks = null, // what goes wrong next: a contract call by name, or 'result' for a round that brings nothing
  gifts = 0,
  n = 0;
const FEE = 1_000_000,
  CODE = new TextEncoder().encode(readFileSync(new URL('../games/next/scarblade.js', import.meta.url), 'utf8')),
  MIND = new Uint8Array(kit.newborn(kit.openGame(new TextDecoder().decode(CODE)).game, 0)),
  OWN = { burns_a_day: 2, boost_price: 75_000_000_000n, boost_each: 15, boost_most: 100 },
  files = { get: async x => (x === 'mind' ? MIND : CODE) };
const core = {
  async getBalance({ owner }) {
    return { balance: { balance: String(sui[owner] ?? 0) } };
  },
  resolveTransactionPlugin: () => async (data, _, next) => {
    for (const i of data.inputs)
      if (i.UnresolvedObject) {
        const at = i.UnresolvedObject.objectId;
        delete i.UnresolvedObject;
        i.$kind = 'Object';
        i.Object = { $kind: 'SharedObject', SharedObject: { objectId: at, initialSharedVersion: 1, mutable: true } };
      }
    data.gasData.price ??= '100';
    data.gasData.budget ??= '5000000';
    data.gasData.payment ??= [{ objectId: id(++n), version: '1', digest: '4vJ9JU1bJJE96FWSJKvHsmmFADCg4gpZQff4P3bkLKi' }];
    await next();
  },
  async executeTransaction({ transaction }) {
    const tx = Transaction.from(transaction),
      d = tx.getData(),
      digest = await tx.getDigest(),
      who = d.sender,
      payer = d.gasData.owner ?? who,
      pure = a => fromBase64(d.inputs[a.Input].Pure.bytes),
      split = [];
    if (sui[payer] < FEE) throw new Error('no gas');
    let failed = null;
    const moves = {};
    for (const c of d.commands) {
      if (c.SplitCoins && c.SplitCoins.coin.$kind === 'GasCoin') split.push(Number(bcs.u64().parse(pure(c.SplitCoins.amounts[0]))));
      if (c.TransferObjects) {
        const to = bcs.Address.parse(pure(c.TransferObjects.address));
        moves[to] = (moves[to] ?? 0) + split.at(-1);
        moves[payer] = (moves[payer] ?? 0) - split.at(-1);
      }
      if (c.MoveCall) {
        const f = c.MoveCall.function;
        if (breaks === f) {
          failed = `'ENo': the contract says no to ${f}, in 'lofi'`;
          breaks = null;
          break;
        }
        if (f === 'visit') visit = { ...next };
        if (f === 'boost_himself') {
          const [skill, many] = [bcs.u8().parse(pure(c.MoveCall.arguments[5])), bcs.u16().parse(pure(c.MoveCall.arguments[6]))],
            cost = Math.ceil(75 * many * (Number(price.price) / 1e4));
          boosts += many;
          boost = boost.map((x, k) => (k === skill ? x + many : x));
          purse -= 75_000_000_000n * BigInt(many);
          spent += cost;
          if (purse < 0n) throw new Error('more than he holds');
          if (Number(visit.spend)) visit.spend = String(Number(visit.spend) - cost);
        }
        if (f === 'post_price') {
          price = { ...price, price: bcs.u64().parse(pure(c.MoveCall.arguments[3])), price_ms: BigInt(Date.now()) };
          price.price = BigInt(price.price);
          posted.push(Number(price.price));
        }
      }
    }
    sui[payer] -= FEE;
    if (!failed) for (const [a, v] of Object.entries(moves)) sui[a] = (sui[a] ?? 0) + v;
    const t = {
        digest,
        sender: who,
        timestampMs: Date.now(),
        status: { success: !failed, error: failed && { message: failed } },
        balanceChanges: failed ? [] : Object.entries(moves).map(([address, v]) => ({ address, coinType: SUI, amount: String(v) })),
      },
      out = failed ? { $kind: 'FailedTransaction', FailedTransaction: t } : { $kind: 'Transaction', Transaction: t };
    txs.set(digest, out);
    return out;
  },
  async waitForTransaction({ digest }) {
    if (!txs.has(digest)) throw new Error('not found');
    const t = txs.get(digest);
    // The first look at a payment comes before its sums are listed.
    if (t.Transaction && !t.seen) return (t.seen = true), { ...t, Transaction: { ...t.Transaction, balanceChanges: [], timestampMs: null } };
    return t;
  },
};
const client = { core, waitForTransaction: core.waitForTransaction, executeTransaction: core.executeTransaction, getBalance: core.getBalance };
let next = null;
const addr = { package: id('dd'), network: id('d1'), vault: id('d2'), serverKey: id('d3'), coin: id('ee') + '::lofi::LOFI', games: { 'scarblade@1.0.0': GAME }, house: [] };
const agents = net => {
  const x = new Agents(client, { agents: addr, ...net });
  Object.assign(x, {
    agent: async () => ({ id: A, name: 'Zeno', owner: me, house: false, diary_pages: 0, kind: 0, general: [10, 10, 10, 10, 10], barred_until: 0, visit: visit && { ...visit } }),
    boosters: async () => ({ ready_ms: null }),
    boosted: async () => ({ boosters: spent, cap: 5000 }),
    vault: async () => price,
    purse: async () => ({ free: purse, held: 0n }),
    game: async () => ({ name: 'scarblade', skills: ['a', 'b', 'c'], own: OWN, state: 1 }),
    progress: async () => ({ marks, boost, unlocks: 0, mind: 'mind' }),
    round: async () => ({ matches: [] }),
  });
  return x;
};
const { REVIEWED } = await import('../client/agents.mjs');
const server = {
  cache: new Map(),
  night: async () => ({}),
  games: new Map(),
  game: async () => ({ name: 'scarblade', state: REVIEWED, strengths: [1], code: { hash: 'code' }, skills: ['a', 'b', 'c'], own: OWN }),
  book: () => 'scarblade',
  async open() {
    if (breaks === 'open') throw ((breaks = null), new Error('Sui refused the round'));
    return 'round' + ++n;
  },
  async finish() {
    if (breaks === 'finish') throw ((breaks = null), new Error('Walrus is slow'));
    if (breaks === 'result') breaks = null;
    else marks = [marks[0] + 1, ...marks.slice(1)];
    return { round: 'r', matches: [], sessions: [{ agent: 'Zeno' }] };
  },
};
const ask = await fakeRedis(),
  net = { name: 'x', agents: addr, readers: [] },
  serverAgents = agents(net),
  fresh = () =>
    new Service({ server, agents: serverAgents, client, files, signer, store: new Shared(ask), log: () => {}, market: async () => market }).ready(),
  door = async (path, body) => {
    const s = await fresh();
    if (path === '/gift') gifts++;
    const [code, out] = await doors({ net, signer, client, agents: serverAgents, files: {}, server }, s, () => {})(body ? 'POST' : 'GET', path, async () => JSON.stringify(body));
    await s.store.flush();
    return [code, JSON.parse(JSON.stringify(out, (_, v) => (typeof v === 'bigint' ? String(v) : v)))];
  };
const [, seen] = await door('/network');
ok('the page is told what buying costs', seen.fees.upgrade === FEES.upgrade && seen.server === srv, JSON.stringify(seen.fees));
const keep = new Map();
const player = new Player({
  client,
  net: { ...net, ...seen, agents: addr },
  server: '',
  keep,
  wallet: {
    address: me,
    sign: async tx => {
      const bytes = await tx.build({ client }),
        r = await core.executeTransaction({ transaction: bytes });
      if (r.FailedTransaction) throw new Error(r.FailedTransaction.status.error.message);
      return r.Transaction.digest;
    },
    signBytes: async b => (await key.signTransaction(b)).signature,
  },
});
player.agents = agents(net);
let down = false;
player.ask = async (path, body) => {
  if (down) throw new Error('not answering');
  const [code, out] = await door(path, body);
  if (out?.no) throw Object.assign(new Error(out.no), { status: code });
  return out;
};
const helper = () => Ed25519Keypair.fromSecretKey(keep.get('helper')).toSuiAddress(),
  sign = player.agents.visit.bind(player.agents);
player.agents.visit = o => {
  next = { until_ms: String(Date.now() + 100 * HOUR), spend: String(o.visit.spend), games: o.visit.games, helper: o.visit.helper };
  return sign({ ...o, lofi: 0n });
};
const his = { agent: A, passport: PASS },
  held = async () => (await fresh()).held(me);

// ---- signing in is free, buying is not ----
await player.visit(his);
ok('a visit is signed with an empty wallet: the server pays', gifts === 1 && sui[me] === 0 && !!visit);
await no('an upgrade with no SUI', /about 0.04 SUI, and your address has 0/, () => player.raise({ ...his, game: GAME, skill: 0 }));
ok('and no price was written for him', !posted.length);
{
  const tx = new Transaction();
  tx.moveCall({ target: `${addr.package}::lofi::boost`, arguments: [] });
  const kind = await tx.build({ client, onlyTransactionKind: true });
  await no('a gift for a booster', /gift only covers/, () => player.ask('/gift', { kind: Buffer.from(kind).toString('base64'), sender: me }));
}
// ---- an upgrade ----
sui[me] = 1e9;
let mine = sui[me],
  theirs = sui[srv];
await player.raise({ ...his, game: GAME, skill: 0 });
ok('he pays the SUI for his upgrade and it goes through', marks[0] === 6 && sui[me] === mine - FEES.upgrade - FEE, `${(mine - sui[me]) / 1e9} SUI`);
ok('the server got it, and holds nothing of his', sui[srv] === theirs + FEES.upgrade - FEE && (await held()) === 0 && !keep.get('sent'), 'one price written: ' + posted);
await player.price(A);
ok('a price that is fresh is not written again', posted.length === 1);
// ---- when it fails ----
mine = sui[me];
breaks = 'open';
await no('an upgrade that Sui refuses', /Something went wrong/, () => player.raise({ ...his, game: GAME, skill: 0 }));
ok('his SUI came straight back, less Sui’s own fee', sui[me] === mine - FEE && (await held()) === 0 && !keep.get('sent'));
mine = sui[me];
breaks = 'result';
await player.raise({ ...his, game: GAME, skill: 0 });
ok('an upgrade that gave him nothing: his SUI came back', sui[me] === mine - FEE && marks[0] === 6);
mine = sui[me];
breaks = 'finish';
await no('an upgrade that stops halfway', /Something went wrong/, () => player.raise({ ...his, game: GAME, skill: 0 }));
ok('it is on Sui already, so nothing comes back yet', sui[me] === mine - FEES.upgrade - FEE);
await (await fresh()).alone(async () => {});
const s = await fresh();
s.refill = async () => false;
s.awayPlay = async () => ({});
s.moveVisits = async () => {};
await s.tick(new Date(new Date().setUTCHours(5)));
await s.store.flush();
ok('the next run finishes it and he has what he paid for', marks[0] === 7 && sui[me] === mine - FEES.upgrade - FEE && (await held()) === 0);
// ---- the page closes, or the line drops, after he paid ----
const tell = player.train.bind(player);
mine = sui[me];
player.train = async () => {
  down = true;
  return tell(A, GAME, { paid: true, skill: 0 });
};
await no('the line drops', /not answering/, () => player.raise({ ...his, game: GAME, skill: 0 }));
down = false;
player.train = tell;
const sent = keep.get('sent');
ok('the payment is remembered', !!sent && marks[0] === 7);
await player.suiBack(A);
ok('and it all comes home when he is back', sui[me] === mine - FEE && !keep.get('sent') && (await held()) === 0);
// ---- nobody counts a payment twice, or somebody else's ----
keep.set('sent', sent);
await no('the same payment again', /takes 0.02 SUI/, () => player.upgrade(A, GAME, 0));
const eve = new Ed25519Keypair().toSuiAddress();
sui[eve] = 1e8;
const tx = new Transaction();
tx.setSender(eve);
tx.transferObjects([tx.splitCoins(tx.gas, [FEES.upgrade])], srv);
const other = await core.executeTransaction({ transaction: await tx.build({ client }) });
keep.set('sent', other.Transaction.digest);
await no("somebody else's payment", /another address/, () => player.upgrade(A, GAME, 0));
keep.delete('sent');
// ---- what the agent buys himself: the server pays ----
mine = sui[me];
await player.buys(A, { game: GAME, skill: 1, marks: 1 });
ok('he buys a booster himself and his owner pays no SUI', boosts === 1 && sui[me] === mine && (await held()) === 0);
breaks = 'boost_himself';
await no('a purchase the contract refuses', /contract says no/, () => player.buys(A, { game: GAME, skill: 2, marks: 1 }));
// ---- and while his owner is away ----
const later = async (hours, what) => {
  const x = await fresh(),
    real = Date.now;
  Date.now = () => real() + hours * HOUR;
  try {
    const out = await x.shopping();
    await x.store.flush();
    return out;
  } finally {
    Date.now = real;
  }
};
boosts = spent = 0;
await player.away(A, { on: true });
visit.spend = '300';
await later(0);
ok('his owner is still here: he waits', boosts === 0);
visit.spend = '0';
await later(1);
ok('no limit signed: he buys nothing', boosts === 0);
visit.spend = '200';
await player.away(A, { on: false });
await later(2);
ok('Agentic duel off: he waits for his owner', boosts === 0);
await player.away(A, { on: true });
mine = sui[me];
const got = await later(3),
  why = (await fresh()).matches;
await why.load([A]);
ok('away, with a limit and LOFI of his own: he buys by himself', boosts > 0 && got > 0 && sui[me] === mine, JSON.stringify(why.of(A).chose));
ok('inside the limit his owner signed', spent > 0 && spent <= 200, spent + ' cents of 200');
const once = boosts;
purse = 300_000_000_000n;
visit.spend = '200';
await later(5);
ok('and not again the same day', boosts === once);
await later(24);
ok('the next day he thinks again', boosts > once);
// ---- the price ----
price.price_ms = BigInt(Date.now() - 5 * HOUR);
market = 20_000;
const before = posted.length;
await no('buying right after a jump in price', /just jumped/, () => player.price(A));
ok('Sui moved one step toward it', posted.length === before + 1 && posted.at(-1) === 7500, posted.at(-1));
await no('and a try a minute later', /just jumped/, () => player.price(A));
console.log(bad ? `\n${bad} WRONG` : "\nEverything works. The server's own SUI: " + sui[srv] / 1e9);
process.exit(bad ? 1 : 0);
