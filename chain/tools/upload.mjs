// "Save them" must never buy the same Walrus storage twice. The SDK's writeFiles starts over each time it is called, and
// starting over registers, and pays for, a new blob. So the steps are taken one at a time here, each written to disk:
// the signed registration before it is sent, the blob it made as soon as it is known. Upload and certification cost no
// storage and are simply taken again until they work.
import { sha256 } from '@noble/hashes/sha2.js';
import { hex, hashOf, json, blobIdToInt } from '../client/files.mjs';
import { ask, digestOf } from './signed.mjs';

const include = { effects: true },
  b64 = b => Buffer.from(b).toString('base64'),
  raw = s => Uint8Array.from(Buffer.from(s, 'base64')),
  signal = () => AbortSignal.timeout(30_000);

/** The Blob object a registration made. */
async function created(client, t) {
  const type = await client.walrus.getBlobType(),
    objectIds = t.effects.changedObjects.filter(o => o.idOperation === 'Created').map(o => o.objectId),
    { objects } = await client.core.getObjects({ objectIds, signal: signal() }),
    blob = objects.find(o => !(o instanceof Error) && o.type === type);
  if (!blob) throw new Error('Sui does not show the blob the registration made yet');
  return blob.objectId;
}

/** Sends signed bytes. The same bytes can be sent again and again: Sui runs them once. */
async function send(client, { bytes, signature, digest }) {
  const r = await client.core.executeTransaction({ transaction: raw(bytes), signatures: [signature], signal: signal() });
  return r.FailedTransaction ? r : client.waitForTransaction({ digest, include });
}

/** Signs as the server and, before anything leaves, hands what was signed to `keep`. */
async function signFor(client, signer, tx, keep, now) {
  tx.setSenderIfNotSet(signer.toSuiAddress());
  const built = await tx.build({ client }),
    { signature } = await signer.signTransaction(built),
    s = { bytes: b64(built), signature, at: now() };
  s.digest = digestOf(s.bytes);
  keep(s);
  return s;
}

/** Makes sure the one registration for `rec` has run, and gives the blob it made. */
async function register({ client, signer, epochs, flow, rec, save, now }) {
  const failed = r => {
    const why = r.FailedTransaction.status.error?.message ?? 'Sui refused it';
    delete rec.register;
    save();
    throw new Error('Walrus storage was not bought, only gas was spent: ' + why);
  };
  let result;
  if (rec.register) {
    const got = await ask(client, rec.register, { now, mark: save });
    if (got.dead) {
      (rec.dropped ??= []).push({ digest: rec.register.digest, why: got.dead });
      delete rec.register; // proven never to run: a new one is safe
      save();
    } else
      result =
        got.result ??
        (await send(client, rec.register).catch(e => {
          throw new Error(
            `Storage may already be paid for, so nothing new is bought. ${got.wait} (digest ${rec.register.digest}: ${e.message})`,
          );
        }));
  }
  if (!result) {
    const tx = flow.register({ epochs, deletable: false, owner: signer.toSuiAddress() });
    await signFor(
      client,
      signer,
      tx,
      s => {
        rec.register = s;
        save();
      },
      now,
    );
    result = await send(client, rec.register);
  }
  if (result.FailedTransaction) failed(result);
  return created(client, result.Transaction);
}

/** One save of up to `most` files. Gives { blob, until, object } and leaves it in `rec.done`. */
async function one({ client, direct, signer, epochs, contents, rec, save, now }) {
  if (rec.done) return rec.done;
  const { WalrusFile } = await import('@mysten/walrus'),
    files = [...contents].map(([identifier, c]) => WalrusFile.from({ contents: c, identifier })),
    start = (c, resume) => c.walrus.writeFilesFlow({ files, ...(resume ? { resume } : {}) });
  const known = () => ({
    step: 'registered',
    blobId: rec.blobId,
    ...(rec.nonce ? { nonce: rec.nonce } : {}),
    ...(rec.object ? { blobObjectId: rec.object, txDigest: rec.register.digest } : {}),
  });
  let flow = start(client, rec.blobId ? known() : null);
  const encoded = await flow.encode();
  if (!rec.blobId) {
    Object.assign(rec, { blobId: encoded.blobId, ...(encoded.nonce ? { nonce: encoded.nonce } : {}) });
    save(); // the relay's tip is tied to this nonce
  }
  if (!rec.object) {
    rec.object = await register({ client, signer, epochs, flow, rec, save, now });
    save();
  }
  const finished = async () => {
    client.walrus.reset();
    const b = await client.walrus.getBlobObject(rec.object);
    if (b.certified_epoch == null) return null;
    rec.done = { blob: blobIdToInt(rec.blobId).toString(), until: Number(b.storage.end_epoch), object: rec.object };
    save();
    return rec.done;
  };
  if (await finished()) return rec.done;
  flow = start(client, known());
  await flow.encode();
  try {
    await flow.upload();
  } catch (e) {
    if (!direct) throw e;
    // The relay may refuse an old tip. The storage nodes take the registered blob without one.
    flow = start(direct, { step: 'registered', blobId: rec.blobId, blobObjectId: rec.object });
    await flow.encode();
    await flow.upload();
  }
  // Certifying buys nothing: it costs gas only, so it needs no record.
  const s = await signFor(client, signer, flow.certify(), () => {}, now),
    r = await send(client, s);
  if (r.FailedTransaction) throw new Error('Walrus did not certify: ' + r.FailedTransaction.status.error?.message);
  if (!(await finished())) throw new Error('Sui does not show the save as certified yet');
  return rec.done;
}

/**
 * Like Files.put, but it can be stopped anywhere and run again with the same `records` without paying twice.
 * `records` is a plain object kept on disk by `save`. `direct` is an optional client without the upload relay.
 */
export async function upload({ client, direct, signer, files, list, epochs, records, save, now = Date.now, tries = 3 }) {
  const out = [],
    most = await files.most();
  const saves = [];
  for (let i = 0; i < list.length; i += most) {
    const all = list.slice(i, i + most).map(b => (b instanceof Uint8Array ? b : json(b))),
      names = all.map(hashOf),
      contents = new Map(names.map((n, k) => [n, all[k]])),
      key = hex(sha256(new TextEncoder().encode(`${epochs}:${[...contents.keys()].join()}`)));
    saves.push({ names, contents, key });
  }
  // Storage bought for other files than these (the code changed in between): buying again is for a person to decide.
  for (const [key, r] of Object.entries(records))
    if ((r.register || r.object) && !saves.some(s => s.key === key))
      throw new Error(
        'The files have changed since Walrus storage was bought for them. Nothing new is bought. Put the old code back, or remove "uploads" from launch.json to pay again',
      );
  for (const { names, contents, key } of saves) {
    const rec = (records[key] ??= {});
    let done, last;
    for (let go = 0; go < tries && !done; go++)
      try {
        done = await one({ client, direct, signer, epochs, contents, rec, save, now });
      } catch (e) {
        last = e;
        client.walrus.reset();
        if (go + 1 < tries) await new Promise(r => setTimeout(r, 1000 * 2 ** go));
      }
    if (!done) throw new Error('Walrus did not take the files yet: ' + last.message, { cause: last });
    out.push(...names.map(hash => ({ blob: done.blob, hash, until: done.until, object: done.object })));
  }
  return out;
}
