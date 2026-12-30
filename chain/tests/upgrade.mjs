// The upgrade on a local Sui (`sui start --force-regenesis --with-faucet`): the contract as it is on mainnet (tests/v1) is
// published, attacked, upgraded with tools/upgrade.mjs, and attacked again with both packages.   node tests/upgrade.mjs
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { sha256 } from '@noble/hashes/sha2.js';
import { connect, send as sendOnce, Transaction } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { localSui } from '../tools/money.mjs';
import * as L from '../tools/launch-steps.mjs';
import { upgrader } from '../tools/upgrade.mjs';

// The local node resets the first big request after a quiet spell, before anything runs; a second try goes through.
const send = async (...a) => {
  for (let i = 0; ; i++)
    try {
      return await sendOnce(...a);
    } catch (e) {
      if (i >= 2 || e.said !== 'fetch failed') throw e;
    }
};

const net = { name: 'localnet', sui: 'http://127.0.0.1:9000', faucet: 'http://127.0.0.1:9123' },
  client = connect({ ...net, name: 'testnet' });
const [team, server, ada, bayo, stranger] = Array.from({ length: 5 }, () => new Ed25519Keypair());
for (const k of [team, server, ada, bayo, stranger]) await localSui(net, k.toSuiAddress());
const T = team.toSuiAddress(),
  ok = s => console.log('ok', s);

let t = await send(client, team, L.publish(JSON.parse(readFileSync(new URL('v1/bytecode.json', import.meta.url))), T));
let a = L.addresses(t);
const ready = L.prepare(),
  saved = ready.files.map((f, i) => ({ blob: String(i + 1), hash: Buffer.from(sha256(f)).toString('hex'), until: 100 }));
t = await send(client, team, L.setUp(net, a, ready, saved, server.toSuiAddress(), T));
a = L.readSetUp(t, a);
const v1 = new Agents(client, { ...net, agents: a }),
  GAME = a.games['scarblade@1.0.0'],
  file = saved[0];

const enlist = async (A, who) => {
  const r = await send(
    client,
    who,
    A.enlist({ name: 'Kaze', kind: 0, visit: { games: ['scarblade'] }, sender: who.toSuiAddress() }),
  );
  return Object.entries(r.objectTypes).find(([, y]) => y.endsWith('::agent::Agent'))[0];
};
const roundOf = r => Object.entries(r.objectTypes).find(([, y]) => y.endsWith('::round::Round'))[0];
const victim = await enlist(v1, ada),
  other = await enlist(v1, bayo);
const oldRound = roundOf(await send(client, server, v1.openRound({ sessions: [{ game: GAME, agent: other, plan: file }] })));

/** A stranger's own transaction: a match added to a sealed round, with somebody else's agent in it. */
const attack = (A, round, agent) => {
  const tx = A.tx();
  A.call(tx, 'round::add_match', [tx.object(round), tx.object(GAME), tx.pure.bool(false)]);
  if (agent) A.call(tx, 'round::seat', [tx.object(round), A.net(tx), tx.object(agent), tx.object(GAME), tx.object.clock()]);
  return send(client, stranger, tx);
};
const train = (A, round, agent) => {
  const tx = A.tx();
  A.call(tx, 'round::train', [tx.object(round), tx.object(agent), tx.object(GAME), A.file(tx, file), tx.object.clock()]);
  return send(client, stranger, tx);
};
const refused = (p, code) => assert.rejects(p, e => new RegExp(code).test(e.message));

let before = (await v1.agent(victim)).energy;
await attack(v1, oldRound, victim);
assert.ok((await v1.agent(victim)).energy < before);
ok('before the upgrade a stranger spends another player’s energy through a sealed round');

// ---- the upgrade, by the page's own program ----
const dir = mkdtempSync(tmpdir() + '/upgrade-'),
  from = dir + '/launch.json';
