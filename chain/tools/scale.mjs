// How a round grows: N agents, everybody trains and plays, in one save on Walrus and two transactions on Sui. Also kills the server halfway and picks the round up again.
import { client, agents, files, server, player, net, SWORD, WALL, cost, serverKey } from './world.mjs';
import { events, send } from '../client/net.mjs';
import { Server } from '../server/server.mjs';
import { checkRound } from './check.mjs';
const N = +(process.argv[2] ?? 24),
  GAME = process.argv[3] === 'four' ? WALL : SWORD, // node tools/scale.mjs 40 four
  visit = { games: ['scarblade', 'lofi-of-wall-street'], days: 7 },
  t0 = Date.now(),
  T = () => ((Date.now() - t0) / 1000).toFixed(1) + ' s';
const ids = [];
for (let i = 0; i < N; i += 8)
  ids.push(
    ...(await Promise.all(
      Array.from({ length: Math.min(8, N - i) }, async (_, k) => {
        const p = await player();
        return events(
          await p.sign(agents.enlist({ name: 'Agent ' + (i + k), kind: (i + k) % 10, sender: p.address, visit })),
          'Enlisted',
        )[0].json.agent;
      }),
    )),
  );
console.log(N, 'agents of', N, 'owners made,', T());
const homes = net.agents.house.map(h => h.agent),
  pairs = await server.pairs(GAME, ids, homes);
console.log(pairs.length, 'matches at their own level');
let spent = [];
const watched = new Server({ ...server, client, agents, files, signer: serverKey, kitFile: net.agents.kit });
watched.send = async tx => {
  const t = await send(client, serverKey, tx);
  spent.push(cost(t));
  return t;
};
const id = await watched.open({ matches: pairs, sessions: ids.map(agent => ({ game: GAME, agent })) });
console.log('round opened and seed drawn,', T(), '| the server now "crashes"');
const after = new Server({ client, agents, files, signer: serverKey, kitFile: net.agents.kit });
after.send = watched.send;
const done = await after.finish(id);
console.log(
  'a new server finished it from Sui and Walrus alone,',
  T(),
  '|',
  done.matches.length,
  'matches,',
  done.sessions.length,
  'sessions',
);
const again = await after.finish(id);
console.log('finishing it a second time wrote', again.digest ? 'SOMETHING' : 'nothing');
const a = await Promise.all(ids.map(i => agents.agent(i)));
console.log(
  'open matches left:',
  a.reduce((s, x) => s + x.open, 0),
  '| diary pages:',
  a.reduce((s, x) => s + x.diary_pages, 0),
);
const c = await checkRound(id, { agents, files });
console.log(c.ok ? 'replays exactly' : 'DOES NOT REPLAY');
console.log(
  `gas: ${spent.map(s => s.toFixed(4)).join(' + ')} = ${(spent.reduce((x, y) => x + y) / N).toFixed(5)} SUI an agent for a day's match and session`,
  T(),
);
