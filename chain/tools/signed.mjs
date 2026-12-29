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

/** A coin or object as it is now, or as it was at `version`: its version and the transaction that left it so. */
async function coin(client, objectId, version) {
  const { response } = await client.ledgerService.getObject(
      {
        objectId,
        ...(version == null ? {} : { version }),
        readMask: { paths: ['version', 'previous_transaction'] },
      },
      { abort: signal() },
    ),
    o = response.object;
  if (o?.version == null || !o.previousTransaction) throw new Error('Sui did not say who used it last');
  return { version: BigInt(o.version), by: o.previousTransaction };
}

/**
 * Who used up version `signed` of this coin? A version can be used once only, so its history answers that.
 * 'ours', 'another', or 'unused'. Throws when it cannot be told.
 */
async function usedBy(client, objectId, signed, digest) {
  let at = await coin(client, objectId);
  if (at.version === signed) return 'unused';
  for (let back = 0; back < 500 && at.version > signed; back++) {
    if (at.by === digest) return 'ours';
    const t = await lookUp(client, at.by),
      was = (t.Transaction ?? t.FailedTransaction).effects.changedObjects.find(c => c.objectId === objectId)?.inputVersion;
    if (was == null || BigInt(was) >= at.version) break;
    if (BigInt(was) === signed) return 'another';
    at = await coin(client, objectId, BigInt(was));
  }
  throw new Error('the history of the coin does not say');
}

/**
 * What became of signed bytes that Sui does not show: { ran } when a coin says they did, { dead: why } when they
 * certainly never did and never will, and null when nobody can tell. Never dead on a coin merely having moved on, or on
 * the epoch merely being over: our own transaction moves the coin, and may have run before the epoch ended.
 */
export async function whyDead(client, bytes, digest) {
  const d = TransactionDataBuilder.fromBytes(Uint8Array.from(Buffer.from(bytes, 'base64'))),
    x = d.expiration,
    last = x?.Epoch ?? x?.ValidDuring?.maxEpoch,
    used = [...(d.gasData.payment ?? []), ...d.inputs.map(i => i.Object?.ImmOrOwnedObject).filter(Boolean)];
  let over = false;
  if (last != null) {
    // Before the coins are read: whatever ran in that epoch is then already in them.
    const { systemState } = await client.core.getCurrentSystemState({ signal: signal() });
    over = BigInt(systemState.epoch) > BigInt(last);
  }
  let unused = 0;
  for (const o of used) {
    const who = await usedBy(client, o.objectId, BigInt(o.version), digest).catch(() => null);
    if (who === 'ours') return { ran: true };
    if (who === 'another') return { dead: 'a coin it was going to use was used by another transaction instead' };
    if (who === 'unused') unused++;
  }
  return over && used.length && unused === used.length
    ? { dead: `it was only good until epoch ${last}, that is over, and its coins were never used` }
    : null;
}

// A node can be a little behind, so the proof has to hold twice, this far apart.
const SETTLE = 60_000,
  OLD = 24 * 3600_000;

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
  const proof = await whyDead(client, pending.bytes, pending.digest).catch(() => null);
  if (proof) {
    // Asked again after the coins were read: it may have run, or Sui may have caught up, in between.
    found = await find();
    if (found.result) return found;
  }
  if (!proof?.dead || !found.missing) {
    delete pending.deadSince;
    mark();
    if (proof?.ran) return { wait: 'It ran on Sui, which does not give its result yet. Check again shortly.' };
    return {
      wait:
        now() - pending.at > OLD
          ? 'Sui does not show it, and nothing proves it never ran. Look the digest up in a Sui explorer before doing anything else.'
          : 'Sui does not show it yet, and it could still go through.',
    };
  }
  pending.deadSince ??= now();
  mark();
  if (now() - pending.deadSince < SETTLE)
    return { wait: 'It looks as if it can no longer go through. Making sure: check again in a minute.' };
  return { dead: proof.dead };
}
