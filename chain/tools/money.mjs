// Money for the copies of Sui and Walrus on this machine. None of this is used on the real network.
import { Transaction, send } from '../client/net.mjs';
const SUI = 1_000_000_000n;
export async function localSui(net, address) {
  const r = await fetch(net.faucet + '/v2/gas', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ FixedAmountRequest: { recipient: address } }),
  });
  if (!r.ok) throw new Error('faucet: ' + r.status);
  await new Promise(f => setTimeout(f, 600));
}
/** Swaps local SUI for local WAL, one for one, at Walrus's own exchange. The exchange's package is read from the object itself. */
export async function walFor(client, signer, net, sui) {
  let last;
  for (const id of net.walExchange)
    try {
      const { object } = await client.getObject({ objectId: id }),
        pkg = object.type.split('::')[0],
        tx = new Transaction(),
        [pay] = tx.splitCoins(tx.gas, [BigInt(Math.round(sui * 1e9))]);
      const wal = tx.moveCall({ target: `${pkg}::wal_exchange::exchange_all_for_wal`, arguments: [tx.object(id), pay] });
      tx.transferObjects([wal], signer.toSuiAddress());
      return await send(client, signer, tx);
    } catch (e) {
      last = e;
    }
  throw last;
}
export { SUI };
