// The whole path a player takes, through the real server, on the local copies of Sui and Walrus. His wallet is empty: the server gives the gas.
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { Transaction } from '@mysten/sui/transactions';
import { rmSync, existsSync } from 'node:fs';
import { network, connect } from '../client/net.mjs';
import { Player } from '../client/player.mjs';
import { addGame } from '../tools/add-game.mjs';
import { readFileSync } from 'node:fs';
import { start } from '../server/main.mjs';
import { Shared } from '../server/store.mjs';
import { fakeRedis } from './fake-redis.mjs';
import { checkRound } from '../tools/check.mjs';
const net = network('localnet'),
  client = connect(net),
  signer = Ed25519Keypair.fromSecretKey(net.throwaway.server),
  dir = '/tmp/agents-service-test';
if (existsSync(dir)) rmSync(dir, { recursive: true });
// SHARED=1 runs the same tests with the notes in a stand-in for the database, as on Vercel.
const shared = process.env.SHARED ? { store: new Shared(await fakeRedis()) } : {},
  s = await start({
    net,
    signer,
    dir,
    port: 0,
    every: 0,
    lobbyWait: 0, // these tests want the house at once; tests/matchmaking.mjs covers the lobby
    log: (...x) => /power went|broken highlight/.test(x.join(' ')) || console.log('      server:', x.join(' ').slice(0, 200)),
    ...shared,
  }),
  url = 'http://127.0.0.1:' + s.port,
  SWORD = net.agents.games['scarblade@1.0.0'],
  WALL = net.agents.games['lofi-of-wall-street@2.0.0'],
  CAR = net.agents.games['ice-circuit@1.0.0'];
let bad = 0;
const ok = (what, yes, more = '') => {
    if (!yes) bad++;
    console.log(yes ? 'ok   ' : 'WRONG', what, more);
  },
  no = async (what, why, f) => {
    try {
      await f();
      ok(what + ' was allowed', false);
    } catch (e) {
      ok(what + ': refused', why.test(e.message), '| ' + e.message.slice(0, 110));
    }
  };
const person = () => {
  const k = new Ed25519Keypair();
  let signed = 0;
  const w = {
    address: k.toSuiAddress(),
    async sign(tx) {
      signed++;
      const r = await k.signAndExecuteTransaction({ transaction: tx, client });
      return (r.Transaction ?? r.FailedTransaction).digest;
    },
    async signBytes(b) {
      signed++;
      return (await k.signTransaction(b)).signature;
    },
    get signed() {
      return signed;
    },
  };
  return new Player({ client: connect(net), net, server: url, wallet: w });
};
const ada = person(),
  eve = person(),
  a = await ada.create({ name: 'Kaze', kind: 0 }),
  e = await eve.create({ name: 'Evil', kind: 6 });
ok('an empty wallet made an agent with one signature', ada.wallet.signed === 1, a.agent.slice(0, 10));
ok('his passport is in her wallet', (await ada.mine())[0].agent === a.agent);
const monk = net.agents.house.find(h => h.name === 'The Monk').agent,
  p = await ada.play(a.agent, SWORD, monk);
ok('a match against the Monk', p.matches.length === 1, JSON.stringify(p.matches[0]));
const t = await ada.train(a.agent, SWORD, { lesson: { when: 'rivalJustAttacked', move: 'THRUST' } });
ok('a lesson and a session', !!t.sessions[0].taught, JSON.stringify(t.sessions[0]));
const q = await ada.play(a.agent, SWORD);
ok('a match with a rival found for him', q.matches.length === 1, JSON.stringify(q.matches[0]));
ok('still one signature', ada.wallet.signed === 1);
// The game for four.
const bola = person(),
  b = await bola.create({ name: 'Bola', kind: 2 }),
  read = async id => (await fetch(url + '/agent?id=' + id)).json(),
  t4 = await bola.play(b.agent, WALL);
