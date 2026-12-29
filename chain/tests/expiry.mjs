// What happens when paid time on Walrus runs out. Needs a local Walrus with short epochs (40 seconds). One save is renewed, one is left to die.
import { client, agents, files, server, player, net, serverKey } from '../tools/world.mjs';
import { events } from '../client/net.mjs';
import { Files } from '../client/files.mjs';
let bad = 0;
const ok = (what, yes, more = '') => {
    if (!yes) bad++;
    console.log(yes ? 'ok   ' : 'WRONG', what, more);
  },
  wait = ms => new Promise(f => setTimeout(f, ms)),
  SWORD = net.agents.games['scarblade@1.0.0'];
const short = new Files({ client, signer: serverKey, readers: net.readers, epochs: 2 }),
  [dies] = await short.put([{ what: 'left to run out', at: Date.now() }]),
  [lives] = await short.put([{ what: 'renewed in time', at: Date.now() }]);
console.log('epoch', await files.epoch(), '| both end at', dies.until);
server.files = short;
const ada = await player(),
  a = events(
    await ada.sign(agents.enlist({ name: 'Kaze', kind: 0, sender: ada.address, visit: { games: ['scarblade'] } })),
    'Enlisted',
  )[0].json.agent;
await server.round({ sessions: [{ game: SWORD, agent: a }] });
const before = await agents.agent(a),
  mind0 = (await agents.progress(a, 'scarblade')).mind;
console.log('his newest page ends at', before.diary.until, 'and his mind at', mind0.until);
const until = await short.renew(lives.object, 8);
ok('one is renewed', until === lives.until + 8, `${lives.until} -> ${until}`);
server.log = console.log;
const kept = await server
  .keepAlive([a], ['scarblade'], serverKey.toSuiAddress(), { more: 20 })
  .catch(e => ({ error: e.message }));
const after = await agents.agent(a),
  mind1 = (await agents.progress(a, 'scarblade')).mind;
ok(
  'the nightly round of renewals keeps his mind and diary, and Sui has the new dates',
  after.diary.until > before.diary.until && mind1.until > mind0.until,
  JSON.stringify(kept) + ` ${before.diary.until} -> ${after.diary.until}`,
);
// The save that is left to run out must not be renewed by that: it is, so make another one that nobody touches.
const [gone] = await new Files({ client, signer: serverKey, readers: net.readers, epochs: 1 }).put([
  { what: 'nobody pays for this one', at: Date.now() },
]);
let e = await files.epoch();
while (e <= gone.until) {
  await wait(4000);
  client.walrus.reset();
  e = await files.epoch();
}
await wait(15000);
const fresh = () => new Files({ client, readers: net.readers });
let state = 'still readable';
for (let k = 0; k < 6 && state === 'still readable'; k++) {
  try {
    await fresh().get(gone);
    await wait(8000);
  } catch (x) {
    state = x.state;
    console.log('     ', x.message);
  }
}
ok('the unpaid one reads as expired, in plain words', state === 'expired', `(${state}, epoch ${e}, ended at ${gone.until})`);
ok('the renewed one is still there', JSON.parse(new TextDecoder().decode(await fresh().get(lives))).what === 'renewed in time');
ok('his mind can still be read', (await fresh().get(mind1)).length > 100);
ok('health says so', (await files.health(gone)).state === 'expired' && (await files.health(mind1)).state !== 'expired');
// And an agent whose own mind ran out: a plain answer first, then his owner starts it over and he plays again.
const eve = await player(),
  o = events(
    await eve.sign(agents.enlist({ name: 'Lost', kind: 3, sender: eve.address, visit: { games: ['scarblade'] } })),
    'Enlisted',
  )[0].json;
server.files = new Files({ client, signer: serverKey, readers: net.readers, epochs: 1 });
await server.round({ sessions: [{ game: SWORD, agent: o.agent }] });
const m = (await agents.progress(o.agent, 'scarblade')).mind;
while ((await files.epoch()) <= m.until) {
  await wait(4000);
  client.walrus.reset();
}
await wait(15000);
server.files = new Files({ client, signer: serverKey, readers: net.readers, epochs: 20 });
const monk = net.agents.house.find(h => h.name === 'The Monk').agent,
  match = { matches: [{ game: SWORD, agents: [o.agent, monk], chosen: true }] };
await server.open(match).then(
  () => ok('a lost mind was let through', false),
  x => ok('a lost mind is refused before anything is written on Sui', x.lost === o.agent && x.state === 'expired', x.message),
);
await eve.sign(agents.startOver({ passport: o.passport, agent: o.agent, game: SWORD }));
const back = await server.round(match);
ok('he starts over and plays again', back.matches.length === 1, JSON.stringify(back.matches[0]));
console.log(bad ? bad + ' WRONG' : 'Everything works.');
process.exit(bad ? 1 : 0);
