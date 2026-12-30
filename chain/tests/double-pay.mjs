// Nobody pays twice: the launch with the connection cut at every point around the send. No key, no money, nothing leaves this machine.
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Transaction, TransactionDataBuilder } from '@mysten/sui/transactions';
import { Agents } from '../client/agents.mjs';
import { network } from '../client/net.mjs';
import { launcher } from '../tools/launch.mjs';
import { Files, blobIdFromInt } from '../client/files.mjs';

const net = network('mainnet'),
  id = c => '0x' + c.repeat(64),
  DIGEST = '11111111111111111111111111111111';
let nonce = 1;
/** Real transaction bytes that use coin 0xcc…, version 5. Never signed by anyone. */
async function signed(n, { epoch, kind = 'Validity', gas } = {}) {
  const tx = new Transaction();
  tx.setSender(id('a'));
  tx.setGasPrice(1000);
  tx.setGasBudget(1_000_000 + nonce++);
  tx.setGasPayment(gas ?? [{ objectId: id('c'), version: '5', digest: DIGEST }]);
  // `Validity` is what Sui gives the page's own transactions; its digest here only stands for the chain's.
  const span = { minEpoch: epoch, maxEpoch: epoch, minTimestamp: null, maxTimestamp: null, chain: DIGEST, nonce: 1 };
  if (epoch)
    tx.setExpiration(
      kind === 'Epoch' ? { Epoch: epoch } : { [kind]: kind === 'Validity' ? { ...span, allowedProposers: null } : span },
    );
  const b = await tx.build();
  return {
    n,
    bytes: Buffer.from(b).toString('base64'),
    signature: Buffer.from('sig' + nonce).toString('base64'),
    digest: TransactionDataBuilder.getDigestFromBytes(b),
  };
}
const result = (n, fail) => {
  if (fail) return { $kind: 'FailedTransaction', FailedTransaction: { status: { success: false, error: { message: fail } } } };
  const pkg = id('1'),
    t = { effects: { changedObjects: [{ objectId: pkg, outputState: 'PackageWrite' }] }, objectTypes: {}, events: [] };
  if (n === 1)
    t.objectTypes = {
      [id('2')]: pkg + '::network::Network',
      [id('3')]: pkg + '::network::TeamKey',
      [id('4')]: pkg + '::network::ServerKey',
      [id('5')]: '0x2::package::UpgradeCap',
    };
  if (n === 2) {
    t.objectTypes = { [id('6')]: pkg + '::network::ServerKey' };
    t.events = [{ eventType: pkg + '::game::GameAdded', json: { name: 'G', version: '1', game: id('7') } }];
  }
  if (n === 3) t.objectTypes = { [id('8')]: pkg + '::vault::Vault<x>' };
  return { $kind: 'Transaction', Transaction: t };
};

/** A Sui that can be cut at any point. */
function fakeSui(dir) {
  const sui = {
    chain: new Map(), // digest -> result
    sent: [],
    mode: 'ok', // ok | cutAfter | cutBefore | noWait
    down: false,
    fail: null,
    n: 1,
    coin: '5',
    epoch: '100',
    onLookup: null,
    blind: false, // getTransaction does not show what was sent
    other: true, // a moved coin was moved by another transaction
  };
  const get = async ({ digest }) => {
    if (sui.down) throw new Error('network is down');
    sui.onLookup?.(digest);
    if (digest === OTHER) return used(sui.coin);
    if (sui.blind) throw Object.assign(new Error('not found'), { reason: 'notFound' });
    const r = sui.chain.get(digest);
    if (!r) throw Object.assign(new Error('not found'), { reason: 'notFound' });
    return r;
  };
  sui.client = {
    ledgerService: history(sui, () => (sui.other ? OTHER : sui.sent.at(-1))),
    walrus: { storageCost: async () => ({ totalCost: 1n }) },
    waitForTransaction: async o => {
      if (sui.mode === 'noWait') throw new Error('cut while waiting');
      return get(o);
    },
    core: {
      executeTransaction: async ({ transaction, signatures }) => {
        const digest = TransactionDataBuilder.getDigestFromBytes(transaction),
          disk = JSON.parse(readFileSync(dir + '/launch.json'));
        assert.equal(disk.pending?.digest, digest, 'on disk before it is sent');
        assert.equal(disk.pending.signature, signatures[0]);
        if (sui.mode === 'cutBefore') throw new Error('cut before send');
        sui.sent.push(digest);
        if (!sui.chain.has(digest)) sui.chain.set(digest, result(sui.n, sui.fail));
        if (sui.mode === 'cutAfter') throw new Error('cut right after send');
        return sui.chain.get(digest);
      },
      getTransaction: get,
      getCurrentSystemState: async () => ({ systemState: { epoch: sui.epoch } }),
    },
  };
  return sui;
}