ok(
  'a match for four, with three rivals found for him',
  t4.matches[0].scores.length === 4 && new Set(t4.matches[0].names).size === 4,
  JSON.stringify(t4.matches[0]),
);
const seen = await bola.watch(t4.round, 0),
  page4 = (await bola.diary(b.agent)).pages[0],
  at4 = 1 + t4.matches[0].scores.filter(v => v > t4.matches[0].scores[0]).length;
ok('watching replays it the same', seen.same);
ok('his page says which place he took', page4.place === at4 && page4.of === 4, page4.words);
const me4 = await read(b.agent);
ok('a match for four uses the energy of one match', me4.energy.left <= 90 && me4.energy.left >= 70, JSON.stringify(me4.energy));
ok(
  'his record counts places',
  me4.games['lofi-of-wall-street'].places.at(-1) === 1,
  JSON.stringify(me4.games['lofi-of-wall-street'].places),
);
const t5 = await bola.play(b.agent, WALL, e.agent);
ok(
  'he picks one rival, and the server fills the other chairs',
  t5.matches[0].names[1] === 'Evil' && t5.matches[0].names.length === 4,
  t5.matches[0].names.join(', '),
);
const eveLeft = (await read(e.agent)).energy.left;
ok('the picked agent used one match of energy too', eveLeft <= 90, eveLeft);
await no('he picks four rivals for three chairs', /pick 3 at most/, () =>
  bola.play(b.agent, WALL, [e.agent, a.agent, monk, b.agent]),
);
await no('he picks the same rival twice', /different agent/, () => bola.play(b.agent, WALL, [e.agent, e.agent]));
const t6 = await bola.train(b.agent, WALL, { lesson: { when: 'always', move: 'BUY' } });
ok('a lesson and a session in the game for four', !!t6.sessions[0].taught, JSON.stringify(t6.sessions[0]));
await no('a paid extra while LOFI is off', /LOFI isn't switched on yet|hasn't signed for this/, () =>
  ada.upgrade(a.agent, WALL, 0),
);
let beats = 0;
const w = await ada.watch(q.round, 0, () => beats++);
ok('watching replays the same match', w.same && beats > 3, beats + ' beats');
const d = await ada.diary(a.agent);
ok('three diary pages', d.pages.length === 3 && !d.gone, d.pages.map(x => x.words).join(' / '));
await no("Eve plays with Ada's agent", /not signed for this agent/, () => eve.play(a.agent, SWORD));
await no("Eve teaches Ada's agent something bad", /not signed for this agent/, () =>
  eve.train(a.agent, SWORD, { lesson: { when: 'always', move: 'STEP' } }),
);
await no('the same request sent twice', /already used/, async () => {
  let sent;
  const real = ada.ask.bind(ada);
  ada.ask = (path, b) => {
    sent = [path, b];
    return real(path, b);
  };
  await ada.play(a.agent, SWORD);
  ada.ask = real;
  await real(...sent);
});
await no('a stale request', /too old/, () =>
  ada.ask('/play', { agent: a.agent, body: { game: SWORD }, time: Date.now() - 600_000, signature: 'x' }),
);
const kindOf = async tx => btoa(String.fromCharCode(...(await tx.build({ client, onlyTransactionKind: true }))));
await no('Eve asks for a gift that sends her the gas coin', /pays for gas only/, async () => {
  const tx = new Transaction(),
    [c] = tx.splitCoins(tx.gas, [1_000_000_000]);
  tx.transferObjects([c], eve.wallet.address);
  return eve.ask('/gift', { kind: await kindOf(tx), sender: eve.wallet.address });
});
await no('Eve asks for a gift for some other contract', /only covers/, async () => {
  const tx = new Transaction();
  tx.setSender(eve.wallet.address);
  tx.moveCall({ target: '0x2::clock::timestamp_ms', arguments: [tx.object.clock()] });
  return eve.ask('/gift', { kind: await kindOf(tx), sender: eve.wallet.address });
});
await no('nonsense', /not a transaction|Too many steps/, () => eve.ask('/gift', { kind: 'AAAA', sender: eve.wallet.address }));
const own = JSON.parse(readFileSync(new URL('ice-circuit.rules.json', import.meta.url))),
  src = readFileSync(new URL('ice-circuit.js', import.meta.url), 'utf8').replaceAll(
    "id: 'ice-circuit'",
    "id: 'rink-" + Date.now().toString(36) + "'",
  ),
  fresh = await addGame({ client: s.client, agents: s.agents, files: s.files, signer, source: src, own });
