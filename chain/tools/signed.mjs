// A signed step must never be paid for twice. What the wallet signed is written to disk under its digest before it is sent,
// and after an error or a restart Sui is asked about that digest. A new signature is allowed only when the old one can never run.
import { openSync, writeSync, fsyncSync, closeSync, renameSync } from 'node:fs';
import { TransactionDataBuilder } from '@mysten/sui/transactions';

/** All of the new file or all of the old one, never half of either. */
export function writeWhole(path, text) {
  const tmp = `${path}.tmp`,
    f = openSync(tmp, 'w');
  try {
    writeSync(f, text);
    fsyncSync(f);
  } finally {
    closeSync(f);
  }
  for (let go = 0; ; go++)
    try {
      return renameSync(tmp, path);
    } catch (e) {
      // Windows refuses for a moment while another program (a virus scanner) has the file open.
      if (go >= 20 || !['EPERM', 'EACCES', 'EBUSY'].includes(e.code)) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
}

export const digestOf = bytes => TransactionDataBuilder.getDigestFromBytes(Uint8Array.from(Buffer.from(bytes, 'base64')));

const include = { effects: true, events: true, objectTypes: true },
  signal = () => AbortSignal.timeout(20_000);

/** What Sui holds under this digest. Throws when it has nothing, or does not answer. */
export async function lookUp(client, digest) {
  return client.core.getTransaction({ digest, include, signal: signal() });
}

/**
 * Why these signed bytes can never run, or null when they still might, or nobody can tell.
 * Two things prove it: the epoch they were valid for is over, or a coin or object they use has since moved to a newer version.
 */
async function whyDead(client, bytes) {
  const d = TransactionDataBuilder.fromBytes(Uint8Array.from(Buffer.from(bytes, 'base64'))),
    x = d.expiration,
    last = x?.Epoch ?? x?.ValidDuring?.maxEpoch;
  if (last != null) {
    const { systemState } = await client.core.getCurrentSystemState({ signal: signal() });
    if (BigInt(systemState.epoch) > BigInt(last)) return `it was only good until epoch ${last}, and that is over`;
  }
  const used = [...(d.gasData.payment ?? []), ...d.inputs.map(i => i.Object?.ImmOrOwnedObject).filter(Boolean)];
  for (const o of used) {
    const now = await client.core.getObject({ objectId: o.objectId, signal: signal() }).catch(() => null);
    if (now && BigInt(now.object.version) > BigInt(o.version))
      return 'a coin it was going to use has since been used by another transaction';
  }
  return null;
}

// A node can be a little behind, so the proof has to hold twice, this far apart. And an old transaction may no longer be
// kept by the node at all, so after a day "not found" proves nothing.
const SETTLE = 60_000,
  KEPT = 24 * 3600_000;

/**
 * Asks Sui about a step that was signed. Gives { result } when it ran (it may have failed there), { dead } when it
 * certainly never will, and otherwise { wait } with what to tell the owner. `mark` is called when `pending` has changed.
 */
export async function ask(client, pending, { now, mark }) {
  const find = () =>
    lookUp(client, pending.digest).then(
      result => ({ result }),
      e => ({ missing: e?.reason === 'notFound', error: e }),
    );
  let found = await find();
  if (found.result) return found;
  if (!found.missing) return { wait: `Sui did not answer (${found.error.message}).` };
  const dead = await whyDead(client, pending.bytes).catch(() => null);
  if (dead) {
    // Asked again after the proof was seen: the proof may be this very transaction having run in between.
    found = await find();
    if (found.result) return found;
  }
  if (!dead || !found.missing) {
    delete pending.deadSince;
    mark();
    return { wait: 'Sui does not show it yet, and it could still go through.' };
  }
  if (now() - pending.at > KEPT)
    return {
      wait: 'It was signed more than a day ago, so Sui not showing it proves nothing. Look the digest up in a Sui explorer before doing anything else.',
    };
  pending.deadSince ??= now();
  mark();
  if (now() - pending.deadSince < SETTLE)
    return { wait: 'It looks as if it can no longer go through. Making sure: check again in a minute.' };
  return { dead };
}
