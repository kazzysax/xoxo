// Tries to cheat on the running copy of Sui, with real transactions. Every line must say "refused".
import {
  client,
  agents,
  files,
  server,
  player,
  team,
  serverKey,
  send,
  net,
  SWORD,
  WALL,
  CAR,
  LOFI,
  coins,
  house,
} from './world.mjs';
import { events, Transaction } from '../client/net.mjs';
import { hashOf } from '../client/files.mjs';
import { checkRound } from './check.mjs';
let bad = 0,
  tried = 0;
const refuse = async (what, why, f) => {
  tried++;
  try {
    await f();
    bad++;
    console.log('GOT THROUGH  ', what);
  } catch (e) {
    const m = e.said ?? e.message,
      ok = why.test(e.message);
    if (!ok) bad++;
    console.log(ok ? 'refused      ' : 'WRONG REASON ', what, '|', m.slice(0, 120));
  }
}; // it only counts if it was refused for the right reason
const visit = {
  games: ['scarblade', 'ice-circuit', 'lofi-of-wall-street'],
  days: 7,
  spend: LOFI ? 1000 : 0,
};
const ada = await player(),
  eve = await player(),
  born = async (who, name, lofi = 0n) =>
    events(await who.sign(agents.enlist({ name, kind: 3, sender: who.address, lofi, visit })), 'Enlisted')[0].json;
if (LOFI) await Promise.all([coins(ada, 20_000_000_000_000n), coins(eve, 1_000_000_000_000n)]);
const [a, e] = await Promise.all([born(ada, 'Kaze', LOFI ? 30_000_000_000n : 0n), born(eve, 'Evil')]),
  monk = house('The Monk'),
  f = (await files.put([{ any: 'file' }]))[0];
const by = async (who, build) => {
  const tx = new Transaction();
  build(tx);
  return who.address ? who.sign(tx) : send(client, who, tx);
};

// While LOFI is off no coin type is set, so SUI stands in for it.
const take = (passport, agent) => {
  const tx = agents.tx(),
    c = agents.call(tx, 'vault::take_out', [tx.object(passport), tx.object(agent)], [net.agents.coin ?? '0x2::sui::SUI']);
  tx.transferObjects([c], eve.address);
  return eve.sign(tx);
};
await refuse("take LOFI out of another player's agent", /belongs to another agent/, () => take(e.passport, a.agent));
await refuse("use another player's passport", /not signed by the correct sender/, () => take(a.passport, a.agent));
await refuse("sign a visit for another player's agent", /belongs to another agent/, () =>
  eve.sign(agents.visit({ passport: e.passport, agent: a.agent, visit })),
);
await refuse("send someone else's passport to herself", /not signed by the correct sender/, () =>
  by(eve, tx => tx.transferObjects([tx.object(a.passport)], eve.address)),
);
await refuse('put her own passport on a market by a plain transfer', /InvalidTransferObject/, () =>
  by(eve, tx => tx.transferObjects([tx.object(e.passport)], ada.address)),
);
await refuse('open a round without the server key', /not signed by the correct sender/, () =>
  eve.sign(agents.openRound({ matches: [{ game: SWORD, agents: [e.agent, monk] }] })),
);
await refuse('open a round with the old server key from launch', /server key was replaced/, () => {
  const old = Object.assign(Object.create(Object.getPrototypeOf(agents)), agents, {
    a: { ...agents.a, serverKey: net.agents.firstServerKey },
    type: agents.type,
  });
  return send(client, team, old.openRound({ matches: [{ game: SWORD, agents: [e.agent, monk] }] }));
});
await refuse('do something after the seed is drawn, to drop an unlucky one', /Random can only be/, () => {
  const tx = agents.openRound({ matches: [{ game: SWORD, agents: [a.agent, monk] }] });
  agents.call(tx, 'agent::end_visit', [tx.object(a.passport), tx.object(a.agent)]);
  return send(client, serverKey, tx);
});
await refuse('pair an owner with her own second agent', /nobody plays against himself/, async () => {
  const e2 = await born(eve, 'Evil 2');
  return server.open({ matches: [{ game: SWORD, agents: [e.agent, e2.agent] }] });
});