await no('a game nobody has read yet runs on the server', /waiting for review/, () => eve.play(e.agent, fresh.id));
while ((await read(a.agent)).energy.matches > 0) await ada.play(a.agent, SWORD); // read each time: a crushing loss takes more
await no('a match with no energy left', /out of energy. Rest gives him the next match in \d/, () => ada.play(a.agent, SWORD));
await no("somebody wears out another owner's agent", /is resting/, () => bola.play(b.agent, SWORD, a.agent));
// ---- one agent teaching another ----
const S = s.service;
{
  const kato = person(),
    k = await kato.create({ name: 'Kato', kind: 4 }),
    again = new Player({ client: connect(net), net, server: url, wallet: kato.wallet }), // the same owner on another device
    second = await again.create({ name: 'Kato II', kind: 4 }),
    { files, agents } = s;
  const thanked = (await agents.agent(monk)).taught;
  for (const [game, name] of [
    [SWORD, 'scarblade'],
    [WALL, 'lofi-of-wall-street'],
  ]) {
    S.teachers = null;
    const can = await kato.mentors(game, k.agent),
      master = can.mentors.find(m => m.master);
    ok(`${name}: the house master can teach on day one`, can.best === master.agent, `${master.name}, of ${can.mentors.length}`);
    const energy = (await read(k.agent)).energy.left,
      points = (await read(k.agent)).games[name]?.marks,
      r = await kato.train(k.agent, game, { mentor: 'house' }),
      m = r.sessions[0].mentor,
      page = (await kato.diary(k.agent)).pages[0],
      now = await read(k.agent);
    ok(`${name}: a taught session`, m.name === master.name && page.mentor.agent === master.agent, page.words);
    ok(
      `${name}: it cost no energy and paid three marks`,
      now.energy.left === energy && now.games[name].marks.reduce((x, y) => x + y) === 3,
      points ?? '',
    );
    const c = await checkRound(r.round, { agents, files });
    ok(`${name}: a stranger repeats it from Sui and Walrus alone, byte for byte`, c.ok && c.sessions[0].mentor === master.name);
    await no(`${name}: a second session that day`, /already had this kind/, () => kato.train(k.agent, game, { mentor: 'house' }));
  }
  ok('the master is thanked once a day for one pupil, not once a game', (await agents.agent(monk)).taught === thanked + 1);
  S.teachers = null;
  const f = await again.train(second.agent, SWORD, { mentor: k.agent });
  ok("an agent teaches his owner's second agent", f.sessions[0].mentor.name === 'Kato', JSON.stringify(f.sessions[0].mentor));
  ok('and that counts for nobody', (await agents.agent(k.agent)).taught === 0);
  await no('he teaches himself', /his own mentor/, () => again.train(second.agent, WALL, { mentor: second.agent }));
  await no('a mentor who trained no more than he did', /not trained more/, () =>
    kato.train(k.agent, SWORD, { mentor: second.agent }),
  );
  await no('a mentor who never joined the game', /doesn't know this game/, () =>
    kato.train(k.agent, CAR, { mentor: second.agent }),
  );
  await no('a mentor in a paid session', /free session only|switched on yet/, () =>
    kato.train(k.agent, SWORD, { paid: true, mentor: 'house' }),
  );
  const g = await again.train(second.agent, WALL, { mentor: 'best' });
  ok('the server chooses', !!g.sessions[0].mentor, g.sessions[0].mentor?.name);
  // They sit out the rest of this test.
  await kato.away(k.agent, { on: false });
  await again.away(second.agent, { on: false });
}
// ---- while owners are away ----
const bar = async id => (await read(id)).energy.left,
  noon = Date.UTC(2026, 0, 1, 12),
  // One away round now, or at a given time of day. The half hour between two of them is skipped here.
  round = async (at = noon) => {
    S.state.lastAway = 0;
    S.save();
    return (await S.tick(new Date(at))).away ?? { sessions: 0, matches: 0 };
  },
  mine = async (who, id, q) => (await who.matches(id, q)).matches;