const OTHER = 'another';
/** The coin as it is now, and the other transaction that used version 5 of it. */
function history(world, by) {
  return {
    getObject: async () => ({
      response: { object: { version: BigInt(world.coin), previousTransaction: world.coin === '5' ? 'older' : by() } },
    }),
  };
}
const used = () => ({ Transaction: { effects: { changedObjects: [{ objectId: id('c'), inputVersion: '5' }] } } });

let clock = 1_000_000;
const dirs = [];
async function start(dir, sui, finish = () => {}, direct = null) {
  const l = await launcher({
      net,
      dir,
      port: 0,
      finish,
      client: sui.client,
      direct,
      now: () => clock,
      prepare: () => ({
        kit: 0,
        files: [new Uint8Array([1]), new Uint8Array([2])],
        games: [{ name: 'G', version: '1', code: 0, strengths: [1] }],
      }),
    }),
    url = `http://127.0.0.1:${l.port}`,
    pass = /window\.PASS="([^"]+)"/.exec(await (await fetch(url + '/page.js')).text())[1];
  l.call = async (path, body) =>
    (await fetch(url + path, body ? { method: 'POST', headers: { 'x-pass': pass }, body: JSON.stringify(body) } : {})).json();
  l.disk = () => JSON.parse(readFileSync(dir + '/launch.json'));
  return l;
}
async function fresh(state, finish) {
  const dir = mkdtempSync(tmpdir() + '/pay-').replaceAll('\\', '/'),
    sui = fakeSui(dir);
  dirs.push(dir);
  if (state) writeFileSync(dir + '/launch.json', JSON.stringify(state));
  return { dir, sui, l: await start(dir, sui, finish) };
}
const quiet = console.error;
console.error = () => {};
let count = 0;
async function test(name, job) {
  await job();
  console.log('ok', ++count, name);
}

