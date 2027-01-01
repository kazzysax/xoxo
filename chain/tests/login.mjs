// Logging in, in a real browser (headless Chromium), on the local copies of Sui and Walrus: Google through Privy, which is
// the only way in for players, and a Sui wallet, which only a test can ask for.
// The wallet, Google's page and Privy are stand-ins that run here. Nothing leaves this computer.
// What this can't prove: that the real Privy accepts the site's real values. The first real login shows that.
// It needs two more packages: npm install --no-save playwright-core @sparticuz/chromium
import http from 'node:http';
import { readFileSync, rmSync, existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
import spart from '@sparticuz/chromium';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { Transaction } from '@mysten/sui/transactions';
import { blake2b } from '@noble/hashes/blake2.js';
import { build } from 'esbuild';
import { network, connect } from '../client/net.mjs';
import { start } from '../server/main.mjs';
import { configProblem } from '../client/login.mjs';

const net = network('localnet'),
  client = connect(net),
  dir = '/tmp/agents-login-test';
if (existsSync(dir)) rmSync(dir, { recursive: true });
let bad = 0;
const ok = (what, yes, more = '') => {
  if (!yes) bad++;
  console.log(yes ? 'ok   ' : 'WRONG', what, more);
};

// ---- the site: a page, the two bundles and login.json ----
const read = f => readFileSync(new URL('../browser/' + f, import.meta.url)),
  bundle = read('dist/agents.js'),
  google = read('dist/google.js');
let config = {};
const web = http.createServer((q, r) => {
  const u = q.url.split('?')[0],
    [type, body] =
      u === '/agents.js'
        ? ['text/javascript', bundle]
        : u === '/login.json'
          ? ['application/json', JSON.stringify(config)]
          : u === '/google.js'
            ? ['text/javascript', google]
            : ['text/html', '<!doctype html><title>t</title><button id="go">Log in</button><p id="said"></p>'];
  r.writeHead(200, { 'content-type': type });
  r.end(body);
});
await new Promise(f => web.listen(0, '127.0.0.1', f));
const origin = 'http://127.0.0.1:' + web.address().port,
  service = await start({
    net,
    signer: Ed25519Keypair.fromSecretKey(net.throwaway.server),
    dir,
    port: 0,
    every: 0,
    origins: [origin],
    log: () => {},
  }),
  base = { network: 'mainnet', server: 'http://127.0.0.1:' + service.port, sui: net.sui };

// ---- the stand-in wallet: it registers a second after the page, as slow ones do ----
const wallet = (
  await build({
    stdin: {
      resolveDir: process.cwd(),
      contents: `import { registerWallet } from '@mysten/wallet-standard';
 const make = (address, chains = ['sui:mainnet']) => ({ address, publicKey: new Uint8Array(32), chains, features: ['sui:signTransaction'] });
 let known = localStorage.getItem('stand-in') === 'yes', hear = [], accounts = [make(window.__address)];
 window.__switch = a => { accounts = a ? [make(a)] : []; hear.forEach(f => f({ accounts })); };
 window.__chains = c => { accounts = [make(window.__address, c)]; };
 const features = { 'standard:connect': { version: '1.0.0', connect: async ({ silent } = {}) => {
     if (window.__no) throw new Error('User rejected the request');
     if (!silent) { known = true; localStorage.setItem('stand-in', 'yes'); }
     return { accounts: known ? accounts : [] }; } },
   'standard:events': { version: '1.0.0', on: (e, f) => { hear.push(f); return () => { hear = hear.filter(x => x !== f); }; } },
   'sui:signTransaction': { version: '2.0.0', signTransaction: async ({ transaction }) => window.__sign(await transaction.toJSON(), !!window.__meddle) } };
 setTimeout(() => {
   registerWallet({ version: '1.0.0', name: 'Stand-in wallet', icon: 'data:image/svg+xml;base64,PHN2Zy8+', chains: ['sui:mainnet'], accounts: [], features });
   registerWallet({ version: '1.0.0', name: 'Other network', icon: 'data:image/svg+xml;base64,PHN2Zy8+', chains: ['sui:devnet'], accounts: [], features });
 }, 1000);`,
    },
    bundle: true,
    write: false,
    format: 'iife',
  })
).outputFiles[0].text;

const browser = await chromium.launch({
  executablePath: await spart.executablePath(),
  args: [...spart.args, '--no-proxy-server'],
  headless: true,
});
const you = new Ed25519Keypair(),
  other = new Ed25519Keypair();
let signatures = 0;
async function visitor({ withWallet = true } = {}) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  page.on('pageerror', e => ok('page error: ' + e.message, false));
  if (withWallet) {
    await page.exposeFunction('__sign', async (json, meddle) => {
      signatures++;
      const tx = Transaction.from(json);
      if (meddle) tx.setGasBudget(1_000_000);
      return you.signTransaction(await tx.build({ client }));
    });
    await page.addInitScript({
      content: `if (window === top) { window.__address=${JSON.stringify(you.toSuiAddress())};${wallet} }`,
    });
  }
  return { ctx, page };
}
/** Opens the page the way the real one will: everything ready first, then connect straight from the click. */
const openPage = async (page, testWallets = false, at = origin + '/') => {
  await page.goto(at);
  await page.evaluate(async testWallets => {
    const { Login } = await import('/agents.js');
    window.login = await Login.open(testWallets ? { testWallets } : {});
    window.told = 0;
    login.on(() => window.told++);
    window.brief = m =>
      m && {
        address: m.address,
        way: m.way,
        isNew: m.isNew,
        agents: m.agents.map(a => ({
          name: a.name,
          agent: a.agent,
          canPlay: a.canPlay,
          daysLeft: a.daysLeft,
          endsSoon: a.endsSoon,
        })),
      };
    document.getElementById('go').onclick = () => {
      window.result = login.connect(window.way).then(brief, e => ({ code: e.code, says: e.message }));
    };
  }, testWallets);
};
const press = async (page, way) => {
  await page.evaluate(w => (window.way = w), way);
  await page.click('#go');
};
const result = page => page.evaluate(() => window.result);