S.state.night = null;
S.save();
let set = await eve.away(e.agent);
ok(
  'away play starts off, in both games, with 40 energy kept',
  !set.on && set.games.join() === 'scarblade,lofi-of-wall-street' && set.keep === 40,
  JSON.stringify(set),
);
set = await eve.away(e.agent, { on: true });
for (const [p, x] of [[ada, a], [bola, b]]) await p.away(x.agent, { on: true });
ok('nobody plays alone while the owners are around', (await round()).matches === 0);
S.quiet = 0; // from here on, every owner counts as away
S.state.night = null;
S.save();
await no("Bola changes Eve's settings", /not signed for this agent/, () => bola.away(e.agent, { on: false }));
await no('keeping 45 energy', /in tens/, () => eve.away(e.agent, { keep: 45 }));
await no('a game outside the visit', /covers scarblade and lofi/, () => eve.away(e.agent, { games: ['chess'] }));
await no('no game at all', /at least one/, () => eve.away(e.agent, { games: [] }));
await ada.away(a.agent, { on: false });
await bola.away(b.agent, { on: false });
set = await eve.away(e.agent, { games: ['lofi-of-wall-street'], keep: 60 });
ok('the settings can be read', JSON.stringify((await read(e.agent)).away) === JSON.stringify(set), JSON.stringify(set));
const eveBefore = await mine(eve, e.agent);
ok('a match somebody else picked him for is not away', eveBefore.length >= 1 && eveBefore.every(m => !m.away && m.new));
await eve.seen(e.agent);
ok('after a look nothing is new', (await eve.matches(e.agent)).unseen === 0);
const energyWas = await bar(e.agent),
  one = await round();
let list = await eve.matches(e.agent);
ok(
  'one match a round, only for the one who is on, only in the picked game',
  one.matches === 1 &&
    list.unseen === 1 &&
    list.matches[0].away &&
    list.matches[0].new &&
    list.matches[0].game === 'lofi-of-wall-street',
  `${energyWas} energy before, ${list.matches[0].words}`,
);
ok('the training waits for the evening', one.sessions === 0);
S.state.lastAway = noon;
S.save();
ok('no second round within half an hour', !(await S.tick(new Date(noon + 29 * 60_000))).away);
let rounds = 0,
  least = 100;
