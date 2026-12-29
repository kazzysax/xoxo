// For a game's builder. Puts a finished game file on Walrus and adds it to the network. Free, and nobody's permission is needed.
// Until the team has read and scored it, it is on the list and playable, but it changes no general skill and takes no LOFI.
//   node tools/add-game.mjs yourgame.js yourgame.rules.json     (your key is read from GAME_KEY, or a new one is made and shown to you)
// Run the design's own self-check first: node check.mjs yourgame.js
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { network, connect, send, events } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import { Files } from '../client/files.mjs';
import { shapeProblems } from '../kit/plug.mjs';
import * as kit from '../kit/play.mjs';

export async function addGame({ client, agents, files, signer, source, own, kinds = kit.KINDS.length }) {
  const G = kit.openGame(source).game,
    bad = shapeProblems(G, Buffer.byteLength(source));
  if (bad.length) throw new Error('This game is missing: ' + bad.join(', '));
  const m = G.manifest,
    enc = new TextEncoder(),
    saved = await files.put([
      enc.encode(source),
      enc.encode(JSON.stringify({ v: 1, what: 'stage', game: m.id, stage: m.stage, needs: 'show(state)' })),
      ...Array.from({ length: kinds }, (_, k) => new Uint8Array(kit.newborn(G, k))),
    ]);
  const tx = agents.tx(),
    game = agents.addGame(tx, {
      name: m.id,
      version: m.version,
      seats: m.seats,
      skills: Array.from(m.skills),
      code: saved[0],
      stage: saved[1],
      newborns: saved.slice(2),
      own,
    });
  agents.call(tx, 'game::list', [game]);
  const t = await send(client, signer, tx);
  return { id: events(t, 'GameAdded')[0].json.game, name: `${m.id}@${m.version}`, tx: t };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [code, rules] = process.argv.slice(2);
  if (!rules) {
    console.log('node tools/add-game.mjs yourgame.js yourgame.rules.json');
    process.exit(1);
  }
  const net = network(),
    client = connect(net),
    signer = process.env.GAME_KEY ? Ed25519Keypair.fromSecretKey(process.env.GAME_KEY) : new Ed25519Keypair();
  if (!process.env.GAME_KEY) {
    console.log(
      `A key was made for you. Send it a little SUI and WAL, then run this again with it:\n  address ${signer.toSuiAddress()}\n  GAME_KEY=${signer.getSecretKey()}`,
    );
    process.exit(0);
  }
  const g = await addGame({
    client,
    agents: new Agents(client, net),
    files: new Files({ client, signer, readers: net.readers, epochs: net.epochs ?? 30 }),
    signer,
    source: readFileSync(code, 'utf8'),
    own: JSON.parse(readFileSync(rules)),
  });
  console.log(`${g.name} is on the network: ${g.id}\nIt's waiting for review. Until then it changes no general skill.`);
}