// ---- (a) a Sui wallet with nothing in it, switched on in code by this test ----
console.log('\nThe test wallet, empty');
config = base;
{
  const { ctx, page } = await visitor();
  await openPage(page, true);
  const before = await page.evaluate(() => login.ways());
  await page.waitForFunction(() => login.ways().length > 1);
  const ways = await page.evaluate(() => login.ways());
  ok(
    'a wallet that arrives late joins the list, one for another network does not',
    before.length === 1 && ways.length === 2 && ways[1].name === 'Stand-in wallet',
  );
  ok('Google is listed as not ready, with the reason', !ways[0].ready && /switched on/.test(ways[0].why), ways[0].why);
  await page.evaluate(() => (window.__no = true));
  await press(page, 'wallet:Stand-in wallet');
  ok('said no in the wallet', (await result(page)).code === 'refused', (await result(page)).says);
  await page.evaluate(() => ((window.__no = false), __chains(['sui:devnet'])));
  await press(page, 'wallet:Stand-in wallet');
  ok('wallet on another network', (await result(page)).code === 'network', (await result(page)).says);
  await page.evaluate(() => __chains(['sui:mainnet']));
  await press(page, 'wallet:Stand-in wallet');
  const first = await result(page);
  ok('connected, and the page knows he has no agent yet', first.address === you.toSuiAddress() && first.isNew);
  const meddled = await page.evaluate(async () => {
    window.__meddle = true;
    const r = await login.me.player.create({ name: 'Never', kind: 1 }).catch(e => ({ code: e.code, says: e.message }));
    window.__meddle = false;
    return r;
  });
  ok('a wallet that changes the gift transaction is stopped', meddled.code === 'changed', meddled.says);
  signatures = 0;
  const made = await page.evaluate(async () => {
    const a = await login.me.player.create({ name: 'Yuki', kind: 5 });
    const { FIRST_SIGNATURE } = await import('/agents.js');
    return { a, me: brief(await login.refresh()), days: FIRST_SIGNATURE.days };
  });
  ok(
    'made an agent by gift, one signature',
    signatures === 1 && !made.me.isNew && made.me.agents[0].agent === made.a.agent && made.me.agents[0].canPlay,
  );
  ok(
    'his visit runs 7 days, as the page tells him before he presses',
    made.me.agents[0].daysLeft === 6 && !made.me.agents[0].endsSoon && made.days === 7,
    made.me.agents[0].daysLeft + ' whole days left',
  );
  const alone = await (await fetch(`${base.server}/agent?id=${made.a.agent}`)).json();
  ok('and he plays on his own only once his owner says so', alone.away?.on === false, JSON.stringify(alone.away));
  const { balance } = await client.core.getBalance({ owner: you.toSuiAddress() });
  ok('his wallet is still empty', balance.balance === '0');
  await openPage(page, true);
  const back = await page.evaluate(async () => brief(await login.resume()));
  ok(
    'after a reload he is still in, with the same agent, and nothing to press',
    back?.agents[0]?.agent === made.a.agent && back.agents[0].canPlay && signatures === 1,
  );
  await openPage(page);
  const real = await page.evaluate(async () => ({
    ways: login.ways().map(w => w.id),
    back: await login.resume(),
    pressed: await login.connect('wallet:Stand-in wallet').catch(e => e.code),
  }));
  ok(
    'the real page offers Google only, with a wallet in the browser and an old wallet login kept',
    real.ways.join() === 'google' && real.back === null && real.pressed === 'setup',
    JSON.stringify(real),
  );
  await openPage(page, true);
  await page.evaluate(() => login.resume());
  const played = await page.evaluate(async () => {
    const { player, agents } = login.me,
      games = login.net.agents.games,
      out = [];
    for (const g of ['scarblade@1.0.0', 'lofi-of-wall-street@2.0.0']) {
      const r = await player.play(agents[0].agent, games[g]);
      out.push({ g, same: (await player.watch(r.round, 0)).same });
    }
    return out;
  });
  ok(
    'the same agent played both games, with no more signatures',
    played.every(p => p.same) && signatures === 1,
    JSON.stringify(played),
  );
  await page.evaluate(a => __switch(a), other.toSuiAddress());
  await page.waitForFunction(a => login.me?.address === a, other.toSuiAddress());
  ok('he switched account in the wallet: the page follows', await page.evaluate(() => login.me.isNew && told > 0));
  await page.evaluate(() => __switch(null));
  ok('he took the permission away: logged out', await page.evaluate(() => login.me === null));
  await page.evaluate(a => __switch(a), you.toSuiAddress());
  await press(page, 'wallet:Stand-in wallet');
  ok('back in, his agent is there', (await result(page)).agents[0]?.agent === made.a.agent);
  await page.evaluate(() => login.signOut());
  const left = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('xoxo')));
  await openPage(page, true);
  ok(
    'signed out: a reload does not log him in, and no key is left behind',
    (await page.evaluate(() => login.resume({ wait: 1500 }))) === null && !left.length,
    left.join(),
  );
  await ctx.close();
}

