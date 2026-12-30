// Runs the real launch against the local copy of Sui and Walrus with throwaway keys. The same steps the launch page asks you to sign.
// LOFI is off, as in the real launch. LOFI=1 switches it on with one more signature, for the tests of that part.
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { network, connect, send, local } from '../client/net.mjs';
import { Files } from '../client/files.mjs';
import { localSui, walFor } from './money.mjs';
import * as L from './launch-steps.mjs';
import { addGame } from './add-game.mjs';
import { setUpTx } from './upgrade.mjs';
import { Agents } from '../client/agents.mjs';
const net = network('localnet'),
  client = connect(net),
  team = new Ed25519Keypair(),
  server = new Ed25519Keypair(),
  T = team.toSuiAddress(),
  S = server.toSuiAddress(),
  cost = t => {
    const g = t.effects.gasUsed;
    return ((Number(g.computationCost) + Number(g.storageCost) - Number(g.storageRebate)) / 1e9).toFixed(4) + ' SUI';
  };
await localSui(net, T);
await localSui(net, S);
await walFor(client, server, net, 20);
const t1 = await send(client, team, L.publish(L.bytecode(), T));
let a = L.addresses(t1);
console.log('1. contract on Sui:', cost(t1));
let t0 = Date.now();
const ready = L.prepare(),
  files = new Files({ client, signer: server, readers: net.readers, epochs: 30 }),
  saved = await files.put(ready.files);
console.log(
  `   ${ready.files.length} files (${(ready.files.reduce((s, f) => s + f.length, 0) / 1024).toFixed(0)} KB) on Walrus in one write, ${Date.now() - t0} ms`,
);
const t2 = await send(client, team, L.setUp(net, a, ready, saved, S, T));
a = L.readSetUp(t2, a);
a.kit = saved[ready.kit];
console.log('2. games, reviews and house agents:', cost(t2));
if (process.env.LOFI === '1') {
  // A free coin of our own stands in for LOFI on this machine: tests/coin.
  const tc = await send(
      client,
      team,
      L.publish(JSON.parse(readFileSync(new URL('../tests/coin/bytecode.json', import.meta.url))), T),
    ),
    pkg = tc.effects.changedObjects.find(o => o.outputState === 'PackageWrite').objectId,
    coin = pkg + '::coin::COIN';
  a.practiceMint = Object.entries(tc.objectTypes).find(([, y]) => y.endsWith('::coin::Mint'))[0];
  // The upgrade's step 3, as on mainnet: set LOFI up (off), with the team's own address as the Walrus wallet here, then switch it on.
  const t3 = await send(client, team, setUpTx(net, { ...a, added: a.package }, coin, 5000, T, T, null));
  a.vault = Object.entries(t3.objectTypes).find(([, y]) => y.includes('::lofi::Lofi<'))[0];
  a.walrusWallet = T;
  const t = await send(client, team, L.switchOn(net, a, coin, 5000, T));
  a = L.readSwitchOn(t, a, coin);
  console.log('3. LOFI switched on:', cost(t));
}
// A second game, only here, to test that a stranger can plug one in. It's a test rig from the design folder and isn't part of the launch.
const builder = new Ed25519Keypair(),
  at = f => readFileSync(new URL('../tests/' + f, import.meta.url), 'utf8');
await localSui(net, builder.toSuiAddress());
await walFor(client, builder, net, 0.5);
const N = { ...net, agents: a },
  G = new Agents(client, N),
  extra = await addGame({
    client,
    agents: G,
    files: new Files({ client, signer: builder, readers: net.readers, epochs: 30 }),
    signer: builder,
    source: at('ice-circuit.js'),
    own: JSON.parse(at('ice-circuit.rules.json')),
  });
const rev = G.tx();
G.review(rev, extra.id, {
  tested: [4, 3, 4, 5, 5],
  strengths: [4, 3, 4, 5, 5],
  report: saved[ready.kit],
  note: 'Local test only',
});
const born = (await G.game(extra.id)).newborns;
G.addHouse(rev, extra.id, { name: 'The Monk', kind: 7, mind: born[7], general: [10, 10, 10, 10, 10], marks: [0, 0], unlocks: 0 });
const t3 = await send(client, team, rev);
a.games[extra.name] = extra.id;
a.house.push({ agent: (await import('../client/net.mjs')).events(t3, 'Enlisted')[0].json.agent, name: 'The Monk', kind: 7 });
console.log('a stranger added', extra.name, 'for', cost(extra.tx));
mkdirSync(new URL('.', local), { recursive: true });
const old = existsSync(local) ? JSON.parse(readFileSync(local)) : {};
writeFileSync(
  local,
  JSON.stringify({ ...old, agents: a, throwaway: { team: team.getSecretKey(), server: server.getSecretKey() } }, null, 1),
);
console.log(a);
