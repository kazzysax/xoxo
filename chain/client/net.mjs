// Connects to a network. `networks.json` holds addresses only, never a key.
import { readFileSync, existsSync } from 'node:fs';
import { SuiGrpcClient } from '@mysten/sui/grpc';
import { Transaction } from '@mysten/sui/transactions';
import { walrus } from '@mysten/walrus';

export const NETWORKS = JSON.parse(readFileSync(new URL('../networks.json', import.meta.url)));
export const local = new URL('../out/local.json', import.meta.url);
export function network(name = process.env.NET ?? 'mainnet') {
  const base = NETWORKS[name] ?? {},
    mine = name === 'localnet' && existsSync(local) ? JSON.parse(readFileSync(local)) : {},
    net = { name, ...base, ...mine };
  if (!net.sui) throw new Error(`No addresses for the network "${name}"`);
  return net;
}
/** Uploads go through Walrus's upload relay, one request in place of thousands. Its tip is capped. */
export function connect(net, { nodes } = {}) {
  const options = {
    ...(net.walrus ? { packageConfig: net.walrus } : {}),
    ...(net.relay ? { uploadRelay: { host: net.relay, sendTip: { max: net.mostTip ?? 1_000_000 } } } : {}),
    ...(nodes ? { storageNodeClientOptions: nodes } : {}),
  };
  return new SuiGrpcClient({ network: net.name === 'localnet' ? 'testnet' : net.name, baseUrl: net.sui }).$extend(
    walrus(options),
  ); // the Walrus kit only knows the two public names; with its own addresses given, the name changes nothing
}
/** Signs, sends, waits, and turns a refusal by the contract into its own plain sentence. */
export async function send(client, signer, tx, { gas } = {}) {
  if (gas) tx.setGasBudget(gas);
  const r = await signer.signAndExecuteTransaction({ transaction: tx, client }).catch(e => {
    throw plain(e);
  });
  const t = r.Transaction ?? r.FailedTransaction;
  if (r.FailedTransaction || !t.status?.success) throw plain(new Error(t.status?.error?.message ?? 'the transaction failed'), t);
  return client
    .waitForTransaction({ digest: t.digest, include: { effects: true, events: true, objectTypes: true } })
    .then(x => x.Transaction);
}
const plain = (e, t) => {
  const m = /'E\w+': ([^]+?), in '/.exec(e.message ?? '');
  return Object.assign(new Error(e.message, { cause: e }), { said: m?.[1] ?? e.message, tx: t });
};
export { events } from './events.mjs';
export { Transaction };
