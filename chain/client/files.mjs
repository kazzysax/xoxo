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

/** How many earlier pages a diary page names, `before` and `back` together, so that a reader can fetch them at once. */
export const BACK = 10;
/** A file named by a page: one without a blob sits in the same save as that page. */
export const besides = (page, f) => (f.blob ? f : { ...page, hash: f.hash });
/** What a new page writes as `back`: the pages before `page`, his newest one until now, which sits in `file`. Only a hint, `before` is the link. */
export const backOf = (page, file) =>
  (page ? [page.before, ...(page.back ?? [])] : [])
    .filter(Boolean)
    .slice(0, BACK - 1)
    .map(f => besides(file, f));
/** Does `work` for every item, at most `most` at a time. Answers in the same order. */
export async function pool(list, work, most = 8) {
  const out = [];
  let next = 0;
  const one = async () => {
    while (next < list.length) {
      const i = next++;
      out[i] = await work(list[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(most, list.length) }, one));
  return out;
}
/** A browser's own lasting store for files, or null where there is none. Files never change, so nothing in it gets old. */
export function browserCache(name = 'walrus-files') {
  if (typeof caches === 'undefined') return null;
  const at = key => 'https://walrus.files/' + key,
    open = () => caches.open(name);
  return {
    get: async key => {
      const a = await (await open()).match(at(key));
      return a && new Uint8Array(await a.arrayBuffer());
    },
    set: async (key, bytes) => (await open()).put(at(key), new Response(bytes)),
  };
}
/** The bytes of an answer, given up as soon as there are too many. */
async function upTo(a, most) {
  const parts = [];
  let size = 0;
  for await (const c of a.body) {
    if ((size += c.length) > most) throw new Error('too big');
    parts.push(c);
  }
  const all = new Uint8Array(size);
  parts.reduce((at, c) => (all.set(c, at), at + c.length), 0);
  return all;
}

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

export class Files {
  /**
   * walrus: a Sui client extended with @mysten/walrus. signer: only needed to write.
   * readers: web addresses of Walrus aggregators, tried first because they are quick. No reader has to be trusted: the hash is always checked.
   * server: a game server whose /file door is asked before them. hedge: after how many ms without an answer the next one is asked too.
   * cache: { get(key), set(key, bytes) }, both async, for files that outlive this page. Its bytes are checked like any other's.
   * epochs: how long to pay for. Two weeks each on the main network, 53 at most.
   */
  constructor({
    client,
    signer = null,
    readers = [],
    server = null,
    cache = null,
    hedge = 400,
    epochs = 30,
    keep = 500,
    fetcher = (...a) => fetch(...a),
    timeout = 15000,
  }) {
    Object.assign(this, { client, signer, readers, server, cache, hedge, epochs, keep, fetcher, timeout });
    this.near = new Map();
    this.flying = new Map();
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
    let quilt, made, last, step;
    for (let go = 0; go < 8; go++) {
      try {
        quilt ??= (
          await this.client.walrus.encodeQuilt({ blobs: [...one].map(([identifier, contents]) => ({ identifier, contents })) })
        ).quilt;
        // writeFiles would also write the word "quilt" on Sui beside every save, for about 0.002 SUI. No reader needs it: the first byte says so.
        made = await this.client.walrus.writeBlob({
          blob: quilt,
          epochs: this.epochs,
          deletable: false,
          signer: this.signer,
          // Storage that is already paid for is used on the next try, and not bought again.
          onStep: s => void (step = s),
          ...(step && go < 5 ? { resume: step } : {}),
        });
        break;
      } catch (e) {
        last = e;
        this.client.walrus.reset();
        await new Promise(r => setTimeout(r, Math.min(500 * 2 ** go, 15_000)));
      }
    } // Walrus turns saves away for a moment when its epoch changes
    if (!made) throw new Error('Walrus did not take the files: ' + last?.message, { cause: last });
    const { blobId, blobObject } = made,
      until = Number(blobObject.storage.end_epoch);
    for (const [n, b] of one) this.#remember(blobId, n, b);
    this.lastBlobObject = blobObject.id;
    return names.map(hash => ({ blob: blobIdToInt(blobId).toString(), hash, until, object: blobObject.id }));
  }

  /** Gives the bytes, or throws a FileGone that says why. Everybody who wants the same file at the same moment shares one reading. */
  async get(file) {
    const id = blobIdFromInt(BigInt(file.blob)),
      key = id + '/' + file.hash;
    if (this.near.has(key)) return this.near.get(key);
    try {
      return await this.#shared(key, () => this.#read(file, id, key));
    } catch (e) {
      if (e.state === 'missing' && file.until && (await this.epoch().catch(() => 0)) >= file.until)
        throw new FileGone('expired', file, '');
      throw e;
    }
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
  /** For the game server's /file door: only from memory or the readers, never more than `most` bytes, and strangers' files are not kept. */
  async door(id, hash, most) {
    const key = id + '/' + hash;
    return (
      this.near.get(key) ??
      this.#shared('door ' + key, async () => {
        const why = { state: 'unreachable', detail: '' },
          b = await this.#ask(id, hash, why, most);
        if (b) return b;
        throw new FileGone(why.state, { blob: blobIdToInt(id).toString(), hash }, why.detail);
      })
    );
  }
  #shared(key, read) {
    if (!this.flying.has(key))
      this.flying.set(
        key,
        read().finally(() => this.flying.delete(key)),
      );
    return this.flying.get(key);
  }
  async #read(file, id, key) {
    const kept = await this.cache?.get(key).catch(() => null);
    if (kept && hashOf(kept) === file.hash) return this.#remember(id, file.hash, kept);
    const why = { state: 'unreachable', detail: '' };
    let b = await this.#ask(id, file.hash, why);
    if (!b && this.client?.walrus) {
      try {
        // straight from the storage nodes, with nobody in between
        const blob = await this.client.walrus.getBlob({ blobId: id }),
          [f] = await blob.files({ identifiers: [file.hash] });
        if (f) {
          b = await f.bytes();
          if (hashOf(b) !== file.hash) {
            why.state = 'changed';
            b = null;
          }
        } else if (why.state === 'unreachable') why.state = 'missing';
      } catch (e) {
        why.detail = e.message;
        if (/not (found|certified|registered)|does not exist|NotFound/i.test(e.message + e.name) && why.state === 'unreachable')
          why.state = 'missing';
      }
    }
    if (!b) throw new FileGone(why.state, file, why.state === 'unreachable' ? why.detail : '');
    this.cache?.set(key, b).catch(() => {});
    return this.#remember(id, file.hash, b);
  }
  /** The first good answer, or null. The next reader starts when the one before fails, or is slow. `why` collects what went wrong. */
  #ask(id, hash, why, most) {
    const asks = this.readers.map(r => () => this.#one(`${r}/v1/blobs/by-quilt-id/${id}/${hash}`, hash, why, most));
    if (this.server) asks.unshift(() => this.#server(id, hash));
    return new Promise(done => {
      let next = 0,
        open = 0,
        over = false,
        timer;
      const go = () => {
        clearTimeout(timer);
        if (over) return;
        if (next === asks.length) return open || done(null);
        open++;
        const ask = asks[next++];
        if (next < asks.length) timer = setTimeout(go, this.hedge);
        ask().then(b => {
          open--;
          if (!b) return go();
          over = true;
          clearTimeout(timer);
          done(b);
        });
      };
      go();
    });
  }
  async #one(url, hash, why, most) {
    try {
      const a = await this.fetcher(url, { signal: AbortSignal.timeout(this.timeout) });
      if (a.ok) {
        const b = most ? await upTo(a, most) : new Uint8Array(await a.arrayBuffer());
        if (hashOf(b) === hash) return b;
        why.state = 'changed';
      } else if (a.status === 404 && why.state === 'unreachable') why.state = 'missing';
    } catch (e) {
      why.detail = e.message;
    }
    return null;
  }
  /** The game server is only a shortcut: what it can't give says nothing about the file. One without this door is asked once. */
  async #server(id, hash) {
    try {
      const a = await this.fetcher(`${this.server}/file/${id}/${hash}`, { signal: AbortSignal.timeout(this.timeout) });
      if (a.ok) {
        const b = new Uint8Array(await a.arrayBuffer());
        if (hashOf(b) === hash) return b;
        this.server = null;
      } else if (a.status === 404 && !(await a.json().catch(() => null))?.state) this.server = null;
    } catch {}
    return null;
  }

  /**
   * A diary from its newest page back, page by page. What a page calls `before` decides; its `back` only says what to start reading early.
   * most: how many pages the caller wants. Throws what `get` throws.
   */
  async *diary(file, most = Infinity) {
    const asked = new Set();
    for (let f = file, n = 1; f && f.blob !== '0' && n <= most; n++) {
      const page = await this.getJson(f);
      for (const b of (page.back ?? []).slice(0, Math.min(BACK, Math.max(0, most - n - 1))))
        if (b?.hash && !asked.has(b.hash)) {
          asked.add(b.hash);
          this.get(besides(f, b)).catch(() => {});
        }
      yield page;
      f = page.before && besides(f, page.before);
    }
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

  #remember(id, hash, b) {
    this.near.set(id + '/' + hash, b);
    if (this.near.size > this.keep) this.near.delete(this.near.keys().next().value);
    return b;
  }
}
