// Everything a player's page needs, with no screen of its own: make an agent, sign a visit, play, teach, watch and read his diary.
// `wallet` is { address, sign(tx) -> digest, signBytes(bytes) -> signature }: any Sui wallet can be wrapped in that shape.
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { Agents, seedOf } from './agents.mjs';
import { Files, browserCache } from './files.mjs';
import { events } from './events.mjs';
import { sha256 } from '@noble/hashes/sha2.js';
import * as kit from '../kit/play.mjs';
import { plan } from '../kit/boosts.mjs';
import { highlights } from '../highlights/find.mjs';
import { moments } from '../highlights/tidy.mjs';

const wordsFor = (what, body, time) => JSON.stringify({ for: 'agents', what, time, body });

export class Player {
  /** keep: something like localStorage, so the visit's helper key survives a reload. It can only ask this server for matches and lessons. */
  constructor({ client, net, server, wallet = null, keep = new Map() }) {
    Object.assign(this, { client, net, server, wallet, keep });
    this.agents = new Agents(client, net);
    this.files = new Files({ client, readers: net.readers, server, cache: browserCache() });
    this.opened = new Map();
  }
  #get(k) {
    return this.keep.getItem ? this.keep.getItem(k) : this.keep.get(k);
  }
  #set(k, v) {
    this.keep.setItem ? this.keep.setItem(k, v) : this.keep.set(k, v);
  }
  #helper(fresh) {
    if (fresh || !this.#get('helper')) this.#set('helper', new Ed25519Keypair().getSecretKey());
    return Ed25519Keypair.fromSecretKey(this.#get('helper'));
  }
  async ask(path, body) {
    const r = await fetch(
      this.server + path,
      body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : undefined,
    ).catch(() => {
      throw new Error("The agents' server is not answering. Your agent is safe on Sui and Walrus. Try again soon.");
    });
    const j = await r.json();
    if (j?.no) throw Object.assign(new Error(j.no), { status: r.status });
    return j;
  }
  /**
   * One signature, whoever pays Sui. own: he is buying something, so the gas is his, and `pay` is what he sends the server for its part of the work.
   * free: making an agent or signing a visit, which the server pays for him. Anything else takes his own gas if he has some, and the gift if not.
   */
  async #sign(tx, how = {}) {
    return this.#send(tx, how).catch(e => {
      // The contract says why in plain words, in the middle of a long technical line. The page shows only those.
      const said = /'E\w+': ([^]+?), in '/.exec(e.message ?? '')?.[1];
      throw said ? Object.assign(new Error(said, { cause: e }), { said }) : e;
    });
  }
  async #send(tx, { own = false, free = false, pay = 0 } = {}) {
    tx.setSenderIfNotSet(this.wallet.address);
    let digest;
    const fees = !!this.net.fees, // a server that doesn't ask for SUI yet covers all of it, as before
      rich = async () => Number((await this.client.core.getBalance({ owner: this.wallet.address })).balance.balance) >= 30_000_000;
    if (own && fees) {
      await this.canPay(pay);
      if (pay) tx.transferObjects([tx.splitCoins(tx.gas, [pay])], this.net.server);
      digest = await this.wallet.sign(tx);
    } else if (!(free && fees) && (await rich())) digest = await this.wallet.sign(tx);
    else {
      const kind = await tx.build({ client: this.client, onlyTransactionKind: true });
      const g = await this.ask('/gift', { kind: btoa(String.fromCharCode(...kind)), sender: this.wallet.address }).catch(async e => {
        if (e.status === 429 && (await rich())) return null; // the day's gifts are used up, and he has some of his own
        throw e;
      });
      if (!g) digest = await this.wallet.sign(tx);
      else {
        const bytes = Uint8Array.from(atob(g.bytes), c => c.charCodeAt(0)),
          mine = await this.wallet.signBytes(bytes);
        const t = await this.client.core.executeTransaction({ transaction: bytes, signatures: [mine, g.signature] });
        if (t.FailedTransaction) throw new Error(t.FailedTransaction.status.error?.message ?? 'Sui refused it');
        digest = t.Transaction.digest;
      }
    }
    const t = await this.client.waitForTransaction({ digest, include: { effects: true, events: true, objectTypes: true } });
    if (t.FailedTransaction) throw new Error(t.FailedTransaction.status.error?.message ?? 'Sui refused it');
    return t.Transaction;
  }

  // ---- what buying costs in SUI ----
  /** What the server asks for its part in something he presses: 'upgrade'. In mist. 0 where it asks for nothing. */
  fee(what) {
    return this.net.fees?.[what] ?? 0;
  }
  /** Has he enough SUI of his own for this payment and for Sui's fee? If not, an error with code 'sui', and `need` and `have` in SUI. */
  async canPay(pay = 0) {
    const { balance } = await this.client.core.getBalance({ owner: this.wallet.address }),
      have = Number(balance.balance),
      need = pay + 20_000_000, // Sui takes less than this for one of these, and wants to see a little more than it takes
      show = n => Number((Math.floor(n / 1e5) / 1e4).toFixed(4));
    if (have < need)
      throw Object.assign(new Error(`This takes about ${show(need)} SUI, and your address has ${show(have)}. Top it up and try again.`), {
        code: 'sui',
        need: show(need),
        have: show(have),
      });
  }
  async #paying(tx, pay) {
    // Kept until the server says it was used or sent back, so a page that closes in between loses nothing.
    this.#set('sent', (await this.#sign(tx, { own: true, pay })).digest);
  }
  /** Whatever SUI of his the server still holds comes home. Nothing is asked when nothing is out. Gives back how much, in mist. */
  async suiBack(agent) {
    const sent = this.#get('sent');
    if (!sent) return 0;
    try {
      const { back } = await this.#tell('sui', agent, { sent });
      this.#set('sent', '');
      return back;
    } catch (e) {
      if (e.status === 400) this.#set('sent', ''); // Sui says it is no payment of his
      else throw e;
      return 0;
    }
  }
  /** Asks for something he paid for. If it fails, what was paid is sent back, now or at his next login. */
  async #bought(what, agent, body) {
    const sent = this.#get('sent');
    try {
      const r = await this.#tell(what, agent, sent ? { ...body, sent } : body);
      if (sent) this.#set('sent', '');
      return r;
    } catch (e) {
      if (sent && e.status) await this.suiBack(agent).catch(() => {});
      throw e;
    }
  }
  /** Somebody is about to buy, so the server makes sure today's price of LOFI is on Sui. */
  async price(agent) {
    return this.net.fees ? this.#tell('price', agent, {}) : null;
  }

  /** sameKey: signed again for a visit that goes on, so this browser keeps the helper it has. If he doesn't sign, nothing is lost. */
  #visit(v, sameKey = false) {
    return {
      games: ['scarblade', 'lofi-of-wall-street'],
      days: 7,
      spend: 0,
      ...v,
      helper: this.#helper(!sameKey).toSuiAddress(),
    };
  }

  /** The first signature: makes the agent, starts his visit and, if asked, puts LOFI in his purse. */
  async create({ name, kind, visit = {}, lofi = 0n }) {
    const t = await this.#sign(this.agents.enlist({ name, kind, visit: this.#visit(visit), lofi, sender: this.wallet.address }), { free: true });
    const e = events(t, 'Enlisted')[0].json;
    await this.ask('/know', { agent: e.agent });
    return { agent: e.agent, passport: e.passport, digest: t.digest };
  }
  /** Coming back: one signature starts a new visit. */
  async visit({ agent, passport, visit = {}, lofi = 0n }) {
    await this.#sign(this.agents.visit({ agent, passport, visit: this.#visit(visit), lofi, sender: this.wallet.address }), { free: true });
    await this.ask('/know', { agent });
  }
  /** Ends his visit now. Nobody can start anything for him until a new one is signed. */
  async endVisit({ agent, passport }) {
    await this.#sign(this.agents.endVisit({ agent, passport }));
  }
  mine() {
    return this.agents.passports(this.wallet.address);
  }

  // ---- LOFI: from the player's own wallet, one signature each. All of it waits until the team switches LOFI on. ----
  /** What this agent has put into a game and what is left: { on, price, burned, purse, spent: { <game>: { boosters, cap } } }, boosters and cap in cents. */
  async lofi(agent) {
    if (!this.agents.lofi) return { on: false };
    const books = [...new Set(Object.keys(this.agents.a.games).map(k => k.split('@')[0]))],
      [vault, purse, ...spent] = await Promise.all([
        this.agents.vault(),
        this.agents.purse(agent),
        ...books.map(b => this.agents.boosted(agent, b)),
      ]);
    return {
      on: true,
      price: Number(vault.price) / 1e6,
      burned: BigInt(vault.burned),
      purse: { free: BigInt(purse?.free ?? 0), held: BigInt(purse?.held ?? 0) },
      spent: Object.fromEntries(books.map((b, i) => [b, spent[i]])),
    };
  }
  async fill({ agent, passport, lofi }) {
    await this.#sign(this.agents.fill({ agent, passport, lofi, sender: this.wallet.address }), { free: true });
  }
  async takeOut({ agent, passport }) {
    await this.#sign(this.agents.takeOut({ agent, passport, sender: this.wallet.address }));
  }
  async chooseCap({ agent, passport, cents }) {
    await this.#sign(this.agents.chooseCap({ agent, passport, cents }));
  }
  /** A full bar of energy for 10 LOFI, once a day. It is burned. */
  async buyEnergy({ agent, passport }) {
    await this.#sign(this.agents.refill({ agent, passport, sender: this.wallet.address }), { own: true });
  }
  /** boosts: [[skill, marks], ...] in one game. The LOFI is lent, not spent: askBack ends the boost, and three days later collect brings it home. */
  async boost({ agent, passport, game, boosts }) {
    const { own } = await this.agents.game(game);
    await this.price(agent);
    await this.#sign(this.agents.boost({ agent, passport, game, price: own.boost_price, boosts }), { own: true });
  }
  /**
   * He works out by himself where boosters help him most: he tries each set in private matches here, against `rival` or an equal of his own.
   * marks: how many booster marks to place. Gives { best: { skills, boosts, win }, tried, without }, wins in per cent, and `boosts` fits `boost`.
   * null where the game has no sets, or he has unlocked none yet.
   */
  async plan(agent, game, { marks = 30, rival = null } = {}) {
    const g = await this.#open(game),
      seat = async id => {
        const [a, p] = await Promise.all([this.agents.agent(id), this.agents.progress(id, g.name)]);
        return (
          p && {
            kind: a.kind,
            mind: await this.files.get(p.mind),
            marks: p.marks,
            boost: p.boost,
            unlocks: p.unlocks,
            gen: a.general,
          }
        );
      },
      [me, foe] = await Promise.all([seat(agent), rival && seat(rival)]);
    if (!me) return null;
    const out = plan(this.opened.get(g.code.hash), me, { rival: foe, marks, each: Number(g.own.boost_each) });
    return out.best && out;
  }
  async askBack({ agent, passport, game }) {
    await this.#sign(this.agents.askBack({ agent, passport, game }));
  }
  async collect({ agent, passport, book }) {
    await this.#sign(this.agents.collect({ agent, passport, book, sender: this.wallet.address }));
  }
  /**
   * What he buys by himself, from his purse, inside what his owner signed for. what: 'energy', or { game, skill, marks }.
   * No signature, and the server pays Sui. While his owner is away the server lets him do the same by himself.
   */
  buys(agent, what) {
    return this.#tell('buys', agent, what === 'energy' ? { energy: true } : what);
  }

  async #tell(what, agent, body) {
    const time = Date.now(),
      { signature } = await this.#helper().signPersonalMessage(
        new TextEncoder().encode(wordsFor(what, { agent, ...body }, time)),
      );
    return this.ask('/' + what, { agent, body, time, signature });
  }
  /** No signature needed for these two: the visit covers them. `rival` is one agent or a list. Seats left over are filled with agents near his level. */
  play(agent, game, rival) {
    return this.#tell('play', agent, rival ? { game, rival } : { game });
  }
  /** He still waits for a rival and his owner calls it off: { left: true }. false means somebody already sits opposite him, and the match counts. */
  leave(agent) {
    return this.#tell('leave', agent, {});
  }
  /** `mentor`: the id of another agent who teaches him in this session, 'house' for the game's own master, or 'best' to let the server choose. */
  train(agent, game, { lesson = null, paid = false, skill, mentor = null } = {}) {
    const body = { game, lesson, paid, ...(paid ? { skill } : {}), ...(mentor ? { mentor } : {}) };
    return paid ? this.#bought('train', agent, body) : this.#tell('train', agent, body);
  }
  /** Raises one of his skills in this game by one, for 1 LOFI from his purse. Half is burned, half goes to the Walrus wallet. Twice a day in each game, and no signature. */
  upgrade(agent, game, skill) {
    return this.train(agent, game, { paid: true, skill });
  }
  /**
   * The same, paid from his owner's wallet. An upgrade is paid from the agent's purse, inside what his owner signed for, so this first puts in what is
   * missing and signs for that price: one signature, which also starts his next 7 days. None when both are already in place.
   * The same signature sends the server the SUI that Sui takes for the training.
   * If the training doesn't come or gives him nothing, the LOFI is back in his purse: `takeOut` brings it home, or the next upgrade uses it.
   * The SUI goes back to his owner's address.
   */
  async raise({ agent, passport, game, skill }) {
    const pay = this.fee('upgrade');
    if (pay) {
      await this.canPay(pay);
      const { visit: v } = await this.agents.agent(agent);
      if (!v || Number(v.until_ms) <= Date.now() + 60_000 || v.helper !== this.#helper().toSuiAddress()) await this.visit({ agent, passport });
      await this.suiBack(agent);
      await this.price(agent);
    }
    const [a, purse, vault, g] = await Promise.all([this.agents.agent(agent), this.agents.purse(agent), this.agents.vault(), this.agents.game(game)]),
      price = BigInt(vault.upgrade_burn),
      worth = BigInt(vault.price) > BigInt(vault.floor) ? BigInt(vault.price) : BigInt(vault.floor),
      cents = Number((price * worth + 9_999_999_999_999n) / 10_000_000_000_000n),
      free = BigInt(purse?.free ?? 0),
      lofi = price > free ? price - free : 0n,
      v = a.visit,
      signed =
        v &&
        !a.oldVisit &&
        Number(v.until_ms) > Date.now() + 60_000 &&
        Number(v.spend) >= cents &&
        v.games.includes(g.name) &&
        v.helper === this.#helper().toSuiAddress();
    if (!signed) {
      const visit = this.#visit({ spend: cents }, true);
      const tx = this.agents.visit({ agent, passport, visit, lofi, sender: this.wallet.address });
      if (pay) await this.#paying(tx, pay);
      else await this.#sign(tx);
      await this.ask('/know', { agent });
    } else if (pay) await this.#paying(lofi ? this.agents.fill({ agent, passport, lofi, sender: this.wallet.address }) : this.agents.tx(), pay);
    else if (lofi) await this.fill({ agent, passport, lofi });
    return this.upgrade(agent, game, skill);
  }
  /** Who can teach in this game, most trained first. With `agent`, only those who can teach him today, and who the server would choose. */
  mentors(game, agent = null) {
    return this.ask('/mentors?' + new URLSearchParams(agent ? { game, agent } : { game }));
  }

  /**
   * Watch a match. It is played again here, from the minds on Walrus and the seed on Sui, so what you see is the result and not a film of it.
   * `beat(state, moves)` is called once a beat. Returns whether this replay gave the same moves and scores as the ones written on Sui.
   */
  async watch(round, number, beat) {
    const { record, same, scores } = await this.#replay(round, number, beat);
    return { record, same, scores };
  }
  /** Reads a game from Sui and opens its file from Walrus, once. */
  async #open(game, code) {
    const g = await this.agents.game(game),
      hash = code ?? g.code.hash;
    if (!this.opened.has(hash))
      this.opened.set(hash, kit.openGame(new TextDecoder().decode(await this.files.get({ ...g.code, hash }))).game);
    return g;
  }
  async #replay(round, number, beat) {
    const r = await this.agents.round(round),
      m = r.matches[number];
    if (!m) throw new Error('There is no such match in this round');
    if (m.record.blob === '0') throw new Error('This match has no result yet');
    const [g, record, ...seats] = await Promise.all([
      this.#open(m.game, m.code),
      this.files.getJson(m.record),
      ...m.seats.map(async s => ({
        kind: s.kind,
        mind: await this.files.get(s.mind),
        marks: s.marks,
        boost: s.boost,
        unlocks: s.unlocks,
        gen: s.general,
      })),
    ]);
    const G = this.opened.get(m.code),
      x = kit.match(G, seats, seedOf(sha256, r.seed, true, number), record.lessons, (s, moves) => beat?.(s, moves, G));
    return { game: g.name, record, same: x.moves === m.moves && x.scores.join() === m.scores.join(), scores: x.scores };
  }
  /** The same replay, all at once: `frames[b]` is what the game shows after beat b. Ready for a scene and for the highlight finder. */
  async film(round, number) {
    const frames = [],
      { game, record, same } = await this.#replay(round, number, (s, _, G) => frames.push(JSON.parse(JSON.stringify(G.show(s)))));
    return { game, record, same, frames };
  }
  /** The best moments of a match, found here from the replay. Pass a film you already have to save the work. */
  async highlights(round, number, { most = 3, film = null } = {}) {
    return moments(highlights, film ?? (await this.film(round, number)), { most });
  }

  // ---- while he is away ----
  /** { on, games: ['scarblade', ...], keep: 0 to 90 }. Leave out what should stay as it is. Returns the settings now in force. */
  away(agent, settings = {}) {
    return this.#tell('away', agent, settings);
  }
  /** His matches, newest first. See MATCH-RECORDS.md. */
  matches(agent, { limit = 20, before = null, game = null, away = false } = {}) {
    const q = new URLSearchParams({ agent, limit });
    if (before) q.set('before', before);
    if (game) q.set('game', game);
    if (away) q.set('away', 1);
    return this.ask('/matches?' + q);
  }
  /** The owner has looked at the list: nothing is new any more. */
  seen(agent) {
    return this.#tell('seen', agent, {});
  }
  diary(agent, pages = 20) {
    return this.ask(`/diary?id=${agent}&pages=${pages}`);
  }
}
