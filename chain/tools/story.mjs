// Lose, teach, rematch, on the running copies of Sui and Walrus. One signature from the player.
import { client, agents, files, server, serverKey, send, player, SWORD, WALL, CAR, LOFI, coins, house, cost } from './world.mjs';
import { events } from '../client/net.mjs';
import { Files } from '../client/files.mjs';
import { energyOf } from '../client/agents.mjs';
const rules = await agents.rules();
const say = (...x) => console.log(...x),
  ada = await player(),
  t0 = Date.now();
say('Ada', ada.address);
if (LOFI) await coins(ada, 1000_000_000_000n);
const t = await ada.sign(
  agents.enlist({
    name: 'Kaze',
    kind: 0,
    sender: ada.address,
    ...(LOFI ? { lofi: 400_000_000_000n } : {}),
    visit: {
      games: ['scarblade', 'ice-circuit', 'lofi-of-wall-street'],
      days: 7,
      spend: LOFI ? 1000 : 0,
    },
  }),
);
const kaze = events(t, 'Enlisted')[0].json.agent;
say('1 signature:', cost(t).toFixed(4), 'SUI. Kaze is', kaze);
const monk = house('The Monk'),
  show = async label => {
    const [a, p] = [await agents.agent(kaze), await agents.progress(kaze, 'scarblade')];
    say(
      label,
      `| energy ${energyOf(a, rules).left} | won ${p.wins} lost ${p.losses} | marks ${p.marks.map((m, i) => m + p.tenths[i] / 10).join(' ')} | general ${a.general.join(' ')} | points ${a.points.map(x => x / 100).join(' ')} | mind no. ${p.minds} | diary page ${a.diary_pages}`,
    );
    return { a, p };
  };
const one = async (what, label) => {
  const s = Date.now(),
    r = await server.round(what);
  say(label, JSON.stringify(r.matches.length ? r.matches : r.sessions), `${Date.now() - s} ms`);
  return r.round;
};
const r1 = await one({ matches: [{ game: SWORD, agents: [kaze, monk] }] }, 'duel 1');
await show('  after');
const r2 = await one(
  { sessions: [{ game: SWORD, agent: kaze, lesson: { when: 'rivalJustAttacked', move: 'PARRY' } }] },
  'lesson ',
);
await show('  after');
const r3 = await one({ matches: [{ game: SWORD, agents: [kaze, monk] }] }, 'rematch');
await show('  after');
let r4 = null;
if (LOFI) {
  r4 = await one({ sessions: [{ game: SWORD, agent: kaze, paid: true }] }, 'paid   ');
  await show('  after');
  const tx = agents.tx();
  agents.refillHimself(tx, kaze);
  agents.boostHimself(tx, kaze, SWORD, 2, 2);
  await send(client, serverKey, tx);
  const v = await agents.vault(),
    p = await agents.purse(kaze);
  say(
    `  LOFI burned so far: ${Number(v.burned) / 1e9} | left in his purse: ${Number(p.free) / 1e9} | cents in the sword game:`,
    JSON.stringify(await agents.spent(kaze, 'scarblade')),
    '| on energy:',
    JSON.stringify(await agents.spent(kaze, 'energy')),
  );
} else say('paid    left out: LOFI is off in this launch');
const r5 = await one(
  { matches: [{ game: CAR, agents: [kaze, house('The Monk', 1)] }], sessions: [{ game: CAR, agent: kaze }] },
  'the car',
);
const car = await agents.progress(kaze, 'ice-circuit');
say('  car marks', car.marks.join(' '), '| sword marks', (await agents.progress(kaze, 'scarblade')).marks.join(' '));
const r6 = await one(
    {
      matches: [{ game: WALL, agents: [kaze, ...['The Old Trader', 'House Farmer', 'House Rancher'].map(n => house(n))] }],
      sessions: [{ game: WALL, agent: kaze }],
    },
    'Wall St',
  ),
  ws = await agents.progress(kaze, 'lofi-of-wall-street');
say('  Wall Street marks', ws.marks.map((m, i) => m + ws.tenths[i] / 10).join(' '), '| places', ws.places.join(' '));
await show('  after');
const night = await server.night([kaze]);
say('night:', JSON.stringify(night));
const { ratingOf } = await import('../server/server.mjs'),
  { today } = await import('../client/agents.mjs'),
  counted = await ratingOf(
    new Files({ client, readers: files.readers }),
    { ...(await agents.agent(kaze)), rating: [10, 10, 10, 10, 10] },
    today(),
  );
say(
  'a stranger counts his rating again from the diary:',
  counted.rating.join(' '),
  counted.rating.join() === (await agents.agent(kaze)).rating.join() ? '| the same' : '| DIFFERENT',
);
// A stranger's reader, with no key and an empty memory, reads his whole diary back from Walrus.
const stranger = new Files({ client, readers: files.readers });
let f = (await agents.agent(kaze)).diary,
  pages = [];
while (f) {
  const p = await stranger.getJson(f);
  pages.push(p);
  f = p.before && (p.before.blob ? p.before : { ...f, hash: p.before.hash });
}
say('\nHis diary, read back from Walrus:');
pages.reverse().forEach(p => say(`  ${p.number}. ${p.words}`));
const mind = (await agents.progress(kaze, 'scarblade')).mind;
say(
  'mind read back:',
  (await stranger.get(mind)).length,
  'bytes, fingerprint matches Sui;',
  JSON.stringify(await files.health(mind)),
);
say(`\nPlayer signed ${ada.signed} time(s). ${((Date.now() - t0) / 1000).toFixed(1)} s in all.`);
console.log(JSON.stringify({ kaze, rounds: [r1, r2, r3, r4, r5, r6].filter(Boolean) }));
