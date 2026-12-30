// How boosters count in the new versions: a set of two skills that work together against the same marks thrown anywhere. No network needed.
//   node tests/strategy.mjs            NET=localnet node tests/strategy.mjs chain   also lists them on the local Sui and plays a round there
import { readFileSync } from 'node:fs';
import * as kit from '../kit/play.mjs';
import { plan } from '../kit/boosts.mjs';
import { tierOwn, COMBOS } from '../kit/sword/combos.mjs';
let bad = 0;
const check = (ok, words) => {
    console.log((ok ? 'ok   ' : 'BAD  ') + words);
    if (!ok) bad++;
  },
  open = f => kit.openGame(readFileSync(new URL('../games/' + f, import.meta.url), 'utf8')).game;
const gen = [30, 30, 30, 30, 30];
/** How often he finishes ahead, in per cent. His rivals have `gap` more marks in every skill and no boosters. */
function rate(G, gap, boost, N) {
  const n = G.manifest.seats,
    S = G.manifest.skills.length,
    all = m => Array(S).fill(m),
    own = m => (S === 7 ? tierOwn(m) : 0);
  let w = 0,
    c = 0;
  for (let g = 0; g < N; g++) {
    const at = g % n,
      seats = Array.from({ length: n }, (_, i) => {
        const kind = i === at ? g % 10 : (g + 1 + (Math.trunc(g / 10) + i) * 3) % 10,
          marks = i === at ? 20 : 20 + gap;
        return {
          kind,
          mind: kit.newborn(G, kind),
          marks: all(marks),
          boost: i === at ? boost(kind) : all(0),
          unlocks: own(marks),
          gen,
        };
      }),
      { scores } = kit.match(G, seats, kit.seedFrom('strategy', g));
    scores.forEach((v, i) => {
      if (i === at) return;
      w += scores[at] > v ? 1 : scores[at] === v ? 0.5 : 0;
      c++;
    });
  }
  return (100 * w) / c;
}
const put = (S, list) => list.reduce((b, [k, m]) => ((b[k] += m), b), Array(S).fill(0));
{
  const N = 1500,
    now = open('scarblade.js'),
    G = open('next/scarblade.js'),
    set = k =>
      put(
        7,
        COMBOS[k][1].skills.map(s => [s, 15]),
      ),
    one = () => put(7, [[0, 30]]),
    whale = () => [30, 30, 30, 10, 0, 0, 0],
    row = (G, f) => [0, 10, 20].map(gap => rate(G, gap, f, N)),
    words = r => r.map((v, i) => `${v.toFixed(0)}% against +${i * 10}`).join(', '),
    plain = row(G, () => put(7, [])),
    s = row(G, set),
    o = row(G, one),
    w = row(G, whale);
  check(
    plain.join() === row(now, () => put(7, [])).join(),
    'Scarblade without boosters plays exactly as before: ' + words(plain),
  );
  check(s[1] > 52, '30 booster marks in a set beat a rival 10 marks better: ' + words(s) + '. Before: ' + words(row(now, set)));
  check(o[1] < s[1] - 8, 'the same 30 on one skill do not: ' + words(o));
  check(w[1] < s[1], '100 marks thrown anywhere do less than 30 in a set: ' + words(w) + '. Before: ' + words(row(now, whale)));
  check(s[2] < 50, 'a rival 20 marks better still wins more often than not');
  const me = { kind: 7, mind: kit.newborn(G, 7), marks: Array(7).fill(20), boost: Array(7).fill(0), unlocks: 3, gen },
    p = plan(G, me);
  check(
    p.tried.length === 2 && p.best.win > p.without,
    `a Monk tries ${p.tried.length} sets by himself and picks ${p.best.skills.map(k => G.manifest.skills[k]).join(' and ')}`,
  );
}
{
  const N = 400,
    now = open('wall-street.js'),
    G = open('next/wall-street.js'),
    set = () =>
      put(3, [
        [1, 15],
        [2, 15],
      ]);
  const a = rate(G, 10, set, N),
    b = rate(now, 10, set, N),
    c = rate(G, 10, () => put(3, [[1, 30]]), N);
  check(
    rate(G, 10, () => [0, 0, 0], N) === rate(now, 10, () => [0, 0, 0], N),
    'Lofi of Wall Street without boosters plays exactly as before',
  );
  check(
    a > b + 3 && a > c + 3,
    `there a set gives ${a.toFixed(0)}% against rivals 10 marks better, ${b.toFixed(0)}% before, and ${c.toFixed(0)}% with all 30 on one skill`,
  );
}
if (process.argv[2] === 'chain') {
  const { network, connect, send } = await import('../client/net.mjs'),
    { Agents } = await import('../client/agents.mjs'),
    { Files } = await import('../client/files.mjs'),
    { Ed25519Keypair } = await import('@mysten/sui/keypairs/ed25519'),
    { next, save, list, launched } = await import('../tools/new-version.mjs'),
    { Server } = await import('../server/server.mjs');
  const net = network('localnet'),
    client = connect(net),
    key = k => Ed25519Keypair.fromSecretKey(net.throwaway[k]),
    team = key('team'),
    files = new Files({ client, signer: key('server'), readers: net.readers, epochs: 30 }),
    games = next(),
    saved = await save(files, games),
    put = async () => send(client, team, await list(client, net, games, saved, team.toSuiAddress())),
    t = await put();
  net.agents = launched(net.agents, games, t);
  check(
    !!net.agents.games['scarblade@1.1.0'] && !net.agents.games['scarblade@1.0.0'],
    'one signature lists and reviews both new versions',
  );
  check(
    await put().then(
      () => false,
      e => /already listed|another builder/.test(e.said ?? e.message),
    ),
    'signing it again is refused by Sui',
  );
  const agents = new Agents(client, net),
    server = new Server({ client, agents, files, signer: key('server'), kitFile: net.agents.kit }),
    house = net.agents.house.map(h => h.agent);
  for (const [name, n] of [
    ['scarblade@1.1.0', 2],
    ['lofi-of-wall-street@2.1.0', 4],
  ]) {
    const game = net.agents.games[name],
      who = [];
    for (const h of house) if (who.length < n && (await agents.progress(h, name.split('@')[0]))) who.push(h);
    const done = await server.round({ matches: [{ game, chosen: true, agents: who }], sessions: [] });
    check(done.matches?.length === 1, name + ': agents already on Sui play a match in the new version');
  }
}
process.exit(bad ? 1 : 0);