// ---- (b) Google, with a stand-in for Google and Privy ----
// The stand-in answers the same calls as Privy, holds a real wallet key the way Privy does, and signs only when its own frame has approved
// exactly that request. So Sui itself checks the signature, and the agent made here is a real one on the local copy.
console.log('\nGoogle, with a stand-in for Google and Privy');
const appId = 'cmstandin0000000000000000',
  clientId = 'client-StandIn1',
  jwt = life =>
    [
      { alg: 'ES256', typ: 'JWT' },
      { iss: 'privy.io', aud: appId, sub: 'did:privy:1', sid: 's', iat: 1, exp: Math.floor((Date.now() + life) / 1000) },
    ]
      .map(x => Buffer.from(JSON.stringify(x)).toString('base64url'))
      .join('.') + '.x';
const P = {
  mode: 'yes',
  key: new Ed25519Keypair(),
  hasWallet: false,
  made: 0,
  signed: 0,
  life: 3600_000,
  out: false,
  asked: new Set(),
  meddle: null,
};
const frame = `<!doctype html><script>
 addEventListener('message', e => { if (e.source !== parent) return; const m = JSON.parse(e.data);
   const say = data => parent.postMessage({ id: m.id, event: m.event, data }, e.origin);
   if (m.event === 'privy:iframe:ready') say({});
   if (m.event === 'privy:user-signer:sign') say({ signature: m.data.accessToken ? m.data.message : '' }); });
</script>`;
const privy = http.createServer(async (q, r) => {
  const chunks = [];
  for await (const c of q) chunks.push(c);
  const u = new URL(q.url, 'http://x'),
    body = chunks.length ? JSON.parse(Buffer.concat(chunks)) : {},
    head = {
      'access-control-allow-origin': q.headers.origin ?? '*',
      'access-control-allow-credentials': 'true',
      'access-control-allow-headers': q.headers['access-control-request-headers'] ?? '*',
      'access-control-allow-methods': 'GET, POST, PATCH',
    },
    say = (x, status = 200) => {
      r.writeHead(status, { ...head, 'content-type': 'application/json' });
      r.end(JSON.stringify(x));
    },
    page = html => {
      r.writeHead(200, { 'content-type': 'text/html' });
      r.end(html);
    },
    publicKey = () => Buffer.from(P.key.getPublicKey().toRawBytes()).toString('hex'),
    w = () => ({
      id: 'wallet-1',
      address: P.key.toSuiAddress(),
      chain_type: 'sui',
      public_key: publicKey(),
      policy_ids: [],
      additional_signers: [],
      owner_id: 'o',
      created_at: 1,
    }),
    user = () => ({
      id: 'did:privy:1',
      created_at: 1,
      linked_accounts: [
        { type: 'google_oauth', subject: '42', email: 'player@example.com', name: 'P' },
        ...(P.hasWallet
          ? [{ ...w(), type: 'wallet', wallet_client_type: 'privy', connector_type: 'embedded', public_key: undefined }]
          : []),
      ],
      mfa_methods: [],
      has_accepted_terms: true,
      is_guest: false,
    }),
    login = () => ({
      user: user(),
      token: jwt(P.life),
      privy_access_token: jwt(P.life),
      refresh_token: 'refresh',
      identity_token: null,
      session_update_action: 'set',
      is_new_user: !P.hasWallet,
    });
  if (q.method === 'OPTIONS') {
    r.writeHead(204, head);
    return r.end();
  }
  const path = u.pathname.replace(/^\/api/, '');
  P.asked.add(q.method + ' ' + path);
  if (path.endsWith('/embedded-wallets')) return page(frame);
  if (path === '/google') {
    const back = new URL(P.redirect);
    if (P.mode === 'deny') back.searchParams.set('privy_oauth_error', 'access_denied');
    else {
      back.searchParams.set('privy_oauth_code', 'code-1');
    }
    back.searchParams.set('privy_oauth_state', P.mode === 'forged' ? 'somebody-elses' : P.state);
    back.searchParams.set('privy_oauth_provider', 'google');
    r.writeHead(302, { location: String(back) });
    return r.end();
  }
  if (path.startsWith('/v1/apps/'))
    return say({ id: appId, name: 'XOXO', embedded_wallet_config: { mode: 'user-controlled-server-wallets-only' } });
  if (path === '/v1/analytics_events') return say({});
  if (path === '/v1/oauth/init') {
    if (P.mode === 'origin') return say({ error: 'Origin not allowed', code: 'invalid_origin' }, 403);
    P.redirect = body.redirect_to;
    P.state = body.state_code;
    P.provider = body.provider;
    return say({ url: `http://127.0.0.1:${privy.address().port}/google` });
  }
  if (path === '/v1/oauth/authenticate')
    return body.authorization_code === 'code-1' && body.code_verifier ? say(login()) : say({ error: 'no' }, 400);
  if (path === '/v1/sessions')
    return P.out ? say({ error: 'Session expired', code: 'missing_or_invalid_token' }, 401) : say(login());
  if (path === '/v1/sessions/logout') return say({});
  if (!q.headers.authorization || P.out) return say({ error: 'Unauthorized', code: 'missing_or_invalid_token' }, 401);
  if (path === '/v1/wallets' && q.method === 'POST') {
    P.hasWallet = true;
    P.made++;
    P.idempotent = q.headers['privy-idempotency-key'];
    return say(w());
  }
  if (path === '/v1/wallets/wallet-1') return say(w());
  if (path === '/v1/wallets/wallet-1/raw_sign') {
    const approved = Buffer.from(q.headers['privy-authorization-signature'] ?? '', 'base64').toString();
    if (!approved.includes(body.params.bytes) || !approved.includes('/raw_sign'))
      return say({ error: 'No approval for this' }, 401);
    P.signed++;
    const bytes = Buffer.from(body.params.bytes, 'base64'),
      hash = blake2b(P.meddle ? P.meddle(bytes) : bytes, { dkLen: 32 }),
      signature = Buffer.from(await P.key.sign(hash)).toString('hex');
    return say({ method: 'raw_sign', data: { signature: '0x' + signature, encoding: 'hex' } });
  }
  say({ error: 'The stand-in does not know ' + path }, 404);
});
await new Promise(f => privy.listen(0, '127.0.0.1', f));
config = { ...base, privyAppId: appId, privyClientId: clientId, privy: 'http://127.0.0.1:' + privy.address().port };
{
  const { ctx, page } = await visitor({ withWallet: false }),
    /** Presses Google, follows the trip, and finishes the login on the page he comes back to. */
    trip = async () => {
      const home = page.waitForURL(/privy_oauth/, { timeout: 15000 });
      await press(page, 'google');
      await home;
      const at = page.url();
      await openPage(page, false, at);
      return page.evaluate(() => login.resume().then(brief, e => ({ code: e.code, says: e.message })));
    };
  await openPage(page);
  ok('Google is ready', await page.evaluate(() => login.ways()[0].ready), await page.evaluate(() => login.ways()[0].why ?? ''));
  P.mode = 'origin';
  await press(page, 'google');
  ok('the site is not on the list in Privy', (await result(page)).code === 'setup', (await result(page)).says);
  P.mode = 'deny';
  let r = await trip();
  ok('said no to Google', r.code === 'refused', r.says);
  P.mode = 'forged';
  r = await trip();
  ok('a login somebody else started is turned away', r.code === 'again', r.says);
  P.mode = 'yes';
  const address = P.key.toSuiAddress();
  r = await trip();
  ok(
    'he comes back from Google, and a wallet is made for him',
    r?.address === address && r.isNew && P.made === 1,
    r?.says ?? address.slice(0, 12),
  );
  ok(
    'Google was asked for, and he came back to the same page',
    P.provider === 'google' && P.redirect === origin + '/',
    P.redirect,
  );
  ok('nothing of the login is left in the address bar', !page.url().includes('privy'), page.url());
  const made = await page.evaluate(async () => {
    const a = await login.me.player.create({ name: 'Goro', kind: 2 });
    return { a, me: brief(await login.refresh()) };
  });
  ok(
    'he made an agent with an empty wallet and one signature, on Sui',
    P.signed === 1 && made.me.agents[0].agent === made.a.agent && made.me.agents[0].canPlay,
  );
  const owner = await client.core
    .getObject({ objectId: made.a.passport ?? made.me.agents[0].passport ?? made.a.agent })
    .catch(() => null);
  if (made.a.passport) ok("the agent's passport is in the Google wallet", JSON.stringify(owner).includes(address));
  const played = await page.evaluate(async () => {
    const { player, agents } = login.me,
      out = [];
    for (const g of ['scarblade@1.0.0', 'lofi-of-wall-street@2.0.0']) {
      const r = await player.play(agents[0].agent, login.net.agents.games[g]);
      out.push((await player.watch(r.round, 0)).same);
    }
    return out;
  });
  ok('he played both games, and the page replayed both the same', played.join() === 'true,true' && P.signed === 1);
  await openPage(page);
  r = await page.evaluate(async () => brief(await login.resume()));
  ok('after a reload he is still in, with the same wallet and agent', r?.agents[0]?.agent === made.a.agent && P.made === 1);
  P.meddle = b => Buffer.from([...b.slice(0, -1), b.at(-1) ^ 1]);
  const bad1 = await page.evaluate(() =>
    login.me.player.create({ name: 'Never', kind: 1 }).then(
      () => 'sent',
      e => e.message,
    ),
  );
  ok('a signature over anything else is thrown away before it is sent', bad1 !== 'sent', bad1);
  P.meddle = null;
  P.out = true;
  const old = await page.evaluate(() =>
    login.me.player.create({ name: 'Late', kind: 1 }).then(
      () => ({}),
      e => ({ code: e.code, says: e.message }),
    ),
  );
  ok('a login that ran out is told in words', old.code === 'again', old.says ?? '');
  P.out = false;
  await openPage(page);
  r = await trip();
  ok('one press brings him back to the same agent', r?.agents?.[0]?.agent === made.a.agent && P.made === 1, r?.says);
  await page.evaluate(() => login.signOut());
  const left = await page.evaluate(() => Object.keys(localStorage));
  await openPage(page);
  ok('signed out: a reload does not log him in', (await page.evaluate(() => login.resume())) === null, left.join());
  console.log('      The stand-in was asked:', [...P.asked].join(', '));
  await ctx.close();
}
// ---- the site before the launch: no server yet ----
P.hasWallet = false;
P.key = new Ed25519Keypair();
config = { ...config, server: '', sui: undefined };
{
  const { ctx, page } = await visitor({ withWallet: false });
  await openPage(page);
  const home = page.waitForURL(/privy_oauth/, { timeout: 15000 });
  await press(page, 'google');
  await home;
  await openPage(page, false, page.url());
  const r = await page.evaluate(async () => {
    const m = await login.resume();
    return { ...brief(m), live: login.live, player: m.player };
  });
  ok(
    'before the launch: he logs in and gets his wallet, and agents wait',
    r.address === P.key.toSuiAddress() && r.live === false && r.player === null && r.isNew && !r.agents.length,
  );
  await openPage(page);
  ok(
    'and after a reload he is still in',
    (await page.evaluate(async () => (await login.resume())?.address)) === P.key.toSuiAddress(),
  );
  await ctx.close();
}
privy.closeAllConnections();
privy.close();
{
  const { ctx, page } = await visitor({ withWallet: false });
  await openPage(page);
  const w = await page.evaluate(() => login.ways()[0]);
  ok('Privy is not answering', !w.ready && /answering/.test(w.why), w.why);
  await ctx.close();
}