await refuse('pair her agents at a table for four', /nobody plays against himself/, async () => {
  const e3 = await born(eve, 'Evil 3');
  return server.open({ matches: [{ game: WALL, agents: [e.agent, a.agent, house('The Old Trader'), e3.agent] }] });
});
await refuse('start a match for four with three', /Every seat needs one agent/, () =>
  server.open({ matches: [{ game: WALL, agents: [e.agent, a.agent, house('The Old Trader')] }] }),
);
await refuse('bring a house agent from another game', /isn't the game this was started in/, () =>
  server.open({ matches: [{ game: WALL, agents: [e.agent, a.agent, house('The Old Trader'), monk] }] }),
);
const table = await server.open({
  matches: [{ game: WALL, agents: [e.agent, a.agent, house('The Old Trader'), house('House Farmer')] }],
});
await refuse('report only two of four places', /doesn't fit the match/, () =>
  by(serverKey, tx =>
    agents.report(tx, table, 0, WALL, {
      scores: [9, 0],
      moves: 'ab'.repeat(32),
      record: f,
      best: [0, 0],
      worst: [0, 0],
      used: [false, false],
    }),
  ),
);
await server.finish(table);

const id = await server.open({
    matches: [{ game: SWORD, agents: [a.agent, monk] }],
    sessions: [{ game: SWORD, agent: a.agent }],
  }),
  done = await server.finish(id),
  round = await agents.round(id),
  m = round.matches[0];
await refuse('the server rewrites a result', /already written/, () =>
  by(serverKey, tx =>
    agents.report(tx, id, 0, SWORD, {
      scores: [0, 99],
      moves: m.moves,
      record: f,
      best: [0, 0],
      worst: [0, 0],
      used: [false, false],
    }),
  ),
);
await refuse('a win is counted twice', /already written/, () => by(eve, tx => agents.apply(tx, id, 0, 0, a.agent, SWORD)));
await refuse("a result is carried to someone else's agent", /doesn't fit the match/, () =>
  by(eve, tx => agents.apply(tx, id, 0, 0, e.agent, SWORD)),
);
await refuse('a second mind for the same session', /already written/, () =>
  by(serverKey, tx => agents.trained(tx, id, 0, a.agent, SWORD, { after: f, page: f, credit: [0], landed: [] })),
);
await refuse('a second free session on the same day', /already had this kind/, () =>
  server.open({ sessions: [{ game: SWORD, agent: a.agent }] }),
);
await refuse('the server buries a result after the deadline', /isn't written yet, or the server still has time/, () =>
  by(
    eve,
    tx =>
      tx.add(() => {}) ??
      agents.call(tx, 'round::release_match', [
        tx.object(id),
        tx.object(net.agents.network),
        tx.pure.u64(0),
        tx.pure.u64(0),
        tx.object(a.agent),
        tx.object.clock(),
      ]),
  ),
);
if (LOFI)
  await refuse('the server spends LOFI the owner never signed for', /hasn't signed for this/, async () => {
    const s = await born(ada, 'One go');
    await ada.sign(agents.visit({ passport: s.passport, agent: s.agent, visit: { ...visit, spend: 0 } }));
    return server.open({ sessions: [{ game: SWORD, agent: s.agent, paid: true, skill: 0 }] });
  });
const grinder = await born(eve, 'Grinder'),
  many = n => ({ matches: Array.from({ length: n }, () => ({ game: SWORD, agents: [grinder.agent, monk], chosen: true })) });
