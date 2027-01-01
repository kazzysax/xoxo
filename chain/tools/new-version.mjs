// Puts the new versions of both games, in games/fair/, on the network. The contract stays as it is.
//   node tools/new-version.mjs      on the machine that made the launch, then open the address it prints in the browser with the launch wallet.
// 1. This machine saves the game file and its review on Walrus, paid by the game server's own wallet (data/<network>/server.key,
//    or the folder in DATA when the launch was made from another copy).
// 2. The launch wallet signs once: it lists the new versions and reviews them with the same strengths. Signing twice can't list or charge
//    it twice, because Sui refuses a version that is already there.
// 3. It prints the new LAUNCHED value for the game server. Until that is changed, everybody goes on playing the old version.
import http from 'node:http';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { TransactionDataBuilder } from '@mysten/sui/transactions';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { network, connect, events, Transaction } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { Files } from '../client/files.mjs';
import { LISTING } from '../games/listing.mjs';
import * as kit from '../kit/play.mjs';

const NEXT = [
  ['scarblade', 'scarblade@1.1.0'],
  ['wall-street', 'lofi-of-wall-street@2.0.0'],
];
/** Each new version beside the old one's address. Nothing may differ but the file and the version. */
export const next = () =>
  NEXT.map(([file, old]) => {
    const source = readFileSync(new URL(`../games/fair/${file}.js`, import.meta.url), 'utf8'),
      m = kit.openGame(source).game.manifest,
      was = LISTING.find(g => g.name === old.split('@')[0]);
    if (m.id !== was.name) throw new Error(file + ' is not ' + was.name);
    return { ...was, version: m.version, source, seats: m.seats, skills: Array.from(m.skills), old };
  });
export function save(files, games) {
  const enc = new TextEncoder();
  return files.put(
    games.flatMap(g => [
      enc.encode(g.source),
      enc.encode(
        JSON.stringify({
          v: 1,
          what: 'review',
          game: g.name,
          version: g.version,
          strengths: g.strengths,
          order: 'Precision, Reaction, Nerve, Learning, Discipline',
          how: `the same as version ${g.old.split('@')[1]}: only how much training counts has changed`,
        }),
      ),
    ]),
  );
}
/** One signature by the launch wallet. The 3D scene and the newborn minds are the ones already on Walrus. */
export async function list(client, net, games, saved, sender) {
  const A = new Agents(client, net),
    tx = new Transaction();
  tx.setSender(sender);
  for (const [i, g] of games.entries()) {
    const was = await A.game(net.agents.games[g.old]),
      game = A.addGame(tx, { ...g, code: saved[i * 2], stage: was.stage, newborns: was.newborns });
    A.review(tx, game, {
      tested: g.strengths,
      strengths: g.strengths,
      report: saved[i * 2 + 1],
      note: 'Training decides and strategy settles the close ones. Nothing else has changed',
    });
    A.call(tx, 'game::list', [game]);
  }
  return tx;
}
export const launched = (a, games, t) => {
  const made = Object.fromEntries(events(t, 'GameAdded').map(e => [`${e.json.name}@${e.json.version}`, e.json.game]));
  return {
    ...a,
    games: { ...Object.fromEntries(Object.entries(a.games).filter(([k]) => !games.some(g => g.old === k))), ...made },
  };
};