// ---- (c) mistakes in login.json ----
console.log('\nMistakes in login.json');
for (const [what, c, want] of [
  ['nothing filled in', {}, /switched on/],
  ['only the client ID', { privyClientId: clientId }, /App ID is missing/],
  ['an App ID that is no App ID', { privyAppId: 'My App' }, /App ID in login.json is not right/],
  ["Privy's app secret", { privyAppId: appId, privyClientId: 'x'.repeat(80) }, /app secret/],
  ['a Google client secret', { privyAppId: 'GOCSPX-x' }, /client secret/],
  ['wallets asked for in the file', { testWallets: true }, /switched on/],
  ['a wallet key', { note: 'suiprivkey1x' }, /secret wallet key/],
]) {
  config = { ...base, ...c };
  const { ctx, page } = await visitor();
  await openPage(page);
  const w = await page.evaluate(() => login.ways());
  await press(page, 'google');
  const r = await result(page);
  ok(what, !w[0].ready && want.test(w[0].why) && r.code === 'setup' && w.length === 1, w[0].why);
  await ctx.close();
}
ok('the login.json in this folder is clean', configProblem(JSON.parse(read('login.json'))) === null);

service.stop();
web.close();
await browser.close();
console.log(bad ? '\n' + bad + ' WRONG' : '\nEverything works.');
process.exit(bad ? 1 : 0);
