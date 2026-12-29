// Shared by the local tests: the launched network, a fresh player with local SUI, and the server.
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { network, connect, send, Transaction } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { Files } from '../client/files.mjs';
import { Server } from '../server/server.mjs';
import { localSui } from './money.mjs';
export const net = network('localnet'),
  client = connect(net),
  agents = new Agents(client, net),
  key = s => Ed25519Keypair.fromSecretKey(s);
export const team = key(net.agents.throwaway?.team ?? net.throwaway.team),
  serverKey = key(net.throwaway.server),
  files = new Files({ client, signer: serverKey, readers: net.readers, epochs: 30 });
export const server = new Server({ client, agents, files, signer: serverKey, kitFile: net.agents.kit });
export async function player() {
  const k = new Ed25519Keypair();
  await localSui(net, k.toSuiAddress());
  let signed = 0;
  return {
    address: k.toSuiAddress(),
    key: k,
    get signed() {
      return signed;
    },
    async sign(tx) {
      signed++;
      return send(client, k, tx);
    },
  };
}
export const SWORD = net.agents.games['scarblade@1.0.0'],
  WALL = net.agents.games['lofi-of-wall-street@2.0.0'],
  CAR = net.agents.games['ice-circuit@1.0.0'],
  house = (name, game = 0) => net.agents.house.filter(h => h.name === name)[game].agent;
/** Whether this copy was launched with LOFI switched on (LOFI=1). */
export const LOFI = !!net.agents.vault;
export const cost = t => {
  const g = t.effects.gasUsed;
  return (Number(g.computationCost) + Number(g.storageCost) - Number(g.storageRebate)) / 1e9;
};
/** Free coins that stand in for LOFI on this machine. */
export async function coins(who, amount) {
  const tx = new Transaction(),
    c = tx.moveCall({
      target: net.agents.coin.split('::')[0] + '::coin::take',
      arguments: [tx.object(net.agents.practiceMint), tx.pure.u64(amount)],
    });
  tx.transferObjects([c], who.address);
  return who.sign(tx);
}
export { send };
