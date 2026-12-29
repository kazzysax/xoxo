// Nobody pays twice: the launch with the connection cut at every point around the send. No key, no money, nothing leaves this machine.
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { Transaction, TransactionDataBuilder } from '@mysten/sui/transactions';
import { Agents } from '../client/agents.mjs';
import { network } from '../client/net.mjs';
import { launcher } from '../tools/launch.mjs';

const net = network('mainnet'),
  id = c => '0x' + c.repeat(64),
  DIGEST = '11111111111111111111111111111111';
let nonce = 1;
/** Real transaction bytes that use coin 0xcc…, version 5. Never signed by anyone. */
async function signed(n, { epoch } = {}) {
  const tx = new Transaction();
  tx.setSender(id('a'));
  tx.setGasPrice(1000);
  tx.setGasBudget(1_000_000 + nonce++);
  tx.setGasPayment([{ objectId: id('c'), version: '5', digest: DIGEST }]);
  if (epoch) tx.setExpiration({ Epoch: epoch });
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
  };
  const get = async ({ digest }) => {
    if (sui.down) throw new Error('network is down');
    sui.onLookup?.(digest);
    const r = sui.chain.get(digest);
    if (!r) throw Object.assign(new Error('not found'), { reason: 'notFound' });
    return r;
  };
  sui.client = {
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
      getObject: async () => ({ object: { version: sui.coin } }),
      getCurrentSystemState: async () => ({ systemState: { epoch: sui.epoch } }),
    },
  };
  return sui;
}

let clock = 1_000_000;
const dirs = [];
async function start(dir, sui, finish = () => {}) {
  const l = await launcher({
      net,
      dir,
      port: 0,
      finish,
      client: sui.client,
      now: () => clock,
      prepare: () => ({ kit: 0, games: [{ name: 'G', version: '1', code: 0, strengths: [1] }] }),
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
  if (state) (await import('node:fs')).writeFileSync(dir + '/launch.json', JSON.stringify(state));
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
    sui.onLookup = d => ++looks === 2 && sui.chain.set(d, result(1));
    assert.equal((await l.call('/resume', {})).stage, 1);
    l.stop();
  });

  await test('epoch over is certain; the same epoch is not', async () => {
    const { sui, l } = await fresh();
    sui.mode = 'cutBefore';
    await l.call('/signed', await signed(1, { epoch: 100 }));
    clock += 120_000;
    assert.match((await l.call('/resume', {})).pending.note, /could still/);
    sui.epoch = '101';
    await l.call('/resume', {});
    clock += 61_000;
    assert.match((await l.call('/resume', {})).no, /epoch 100/);
    l.stop();
  });

  await test('older than a day: not found proves nothing, stays pending', async () => {
    const { sui, l } = await fresh();
    sui.mode = 'cutBefore';
    await l.call('/signed', await signed(1));
    sui.coin = '9';
    clock += 25 * 3600_000;
    assert.match((await l.call('/resume', {})).pending.note, /more than a day/);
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

  const a = { package: id('1'), original: id('1'), network: id('2'), teamKey: id('3'), firstServerKey: id('4') };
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
} finally {
  console.error = quiet;
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
}
console.log(count, 'passed');
process.exit(0);