try {
  await test('normal path: one send, signature kept', async () => {
    const { sui, l } = await fresh(),
      s = await signed(1),
      v = await l.call('/signed', s);
    assert.equal(v.stage, 1);
    assert.equal(v.pending, undefined);
    assert.equal(sui.sent.length, 1);
    const d = l.disk();
    assert.equal(d.digest1, s.digest);
    assert.equal(d.history[0].signature, s.signature);
    assert.match((await l.call('/signed', await signed(1))).no, /not sent/);
    assert.equal(sui.sent.length, 1);
    l.stop();
  });

  for (const mode of ['cutAfter', 'noWait'])
    await test(`${mode}: stays pending, no new signature, continues from the digest`, async () => {
      const { sui, l } = await fresh(),
        s = await signed(1);
      sui.mode = mode;
      const v = await l.call('/signed', s);
      assert.equal(v.stage, 0);
      assert.equal(v.pending.digest, s.digest);
      assert.match((await l.call('/build', { n: 1, sender: id('a') })).no, /Check again/);
      assert.match((await l.call('/signed', await signed(1))).no, /was not sent/);
      assert.equal((await l.call('/resume', {})).stage, 1);
      assert.equal(sui.sent.length, 1);
      l.stop();
    });

  await test('cut before send: waits, then sends the very same bytes on request', async () => {
    const { sui, l } = await fresh(),
      s = await signed(1);
    sui.mode = 'cutBefore';
    assert.ok((await l.call('/signed', s)).pending);
    clock += 3600_000;
    const v = await l.call('/resume', {});
    assert.match(v.pending.note, /could still go through/);
    assert.equal(sui.sent.length, 0);
    sui.mode = 'ok';
    assert.equal((await l.call('/resume', { again: true })).stage, 1);
    assert.deepEqual(sui.sent, [s.digest]);
    l.stop();
  });

  await test('restart while pending', async () => {
    const { dir, sui, l } = await fresh(),
      s = await signed(1);
    sui.mode = 'cutAfter';
    await l.call('/signed', s);
    l.stop();
    const again = await start(dir, sui);
    assert.equal((await again.call('/state')).pending.digest, s.digest);
    sui.down = true;
    assert.match((await again.call('/resume', {})).pending.note, /did not answer/);
    sui.down = false;
    sui.mode = 'ok';
    assert.equal((await again.call('/resume', {})).stage, 1);
    assert.equal(sui.sent.length, 1);
    again.stop();
  });

  await test('a transaction that failed on Sui: kept in history, a new signature is allowed', async () => {
    for (const mode of ['ok', 'cutAfter']) {
      const { sui, l } = await fresh();
      sui.fail = 'InsufficientGas';
      sui.mode = mode;
      const a = await l.call('/signed', await signed(1)),
        b = mode === 'ok' ? a : await l.call('/resume', {});
      assert.equal(b.no, 'InsufficientGas');
      assert.equal(l.disk().pending, undefined);
      assert.match(l.disk().history[0].outcome, /failed/);
      sui.fail = null;
      sui.mode = 'ok';
      assert.equal((await l.call('/signed', await signed(1))).stage, 1);
      l.stop();
    }
  });

  await test('a coin moved on: certain only after a second look a minute later', async () => {
    const { sui, l } = await fresh();
    sui.mode = 'cutBefore';
    await l.call('/signed', await signed(1));
    sui.coin = '9';
    assert.match((await l.call('/resume', {})).pending.note, /Making sure/);
    clock += 30_000;
    assert.ok((await l.call('/resume', {})).pending);
    clock += 31_000;
    assert.match((await l.call('/resume', {})).no, /never ran/);
    assert.equal(l.disk().pending, undefined);
    assert.equal(l.disk().history.length, 1);
    l.stop();
  });

  await test('the coin moved because this very transaction ran: found on the second look', async () => {
    const { sui, l } = await fresh(),
      s = await signed(1);
    sui.mode = 'cutBefore';
    await l.call('/signed', s);
    sui.coin = '6';
    let looks = 0;
    sui.onLookup = d => d === s.digest && ++looks === 2 && sui.chain.set(d, result(1));
    assert.equal((await l.call('/resume', {})).stage, 1);
    l.stop();
  });

  await test('never sent and the last epoch ends, any expiry kind: sign again after a minute, one contract', async () => {
    for (const kind of ['Validity', 'ValidDuring', 'Epoch']) {
      const { sui, l } = await fresh();
      sui.mode = 'cutBefore';
      const s = await signed(1, { epoch: 100, kind });
      assert.equal(TransactionDataBuilder.fromBytes(Buffer.from(s.bytes, 'base64')).expiration.$kind, kind);
      await l.call('/signed', s);
      clock += 120_000;
      assert.match((await l.call('/resume', {})).pending.note, /could still/);
      sui.epoch = '101';
      assert.match((await l.call('/resume', {})).pending.note, /Making sure/);
      clock += 30_000;
      assert.match((await l.call('/signed', await signed(1))).no, /was not sent/);
      clock += 31_000;
      assert.match((await l.call('/resume', {})).no, /epoch 100/);
      sui.mode = 'ok';
      assert.equal((await l.call('/signed', await signed(1))).stage, 1);
      assert.equal(sui.chain.size, 1);
      assert.equal(sui.sent.length, 1);
      l.stop();
    }
  });

  await test('paid partly from an address balance: the stand-in ref is skipped, the real coin decides', async () => {
    for (const real of [true, false]) {
      const { sui, l } = await fresh();
      sui.mode = 'cutBefore';
      const standIn = { objectId: id('d'), version: '0', digest: DIGEST },
        coin = { objectId: id('c'), version: '5', digest: DIGEST };
      await l.call('/signed', await signed(1, { epoch: 100, gas: real ? [standIn, coin] : [standIn] }));
      sui.epoch = '101';
      await l.call('/resume', {});
      clock += 61_000;
      const v = await l.call('/resume', {});
      // With no real coin or object nothing can ever show it did not run.
      if (real) assert.match(v.no, /never ran/);
      else assert.match(v.pending.note, /could still/);
      l.stop();
    }
  });

  await test('epoch over but an object cannot show it did not move: stays pending', async () => {
    const { sui, l } = await fresh();
    sui.mode = 'cutBefore';
    await l.call('/signed', await signed(1, { epoch: 100 }));
    sui.epoch = '101';
    // Only a frozen object was signed with: its version says nothing.
    sui.client.ledgerService.getObject = async () => ({
      response: { object: { version: 5n, previousTransaction: 'older', owner: { kind: 4 } } },
    });
    await l.call('/resume', {});
    clock += 61_000;
    assert.match((await l.call('/resume', {})).pending.note, /could still/);
    l.stop();
  });

  await test('ran, answer lost, not shown for 70 s while the coin reads fine: waits, one contract', async () => {
    // `later`: its last epoch ends while its digest is hidden.
    for (const later of [false, true]) {
      const { sui, l } = await fresh(),
        s = await signed(1, later ? { epoch: 100 } : {});
      sui.mode = 'cutAfter';
      sui.blind = true;
      sui.other = false;
      sui.coin = '6';
      await l.call('/signed', s);
      if (later) sui.epoch = '101';
      for (const wait of [0, 61_000, 9_000, 25 * 3600_000]) {
        clock += wait;
        const v = await l.call('/resume', {});
        assert.match(v.pending.note, /It ran on Sui/);
        assert.match((await l.call('/build', { n: 1, sender: id('a') })).no, /Check again/);
        assert.match((await l.call('/signed', await signed(1))).no, /was not sent/);
      }
      sui.blind = false;
      const v = await l.call('/resume', {});
      assert.equal(v.stage, 1);
      assert.deepEqual(sui.sent, [s.digest]);
      assert.equal(sui.chain.size, 1);
      l.stop();
    }
  });

  await test('the coin was used again after ours, or after another: the history is walked back', async () => {
    for (const ours of [true, false]) {
      const { sui, l } = await fresh(),
        s = await signed(1);
      sui.mode = 'cutBefore';
      await l.call('/signed', s);
      const at = { undefined: ['9', 'third'], 7: ['7', ours ? s.digest : OTHER] };
      sui.client.ledgerService.getObject = async ({ version }) => {
        const [v, by] = at[version];
        return { response: { object: { version: BigInt(v), previousTransaction: by } } };
      };
      const get = sui.client.core.getTransaction;
      sui.client.core.getTransaction = async o =>
        o.digest === 'third'
          ? used() && { Transaction: { effects: { changedObjects: [{ objectId: id('c'), inputVersion: '7' }] } } }
          : get(o);
      const note = (await l.call('/resume', {})).pending.note;
      assert.match(note, ours ? /It ran on Sui/ : /Making sure/);
      clock += 61_000;
      const v = await l.call('/resume', {});
      if (ours) assert.ok(v.pending);
      else assert.match(v.no, /never ran/);
      l.stop();
    }
  });

  await test('a read of the coin or its history fails: no proof, stays pending', async () => {
    for (const broken of ['coin', 'history']) {
      const { sui, l } = await fresh();
      sui.mode = 'cutBefore';
      await l.call('/signed', await signed(1, { epoch: 100 }));
      sui.coin = '9';
      sui.epoch = '101';
      if (broken === 'coin')
        sui.client.ledgerService.getObject = async () => {
          throw new Error('no');
        };
      else
        sui.onLookup = d => {
          if (d === OTHER) throw new Error('pruned');
        };
      await l.call('/resume', {});
      clock += 61_000;
      assert.match((await l.call('/resume', {})).pending.note, /could still/);
      l.stop();
    }
  });

  await test('more than a day later: another used the coin, so signing again is allowed; unproven stays', async () => {
    const { sui, l } = await fresh();
    sui.mode = 'cutBefore';
    await l.call('/signed', await signed(1));
    clock += 25 * 3600_000;
    assert.match((await l.call('/resume', {})).pending.note, /explorer/);
    sui.coin = '9';
    await l.call('/resume', {});
    clock += 61_000;
    assert.match((await l.call('/resume', {})).no, /never ran/);
    l.stop();
  });

  await test('double click: one send; a second, different signature is never sent', async () => {
    const { sui, l } = await fresh(),
      s = await signed(1),
      other = await signed(1),
      [a, b, c] = await Promise.all([l.call('/signed', s), l.call('/signed', s), l.call('/signed', other)]);
    assert.equal(sui.sent.length, 1);
    assert.equal([a, b, c].filter(x => x.no).length, 2);
    l.stop();
  });

  const a = { package: id('1'), original: id('1'), network: id('2'), teamKey: id('3'), firstServerKey: id('4'), vault: id('9'), lofiOff: true };
  const real = Agents.prototype.game;
  await test('step 2: cut, then the check and then the write fail: resumes with no new signature', async () => {
    let writes = 0,
      good = false;
    Agents.prototype.game = async () => ({ code: { hash: good ? 'h' : 'wrong' }, state: 1, strengths: [1] });
    const { sui, l } = await fresh({ stage: 2, a, saved: [{ hash: 'h' }] }, () => {
      if (++writes === 1) throw new Error('disk full');
    });
    sui.n = 2;
    sui.mode = 'cutAfter';
    await l.call('/signed', await signed(2));
    assert.match((await l.call('/resume', {})).no, /not what was sent/);
    assert.ok(l.disk().pending);
    good = true;
    assert.equal((await l.call('/resume', {})).no, 'disk full');
    assert.equal(l.disk().pending.n, 2);
    assert.equal((await l.call('/state')).stage, 2);
    assert.match((await l.call('/build', { n: 2, sender: id('a') })).no, /Check again/);
    const v = await l.call('/resume', {});
    assert.equal(v.stage, 3);
    assert.equal(sui.sent.length, 1);
    Agents.prototype.game = real;
    l.stop();
  });

  await test('step 3: cut after send, restart, continues', async () => {
    const { dir, sui, l } = await fresh({ stage: 3, a, saved: [] });
    sui.n = 3;
    sui.mode = 'cutAfter';
    assert.ok((await l.call('/signed', await signed(3))).pending);
    l.stop();
    const again = await start(dir, sui),
      v = await again.call('/resume', {});
    assert.equal(v.lofi, true);
    assert.equal(v.pending, undefined);
    assert.equal(sui.sent.length, 1);
    again.stop();
  });

  await test('the real Sui kit over a real socket, cut right after the send', async () => {
    const got = [];
    const node = http.createServer((q, r) => {
      const parts = [];
      q.on('data', c => parts.push(c)).on('end', () => {
        if (q.url.endsWith('/ExecuteTransaction')) {
          got.push(Buffer.concat(parts));
          return q.socket.destroy();
        }
        // gRPC NOT_FOUND
        r.writeHead(200, { 'content-type': 'application/grpc-web+proto', 'grpc-status': '5', 'grpc-message': 'no' });
        r.end();
      });
    });
    await new Promise(ok => node.listen(0, '127.0.0.1', ok));
    const { connect } = await import('../client/net.mjs'),
      client = connect({ ...net, sui: `http://127.0.0.1:${node.address().port}` }),
      dir = mkdtempSync(tmpdir() + '/pay-').replaceAll('\\', '/'),
      s = await signed(1);
    dirs.push(dir);
    let l = await start(dir, { client });
    assert.equal((await l.call('/signed', s)).pending.digest, s.digest);
    assert.equal(got.length, 1);
    l.stop();
    l = await start(dir, { client });
    assert.match((await l.call('/resume', {})).pending.note, /could still go through/);
    assert.ok((await l.call('/resume', { again: true })).pending);
    assert.equal(got.length, 2);
    assert.ok(got[0].equals(got[1]), 'the same bytes and signature');
    l.stop();
    node.closeAllConnections();
    node.close();
  });

  // ---- "Save them": Walrus storage is bought by the registration, and only once ----
  const BLOB = blobIdFromInt(7n),
    BLOB_TYPE = '0x2::blob::Blob';
  /** A Walrus whose registration costs WAL: `bought` counts the different registrations that ran. */
  function fakeWalrus(dir) {
    const w = {
      bought: new Set(),
      ran: new Map(), // digest -> result
      certified: false,
      broken: {}, // register: 'before' | 'after' | 'fail'; object, upload, certify, read: true
      uploads: { relay: 0, direct: 0 },
      epoch: '100',
      coin: '5',
      blind: false,
      other: true,
    };
    const tx = (kind, owner) => {
      const t = new Transaction();
      t.setSender(owner);
      t.setGasPrice(1000);
      t.setGasBudget(kind * 1_000_000 + nonce++);
      t.setGasPayment([{ objectId: id('c'), version: '5', digest: DIGEST }]);
      return t;
    };
    let owner;
    const flow = via => () => ({
      encode: async () => ({ blobId: BLOB, nonce: 'bm9uY2U=' }),
      register: o => tx(1, (owner = o.owner)),
      upload: async () => {
        if (w.broken.upload || (via === 'relay' && w.broken.relay)) throw new Error('upload cut');
        w.uploads[via]++;
      },
      certify: () => tx(2, owner),
    });
    const get = async ({ digest }) => {
      if (digest === OTHER) return used();
      const r = w.blind ? null : w.ran.get(digest);
      if (!r) throw Object.assign(new Error('not found'), { reason: 'notFound' });
      return r;
    };
    const walrus = via => ({
      writeFilesFlow: flow(via),
      systemState: async () => ({ committee: { n_shards: 1000 } }),
      storageCost: async () => ({ totalCost: 1n }),
      getBlobType: async () => BLOB_TYPE,
      getBlobObject: async () => ({ certified_epoch: w.certified ? 1 : null, storage: { end_epoch: 27 } }),
      reset: () => {},
    });
    w.direct = { walrus: walrus('direct') };
    w.client = {
      ledgerService: history(w, () => (w.other ? OTHER : [...w.bought].at(-1))),
      walrus: walrus('relay'),
      waitForTransaction: get,
      core: {
        executeTransaction: async ({ transaction }) => {
          const digest = TransactionDataBuilder.getDigestFromBytes(transaction),
            budget = Number(TransactionDataBuilder.fromBytes(transaction).gasData.budget);
          if (budget >= 2_000_000) {
            if (w.broken.certify) throw new Error('certify cut');
            w.certified = true;
            w.ran.set(digest, { $kind: 'Transaction', Transaction: {} });
          } else {
            const disk = JSON.parse(readFileSync(dir + '/launch.json'));
            assert.equal(Object.values(disk.uploads)[0].register.digest, digest, 'on disk before it is sent');
            if (w.broken.register === 'before') throw new Error('cut before send');
            const failed = w.broken.register === 'fail';
            if (!failed) w.bought.add(digest);
            const t = { effects: { changedObjects: [{ objectId: id('b'), idOperation: 'Created' }] } };
            w.ran.set(digest, failed ? result(1, 'no WAL') : { $kind: 'Transaction', Transaction: t });
            if (w.broken.register === 'after') throw new Error('cut right after send');
          }
          return w.ran.get(digest);
        },
        getTransaction: get,
        getObjects: async () => {
          if (w.broken.object) throw new Error('cut after registering');
          return { objects: [{ objectId: id('b'), type: BLOB_TYPE }] };
        },
        getCurrentSystemState: async () => ({ systemState: { epoch: w.epoch } }),
      },
    };
    return w;
  }
  const readBack = Files.prototype.get;
  let unreadable = false;
  Files.prototype.get = async () => {
    if (unreadable) throw new Error('read-back cut');
  };
  async function saving() {
    const dir = mkdtempSync(tmpdir() + '/pay-').replaceAll('\\', '/'),
      w = fakeWalrus(dir);
    dirs.push(dir);
    writeFileSync(dir + '/launch.json', JSON.stringify({ stage: 1, a }));
    const open = () => start(dir, w, undefined, w.direct);
    return { w, open, l: await open() };
  }
  /** Press "Save them" with something broken, restart, mend it, press again. */
  async function cut(name, broken, check = () => {}) {
    await test(`Save them: ${name}; restart; bought once`, async () => {
      const { w, open, l } = await saving();
      w.broken = broken;
      assert.ok((await l.call('/files', {})).no);
      l.stop();
      w.broken = {};
      const again = await open(),
        v = await again.call('/files', {});
      assert.equal(v.stage, 2, v.no);
      assert.equal(v.files, 2);
      assert.equal(w.bought.size, 1);
      check(w, again);
      again.stop();
    });
  }
  await cut('cut before the registration is sent', { register: 'before' });
  await cut('cut before the blob object is read', { object: true });
  await cut('upload fails on relay and nodes', { upload: true });
  await cut('certify fails', { certify: true });

  await test('Save them: the answer to the registration is lost: found by digest within the same click', async () => {
    const { w, l } = await saving();
    w.broken = { register: 'after' };
    assert.equal((await l.call('/files', {})).stage, 2);
    assert.equal(w.bought.size, 1);
    l.stop();
  });

  await test('Save them: the relay refuses (old tip): uploaded straight to the nodes, nothing new bought', async () => {
    const { w, l } = await saving();
    w.broken = { relay: true };
    assert.equal((await l.call('/files', {})).stage, 2);
    assert.deepEqual([w.bought.size, w.uploads.direct], [1, 1]);
    l.stop();
  });

  await test('Save them: read-back fails: result already on disk, later only reads', async () => {
    const { w, open, l } = await saving();
    unreadable = true;
    assert.equal((await l.call('/files', {})).no, 'read-back cut');
    assert.equal(l.disk().saved.length, 2);
    assert.equal(l.disk().stage, 1);
    l.stop();
    unreadable = false;
    const again = await open();
    assert.equal((await again.call('/files', {})).stage, 2);
    assert.deepEqual([w.bought.size, w.uploads.relay], [1, 1]);
    again.stop();
  });

  await test('Save them: registration failed on Sui: nothing bought, a new one is made', async () => {
    const { w, l } = await saving();
    w.broken = { register: 'fail' };
    assert.match((await l.call('/files', {})).no, /only gas was spent/);
    w.broken = {};
    assert.equal((await l.call('/files', {})).stage, 2);
    assert.equal(w.bought.size, 1);
    l.stop();
  });

  await test('Save them: unsure registration is never replaced; proven dead is', async () => {
    const { w, l } = await saving(),
      digest = () => Object.values(l.disk().uploads)[0].register.digest;
    w.broken = { register: 'before' };
    await l.call('/files', {});
    const first = digest();
    clock += 3600_000;
    await l.call('/files', {});
    assert.equal(digest(), first);
    w.coin = '9';
    await l.call('/files', {});
    assert.equal(digest(), first);
    clock += 61_000;
    w.broken = {};
    assert.equal((await l.call('/files', {})).stage, 2);
    assert.notEqual([...w.bought][0], first);
    assert.equal(w.bought.size, 1);
    l.stop();
  });

  await test('Save them: registration ran, not shown while the coin reads fine: never bought again', async () => {
    const { w, l } = await saving();
    w.broken = { register: 'after' };
    w.blind = true;
    w.other = false;
    w.coin = '6';
    assert.ok((await l.call('/files', {})).no);
    clock += 70_000;
    w.broken = {};
    assert.ok((await l.call('/files', {})).no);
    assert.equal(w.bought.size, 1);
    w.blind = false;
    assert.equal((await l.call('/files', {})).stage, 2);
    assert.equal(w.bought.size, 1);
    l.stop();
  });

  await test('Save them: the files changed after storage was bought: refused, not bought again', async () => {
    const { w, l } = await saving();
    w.broken = { upload: true };
    await l.call('/files', {});
    const state = l.disk();
    state.uploads = { other: Object.values(state.uploads)[0] };
    l.stop();
    const dir = mkdtempSync(tmpdir() + '/pay-').replaceAll('\\', '/');
    dirs.push(dir);
    writeFileSync(dir + '/launch.json', JSON.stringify(state));
    const again = await start(dir, w, undefined, w.direct);
    w.broken = {};
    assert.match((await again.call('/files', {})).no, /have changed/);
    assert.equal(w.bought.size, 1);
    again.stop();
  });

  await test('Save them: double click buys once', async () => {
    const { w, l } = await saving();
    await Promise.all([l.call('/files', {}), l.call('/files', {})]);
    assert.equal(w.bought.size, 1);
    l.stop();
  });
  Files.prototype.get = readBack;
} finally {
  console.error = quiet;
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
}
console.log(count, 'passed');
process.exit(0);
