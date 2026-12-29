// The launch page and the player's bundle in a real browser (headless Chromium), on the local copies of Sui and Walrus. The wallet is a stand-in that
// registers itself the way every Sui wallet does.
// It needs two more packages: npm install --no-save playwright-core @sparticuz/chromium
import http from 'node:http';
import { readFileSync, rmSync, existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
import spart from '@sparticuz/chromium';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { Transaction } from '@mysten/sui/transactions';
import { build } from 'esbuild';
import { network, connect } from '../client/net.mjs';
import { launcher } from '../tools/launch.mjs';
import { start, keyIn } from '../server/main.mjs';
import { localSui } from '../tools/money.mjs';
const net = network('localnet'),
  client = connect(net),
  dir = '/tmp/agents-launch-test';
if (existsSync(dir)) rmSync(dir, { recursive: true });
let bad = 0;
const ok = (what, yes, more = '') => {
  if (!yes) bad++;
  console.log(yes ? 'ok   ' : 'WRONG', what, more);
};
const you = new Ed25519Keypair(),
  her = new Ed25519Keypair();
for (let i = 0; i < 1; i++) await localSui(net, you.toSuiAddress());
let signed = [];
const browser = await chromium.launch({
  executablePath: await spart.executablePath(),
  args: [...spart.args, '--no-proxy-server'],
  headless: true,
});
const wallet = (
  await build({
    stdin: {
      resolveDir: process.cwd(),
      contents: `import { registerWallet } from '@mysten/wallet-standard'; const account = { address: window.__address, publicKey: new Uint8Array(32), chains: ['sui:mainnet'], features: ['sui:signTransaction'] };
 registerWallet({ version: '1.0.0', name: 'Stand-in wallet', icon: 'data:image/svg+xml;base64,PHN2Zy8+', chains: ['sui:mainnet'], accounts: [account], features: { 'standard:connect': { version: '1.0.0', connect: async () => ({ accounts: [account] }) }, 'standard:events': { version: '1.0.0', on: () => () => {} }, 'sui:signTransaction': { version: '2.0.0', signTransaction: async ({ transaction }) => window.__sign(await transaction.toJSON()) } } });`,
    },
    bundle: true,
    write: false,
    format: 'iife',
  })
).outputFiles[0].text;
let given;
const l = await launcher({
    net: { ...net, lofi: '0x2::sui::SUI' }, // stands in for LOFI: a coin this copy of Sui knows, with 9 decimals
    market: async () => 4700,
    dir,
    port: 0,
    finish: a => {
      given = a;
    },
  }),
  ctx = await browser.newContext(),
  page = await ctx.newPage();
page.on('pageerror', e => ok('page error: ' + e.message, false));
await page.exposeFunction('__sign', async json => {
  const tx = Transaction.from(json);
  signed.push(tx.getData().commands.map(c => (c.$kind === 'MoveCall' ? c.MoveCall.function : c.$kind)));
  return you.signTransaction(await tx.build({ client }));
});
await page.addInitScript({ content: `window.__address=${JSON.stringify(you.toSuiAddress())};${wallet}` });
await page.goto(`http://127.0.0.1:${l.port}/`);
await page.click('#connect');
await page.waitForFunction(() => document.getElementById('who').textContent.includes('SUI'));
console.log('     ', await page.textContent('#who'));
for (const [b, s] of [
  ['one', 'say1'],
  ['files', 'say2'],
  ['two', 'say3'],
]) {
  await page.waitForSelector(`#${b}:not([disabled])`, { timeout: 20000 });
  await page.click('#' + b);
  await page.waitForFunction(
    s => /Done|[a-z]/.test(document.getElementById(s).textContent) && document.getElementById(s).textContent !== 'Working…',
    s,
    { timeout: 60000 },
  );
  const t = await page.textContent('#' + s);
  ok('launch page, ' + b, t.startsWith('Done'), t);
}
ok('two signatures', signed.length === 2, signed.map(s => [...new Set(s)].join(', ')).join('  |  '));
ok('the launch opened no vault, so LOFI is off', !signed.flat().includes('open') && !given.vault && !given.coin);
console.log('     ', await page.textContent('#end'));
await page.reload();
await page.waitForFunction(() => document.getElementById('end').textContent);
ok('it remembers after a reload', true);
// ---- later, and only on purpose: LOFI goes on ----
await page.waitForSelector('#later:not([hidden])');
ok('LOFI waits behind its own box', await page.isDisabled('#lofi'));
await page.click('#connect');
await page.waitForFunction(() => document.getElementById('who').textContent.includes('SUI'));
await page.check('#sure');
await page.waitForFunction(() => document.getElementById('say4').textContent.includes('One LOFI is'));
const off = structuredClone(given);
await page.click('#lofi');
await page.waitForFunction(() => !/Working|One LOFI/.test(document.getElementById('say4').textContent), null, { timeout: 60000 });
ok(
  'one signature switches it on, with nothing else in it',
  !!given.vault && given.coin === '0x2::sui::SUI' && signed.length === 3 && signed[2].join() === 'open',
  await page.textContent('#say4'),
);
const shown = JSON.parse(await page.inputValue('#launched'));
ok(
  'the page gives the addresses for the server, and never its key',
  shown.vault === given.vault && shown.package === given.package && !/suiprivkey/.test(await page.content()),
);
given = off;
const evil = await ctx.request.post(`http://127.0.0.1:${l.port}/build`, {
  data: { n: 1, sender: you.toSuiAddress() },
  headers: { origin: 'https://evil.example' },
});
ok('another website cannot use it', evil.status() === 403);
l.stop();
// ---- the player's page, against the network that was just launched ----
const bundle = readFileSync(new URL('../browser/dist/agents.js', import.meta.url)),
  web = http.createServer((q, r) => {
    r.writeHead(200, { 'content-type': q.url === '/agents.js' ? 'text/javascript' : 'text/html' });
    r.end(q.url === '/agents.js' ? bundle : '<!doctype html><title>t</title>');
  });
await new Promise(f => web.listen(0, '127.0.0.1', f));
const origin = 'http://127.0.0.1:' + web.address().port;
const s = await start({
    net: { ...net, agents: given },
    signer: keyIn(dir),
    dir,
    port: 0,
    every: 0,
    origins: [origin],
    log: console.log,
  }),
  p2 = await ctx.newPage();
p2.on('pageerror', e => ok('page error: ' + e.message, false));
await p2.exposeFunction('__bytes', async b => (await her.signTransaction(Uint8Array.from(Buffer.from(b, 'base64')))).signature);
await p2.goto(origin);
const out = await p2.evaluate(
  async ({ server, sui, address }) => {
    const { open } = await import('/agents.js'),
      w = {
        address,
        sign: async () => {
          throw new Error('should have been a gift');
        },
        signBytes: b => window.__bytes(btoa(String.fromCharCode(...b))),
      },
      me = await open({ server, sui, wallet: w, keep: localStorage }),
      game = me.net.agents.games['scarblade@1.0.0'],
      a = await me.create({ name: 'Yuki', kind: 5 }),
      monk = me.net.agents.house.find(h => h.name === 'The Monk').agent,
      r = await me.play(a.agent, game, monk);
    let beats = 0,
      last;
    const v = await me.watch(r.round, 0, st => {
      beats++;
      last = st;
    });
    const four = await me.play(a.agent, me.net.agents.games['lofi-of-wall-street@2.0.0']),
      v4 = await me.watch(four.round, 0);
    const t = await me.train(a.agent, game, { lesson: { when: 'near', move: 'DODGE' } }),
      d = await me.diary(a.agent);
    return {
      scores: v.scores,
      same: v.same && v4.same,
      four: v4.scores,
      beats,
      taught: t.sessions[0].taught,
      pages: d.pages.map(p => p.words),
    };
  },
  { server: 'http://127.0.0.1:' + s.port, sui: net.sui, address: her.toSuiAddress() },
);
ok(
  'in the browser: made an agent with an empty wallet, played, and replayed both games the same',
  out.same && out.beats > 3 && out.four.length === 4,
  JSON.stringify(out),
);
s.stop();
web.close();
await browser.close();
console.log(bad ? bad + ' WRONG' : 'Everything works.');
process.exit(bad ? 1 : 0);