await refuse('eleven matches on one bar of energy', /out of energy/, () => server.open(many(11)));
await server.finish(await server.open(many(10)));
await refuse('one more after ten', /out of energy/, () => server.open(many(1)));
await refuse('a new visit to fill the bar', /out of energy/, async () => {
  await eve.sign(agents.visit({ passport: grinder.passport, agent: grinder.agent, visit }));
  return server.open(many(1));
});
await refuse('the same energy again in another game', /out of energy/, () =>
  server.open({ matches: [{ game: CAR, agents: [grinder.agent, house('The Monk', 1)], chosen: true }] }),
);
if (LOFI) {
  for (let k = 0; k < 2; k++) await server.round({ sessions: [{ game: SWORD, agent: a.agent, paid: true, skill: 0 }] });
  await refuse('a third upgrade in a day', /already had this kind/, () =>
    server.open({ sessions: [{ game: SWORD, agent: a.agent, paid: true, skill: 0 }] }),
  );
  await refuse('an upgrade of a skill he does not have', /can't go up now/, async () => {
    const s = await born(ada, 'Nine', 5n * 1_000_000_000n);
    return server.open({ sessions: [{ game: SWORD, agent: s.agent, paid: true, skill: 9 }] });
  });
  const { passport, agent } = a,
    LO = 1_000_000_000n,
    book = 'scarblade';
  await refuse('put more than 50 dollars into a purse', /at most 50 dollars/, () =>
    ada.sign(agents.fill({ passport, agent, lofi: 10_100n * LO, sender: ada.address })),
  );
  await refuse('choose a cap over 50 dollars', /over the cap/, () =>
    ada.sign(agents.chooseCap({ passport, agent, cents: 5001 })),
  );
  await ada.sign(agents.chooseCap({ passport, agent, cents: 100 }));
  await refuse('boosters over the cap the owner chose', /over the cap/, () =>
    ada.sign(agents.boost({ passport, agent, game: SWORD, price: 75n * LO, boosts: [[0, 3]] })),
  );
  await ada.sign(agents.chooseCap({ passport, agent, cents: 5000 }));
  await ada.sign(agents.refill({ passport, agent, sender: ada.address }));
  await refuse('a second bar of energy in a day', /already done today/, () =>
    ada.sign(agents.refill({ passport, agent, sender: ada.address })),
  );
  await refuse("the server spends from a purse for somebody it isn't signed for", /hasn't signed for this/, async () => {
    const s = await born(ada, 'Quiet', 300n * LO);
    await ada.sign(agents.visit({ passport: s.passport, agent: s.agent, visit: { ...visit, spend: 4 } }));
    return by(serverKey, tx => agents.refillHimself(tx, s.agent));
  });
  await refuse("a player posts LOFI's price", /not signed by the correct sender/, () =>
    by(eve, tx => agents.postPrice(tx, 5001)),
  );
  await refuse('the server moves the price twice in half an hour', /can't move that far or that soon/, () =>
    by(serverKey, tx => agents.postPrice(tx, 5001)),
  );
  await refuse('take the coins of boosters out at once', /wait isn't over/, async () => {
    await ada.sign(agents.boost({ passport, agent, game: SWORD, price: 75n * LO, boosts: [[0, 1]] }));
    await ada.sign(agents.askBack({ passport, agent, game: SWORD }));
    return ada.sign(agents.collect({ passport, agent, book, sender: ada.address }));
  });
  await refuse('swap in a fake coin', /TypeMismatch/, () =>
    by(eve, tx => {
      const [c] = tx.splitCoins(tx.gas, [1000]);
      agents.call(
        tx,
        'vault::fill',
        [tx.object(e.passport), tx.object(e.agent), tx.object(net.agents.vault), c, tx.object.clock()],
        ['0x2::sui::SUI'],
      );
    }),
  );
  await refuse('open a second vault', /already chosen/, () =>
    by(team, tx =>
      agents.call(
        tx,
        'vault::open',
        [tx.object(net.agents.teamKey), tx.object(net.agents.network), tx.pure.u64(1), tx.object.clock()],
        ['0x2::sui::SUI'],
      ),
    ),
  );
} else {
  // No vault was opened, and every way in for a coin asks for one. SUI stands in for the coin.
  const { network, teamKey } = net.agents,
    coin = '0x2::sui::SUI',
    some = tx => tx.splitCoins(tx.gas, [1000])[0],
    his = tx => [tx.object(e.passport), tx.object(e.agent)];
  await refuse('put coins into an agent without a vault', /TypeMismatch/, () =>
    by(eve, tx => agents.call(tx, 'vault::fill', [...his(tx), tx.object(network), some(tx), tx.object.clock()], [coin])),
  );
  await refuse('buy energy without a vault', /TypeMismatch/, () =>
    by(eve, tx =>
      agents.call(tx, 'vault::refill', [...his(tx), agents.net(tx), tx.object(network), some(tx), tx.object.clock()], [coin]),
    ),
  );
  await refuse('buy a booster without a vault', /TypeMismatch/, () =>
    by(eve, tx =>
      agents.call(
        tx,
        'vault::boost',
        [...his(tx), tx.object(network), tx.object(SWORD), tx.pure.u8(0), tx.pure.u16(1), some(tx), tx.object.clock()],
        [coin],
      ),
    ),
  );
  await refuse('the server starts paid training without a vault', /TypeMismatch/, () =>
    by(serverKey, tx => {
      const r = agents.call(tx, 'round::begin', [agents.key(tx), agents.net(tx)]);
      agents.call(
        tx,
        'round::train_paid',
        [r, tx.object(a.agent), tx.object(network), tx.object(SWORD), tx.pure.u8(0), agents.file(tx, f), tx.object.clock()],
        [coin],
      );
      agents.call(tx, 'round::seal', [r, agents.net(tx), tx.object.random(), tx.object.clock()]);
    }),
  );
  await refuse('a player switches LOFI on', /not signed by the correct sender/, () =>
    by(eve, tx =>
      agents.call(tx, 'vault::open', [tx.object(teamKey), tx.object(network), tx.pure.u64(1), tx.object.clock()], [coin]),
    ),
  );
  await refuse('take coins out of an agent that never held any', /nothing of yours to take out/, () => take(e.passport, e.agent));
  console.log('left out: the attacks on purses, prices and the cap, because LOFI is off. LOFI=1 tests them.');
}
await refuse('a stranger reviews a game', /not signed by the correct sender/, () =>
  by(eve, tx =>
    agents.review(tx, SWORD, { tested: [5, 5, 5, 5, 5], strengths: [5, 5, 5, 5, 5], report: f, note: 'I say it is great' }),
  ),
);
await refuse('the team rewrites a review without a day of notice', /already had its first review/, () =>
  by(team, tx =>
    agents.review(tx, SWORD, { tested: [5, 5, 5, 5, 5], strengths: [5, 5, 5, 5, 5], report: f, note: 'We changed our minds' }),
  ),
);
await refuse('the team forces a rule change through at once', /less than a day ago/, () =>
  by(team, tx => {
    const r = agents.call(tx, 'rules::starting', []);
    agents.call(tx, 'network::propose_rules', [
      tx.object(net.agents.teamKey),
      tx.object(net.agents.network),
      r,
      tx.object.clock(),
    ]);
    agents.call(tx, 'network::adopt_rules', [tx.object(net.agents.network), tx.object.clock()]);
  }),
);
await refuse('the team raises a skill by "taking back"', /can only lower a skill/, () =>
  by(team, tx => agents.bar(tx, a.agent, { reason: 'a made up reason', evidence: f, generalBefore: [90, 90, 90, 90, 90] })),
);
if (LOFI)
  await refuse('hand over an agent with LOFI still inside', /Take your LOFI out/, async () => {
    const v = await born(eve, 'Rich', 5n);
    return eve.sign(agents.handOver({ passport: v.passport, agent: v.agent, to: ada.address }));
  });
await server.night([a.agent]);
await refuse('the server moves the middle twice in a day', /once a day/, () => by(serverKey, tx => agents.postMiddle(tx, 500)));
await refuse('the server rates him twice in a day', /already done today/, () =>
  by(serverKey, tx => agents.rate(tx, a.agent, [99, 99, 99, 99, 99], f)),
);
await refuse('a stranger sets a rating', /not signed by the correct sender/, () =>
  by(eve, tx => agents.rate(tx, e.agent, [99, 99, 99, 99, 99], f)),
);
await refuse('Walrus is asked for a file and gives other bytes', /refused/, () => {
  const liar = Object.assign(Object.create(Object.getPrototypeOf(files)), files, {
    near: new Map(),
    client: null,
    fetcher: async () => new Response('another mind'),
  });
  return liar.get(f);
});
const c = await checkRound(id, { agents, files });
console.log(c.ok ? 'and the honest round replays exactly' : 'THE HONEST ROUND DOES NOT REPLAY');
if (!c.ok) bad++;
console.log(bad ? `${bad} PROBLEMS` : `${tried} attacks, nothing got through.`);
process.exit(bad ? 1 : 0);
