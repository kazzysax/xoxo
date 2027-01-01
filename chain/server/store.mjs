// Where the server keeps its notes: on the disk of one machine that stays on, or in a small database when it runs on a host that starts it for
// each request, like Vercel. The notes are the same. Nothing about an agent's skills, mind or coins is in them: that is on Sui and Walrus.
//
// In the database every document is cut into small fields and only the fields that changed are written, so two requests at the same moment never
// undo each other. The server's own wallet can do one thing at a time, so whoever needs it takes a lock first. A lock runs out by itself after a crash.
import { readFileSync, writeFileSync, renameSync, existsSync, mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { dirname } from 'node:path';

const MINUTE = 60_000;
/** Too many are waiting for the server's wallet. */
export class Busy extends Error {}

export class Disk {
  shared = false;
  constructor(dir) {
    this.dir = dir;
    this.used = new Map();
    this.line = Promise.resolve();
    mkdirSync(dir, { recursive: true });
  }
  async load(names, fresh) {
    return names.map(n => {
      const p = `${this.dir}/${n}.json`;
      return existsSync(p) ? JSON.parse(readFileSync(p)) : fresh();
    });
  }
  save(name, doc) {
    const p = `${this.dir}/${name}.json`;
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p + '.new', JSON.stringify(doc));
    renameSync(p + '.new', p);
  }
  async flush() {}
  /** Writes this one document now and leaves the others waiting. */
  async write(name, doc) {
    this.save(name, doc);
  }
  /** True the first time only. Kept for five minutes, longer than a signed request is good for. */
  async once(key) {
    const now = Date.now();
    for (const [k, t] of this.used) if (t < now - 5 * MINUTE) this.used.delete(k);
    return !this.used.has(key) && !!this.used.set(key, now);
  }
  alone(job) {
    const run = this.line.then(job);
    this.line = run.catch(() => {});
    return run;
  }
}

/** Lists and tables that are written item by item, and what names an item. Everything else is one field. */
const ITEMS = { agents: x => x, open: x => x.id, list: m => m.round + ' ' + m.number },
  TABLES = ['met', 'score', 'lobby', 'came', 'sui', 'paid', 'plans'];
export function toFields(doc) {
  const f = {};
  for (const [k, v] of Object.entries(doc)) {
    if (v === undefined) continue;
    if (ITEMS[k]) for (const x of v) f[`${k}/${ITEMS[k](x)}`] = JSON.stringify(x);
    else if (TABLES.includes(k)) for (const [n, x] of Object.entries(v)) f[`${k}/${n}`] = JSON.stringify(x);
    else f[k] = JSON.stringify(v);
  }
  return f;
}
export function fromFields(f, fresh) {
  const doc = {};
  // Whatever nobody wrote yet is as in a new document.
  for (const [k, v] of Object.entries(fresh)) doc[k] = ITEMS[k] ? [] : TABLES.includes(k) ? {} : v;
  for (const [name, text] of Object.entries(f)) {
    const at = name.indexOf('/'),
      k = at < 0 ? name : name.slice(0, at),
      v = JSON.parse(text);
    if (ITEMS[k]) (doc[k] ??= []).push(v);
    else if (TABLES.includes(k)) (doc[k] ??= {})[name.slice(at + 1)] = v;
    else doc[k] = v;
  }
  doc.agents?.sort();
  doc.list?.sort((a, b) => b.at - a.at || b.number - a.number);
  return doc;
}

/** A Redis database over the web, such as the free one in Vercel's own marketplace. `ask` sends a list of commands and gives their answers. */
export const redis =
  (url, token, get = fetch) =>
  async commands => {
    const r = await get(url.replace(/\/$/, '') + '/pipeline', {
        method: 'POST',
        headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
        body: JSON.stringify(commands),
        signal: AbortSignal.timeout(15_000),
      }),
      j = await r.json().catch(() => null);
    if (!Array.isArray(j)) throw new Error('The database did not answer: ' + r.status);
    return j.map(x => {
      if (x.error) throw new Error('The database said: ' + x.error);
      return x.result;
    });
  };

/** One of these per request. */
export class Shared {
  shared = true;
  /** lease: how long a crashed request can keep the wallet. It has to be longer than the host lets one run. wait: how long to queue for it. */
  constructor(ask, { name = 'xoxo', lease = 6 * MINUTE, wait = MINUTE } = {}) {
    Object.assign(this, { ask, name, lease, wait });
    this.was = new Map(); // what each document looked like in the database
    this.now = new Map(); // what waits to be written
  }
  async load(names, fresh) {
    if (!names.length) return [];
    const all = await this.ask(names.map(n => ['HGETALL', `${this.name}:${n}`]));
    return names.map((n, i) => {
      const f = Object.fromEntries((all[i] ?? []).reduce((o, x, k, a) => (k % 2 ? o : [...o, [x, a[k + 1]]]), []));
      this.was.set(n, { ...toFields(fresh()), ...f });
      return fromFields(f, fresh());
    });
  }
  save(name, doc) {
    this.now.set(name, toFields(doc));
  }
  async write(name, doc) {
    this.save(name, doc);
    await this.flush([name]);
  }
  async flush(names = [...this.now.keys()]) {
    const out = [];
    for (const n of names) {
      const f = this.now.get(n);
      const was = this.was.get(n) ?? {},
        set = Object.entries(f).filter(([k, v]) => was[k] !== v),
        drop = Object.keys(was).filter(k => !(k in f));
      if (set.length) out.push(['HSET', `${this.name}:${n}`, ...set.flat()]);
      if (drop.length) out.push(['HDEL', `${this.name}:${n}`, ...drop]);
      this.was.set(n, f);
      this.now.delete(n);
    }
    if (out.length) await this.ask(out);
  }
  async once(key) {
    const [r] = await this.ask([['SET', `${this.name}:once:${key}`, '1', 'NX', 'PX', 5 * MINUTE]]);
    return r === 'OK';
  }
  async alone(job) {
    const key = `${this.name}:wallet`,
      mine = randomUUID(),
      end = Date.now() + this.wait;
    for (let pause = 250; ; pause = Math.min(pause * 1.5, 1500)) {
      const [r] = await this.ask([['SET', key, mine, 'NX', 'PX', this.lease]]);
      if (r === 'OK') break;
      if (Date.now() + pause > end) throw new Busy('Many agents are playing right now. Try again in a minute');
      await new Promise(ok => setTimeout(ok, pause));
    }
    try {
      return await job();
    } finally {
      // Only my own lock: if mine ran out, somebody else may hold it by now.
      await this.ask([
        ['EVAL', "if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end return 0", '1', key, mine],
      ]);
    }
  }
}
