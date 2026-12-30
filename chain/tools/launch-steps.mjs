// The two things the team signs at launch, and the files that must be on Walrus in between.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { Transaction, events } from '../client/net.mjs';
import { Agents } from '../client/agents.mjs';
import * as kit from '../kit/play.mjs';
import { LISTING } from '../games/listing.mjs';

const here = fileURLToPath(new URL('../', import.meta.url));
/** The compiled contract, as `sui move build` makes it. A copy is kept in move/bytecode.json so a launch needs no Sui tools. */
export const compile = sui =>
  JSON.parse(
    execFileSync(
      sui,
      ['move', 'build', '--path', here + 'move', '--dump-bytecode-as-base64', '--no-tree-shaking', '--silence-warnings'],
      { stdio: ['ignore', 'pipe', 'ignore'], env: { ...process.env } },
    ),
  );
export const bytecode = () => JSON.parse(readFileSync(here + 'move/bytecode.json'));

/** Signature 1: puts the contract on Sui. `gift` sends the game server's own new wallet some SUI, and WAL to pay Walrus with. */
export function publish(code, sender, gift = null) {
  const tx = new Transaction();
  tx.setSender(sender);
  if (gift) tx.transferObjects([tx.splitCoins(tx.gas, [gift.amount])[0]], gift.to);
  if (gift?.wal) tx.transferObjects([tx.coin({ type: gift.walType, balance: gift.wal })], gift.to);
  const [cap] = tx.publish({ modules: code.modules, dependencies: code.dependencies });
  tx.transferObjects([cap], sender);
  return tx;
}
/** Reads the new addresses out of signature 1's result. */
export function addresses(t) {
  const T = Object.entries(t.objectTypes ?? {}),
    pkg = t.effects.changedObjects.find(o => o.outputState === 'PackageWrite').objectId,
    find = n => T.find(([, y]) => y.startsWith(pkg + '::') && y.endsWith('::' + n))?.[0];
  return {
    package: pkg,
    original: pkg,
    network: find('network::Network'),
    teamKey: find('network::TeamKey'),
    firstServerKey: find('network::ServerKey'),
    upgradeKey: T.find(([, y]) => y.endsWith('::package::UpgradeCap'))?.[0],
  };
}

/** The kit exactly as it runs, in one text, so its fingerprint covers every line that can change a match. */
export const kitText = () => {
  const list = [
    'play.mjs',
    'brain.mjs',
    'mentor.mjs',
    'plug.mjs',
    'sandbox.mjs',
    'rating.mjs',
    'letdown.mjs',
    ...readdirSync(here + 'kit/sword')
      .sort()
      .map(f => 'sword/' + f),
  ];
  return JSON.stringify({
    v: 1,
    what: 'kit',
    files: Object.fromEntries(list.map(f => [f, readFileSync(here + 'kit/' + f, 'utf8')])),
  });
};

