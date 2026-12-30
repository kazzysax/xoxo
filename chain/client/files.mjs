// Everything an agent remembers lives here: Walrus, and nowhere else.
// A file is named on Sui by two things: the Walrus blob it sits in, and the sha-256 of its bytes. The hash decides.
// Many small files travel together in one Walrus "quilt", each under its own hash, so a round of a hundred agents is one write.
import { sha256 } from '@noble/hashes/sha2.js';

export const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
export const unhex = s => Uint8Array.from(s.match(/../g) ?? [], x => parseInt(x, 16));
export const hashOf = bytes => hex(sha256(bytes));
/** A Walrus blob id as Sui holds it (a whole number) and as Walrus's web addresses write it. */
export const blobIdFromInt = n => {
  let s = '';
  for (let i = 0, v = BigInt(n); i < 32; i++, v >>= 8n) s += String.fromCharCode(Number(v & 255n));
  return btoa(s).replace(/=+$/, '').replaceAll('+', '-').replaceAll('/', '_');
};
export const blobIdToInt = id =>
  Array.from(atob(id.replaceAll('-', '+').replaceAll('_', '/')), c => BigInt(c.charCodeAt(0))).reduceRight(
    (n, b) => (n << 8n) | b,
    0n,
  );
export const json = value => new TextEncoder().encode(JSON.stringify(value));
export const unjson = bytes => JSON.parse(new TextDecoder().decode(bytes));

/** Why a file could not be read, in words a player can be shown. */
export class FileGone extends Error {
  constructor(state, file, detail) {
    super(
      {
        expired: 'This file ran out of its paid time on Walrus and was not renewed.',
        missing: 'Walrus has no file under this name right now.',
        changed: 'The bytes that came back are not the ones written on Sui, so they were refused.',
        unreachable: 'Walrus did not answer. The file may be fine. Try again in a moment.',
      }[state] + (detail ? ' (' + detail + ')' : ''),
    );
    this.state = state;
    this.file = file;
  }
}

/** The first answer that is not null, or null when every one of them is. */
function firstGood(list) {
  return new Promise(done => {
    let left = list.length;
    if (!left) return done(null);
    for (const p of list)
      p.then(
        v => (v ? done(v) : --left || done(null)),
        () => --left || done(null),
      );
  });
}

