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
  marks = [5, 5, 5],
  boosts = 0,
  visit = null,
  breaks = null, // what goes wrong next: a contract call by name, or 'result' for a round that brings nothing
  gifts = 0,
  n = 0;
const FEE = 1_000_000;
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
        if (f === 'boost_himself') boosts++;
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
    agent: async () => ({ id: A, name: 'Zeno', owner: me, house: false, diary_pages: 0, visit: visit && { ...visit } }),
    vault: async () => price,
    purse: async () => ({ free: 5_000_000_000n, held: 0n }),
    game: async () => ({ name: 'scarblade', skills: ['a', 'b', 'c'], own: { burns_a_day: 2, boost_price: 75_000_000_000n }, state: 1 }),
    progress: async () => ({ marks }),
    round: async () => ({ matches: [] }),
  });
  return x;
};
const { REVIEWED } = await import('../client/agents.mjs');
const server = {
  games: new Map(),
  game: async () => ({ name: 'scarblade', state: REVIEWED, skills: ['a', 'b', 'c'], own: { burns_a_day: 2 } }),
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
    new Service({ server, agents: serverAgents, client, files: {}, signer, store: new Shared(ask), log: () => {}, market: async () => market }).ready(),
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
sui[me] = 1e8;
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
mine = sui[me];
await player.pay(A, 'boost', 2);
down = true;
await no('the line drops', /not answering/, () => player.buys(A, { game: GAME, skill: 1, marks: 1 }));
down = false;
ok('the payment is remembered', !!keep.get('sent'));
await player.suiBack(A);
ok('and it all comes home when he is back', sui[me] === mine - FEE && !keep.get('sent') && (await held()) === 0);
// ---- what the agent buys himself ----
mine = sui[me];
await player.pay(A, 'boost', 2);
await player.buys(A, { game: GAME, skill: 1, marks: 1 });
ok('one payment for two purchases: the second half waits', boosts === 1 && (await held()) === FEES.boost);
await player.buys(A, { game: GAME, skill: 2, marks: 1 });
ok('and is used by the second', boosts === 2 && (await held()) === 0 && sui[me] === mine - 2 * FEES.boost - FEE);
await no('a third, which nobody paid for', /takes 0.005 SUI/, () => player.buys(A, { game: GAME, skill: 2, marks: 1 }));
mine = sui[me];
await player.pay(A, 'boost', 2);
breaks = 'boost_himself';
await no('a purchase the contract refuses', /contract says no/, () => player.buys(A, { game: GAME, skill: 2, marks: 1 }));
ok('all he paid came back', sui[me] === mine - FEE && (await held()) === 0);
// ---- nobody counts a payment twice, or somebody else's ----
await player.pay(A, 'boost', 1);
const used = keep.get('sent');
await player.buys(A, { game: GAME, skill: 1, marks: 1 });
keep.set('sent', used);
await no('the same payment again', /takes 0.005 SUI/, () => player.buys(A, { game: GAME, skill: 1, marks: 1 }));
const eve = new Ed25519Keypair().toSuiAddress();
sui[eve] = 1e8;
const tx = new Transaction();
tx.setSender(eve);
tx.transferObjects([tx.splitCoins(tx.gas, [FEES.boost])], srv);
const other = await core.executeTransaction({ transaction: await tx.build({ client }) });
keep.set('sent', other.Transaction.digest);
await no("somebody else's payment", /another address/, () => player.buys(A, { game: GAME, skill: 1, marks: 1 }));
// ---- what is left over goes home by itself ----
keep.delete('sent');
await player.pay(A, 'boost', 2);
await player.buys(A, { game: GAME, skill: 1, marks: 1 });
mine = sui[me];
const late = await fresh();
late.refill = async () => false;
late.awayPlay = async () => ({});
late.moveVisits = async () => {};
await late.tick(new Date(Date.now() + 2 * HOUR));
await late.store.flush();
ok('what he never used goes home within the hour', sui[me] === mine + FEES.boost && (await held()) === 0);
// ---- the price ----
price.price_ms = BigInt(Date.now() - 5 * HOUR);
market = 20_000;
const before = posted.length;
await no('buying right after a jump in price', /just jumped/, () => player.price(A));
ok('Sui moved one step toward it', posted.length === before + 1 && posted.at(-1) === 7500, posted.at(-1));
await no('and a try a minute later', /just jumped/, () => player.price(A));
console.log(bad ? `\n${bad} WRONG` : "\nEverything works. The server's own SUI: " + sui[srv] / 1e9);
process.exit(bad ? 1 : 0);
