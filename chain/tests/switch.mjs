// LOFI switch-on and switch-off on a local Sui (`sui start --force-regenesis --with-faucet`): turn_on makes a purchase work,
// turn_off stops it, taking coins out never stops.   node tests/switch.mjs
// Everything up to step 3 of tests/upgrade.mjs is repeated (a launch with LOFI set up OFF), then tools/switch-on.mjs signs.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { sha256 } from '@noble/hashes/sha2.js';
import { connect, send, Transaction } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { localSui } from '../tools/money.mjs';
import * as L from '../tools/launch-steps.mjs';
import { setUpTx } from '../tools/upgrade.mjs';
import { switcher } from '../tools/switch-on.mjs';

const net = { name: 'localnet', sui: 'http://127.0.0.1:9000', faucet: 'http://127.0.0.1:9123' },
  client = connect({ ...net, name: 'testnet' });
const [team, server, ada, stranger] = Array.from({ length: 4 }, () => new Ed25519Keypair());
for (const k of [team, server, ada, stranger]) await localSui(net, k.toSuiAddress());
const T = team.toSuiAddress(),
  ok = s => console.log('ok', s);
const refused = (p, code) => assert.rejects(p, e => new RegExp(code).test(e.message));

// The current contract (not tests/v1), published fresh, and its own coin standing in for LOFI.
let t = await send(client, team, L.publish(L.bytecode(), T));
let a = L.addresses(t);
const ready = L.prepare(),
  saved = ready.files.map((f, i) => ({ blob: String(i + 1), hash: Buffer.from(sha256(f)).toString('hex'), until: 100 }));
t = await send(client, team, L.setUp(net, a, ready, saved, server.toSuiAddress(), T));
a = L.readSetUp(t, a);
const tc = await send(client, team, L.publish(JSON.parse(readFileSync(new URL('./coin/bytecode.json', import.meta.url))), T)),
  pkg = tc.effects.changedObjects.find(o => o.outputState === 'PackageWrite').objectId,
  coin = pkg + '::coin::COIN';
t = await send(client, team, setUpTx(net, a, coin, 5000, stranger.toSuiAddress(), T, null));
a.vault = Object.entries(t.objectTypes).find(([, y]) => y.includes('::lofi::Lofi<'))[0];
a.lofiOff = true;
a.coin = coin;
a.added = a.package;
const dir = mkdtempSync(tmpdir() + '/switch-'),
  from = dir + '/upgrade.json';
writeFileSync(from, JSON.stringify({ stage: 3, a }));
const A = new Agents(client, { ...net, agents: a });
let live = a;
assert.equal((await A.vault()).on, false);

// A purchase: ada puts a zero coin in her agent's purse. `fill` checks the switch first, so it is refused exactly when LOFI is off.
const enlisted = await send(client, ada, A.enlist({ name: 'Kaze', kind: 0, visit: { games: ['scarblade'] }, sender: ada.toSuiAddress() }));
const agent = Object.entries(enlisted.objectTypes).find(([, y]) => y.endsWith('::agent::Agent'))[0],
  [{ passport }] = await A.passports(ada.toSuiAddress());
const tryBuy = () => {
  const tx = A.tx();
  tx.setSender(ada.toSuiAddress());
  const z = tx.moveCall({ target: '0x2::coin::zero', typeArguments: [coin], arguments: [] });
  A.call(tx, 'lofi::fill', [tx.object(passport), tx.object(agent), tx.object(a.vault), z, tx.object.clock()], [coin]);
  return send(client, ada, tx);
};
await refused(tryBuy(), 'LOFI is off|EOff');
ok('LOFI off: a purchase is refused');

const u = await switcher({ net, from, dir, port: 0, client, on: true, finish: x => (live = x), market: async () => 5000 });
const sign = async (s, sender = T, signer = team) => {
  const b = await s.run['POST /build']({ sender }),
    { bytes, signature } = await Transaction.from(b.json).sign({ client, signer });
  return { b, view: await s.run['POST /signed']({ bytes, signature }), bytes, signature };
};
await assert.rejects(sign(u, stranger.toSuiAddress(), stranger), /does not hold the team key/);
const on = await sign(u);
assert.equal(on.view.done, 'on');
assert.equal((await A.vault()).on, true);
assert.equal(live.lofiOff, false);
ok(`turn_on signed by the team wallet: LOFI is on. Cost ${on.b.cost.total} SUI`);
await assert.rejects(u.run['POST /signed']({ bytes: on.bytes, signature: on.signature }), /already on/);
await assert.rejects(u.run['POST /build']({ sender: T }), /already on/);
ok('signing the switch-on again is refused');
await tryBuy();
ok('LOFI on: the same purchase goes through');
u.stop();

const d = await switcher({ net, from, dir: mkdtempSync(tmpdir() + '/switch-off-'), port: 0, client, on: false, finish: x => (live = x), market: async () => 5000 });
const off = await (async () => {
  // switch.json of the second directory starts from upgrade.json, which still says lofiOff; on-chain truth decides.
  const b = await d.run['POST /build']({ sender: T }),
    { bytes, signature } = await Transaction.from(b.json).sign({ client, signer: team });
  return d.run['POST /signed']({ bytes, signature });
})();
assert.equal(off.done, 'off');
assert.equal((await A.vault()).on, false);
await refused(tryBuy(), 'LOFI is off|EOff');
ok('turn_off signed by the team wallet: purchases are refused again');
process.exit(0);