/** A small store of files in the browser's IndexedDB, newest kept. Returns null where there is none (a server, a private window). */
export function browserDisk({ name = 'xoxo-files', most = 400 } = {}) {
  if (typeof indexedDB === 'undefined') return null;
  let open = null;
  const db = () =>
    (open ??= new Promise((ok, no) => {
      const r = indexedDB.open(name, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('f');
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
    }).catch(e => ((open = null), Promise.reject(e))));
  const run = async (mode, f) => {
    const store = (await db()).transaction('f', mode).objectStore('f');
    return new Promise((ok, no) => {
      const q = f(store);
      q.onsuccess = () => ok(q.result);
      q.onerror = () => no(q.error);
    });
  };
  let wrote = 0;
  return {
    get: async key => (await run('readonly', s => s.get(key)))?.bytes ?? null,
    async put(key, bytes) {
      await run('readwrite', s => s.put({ bytes, at: Date.now() }, key));
      if (++wrote % 50 === 0) await this.prune();
    },
    async prune() {
      const keys = await run('readonly', s => s.getAllKeys());
      if (keys.length <= most) return;
      const all = await run('readonly', s => s.getAll());
      const old = keys.map((k, i) => [k, all[i].at]).sort((a, b) => a[1] - b[1]).slice(0, keys.length - most);
      for (const [k] of old) await run('readwrite', s => s.delete(k));
    },
    clear: () => run('readwrite', s => s.clear()),
  };
}

export class Files {
  /**
   * walrus: a Sui client extended with @mysten/walrus. signer: only needed to write.
   * readers: web addresses of Walrus aggregators, tried first because they are quick. No reader has to be trusted: the hash is always checked.
   * epochs: how long to pay for. Two weeks each on the main network, 53 at most.
   */
  constructor({
    client,
    signer = null,
    readers = [],
    epochs = 30,
    keep = 500,
    fetcher = (...a) => fetch(...a),
    timeout = 15000,
    disk,
  }) {
    Object.assign(this, { client, signer, readers, epochs, keep, fetcher, timeout });
    this.near = new Map();
    this.flying = new Map();
    /** Files are named by their own hash, so a copy kept in this browser can never be out of date. null where there is no IndexedDB. */
    this.disk = disk === undefined ? browserDisk() : disk;
  }

  /** Saves files and gives back what Sui needs: { blob, hash, until }, in the same order. Same bytes, same entry. More files than fit in one save go in several. */
  async put(list) {
    const out = [],
      most = await this.most();
    for (let i = 0; i < list.length; i += most) out.push(...(await this.#save(list.slice(i, i + most))));
    return out;
  }
  /** How many files fit in one save. It follows from the network's shards: 665 on the real networks. */
  async most() {
    return (this.fits ??= await this.client.walrus.systemState().then(s => {
      const n = Number(s.committee.n_shards);
      return n - Math.floor((n - 1) / 3) - 2;
    }));
  }
  async #save(list) {
    const files = list.map(b => (b instanceof Uint8Array ? b : json(b))),
      names = files.map(hashOf),
      one = new Map(names.map((n, i) => [n, files[i]]));
    const { WalrusFile } = await import('@mysten/walrus'); // only a writer needs it
    let made, last;
    for (let go = 0; go < 8; go++) {
      try {
        made = await this.client.walrus.writeFiles({
          files: [...one].map(([identifier, contents]) => WalrusFile.from({ contents, identifier })),
          epochs: this.epochs,
          deletable: false,
          signer: this.signer,
        });
        break;
      } catch (e) {
        last = e;
        this.client.walrus.reset();
        await new Promise(r => setTimeout(r, Math.min(500 * 2 ** go, 15_000)));
      }
    } // Walrus turns saves away for a moment when its epoch changes
    if (!made) throw new Error('Walrus did not take the files: ' + last?.message, { cause: last });
    const { blobId, blobObject } = made[0],
      until = Number(blobObject.storage.end_epoch);
    for (const [n, b] of one) this.#remember(blobId, n, b);
    this.lastBlobObject = blobObject.id;
    return names.map(hash => ({ blob: blobIdToInt(blobId).toString(), hash, until, object: blobObject.id }));
  }

  /** Gives the bytes, or throws a FileGone that says why. The same file asked for twice at once is fetched once. */
  get(file) {
    const key = blobIdFromInt(BigInt(file.blob)) + '/' + file.hash;
    if (this.near.has(key)) return Promise.resolve(this.near.get(key));
    if (!this.flying.has(key)) this.flying.set(key, this.#fetch(file, key).finally(() => this.flying.delete(key)));
    return this.flying.get(key);
  }
  /** Fetches files ahead of time, a few at once, so a replay opens from memory. Never throws: a file that fails is simply fetched again when it is needed. */
  async warm(files, { width = 4, onProgress } = {}) {
    const list = [...new Map(files.filter(Boolean).map(f => [f.blob + '/' + f.hash, f])).values()];
    let done = 0, at = 0;
    const one = async () => {
      while (at < list.length) {
        const f = list[at++];
        await this.get(f).catch(() => {});
        onProgress?.(++done, list.length);
      }
    };
    await Promise.all(Array.from({ length: Math.min(width, list.length) }, one));
    return list.length;
  }
  async #fetch(file, key) {
    const id = key.split('/')[0];
    const stored = await this.disk?.get(key).catch(() => null);
    if (stored && hashOf(stored) === file.hash) return this.#remember(id, file.hash, stored, false);
    let state = 'unreachable',
      detail = '';
    const good = b => {
      if (hashOf(b) === file.hash) return true;
      state = 'changed';
      return false;
    };
    // Every reader is asked at once and the first good answer wins, so one slow aggregator never holds up a fast one.
    const hit = await firstGood(
      this.readers.map(async r => {
        try {
          const a = await this.fetcher(`${r}/v1/blobs/by-quilt-id/${id}/${file.hash}`, {
            signal: AbortSignal.timeout(this.timeout),
          });
          if (a.ok) {
            const b = new Uint8Array(await a.arrayBuffer());
            if (good(b)) return b;
          } else if (a.status === 404 && state === 'unreachable') state = 'missing';
        } catch (e) {
          detail = e.message;
        }
        return null;
      }),
    );
    if (hit) return this.#remember(id, file.hash, hit);
    if (this.client?.walrus) {
      try {
        // straight from the storage nodes, with nobody in between
        const blob = await this.client.walrus.getBlob({ blobId: id }),
          [f] = await blob.files({ identifiers: [file.hash] });
        if (f) {
          const b = await f.bytes();
          if (good(b)) return this.#remember(id, file.hash, b);
        } else if (state === 'unreachable') state = 'missing';
      } catch (e) {
        detail = e.message;
        if (/not (found|certified|registered)|does not exist|NotFound/i.test(e.message + e.name) && state === 'unreachable')
          state = 'missing';
      }
    }
    if (state === 'missing' && file.until && (await this.epoch().catch(() => 0)) >= file.until) state = 'expired';
    throw new FileGone(state, file, state === 'unreachable' ? detail : '');
  }
  async getJson(file) {
    return unjson(await this.get(file));
  }

  /** Walrus's own day count. Only a client with Walrus on it can ask, so a reader without one gets it from the server's answer. */
  async epoch() {
    return Number((await this.client.walrus.stakingState()).epoch);
  }

  /** 'fine', 'renew soon' (under a quarter of the usual time left) or 'expired', with the days left in Walrus epochs. */
  async health(file) {
    const left = file.until - (await this.epoch());
    return { left, state: left <= 0 ? 'expired' : left <= Math.max(1, this.epochs / 4) ? 'renew soon' : 'fine' };
  }

  /** Every save an address owns on Walrus, with the epoch it began and the one it ends. */
  async owned(owner) {
    const type = await this.client.walrus.getBlobType(),
      out = [];
    let cursor;
    do {
      const p = await this.client.listOwnedObjects({ owner, type, cursor });
      for (const o of p.objects) {
        const b = await this.client.walrus.getBlobObject(o.objectId);
        out.push({
          object: o.objectId,
          blob: b.blob_id.toString(),
          from: Number(b.storage.start_epoch),
          end: Number(b.storage.end_epoch),
          whole: b.certified_epoch != null,
        });
      }
      cursor = p.hasNextPage ? p.cursor : null;
    } while (cursor);
    return out;
  }

  /** Pays for more time. Works only while the file still exists. Gives the new end. */
  async renew(objectId, more) {
    const { digest } = await this.client.walrus.executeExtendBlobTransaction({
      blobObjectId: objectId,
      epochs: more,
      signer: this.signer,
    });
    await this.client.waitForTransaction({ digest });
    this.client.walrus.reset();
    return Number((await this.client.walrus.getBlobObject(objectId)).storage.end_epoch);
  }

  #remember(id, hash, b, save = true) {
    this.near.set(id + '/' + hash, b);
    if (save) this.disk?.put(id + '/' + hash, b).catch(() => {});
    if (this.near.size > this.keep) this.near.delete(this.near.keys().next().value);
    return b;
  }
}