const PAGE = `<!doctype html><meta charset=utf-8><title>New game version</title><style>body{font:16px/1.5 system-ui;max-width:640px;margin:40px auto;padding:0 16px}textarea{width:100%;height:9em}</style>
<h1>New game version</h1><p>One signature with the wallet that made the launch. It lists Scarblade 1.2.0 and Lofi of Wall Street 2.1.0. It costs a little SUI for storage. No LOFI or other coin leaves your wallet, and nothing here asks for a secret key.</p>
<p><select id=w></select> <button id=go>Connect and sign</button></p><p id=say></p><textarea id=out hidden readonly></textarea><script type=module src=/page.js></script>`;
const SCRIPT = `import { getWallets, StandardConnect } from '@mysten/wallet-standard';
const $ = id => document.getElementById(id), SIGN = 'sui:signTransaction';
const list = () => getWallets().get().filter(w => w.features[SIGN] && w.features[StandardConnect]);
const names = () => $('w').replaceChildren(...list().map((w, i) => new Option(w.name, i)));
getWallets().on('register', names); names();
const ask = async (p, b) => { const j = await (await fetch(p, { method: 'POST', headers: { 'x-pass': PASS }, body: JSON.stringify(b) })).json(); if (j.no) throw new Error(j.no); return j; };
$('go').onclick = async () => { $('go').disabled = true; $('say').textContent = 'Working…'; try {
  const w = list()[$('w').value]; if (!w) throw new Error('No Sui wallet found in this browser');
  const account = (await w.features[StandardConnect].connect()).accounts[0], { json } = await ask('/build', { sender: account.address });
  const { bytes, signature } = await w.features[SIGN].signTransaction({ transaction: { toJSON: async () => json }, account, chain: 'sui:mainnet' });
  const { launched } = await ask('/signed', { bytes, signature });
  $('say').textContent = 'It is on Sui. Put this in the game server\\'s LAUNCHED value on Vercel, then redeploy it:'; $('out').value = launched; $('out').hidden = false;
} catch (e) { $('say').textContent = e.message; $('go').disabled = false; } };`;

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const net = network(),
    from = process.env.SERVER ?? 'https://xoxo-server.vercel.app';
  net.agents ??= (await (await fetch(from + '/network')).json()).agents;
  const dir = process.env.DATA ?? fileURLToPath(new URL(`../data/${net.name}`, import.meta.url)),
    client = connect(net),
    games = next(),
    kept = dir + '/next.json';
  if (!existsSync(dir + '/server.key')) throw new Error(`Run this where the launch was made: ${dir}/server.key is missing`);
  const signer = Ed25519Keypair.fromSecretKey(readFileSync(dir + '/server.key', 'utf8').trim()),
    files = new Files({ client, signer, readers: net.readers, epochs: net.epochs ?? 30 });
  mkdirSync(dir, { recursive: true });
  if (!existsSync(kept)) writeFileSync(kept, JSON.stringify(await save(files, games)));
  const saved = JSON.parse(readFileSync(kept)),
    fresh = new Files({ client, readers: net.readers });
  for (const f of saved) await fresh.get(f);
  const pass = randomUUID(),
    page = await build({
      stdin: { contents: SCRIPT, resolveDir: fileURLToPath(new URL('.', import.meta.url)) },
      bundle: true,
      format: 'esm',
      write: false,
    });
  // The digest is on disk before anything is sent, so a cut connection never loses the new address: start this again and it reads it from Sui.
  const sent = dir + '/next-sent.txt',
    finish = async digest => {
      const r = await client.waitForTransaction({ digest, include: { effects: true, events: true }, timeout: 60_000 });
      if (r.FailedTransaction) throw new Error(r.FailedTransaction.status.error?.message);
      const out = JSON.stringify(launched(net.agents, games, r.Transaction));
      writeFileSync(dir + '/launched-next.json', out);
      return out;
    };
  if (existsSync(sent)) {
    const out = await finish(readFileSync(sent, 'utf8')).catch(() => null);
    if (out) {
      console.log(`It is already on Sui. The game server's new LAUNCHED value is in ${dir}/launched-next.json`);
      process.exit(0);
    }
  }
  const run = {
    '/build': async ({ sender }) => {
      const tx = await list(client, net, games, saved, sender);
      await tx.build({ client });
      return { json: await tx.toJSON({ client }) };
    },
    '/signed': async ({ bytes, signature }) => {
      const transaction = Uint8Array.from(Buffer.from(bytes, 'base64')),
        digest = TransactionDataBuilder.getDigestFromBytes(transaction);
      writeFileSync(sent, digest);
      const r = await client.core.executeTransaction({ transaction, signatures: [signature] });
      if (r.FailedTransaction) throw new Error(r.FailedTransaction.status.error?.message);
      return { launched: await finish(digest) };
    },
  };
  const web = http.createServer(async (q, r) => {
    const own = `127.0.0.1:${web.address().port}`,
      say = (code, type, body) => (r.writeHead(code, { 'content-type': type }), r.end(body));
    if (q.headers.host !== own || (q.method === 'POST' && q.headers['x-pass'] !== pass)) return say(403, 'text/plain', 'No');
    if (q.url === '/') return say(200, 'text/html', PAGE);
    if (q.url === '/page.js')
      return say(200, 'text/javascript', `const PASS=${JSON.stringify(pass)};${page.outputFiles[0].text}`);
    try {
      const parts = [];
      for await (const c of q) parts.push(c);
      say(200, 'application/json', JSON.stringify(await run[q.url](JSON.parse(Buffer.concat(parts)))));
    } catch (e) {
      say(200, 'application/json', JSON.stringify({ no: e.message }));
    }
  });
  web.listen(4173, '127.0.0.1', () => console.log('Open http://127.0.0.1:4173 in the browser that has the launch wallet.'));
}