writeFileSync(from, JSON.stringify({ a }));
let live;
const u = await upgrader({
  net,
  from,
  dir,
  port: 0,
  client,
  list: async () => [victim, other],
  finish: x => (live = x),
});
const sign = async n => {
  const b = await u.run['POST /build']({ n, sender: T }),
    tx = Transaction.from(b.json),
    { bytes, signature } = await tx.sign({ client, signer: team });
  return { b, view: await u.run['POST /signed']({ n, bytes, signature }), bytes, signature };
};
async function sign3(up) {
  const b = await up.run['POST /build']({ n: 3, sender: T }),
    tx = Transaction.from(b.json),
    { bytes, signature } = await tx.sign({ client, signer: team });
  return { b, view: await up.run['POST /signed']({ n: 3, bytes, signature }) };
}
const one = await sign(1);
assert.equal(one.view.stage, 1);
assert.notEqual(live.package, a.package);
const again = await u.run['POST /signed']({ n: 1, bytes: one.bytes, signature: one.signature }).catch(e => e.message);
assert.match(String(again), /already done/);
await assert.rejects(u.run['POST /build']({ n: 1, sender: T }), /already done/);
ok(`upgraded (compatible), and step 1 can't be signed or sent again. Cost ${one.b.cost.total} SUI`);

const v2 = new Agents(client, { ...net, agents: live });
assert.equal((await v2.agent(victim)).oldVisit, true);
const two = await sign(2);
assert.equal(two.view.stage, 2);
const moved = await v2.agent(victim);
assert.ok(moved.visit && !moved.oldVisit);
u.stop();
ok('the visits signed before are moved, and the client still reads them');

before = moved.energy;
await refused(attack(v1, oldRound, victim), 'EVisit');
await refused(train(v1, oldRound, victim), 'EVisit');
await refused(attack(v2, oldRound, victim), 'ESealed');
await refused(train(v2, oldRound, victim), 'ESealed');
assert.equal((await v2.agent(victim)).energy, before);
ok('neither package can touch him through an old round');

const round = roundOf(
  await send(client, server, v2.openRound({ matches: [{ game: GAME, agents: [victim, other] }] })),
);
assert.equal((await v2.round(round)).matches.length, 1);
await refused(attack(v2, round, victim), 'ESealed');
await refused(attack(v1, round, victim), 'EVisit');
await attack(v1, round);
assert.equal((await v2.round(round)).matches.length, 1);
ok('the old package can push an empty match into a new round, and nothing ever reads it');

const tx = v2.tx();
v2.report(tx, round, 0, GAME, {
  scores: ['60', '10'],
  moves: '00'.repeat(32),
  record: file,
  best: [0, 0],
  worst: [1, 1],
  used: [false, false],
});
v2.apply(tx, round, 0, 0, victim, GAME);
v2.apply(tx, round, 0, 1, other, GAME);
await send(client, server, tx);
assert.ok((await v2.round(round)).matches[0].seats.every(s => s.applied));
ok('the server plays, reports and applies a new round as before');

const late = await enlist(v2, stranger);
assert.equal((await v2.agent(late)).oldVisit, undefined);
await refused(attack(v1, oldRound, late), 'EVisit');
ok('an agent made after the upgrade is never within the old package’s reach');

// ---- step 3: LOFI set up OFF, with the Walrus wallet; the Yeti type is left out here because it only exists on mainnet ----
const tc = await send(client, team, L.publish(JSON.parse(readFileSync(new URL('./coin/bytecode.json', import.meta.url))), T)),
  coin = tc.effects.changedObjects.find(o => o.outputState === 'PackageWrite').objectId + '::coin::COIN',
  WALRUS = stranger.toSuiAddress();
const u3 = await upgrader({
  net: { ...net, lofi: coin },
  from,
  dir,
  port: 0,
  client,
  list: async () => [],
  finish: x => (live = x),
  market: async () => 5000,
  recipient: WALRUS,
  yeti: null,
});
const three = await sign3(u3);
assert.equal(three.view.stage, 3);
const v3 = new Agents(client, { ...net, agents: live }),
  lofi = await v3.vault();
assert.equal(lofi.on, false);
assert.equal(lofi.recipient, WALRUS);
assert.equal(v3.lofi, false);
ok(`step 3: LOFI is set up and OFF, half of each upgrade goes to ${WALRUS.slice(0, 10)}…. Cost ${three.b.cost.total} SUI`);
await refused(
  send(client, team, (() => { const t = v3.tx(); t.setSender(T); v3.call(t, 'lofi::set_up', [t.object(live.teamKey), t.object(live.network), t.pure.u64(5000), t.pure.u64(4000), t.pure.address(WALRUS), t.object.clock()], [coin]); return t; })()),
  'EAlready',
);
ok('LOFI can be set up only once');
process.exit(0);