const G10 = [10, 10, 10, 10, 10];
/** Everything that has to be on Walrus before signature 2: the kit, the games, the newborn minds and the house agents, trained here from fixed seeds. */
export function prepare() {
  const enc = new TextEncoder(),
    files = [enc.encode(kitText())],
    games = [];
  for (const g of LISTING) {
    const G = kit.openGame(g.source).game,
      m = G.manifest,
      zero = m.skills.map(() => 0),
      born = Array.from({ length: g.kinds }, (_, k) => kit.newborn(G, k)),
      seat = (k, mind, gen = G10) => ({ kind: k, mind, marks: zero, boost: zero, unlocks: 0, gen }),
      school = born.map((b, k) => seat(k, b));
    const e = {
      ...g,
      seats: m.seats,
      skills: Array.from(m.skills),
      code: files.push(enc.encode(g.source)) - 1,
      stage:
        files.push(enc.encode(JSON.stringify({ v: 1, what: 'stage', game: g.name, stage: m.stage, needs: 'show(state)' }))) - 1,
      report:
        files.push(
          enc.encode(
            JSON.stringify({
              v: 1,
              what: 'review',
              game: g.name,
              version: g.version,
              strengths: g.strengths,
              order: 'Precision, Reaction, Nerve, Learning, Discipline',
              how: 'review.mjs, two runs with different seeds, the lower of the two',
            }),
          ),
        ) - 1,
      newborns: born.map(b => files.push(new Uint8Array(b)) - 1),
      house: [],
    };
    // The old master a newcomer meets first. Measured over ten fighters: they beat him 39% of the time on day one, 51% after three days of training and 59% after a week.
    const master = kit.KINDS.indexOf('Monk');
    let monk = seat(master, born[master], [60, 60, 60, 60, 60]);
    for (let s = 0; s < 6; s++)
      monk = { ...monk, mind: kit.train(G, monk, school, kit.seedFrom('house', g.name, master, s)).mind };
    e.house.push({
      name: g.house.master,
      kind: master,
      mind: files.push(new Uint8Array(monk.mind)) - 1,
      general: monk.gen,
      marks: zero,
      unlocks: 0,
    });
    // House agents on four levels, so there is always somebody near who still pays, on a network of one player too: [general, marks, sessions, kinds].
    for (const [five, mark, sessions, kinds] of [
      [10, 0, 1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]],
      [20, 12, 3, [0, 3, 6, 9]],
      [30, 24, 6, [1, 4, 5, 8]],
      [40, 38, 10, [0, 2, 6, 7]],
    ])
      for (const k of kinds) {
        const marks = m.skills.map(() => mark),
          gen = G10.map(() => five);
        let h = { ...seat(k, born[k], gen), marks };
        for (let s = 0; s < sessions; s++)
          h = { ...h, mind: kit.train(G, h, school, kit.seedFrom('house', g.name, k, five, s)).mind };
        e.house.push({
          name: `House ${(g.house.names ?? kit.KINDS)[k]}${five > 10 ? ' ' + five : ''}`,
          kind: k,
          mind: files.push(new Uint8Array(h.mind)) - 1,
          general: gen,
          marks,
          unlocks: 0,
        });
      }
    games.push(e);
  }
  return { files, games, kit: 0 };
}

/**
 * Signature 2: names the server, pins the kit, lists and reviews the games, adds the house agents, all at once.
 * LOFI stays off: every way to put a coin into an agent, a booster, energy or paid training asks for the vault, and only `switchOn` makes one.
 */
export function setUp(net, a, prepared, saved, server, sender) {
  const tx = new Transaction();
  tx.setSender(sender);
  const A = new Agents(null, { ...net, agents: a }),
    n = tx.object(a.network),
    team = tx.object(a.teamKey);
  A.call(tx, 'network::set_kit', [team, n, A.file(tx, saved[prepared.kit])]);
  A.call(tx, 'network::replace_server', [team, n, tx.pure.address(server)]);
  for (const g of prepared.games) {
    const game = A.addGame(tx, { ...g, code: saved[g.code], stage: saved[g.stage], newborns: g.newborns.map(i => saved[i]) });
    A.review(tx, game, {
      tested: g.strengths,
      strengths: g.strengths,
      report: saved[g.report],
      note: 'Strengths from the automatic test, two runs, the lower of the two',
    });
    for (const h of g.house) A.addHouse(tx, game, { ...h, mind: saved[h.mind] });
    A.call(tx, 'game::list', [game]);
  }
  return tx;
}
export function readSetUp(t, a) {
  const T = Object.entries(t.objectTypes ?? {});
  a.serverKey = T.find(([id, y]) => y.endsWith('::network::ServerKey') && id !== a.firstServerKey)[0];
  a.games = Object.fromEntries(events(t, 'GameAdded').map(e => [`${e.json.name}@${e.json.version}`, e.json.game]));
  a.house = events(t, 'Enlisted').map(e => ({ agent: e.json.agent, name: e.json.name, kind: e.json.kind }));
  return a;
}

/** A signature of its own, whenever the team decides: switches LOFI on. `coin` is LOFI's type and `price` what one is worth, in millionths of a dollar. */
export function switchOn(net, a, coin, price, sender) {
  const tx = new Transaction();
  tx.setSender(sender);
  const A = new Agents(null, { ...net, agents: a });
  // LOFI was set up OFF by the upgrade (step 3): this is the team's own signature that turns it on.
  A.call(tx, 'lofi::turn_on', [tx.object(a.teamKey), tx.object(a.vault)], [coin]);
  return tx;
}
export function readSwitchOn(t, a, coin) {
  a.coin = coin;
  a.lofiOff = false;
  return a;
}