for (; (await round()).matches; rounds++) least = Math.min(least, await bar(e.agent));
ok(
  'he stops when a match would touch what he keeps',
  (await bar(e.agent)) - 10 < 60 && least >= 45,
  `${rounds} more, ${await bar(e.agent)} energy left`,
);
await eve.away(e.agent, { games: null, keep: 0 });
await round();
await round();
list = await eve.matches(e.agent, { away: true, limit: 2 });
ok('with both games he takes turns', new Set(list.matches.map(m => m.game)).size === 2, list.matches.map(m => m.game).join(', '));
const older = await eve.matches(e.agent, { away: true, limit: 2, before: list.next });
ok('the next page goes on where the first stopped', !!list.next && older.matches[0].at < list.matches[1].at);
ok(
  'the list by game',
  (await mine(eve, e.agent, { game: 'scarblade' })).every(
    m => m.game === 'scarblade' && m.of === 2 && m.seats[m.seat].agent === e.agent,
  ),
);
for (const game of ['scarblade', 'lofi-of-wall-street']) {
  const m = (await mine(eve, e.agent, { game, away: true }))[0],
    film = await eve.film(m.round, m.number),
    G = film.record.story,
    hi = await eve.highlights(m.round, m.number, { film });
  ok(
    `${game}: replay from the list, record version 2 and highlights`,
    film.same &&
      film.game === game &&
      film.record.v === 2 &&
      film.record.at === m.at &&
      film.frames.length === m.beats &&
      [G.move, G.lead, G.value].every(x => x.length === m.of && x.every(y => y.length === m.beats)) &&
      new Set(film.frames.map(f => JSON.stringify(f))).size > 3 &&
      m.moments.length > 0 &&
      JSON.stringify(hi) === JSON.stringify(m.moments),
    m.moments.map(x => `${x.kind} at beat ${x.beat}: ${x.words}`).join(' / '),
  );
}
// A round that breaks after its results are on Sui still gets into the list, and still counts as away.
{
  const real = S.server.finish.bind(S.server);
  S.server.finish = async id => {
    await real(id);
    throw new Error('the power went out');
  };
  await round();
  S.server.finish = real;
  const left = S.state.open.length,
    top = (await mine(eve, e.agent))[0];
  await eve.away(e.agent, { on: false });
  await round();
  const now = (await mine(eve, e.agent))[0];
  ok('a crash loses no match from the list', left === 1 && !S.state.open.length && now.round !== top.round && now.away);
}
S.matches.finder = () => {
  throw new Error('a broken highlight finder');
};
const plain = await bola.play(b.agent, WALL);
ok('a broken highlight finder stops nothing', plain.matches.length === 1 && (await mine(bola, b.agent))[0].moments.length === 0);
// The evening: free training for those who are on.
await ada.away(a.agent, { on: true, keep: 90 });
await eve.away(e.agent, { on: true, keep: 90, games: ['scarblade'] });
const now = new Date();
now.setUTCHours(20, 5);
const ev = await round(now.getTime());
ok('in the evening the free training, once a day in each picked game', ev.sessions === 2, JSON.stringify(ev));
{
  const page = (await eve.diary(e.agent)).pages.find(x => x.kind === 'session');
  ok('and the server chose a mentor for a beginner', !!page.mentor?.house, page.words);
}
ok('and only once', (await round(now.getTime())).sessions === 0);
S.state.lastAway = now.getTime() + 86_400_000;
S.save();
now.setUTCHours(23, 5);
const n = await s.service.tick(now);
ok('at night everybody is rated', n.night?.ratings.length === 5, JSON.stringify(n));
const k = await (await fetch(url + '/agent?id=' + a.agent)).json();
ok(
  'the page can read him',
  k.rating.length === 5 && k.games.scarblade.health.state === 'fine' && !('general' in k),
  k.rating.join(' '),
);
ok('health', (await (await fetch(url + '/health')).json()).ok);
// The server's disk is lost: a new one reads the list back from Sui and Walrus.
const full = await mine(eve, e.agent, { limit: 50 });
s.stop();
rmSync(dir, { recursive: true, force: true });
const told = [],
  s2 = await start({ net, signer, dir, port: 0, every: 0, log: (...x) => told.push(x.join(' ')) });
eve.server = 'http://127.0.0.1:' + s2.port;
const back = await eve.matches(e.agent, { limit: 50 }),
  // Read again without replaying each match, its moments are found from the record alone, so they may be others.
  bare = l => JSON.stringify(l.map(({ away, new: _, moments, ...m }) => m)),
  found = back.matches.every((m, i) => m.moments.length > 0 || !full[i]?.moments.length);
ok(
  'a server that lost everything has the same list again, with nothing new in it',
  back.matches.length === full.length &&
    bare(back.matches) === bare(full) &&
    found &&
    back.unseen === 0 &&
    back.matches.every(m => !m.away),
  back.matches.length + ' matches',
);
if (told.length) console.log('     ', told.join('\n      ').slice(0, 1500));
s2.stop();
console.log(bad ? bad + ' WRONG' : 'Everything works.');
process.exit(bad ? 1 : 0);
