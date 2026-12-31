// LOFI through the real server, on local copies where it is switched on: LOFI=1 node tools/local-launch.mjs, then this.
// The coin is a stand-in that only exists on this machine, and so are the two price lists.
import { rmSync, existsSync } from 'node:fs';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { start } from '../server/main.mjs';
import { lofiPrice, nextPrice } from '../server/price.mjs';
import { Player } from '../client/player.mjs';
import { connect } from '../client/net.mjs';
import { net, client, agents, player, coins, SWORD, WALL } from '../tools/world.mjs';
const signer = Ed25519Keypair.fromSecretKey(net.throwaway.server),
  dir = '/tmp/agents-lofi-test',
  LO = 1_000_000_000n;
if (existsSync(dir)) rmSync(dir, { recursive: true });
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
      ok(what + ': refused', why.test(e.message), '| ' + e.message.slice(0, 120));
    }
  };

// ---- the price, without any network ----
const coin = '0x1::a::A',
  lists = (gecko, dex) => async url =>
    url.includes('gecko')
      ? { data: { attributes: { token_prices: { [coin]: gecko } } } }
      : [
          { baseToken: { address: coin }, liquidity: { usd: 5 }, priceUsd: '9' },
          { baseToken: { address: coin }, liquidity: { usd: 500 }, priceUsd: dex },
          { baseToken: { address: '0x2::b::B' }, liquidity: { usd: 9999 }, priceUsd: '3' },
        ];
ok('two lists that agree: the higher one counts', (await lofiPrice(coin, lists('0.00468', '0.0047'))) === 4700);
await no('two lists that disagree', /disagree/, () => lofiPrice(coin, lists('0.0046', '0.0096')));
await no('a list with no price', /no usable price/, () => lofiPrice(coin, lists(undefined, '0.0047')));
await no('a list that is down', /down/, () => lofiPrice(coin, async () => Promise.reject(new Error('down'))));
const M = 60_000,
  v = { price: '1000', price_ms: '0' };
ok('nothing within half an hour', nextPrice(30 * M, v, 2000) === null);
ok('a small move waits two hours', nextPrice(60 * M, v, 1010) === null && nextPrice(121 * M, v, 1010) === 1010);
ok('a jump goes a quarter at a time', nextPrice(32 * M, v, 9000) === 1250 && nextPrice(32 * M, v, 10) === 750);

// ---- a player and his agent ----
const s = await start({ net, signer, dir, port: 0, every: 0, log: () => {}, market: async () => 6000 }),
  wallet = await player(),
  me = new Player({
    client: connect(net),
    net,
    server: 'http://127.0.0.1:' + s.port,
    wallet: {
      address: wallet.address,
      sign: async tx => (await wallet.sign(tx)).digest,
      signBytes: async b => (await wallet.key.signTransaction(b)).signature,
    },
  }),
  inWallet = async () =>
    BigInt((await client.core.getBalance({ owner: wallet.address, coinType: net.agents.coin })).balance.balance);
await coins(wallet, 30_000n * LO);
const a = await me.create({ name: 'Kaze', kind: 0, visit: { spend: 300 }, lofi: 1000n * LO });
let L = await me.lofi(a.agent);
ok('LOFI is on, and 1,000 went into his purse', L.on && L.purse.free === 1000n * LO, `one LOFI is $${L.price}`);
ok('the cap is 50 dollars in each game', L.spent.scarblade.cap === 5000 && L.spent['lofi-of-wall-street'].cap === 5000);
await no('more than 50 dollars in his purse', /at most 50 dollars/, () => me.fill({ ...a, lofi: 9_500n * LO }));
const r = await me.play(a.agent, SWORD),
  energy = async () => (await (await fetch(me.server + '/agent?id=' + a.agent)).json()).energy;
ok('a match takes energy', r.matches.length === 1 && (await energy()).left === 90);
await me.buys(a.agent, 'energy');
const after = await me.lofi(a.agent);
ok(
  'he buys a full bar from his own purse, and it is burned',
  (await energy()).bought === 100 && after.burned - L.burned === 10n * LO,
  `${Number(after.burned - L.burned) / 1e9} LOFI`,
);
await no('a second bar that day', /already done today/, () => me.buys(a.agent, 'energy'));
await me.buys(a.agent, { game: SWORD, skill: 1, marks: 3 });
L = await me.lofi(a.agent);
ok(
  'he boosts a skill, lent and not burned',
  L.spent.scarblade.boosters > 0 && L.burned === after.burned && L.purse.held + L.purse.free <= after.purse.free,
  JSON.stringify(L.spent.scarblade),
);
await no('more than his owner signed for', /hasn't signed for this/, () => me.buys(a.agent, { game: SWORD, skill: 2, marks: 9 }));
await no('nonsense', /Say which skill/, () => me.buys(a.agent, { game: SWORD, skill: 1.5, marks: -3 }));
const marksOf = async () => (await agents.progress(a.agent, 'scarblade')).marks.map(Number),
  was = await marksOf(),
  paid = await me.upgrade(a.agent, SWORD, 4),
  now = await marksOf();
ok(
  'an upgrade costs 1 LOFI, burns half of it and raises the skill she chose by one, and no other',
  paid.sessions.length === 1 &&
    (await me.lofi(a.agent)).burned - L.burned === LO / 2n &&
    now.every((m, k) => m - was[k] === (k === 4 ? 1 : 0)),
  `${was.join(' ')} -> ${now.join(' ')}`,
);
await no('an upgrade of no skill', /which skill to upgrade/, () => me.upgrade(a.agent, SWORD, 7));
await me.upgrade(a.agent, SWORD, 0);
await no('a third upgrade that day', /already had this kind/, () => me.upgrade(a.agent, SWORD, 0));
const lent = (await me.lofi(a.agent)).spent.scarblade;
ok(
  'upgrades and energy never count against the cap on boosters',
  lent.boosters === L.spent.scarblade.boosters,
  JSON.stringify(lent),
);
await no('a boost in a game he has not played', /he has joined/, () => me.boost({ ...a, game: WALL, boosts: [[0, 1]] }));
await me.play(a.agent, WALL);
await me.chooseCap({ ...a, cents: 200 });
await no('over the lower cap she chose', /over the cap/, () => me.boost({ ...a, game: WALL, boosts: [[0, 9]] }));
await me.boost({ ...a, game: WALL, boosts: [[0, 5]] });
const boosted = await agents.progress(a.agent, 'lofi-of-wall-street').catch(() => null);
ok(
  'she boosts the other game from her own wallet',
  (await me.lofi(a.agent)).spent['lofi-of-wall-street'].boosters > 0,
  JSON.stringify(boosted?.boost ?? boosted?.boosts ?? ''),
);
const general = (await agents.agent(a.agent)).general;
ok(
  'none of it touched the five core skills',
  general.every(g => Number(g) === 10),
  general.join(' '),
);
const had = await inWallet(),
  free = (await me.lofi(a.agent)).purse.free;
await me.takeOut(a);
ok(
  'she takes the rest of the purse out at any time',
  (await inWallet()) - had === free && free > 0n,
  `${Number(free) / 1e9} LOFI`,
);
ok('no new price so soon after the last one, or a step toward the market', [6000, 6250].includes((await s.service.fresh()).price));
s.stop();
console.log(bad ? '\n' + bad + ' WRONG' : '\nEverything works.');
process.exit(bad ? 1 : 0);
