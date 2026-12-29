// Stands in for the database in our tests: the few commands server/store.mjs uses, with real expiry, in this process.
export async function fakeRedis() {
  const data = new Map(),
    ends = new Map(),
    live = k => {
      if (ends.has(k) && ends.get(k) <= Date.now()) (data.delete(k), ends.delete(k));
      return data.get(k);
    },
    hash = k => live(k) ?? (data.set(k, new Map()), data.get(k)),
    run = {
      HGETALL: k => [...(live(k) ?? new Map())].flat(),
      HSET: (k, ...f) => {
        for (let i = 0; i < f.length; i += 2) hash(k).set(f[i], String(f[i + 1]));
        return f.length / 2;
      },
      HDEL: (k, ...f) => f.filter(x => hash(k).delete(x)).length,
      SET: (k, v, nx, px, ms) => {
        if (nx !== 'NX' || px !== 'PX') throw new Error('not a command we use');
        if (live(k) !== undefined) return null;
        data.set(k, v);
        ends.set(k, Date.now() + Number(ms));
        return 'OK';
      },
      EVAL: (_, n, k, v) => (live(k) === v ? (data.delete(k), 1) : 0),
      INCRBY: (k, n) => (data.set(k, (Number(live(k)) || 0) + Number(n)), data.get(k)),
      EXPIRE: () => 1,
    },
    ask = async commands => {
      await new Promise(ok => setTimeout(ok, 5)); // a short trip, so that others can come in between
      ask.sent += commands.length;
      return commands.map(([c, ...x]) => structuredClone(run[c](...x)));
    };
  return Object.assign(ask, { sent: 0, data });
}
