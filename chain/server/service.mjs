// What the server does around the rounds: it knows the agents, listens to their owners, runs the day, and keeps files alive.
// What it remembers can be rebuilt from Sui and Walrus, except the list of agents, which players can hand in again, and their away settings.
import { verifyPersonalMessageSignature } from '@mysten/sui/verify';
import { Transaction } from '@mysten/sui/transactions';
import { normalizeSuiAddress, normalizeStructTag, SUI_TYPE_ARG } from '@mysten/sui/utils';
import { walFor } from '../tools/money.mjs';
import { oneSided } from './pairs.mjs';
import { Matches } from './matches.mjs';
import { Disk, Busy } from './store.mjs';
import { lofiPrice, nextPrice } from './price.mjs';
import { choose } from './choose.mjs';
import { openGame } from './server.mjs';
import { send } from '../client/net.mjs';
import { energyOf, today, REVIEWED } from '../client/agents.mjs';

const MINUTE = 60_000;
/**
 * What a player pays the server in SUI for something he presses himself, in mist. The server signs it for him, so it pays Sui, and this covers it.
 * Matches, free training, saving on Walrus, making an agent, signing a visit and everything an agent does or buys by himself cost a player nothing.
 */
export const FEES = { upgrade: 20_000_000 };
const inSui = n => String(Number((n / 1e9).toFixed(4)));
/** House agents were trained before the launch, so Sui doesn't count their sessions. By their level: see `prepare` in tools/launch-steps.mjs. */
const HOUSE_SESSIONS = { 10: 1, 20: 3, 30: 6, 40: 10, 60: 6 };
/** Said to a player as it is. `code` is the web status. */
export class No extends Error {
  constructor(message, code = 400) {
    super(message);
    this.code = code;
  }
}

/** The words an owner's browser signs with the visit's helper key. The time stops an old request from being sent again. */
export const wordsFor = (what, body, time) => JSON.stringify({ for: 'agents', what, time, body });

export class Service {
  constructor({
    server,
    agents,
    client,
    files,
    signer,
    dir,
    store = new Disk(dir), // or the shared kind, see store.mjs
    log = console.log,
    // After this long without a request, an owner counts as away. Away rounds are at least `every` apart.
    quiet = 30 * MINUTE,
    every = 30 * MINUTE,
    // The hour, UTC, from which the server gives the day's free training to those who haven't had it.
    closing = 20,
    mostGifts = 200,
    net = null,
    finder,
    market = lofiPrice,
    // A player who presses Play waits this long for another owner's agent before the house agent steps in. 0 means no waiting.
    lobbyWait = 60_000, // ms: how long a waiting agent is held for a real opponent before a house agent plays
    lobbyPoll = 1000,
    quietWait = 10_000, // ms: and this long when nobody else has come to this game in the last ten minutes
  }) {
    Object.assign(this, { lobbyWait, lobbyPoll, quietWait: Math.min(quietWait, lobbyWait), market, server, agents, client, files, signer, log, quiet, every, closing, mostGifts, net });
    this.store = store;
    this.matches = new Matches({ store, agents, files, log, finder, ...(store.shared ? { most: 100 } : {}) });
    server.frames = true; // the highlight finder may want to see the match
  }
  /** Reads its notes. `open` in them holds rounds a crash left unfinished: { id, away }. */
  async ready() {
    [this.state] = await this.store.load(['state'], () => ({ agents: [], open: [], gifts: {}, met: {}, score: {}, sui: {}, paid: {} }));
    return this;
  }
  save() {
    this.store.save('state', this.state);
  }
  /** One thing at a time: the server has one wallet, and two transactions from it at once would trip over each other. */
  async alone(job) {
    // What this request already knows is written before the wait, and what others wrote meanwhile is read after it.
    await this.store.flush();
    return this.store
      .alone(async () => {
        if (this.store.shared) {
          await this.ready();
          this.matches.forget();
        }
        try {
          return await job();
        } finally {
          await this.store.flush();
        }
      })
      .catch(e => {
        throw e instanceof Busy ? new No(e.message, 503) : e;
      });
  }

  // ---- listening to owners ----
  /** Puts an agent on the server's list. The agent itself is read from Sui, so there is nothing to lie about. */
  async know(id) {
    id = normalizeSuiAddress(id);
    if (this.state.agents.includes(id)) return this.agents.agent(id);
    const a = await this.agents.agent(id).catch(() => {
      throw new No('There is no such agent on Sui', 404);
    });
    if (a.house) throw new No('House agents have no owner');
    this.state.agents.push(id);
    this.save();
    await this.#arrived(a);
    return a;
  }
  /** A new agent's owner is here right now. One with a past had a list on some other server, or on this one before its disk was lost. */
  async #arrived(a) {
    await this.matches.load([a.id]);
    const me = this.matches.of(a.id);
    if (!me.fresh) return;
    me.asked = Date.now();
    if (a.diary_pages) {
      const r = await this.matches.rebuild(a.id);
      if (this.store.shared) await r?.done;
      return;
    }
    me.fresh = false;
    this.matches.save(a.id);
  }
  /** Checks that a request was signed with the helper key the owner named on Sui for this visit. */
  async owner(what, { agent, body, time, signature }) {
    if (!Number.isInteger(time) || Math.abs(Date.now() - time) > 2 * MINUTE)
      throw new No('This request is too old. Try again', 401);
    if (typeof signature !== 'string' || signature.length > 400) throw new No('This request was not signed for this agent', 401);
    const a = await this.know(agent),
      v = a.visit;
    if (!v || Number(v.until_ms) <= Date.now()) throw new No('Sign a new visit first', 401);
    const key = await verifyPersonalMessageSignature(
      new TextEncoder().encode(wordsFor(what, { agent, ...body }, time)),
      signature,
      { offline: true },
    ).catch(() => null);
    if (!key || key.toSuiAddress() !== normalizeSuiAddress(v.helper) || BigInt(v.helper) === 0n)
      throw new No('This request was not signed for this agent', 401);
    if (!(await this.store.once(signature))) throw new No('This request was already used', 401);
    await this.matches.load([a.id]);
    this.matches.of(a.id).asked = Date.now();
    this.matches.save(a.id);
    return a;
  }
  async game(id) {
    const g = await this.server.game(id).catch(() => {
      throw new No('There is no such game', 404);
    });
    if (g.state !== REVIEWED) {
      this.server.games.delete(id);
      throw new No('This game is waiting for review. The server only runs games whose code the team has read');
    }
    return g;
  }
  /** Remembers who met whom, so tomorrow's rivals are new ones. */
  #remember(matches, done, d = today()) {
    const met = (this.state.met ??= {}),
      score = (this.state.score ??= {}),
      homes = new Set(this.agents.a.house.map(h => h.agent));
    // Everybody against everybody at the table: who finished ahead of whom.
    for (const { number, scores } of done.matches) {
      const { agents } = matches[number];
      agents.forEach((a, i) =>
        agents.forEach((b, k) => {
          if (i !== k && scores[i] !== scores[k] && !homes.has(a) && !homes.has(b))
            ((score[a] ??= {})[b] ??= [0, 0])[scores[i] > scores[k] ? 0 : 1]++;
        }),
      );
    }
    for (const { agents } of matches) for (const a of agents) for (const b of agents) if (a !== b) (met[a] ??= {})[b] = d;
    for (const m of Object.values(met)) for (const [b, day] of Object.entries(m)) if (day < d - 14) delete m[b];
    this.save();
  }
  /** Enough energy for one more match, or a plain answer that says when. */
  async #rested(a) {
    const e = energyOf(a, await this.agents.rules());
    if (e.matches) return;
    const m = Math.max(1, Math.ceil((e.next_match_ms - Date.now()) / MINUTE));
    throw new No(
      `He is out of energy. Rest gives him the next match in ${m >= 60 ? `${Math.floor(m / 60)} h ` : ''}${m % 60} min`,
      429,
    );
  }
  /** Runs a round and remembers it until every result is delivered. fee: what a player paid for it, given back if it brings him nothing. */
  async round(what, away = false, fee = null) {
    const id = await this.server.open(what, plans => this.#plans(plans));
    this.state.open.push({ id, away, ...(fee ? { fee } : {}) });
    this.save();
    if (what.sessions) await this.store.flush();
    return this.finish(id).catch(e => {
      throw Object.assign(e, { opened: true }); // it is on Sui, and the next run finishes it
    });
  }
  /**
   * The plans of trainings that have started, so another run can finish them after a crash. They reach Walrus with the results, and then leave this list.
   * A document of its own, written at once: what a player paid is not written down before his round is on Sui.
   */
  async #plans(add = {}, drop = []) {
    const d = today(),
      [doc] = await this.store.load(['plans'], () => ({ plans: {} }));
    for (const [hash, text] of Object.entries(add)) doc.plans[hash] = { day: d, text };
    for (const [hash, p] of Object.entries(doc.plans)) if (drop.includes(hash) || p.day < d - 7) delete doc.plans[hash];
    await this.store.write('plans', doc);
  }
  async finish(id) {
    const { away = false, fee = null } = this.state.open.find(x => x.id === id) ?? {},
      used = [],
      done = await this.server.finish(id, async hash => {
        const [doc] = await this.store.load(['plans'], () => ({ plans: {} }));
        used.push(hash);
        return doc.plans[hash]?.text;
      });
    if (used.length) await this.#plans({}, used);
    if (fee && (await this.#marks(fee.agent, fee.book)) <= fee.had) {
      this.#give(fee.owner, fee.n);
      await this.#home(fee.owner).catch(e => this.log('sui', e.message));
    }
    // The list is a convenience. Nothing that goes wrong in it may keep a round open.
    try {
      await this.matches.load(done.matches.flatMap(({ full }) => full.record.seats.filter(s => !s.house).map(s => s.agent)));
      for (const { full } of done.matches) this.matches.add({ ...full, gameId: full.game }, { away });
      // A crash may have come between the results on Sui and this list, so whatever this run didn't write is read back.
      const r = await this.agents.round(id);
      for (let n = 0; n < r.matches.length; n++)
        if (!done.matches.some(m => m.number === n)) await this.matches.fetch(id, n, { away });
    } catch (e) {
      this.log('list', id, e.message);
    }
    this.state.open = this.state.open.filter(x => x.id !== id);
    this.save();
    return done;
  }
  /** One match now. With `rival`, one agent or a list, the owner picked them, so it pays less. Empty chairs are filled with agents near his level. */
  async play(r) {
    const a = await this.owner('play', r),
      { game, rival } = r.body;
    const { seats } = await this.game(game),
      picked = [rival ?? []].flat().map(x => normalizeSuiAddress(String(x)));
    if (picked.length >= seats) throw new No(`This game has ${seats} seats, so pick ${seats - 1} at most`);
    if (new Set([a.id, ...picked]).size !== picked.length + 1) throw new No('Every seat needs a different agent');
    if (!picked.length) return this.#lobbyPlay(a, game);
    return this.alone(async () => {
      await this.#rested(await this.agents.agent(a.id));
      {
        // Somebody else's agent keeps half his energy for his own owner, so nobody can wear him out.
        const rules = await this.agents.rules();
        for (const id of picked) {
          const b = await this.agents.agent(id).catch(() => {
            throw new No('There is no such agent on Sui', 404);
          });
          if (!b.house && energyOf(b, rules).left < rules.full_energy / 2 + rules.match_energy)
            throw new No(`${b.name} is resting. Pick somebody else, or try again later`, 429);
        }
        const [more] =
          picked.length + 1 < seats
            ? await this.server.pairs(
                game,
                [a.id],
                this.agents.a.house.map(h => h.agent).filter(h => !picked.includes(h)),
                { met: this.state.met, seats: seats - picked.length },
              )
            : [{ agents: [a.id] }];
        if (!more) throw new No('He is barred, or his visit has run out');
        const matches = [{ game, chosen: true, agents: [a.id, ...picked, ...more.agents.slice(1)] }],
          done = await this.round({ matches });
        this.#remember(matches, done);
        return done;
      }
    });
  }

  // ---- the lobby: other owners' agents first, the house only when nobody comes ----
  // Who is waiting is a small table of its own in the store, one field per agent, so it is written without taking the wallet.
  // { agent: { game, owner, at, sat?, round? } }. `sat` is set the moment he is picked, `round` when he was played, and tells him his wait is over.
  // An owner who changes his mind leaves `x:agent` beside it: a field of its own, so that picking him and leaving never overwrite each other.
  async #lobby(change = null) {
    const [doc] = await this.store.load(['lobby'], () => ({ lobby: {} }));
    if (change) {
      change(doc.lobby);
      this.store.save('lobby', doc);
      await this.store.flush();
    }
    return doc.lobby;
  }
  /** Who came to play which game, and when he last did: { 'game:agent': ms }. */
  async #came(now = null) {
    const [doc] = await this.store.load(['came'], () => ({ came: {} }));
    if (now) {
      for (const [k, at] of Object.entries(doc.came)) if (at < Date.now() - 10 * MINUTE) delete doc.came[k];
      doc.came[now] = Date.now();
      this.store.save('came', doc);
      await this.store.flush();
    }
    return doc.came;
  }
  /** Agents of other owners who wait for this game right now and haven't been picked yet. Entries older than a wait are forgotten. */
  async #waiting(game, except = null) {
    const lobby = await this.#lobby(),
      late = Date.now() - this.lobbyWait - 30_000;
    return Object.entries(lobby)
      .filter(([id, w]) => id !== except && w.game === game && !w.sat && !w.round && w.at > late && !lobby['x:' + id])
      .map(([id]) => id);
  }
  /** Real agents only, and not two who met within the days a rival must wait. What the server remembers of who met whom is all there is to go by. */
  async #strangers(game, ids) {
    const { same_rival_days: days } = await this.agents.rules(),
      d = today(),
      met = this.state.met ?? {};
    return (await this.server.pairs(game, ids, [], { met })).filter(({ agents }) =>
      agents.every(x => agents.every(y => x === y || d - (met[x]?.[y] ?? -999) >= days)),
    );
  }
  /** Marks waiting agents as played, and clears out the ones that waited in vain. */
  async #seat(round, ids, drop = []) {
    await this.#lobby(l => {
      for (const id of ids) if (l[id]) l[id].round = round;
      for (const id of drop) {
        delete l[id];
        delete l['x:' + id];
      }
      for (const [id, w] of Object.entries(l)) if (w.at < Date.now() - 10 * MINUTE) delete l[id];
    });
  }
  /** His owner doesn't want to wait for a rival any more. Until somebody sits opposite him nothing has happened: no match, no energy, no record. After that he plays. */
  async leave(r) {
    const a = await this.owner('leave', r),
      w = (await this.#lobby())[a.id];
    if (!w || w.sat || w.round) return { left: false };
    await this.#lobby(l => (l['x:' + a.id] = { at: Date.now() }));
    return { left: !(await this.#lobby())[a.id]?.sat };
  }
  /** Sits these two down. Each side writes first and looks second, so a player who leaves in the same moment is either seated or gone, never both. */
  async #sit(ids) {
    await this.#lobby(l => {
      for (const id of ids) if (l[id]) l[id].sat = Date.now();
    });
    const now = await this.#lobby(),
      gone = ids.filter(id => now['x:' + id]);
    if (gone.length)
      await this.#lobby(l => {
        for (const id of ids) if (l[id] && !gone.includes(id)) delete l[id].sat;
      });
    return !gone.length;
  }
  /**
   * Plays an agent whose owner is here and pressed Play. He joins the lobby; if another owner's agent of about his level is waiting,
   * the two play each other. If not, he waits a few seconds for one to come, then plays a house agent. The house is the fallback, never the plan.
   */
  async #lobbyPlay(a, game) {
    const left = ({ round }) => ({ round, matches: [], sessions: [], matched: true }),
      mine = async () => (await this.#lobby())[a.id],
      gone = async () => this.lobbyWait > 0 && !!(await this.#lobby())['x:' + a.id],
      join = () =>
        this.#lobby(l => {
          l[a.id] = { game, owner: a.owner, at: Date.now() };
          delete l['x:' + a.id];
        });
    // Waiting only helps when somebody may come: another player who was here for this game within ten minutes.
    const busy = async () =>
      Object.entries(await this.#came()).some(([k, at]) => k.startsWith(game) && !k.endsWith(a.id) && at > Date.now() - 10 * MINUTE);
    if (this.lobbyWait > 0) await Promise.all([join(), this.#came(game + ':' + a.id)]);
    const attempt = last =>
      this.alone(async () => {
        const w = this.lobbyWait > 0 && (await mine());
        if (w?.round) return { taken: w };
        if (await gone()) return { gone: true };
        await this.#rested(await this.agents.agent(a.id));
        const homes = this.agents.a.house.map(h => h.agent),
          waiting = await this.#waiting(game, a.id),
          options = { met: this.state.met };
        // Real agents only first. Only when this is the last try does the house join in.
        let pair = waiting.length ? (await this.#strangers(game, [a.id, ...waiting])).find(m => m.agents.includes(a.id)) : null;
        if (!pair && (last || this.lobbyWait <= 0)) [pair] = await this.server.pairs(game, [a.id], homes, options);
        if (!pair) return last ? Promise.reject(new No('He is barred, or his visit has run out')) : null;
        if (this.lobbyWait > 0 && !(await this.#sit(pair.agents))) return (await gone()) ? { gone: true } : null;
        const done = await this.round({ matches: [pair] });
        this.#remember([pair], done);
        await this.#seat(done.round, pair.agents.filter(x => x !== a.id), [a.id]);
        return { done };
      });
    try {
      let r = await attempt(this.lobbyWait <= 0);
      const since = Date.now();
      while (!r && Date.now() < since + ((await busy()) ? this.lobbyWait : this.quietWait)) {
        await new Promise(ok => setTimeout(ok, this.lobbyPoll));
        const w = await mine();
        if (w?.round) r = { taken: w };
        else if (!w) break;
        else if (!w.sat && (await gone())) r = { gone: true };
      }
      // A rival who leaves in the last moment leaves him one more try, and then the house plays him.
      r ??= (await attempt(true)) ?? (await attempt(true)) ?? { gone: true };
      if (r.gone) {
        await this.#seat(null, [], [a.id]);
        return { left: true, matches: [], sessions: [] };
      }
      if (r.taken) {
        await this.#seat(null, [], [a.id]);
        return left(r.taken);
      }
      return r.done;
    } catch (e) {
      if (this.lobbyWait > 0) await this.#seat(null, [], [a.id]).catch(() => {});
      throw e;
    }
  }
  async train(r) {
    const a = await this.owner('train', r),
      { game, lesson = null, paid = false, skill, mentor = null, sent } = r.body;
    const g = await this.game(game);
    if (paid === true && !this.agents.lofi) throw new No("LOFI isn't switched on yet");
    if (paid === true && !g.own.burns_a_day) throw new No('Skills in this game are not upgraded with LOFI');
    if (paid === true && !(Number.isInteger(skill) && g.skills[skill])) throw new No('Say which skill to upgrade');
    if (paid === true && mentor) throw new No('A mentor teaches in the free session only');
    const who = mentor && (await this.mentor(game, a, mentor));
    const what = { sessions: [{ game, agent: a.id, lesson, paid: paid === true, skill, mentor: who }] };
    if (paid !== true) return this.alone(() => this.round(what));
    const book = this.server.book(g);
    return this.alone(() =>
      this.#sold(a, 'upgrade', sent, async () => {
        await this.fresh();
        const had = await this.#marks(a.id, book);
        return this.round(what, false, { owner: normalizeSuiAddress(a.owner), n: FEES.upgrade, agent: a.id, book, had });
      }),
    );
  }
  async #marks(agent, book) {
    return ((await this.agents.progress(agent, book))?.marks ?? []).reduce((x, y) => x + Number(y), 0);
  }

  // ---- SUI from players ----
  // Whoever buys something pays what Sui takes for it: his own signature sends that SUI here, and the request that follows names the payment.
  // It is used at once. What isn't used goes back to the address it came from: when something fails, when he asks, or an hour later by itself.
  // `sui` is what the server holds for whom, in mist: { address: { n, at } }. `paid` is every payment already counted: { digest: day }.
  held(owner) {
    return this.state.sui?.[normalizeSuiAddress(owner)]?.n ?? 0;
  }
  #give(owner, n) {
    owner = normalizeSuiAddress(owner);
    this.state.sui ??= {};
    this.state.sui[owner] = { n: this.held(owner) + n, at: Date.now() };
    this.save();
  }
  #take(owner, n) {
    owner = normalizeSuiAddress(owner);
    const left = this.held(owner) - n;
    if (left > 0) this.state.sui[owner].n = left;
    else delete this.state.sui[owner];
    this.save();
  }
  /** Counts one payment, once. Everything about it is read from Sui: who sent it, that it went through, and how much came here. */
  async #count(a, digest) {
    if (typeof digest !== 'string' || !/^[1-9A-HJ-NP-Za-km-z]{40,46}$/.test(digest)) throw new No('That is not a payment');
    const paid = (this.state.paid ??= {}),
      d = today();
    if (paid[digest]) return;
    const me = normalizeSuiAddress(this.signer.toSuiAddress()),
      sui = normalizeStructTag(SUI_TYPE_ARG),
      late = () => new No("Sui doesn't show your payment yet. Try again in a moment", 425),
      end = Date.now() + 20_000;
    let n = 0;
    for (;;) {
      const r = await this.client.core
          .waitForTransaction({ digest, include: { balanceChanges: true }, timeout: Math.max(1000, end - Date.now()) })
          .catch(() => Promise.reject(late())),
        t = r.Transaction;
      if (!t) throw new No('That payment did not go through');
      if (t.sender !== normalizeSuiAddress(a.owner)) throw new No('That payment came from another address');
      if (t.timestampMs && t.timestampMs < Date.now() - 14 * 86_400_000) throw new No('That payment is too old');
      n = (t.balanceChanges ?? [])
        .filter(b => normalizeSuiAddress(b.address) === me && normalizeStructTag(b.coinType) === sui)
        .reduce((x, b) => x + Number(b.amount), 0);
      if (n > 0) break;
      // A payment that just went through can be listed a moment before its sums are. Only a finished one is called empty.
      if (t.timestampMs) throw new No('That payment sent no SUI here');
      if (Date.now() > end) throw late();
      await new Promise(go => setTimeout(go, 700));
    }
    for (const [k, day] of Object.entries(paid)) if (day < d - 30) delete paid[k];
    paid[digest] = d;
    this.#give(a.owner, n);
  }
  /** Does what he paid for. If it can't be done, his SUI goes home before he hears why. */
  async #sold(a, what, sent, job) {
    const n = FEES[what];
    if (sent) await this.#count(a, sent);
    if (this.held(a.owner) < n)
      throw new No(`This takes ${inSui(n)} SUI from your own address. Open the page again and try once more`, 402);
    // Nothing is written down yet: if this run dies before the end, the payment counts as never used and he gets it back.
    this.#take(a.owner, n);
    try {
      return await job();
    } catch (e) {
      if (!e.opened) {
        this.#give(a.owner, n);
        await this.#home(a.owner).catch(x => this.log('sui', x.message));
      }
      throw e;
    }
  }
  /** Sends back everything the server holds for one address. It is taken off the list first, and put back only if it never left. */
  async #home(owner) {
    owner = normalizeSuiAddress(owner);
    const n = this.held(owner);
    if (!n) return 0;
    const tx = new Transaction();
    tx.setSender(this.signer.toSuiAddress());
    tx.transferObjects([tx.splitCoins(tx.gas, [n])], owner);
    const bytes = await tx.build({ client: this.client }),
      digest = await tx.getDigest({ client: this.client }),
      { signature } = await this.signer.signTransaction(bytes);
    this.#take(owner, n);
    await this.store.flush();
    const t = await this.client.core
      .executeTransaction({ transaction: bytes, signatures: [signature] })
      .catch(() => this.client.core.waitForTransaction({ digest, timeout: 15_000 }).catch(() => null));
    if (!t?.Transaction) {
      this.#give(owner, n);
      throw new No("Your SUI couldn't be sent back just now. It is still yours, and the server tries again", 503);
    }
    await this.client.core.waitForTransaction({ digest, timeout: 15_000 }).catch(() => {});
    return n;
  }
  /** An owner asks for what the server still holds for him. `sent`: a payment it may not have counted yet. */
  async suiBack(r) {
    const a = await this.owner('sui', r);
    return this.alone(async () => {
      if (r.body.sent) await this.#count(a, r.body.sent);
      return { back: await this.#home(a.owner) };
    });
  }

  // ---- LOFI ----
  /** Something he buys by himself, from his purse. His owner's visit says how much he may spend, and Sui holds him to it, and boosters to the cap. */
  async buys(r) {
    const a = await this.owner('buys', r),
      { energy, game, skill, marks } = r.body;
    if (!this.agents.lofi) throw new No("LOFI isn't switched on yet");
    if (energy !== true) {
      await this.game(game);
      if (![skill, marks].every(n => Number.isInteger(n) && n >= 0 && n < 256) || !marks)
        throw new No('Say which skill, and how many');
    }
    return this.alone(async () => {
      await this.fresh();
      const tx = new Transaction();
      if (energy === true) this.agents.refillHimself(tx, a.id);
      else this.agents.boostHimself(tx, a.id, game, skill, marks);
      const t = await send(this.client, this.signer, tx);
      return { done: t.digest };
    });
  }
  /** What he could buy in each of his games right now: how many boosters his purse, his owner's limit, the cap and the game leave him. */
  async #shelf(a) {
    await this.matches.load([a.id]);
    const [purse, till, games] = await Promise.all([this.agents.purse(a.id), this.agents.vault(), this.#games()]),
      cents = Math.max(Number(till.price), Number(till.floor)) / 1e4; // for one LOFI
    return (
      await Promise.all(
        this.#his(games, a).map(async ({ id, g }) => {
          const book = this.server.book(g),
            [p, mine, sum] = await Promise.all([
              this.agents.progress(a.id, book),
              this.agents.boosters(a.id, book),
              this.agents.boosted(a.id, book),
            ]),
            price = Number(g.own.boost_price);
          if (!p || !price || mine?.ready_ms) return null; // not in this game yet, or his boosters are on their way home
          const one = Math.ceil((price / 1e9) * cents),
            lot = Math.min(
              Math.floor(Number(purse?.free ?? 0) / price),
              Math.floor(Number(a.visit.spend) / one),
              Math.floor((sum.cap - sum.boosters) / one),
              Number(g.own.boost_most) - p.boost.reduce((x, y) => x + Number(y), 0),
            );
          return lot > 0 ? { id, g, book, p, lot } : null;
        }),
      )
    ).filter(Boolean);
  }
  /**
   * While his owner is away: he tries out in private what his LOFI would do for him, and buys what helps most. His owner has signed how much he may
   * spend, has left LOFI with him and has Agentic duel on; Sui holds him to all of it and to the cap. The server pays Sui.
   */
  async shops(id, until = Infinity) {
    let a = await this.agents.agent(id),
      shelf = await this.#shelf(a);
    if (!shelf.length) return null;
    const why = { at: Date.now(), got: [], tried: 0, matches: 0 };
    try {
      await this.alone(() => this.fresh());
      for (let turn = 0; turn < 3 && Date.now() < until; turn++) {
        if (turn) a = await this.agents.agent(id);
        shelf = await this.#shelf(a);
        let best = null;
        for (const { id: game, g, book, p, lot } of shelf) {
          const G = await openGame(this.files, g.code, this.server.cache),
            me = {
              kind: a.kind,
              mind: await this.files.get(p.mind),
              marks: p.marks.map(Number),
              boost: p.boost.map(Number),
              unlocks: Number(p.unlocks),
              gen: a.general.map(Number),
            },
            r = choose(G, me, { lot, each: Number(g.own.boost_each), seed: id + turn + today() });
          why.tried += r.tried;
          why.matches += r.matches;
          if (r.best && (!best || r.best.win - r.best.base > best.win - best.base)) best = { ...r.best, game, book };
        }
        if (!best) break;
        await this.alone(async () => {
          const tx = new Transaction();
          for (const [skill, marks] of best.list) this.agents.boostHimself(tx, id, best.game, skill, marks);
          await send(this.client, this.signer, tx);
        });
        for (const [k, n] of best.list)
          why.got.push({ book: best.book, k, n, win: Math.round(best.win), base: Math.round(best.base) });
      }
    } catch (e) {
      this.log('shops', id, e.said ?? e.message);
    }
    await this.alone(async () => {
      await this.matches.load([id]);
      this.matches.of(id).chose = why;
      this.matches.save(id);
    });
    return why;
  }
  /** Everybody who is alone, may spend and hasn't thought about it today. A few in one run, so the matches are never late. */
  async shopping(until = Infinity, most = 5) {
    if (!this.agents.lofi) return 0;
    const d = today();
    let seen = 0,
      bought = 0;
    for (let i = 0; i < this.state.agents.length && seen < most; i += 30)
      for (const a of await this.#free(this.state.agents.slice(i, i + 30), d)) {
        if (seen >= most || Date.now() > until) break;
        await this.matches.load([a.id]);
        if (!Number(a.visit.spend) || !this.#gone(a.id) || Date.now() - (this.matches.of(a.id).chose?.at ?? 0) < 20 * 60 * MINUTE) continue;
        const why = await this.shops(a.id, until).catch(e => this.log('shops', a.id, e.message));
        if (why) seen++;
        bought += why?.got.length ?? 0;
      }
    return bought;
  }
  /**
   * Makes sure Sui has today's price of LOFI, so the cap in dollars is true. Called only when somebody is about to buy: nobody pays for a price
   * that nobody uses. Sui lets one step move it a quarter at most, so after a big jump up, buying waits until Sui has caught up.
   */
  async fresh(now = Date.now()) {
    if (!this.agents.lofi) throw new No("LOFI isn't switched on yet");
    const till = await this.agents.vault(),
      age = now - Number(till.price_ms);
    let price = Number(till.price),
      market;
    try {
      market = await this.market(this.net?.lofi ?? this.agents.a.coin);
    } catch (e) {
      this.log('price', e.message);
      if (age > 5.5 * 60 * MINUTE) throw new No("LOFI's price can't be checked right now. Try again in a few minutes", 503);
      return { price };
    }
    const next = nextPrice(now, till, market);
    if (next) {
      const tx = new Transaction();
      this.agents.postPrice(tx, next);
      await send(this.client, this.signer, tx);
      price = next;
    }
    if (market > price * 1.25) throw new No('LOFI has just jumped in price, and Sui follows it in steps. Try again in half an hour', 409);
    return { price };
  }
  /** An owner is about to buy something, and his own signature needs the price too. */
  async price(r) {
    await this.owner('price', r);
    return this.alone(() => this.fresh());
  }

  // ---- one agent teaching another ----
  /** Everybody who can teach in this game, most trained first. The list is read again every few minutes. */
  async #teachers(game) {
    const book = this.server.book(await this.game(game)),
      old = (this.teachers ??= new Map()).get(game);
    if (old && Date.now() - old.at < 5 * MINUTE) return old.list;
    const d = today(),
      list = (
        await Promise.all(
          [...this.agents.a.house.map(h => h.agent), ...this.state.agents.slice(-500)].map(async id => {
            const [a, p] = await Promise.all([this.agents.agent(id), this.agents.progress(id, book)]);
            if (!p || a.barred_until > d) return null;
            const sessions = a.house ? (HOUSE_SESSIONS[a.general[0]] ?? 1) : p.sessions;
            return (
              sessions > 0 && {
                agent: id,
                name: a.name,
                kind: a.kind,
                house: a.house,
                master: a.house && a.general[0] === 60,
                sessions,
                taught: a.taught,
                owner: a.owner,
              }
            );
          }),
        )
      )
        .filter(Boolean)
        .sort((x, y) => y.sessions - x.sessions || y.taught - x.taught);
    this.teachers.set(game, { at: Date.now(), list });
    return list;
  }
  /** Who the server would choose for him, or null when he learns more alone: another agent of the same owner, or the house master at the start. */
  #best(list, a, sessions, skip = new Set()) {
    const can = list.filter(t => t.agent !== a.id && t.sessions > sessions && !skip.has(t.agent));
    return can.find(t => t.owner === a.owner && t.sessions >= 2 * sessions && t.sessions >= 6) ?? can.find(t => t.master) ?? null;
  }
  async #sessions(game, id) {
    return (await this.agents.progress(id, this.server.book(await this.server.game(game))))?.sessions ?? 0;
  }
  async mentors({ game, agent }) {
    if (!game) throw new No('Say which game');
    const list = await this.#teachers(game),
      show = ({ owner, ...t }, a) => (a ? { ...t, yours: owner === a.owner } : t);
    if (!agent) return { mentors: list.slice(0, 100).map(t => show(t)), best: null };
    const a = await this.know(agent),
      n = await this.#sessions(game, a.id),
      can = list.filter(t => t.agent !== a.id && (t.house || t.sessions > n));
    return { mentors: can.slice(0, 100).map(t => show(t, a)), best: this.#best(list, a, n)?.agent ?? null };
  }
  /** Turns what the owner asked for into an agent's id, or says why it can't be. Sui checks the same rules again. */
  async mentor(game, a, asked) {
    const list = await this.#teachers(game),
      n = await this.#sessions(game, a.id);
    if (asked === 'best') return this.#best(list, a, n)?.agent ?? null;
    if (asked === 'house') return list.find(t => t.master)?.agent ?? null;
    const id = normalizeSuiAddress(String(asked));
    if (id === a.id) throw new No('Nobody can be his own mentor');
    const [m, p] = await Promise.all([
      this.agents.agent(id).catch(() => {
        throw new No('There is no such agent on Sui', 404);
      }),
      this.agents.progress(id, this.server.book(await this.server.game(game))),
    ]);
    if (!p) throw new No(`${m.name} doesn't know this game`);
    if (m.barred_until > today()) throw new No(`${m.name} is sitting out, so he can't teach`);
    if (!m.house && p.sessions <= n)
      throw new No(`${m.name} has not trained more than he has, so there is nothing to learn from him yet`);
    return id;
  }

  // ---- the day ----
  /**
   * Called every few minutes. Finishes what a crash left open, lets agents play while their owners are away, and rates everybody at night.
   * until: when a host that allows only so long per run wants it to stop. The next run goes on where this one stopped. rest: no away play this time.
   */
  async tick(now = new Date(), { until = Infinity, rest = false } = {}) {
    const d = today(now.getTime()),
      h = now.getUTCHours(),
      out = {};
    await this.alone(async () => {
      await this.refill().catch(e => this.log('refill', e.message));
      for (const [owner, { at }] of Object.entries(this.state.sui ?? {}))
        if (at < now.getTime() - 60 * MINUTE) await this.#home(owner).catch(e => this.log('sui', e.message));
      for (const { id } of [...this.state.open])
        await this.finish(id).catch(e => this.log('round', id, 'is still open:', e.message));
      await this.moveVisits().catch(e => this.log('old visits', e.said ?? e.message));
    });
    if (!rest && now.getTime() - (this.state.lastAway ?? 0) >= this.every) {
      this.state.lastAway = now.getTime();
      this.save();
      const bought = await this.shopping(Math.min(until, Date.now() + 60_000)).catch(e => this.log('shops', e.message));
      if (bought) out.bought = bought;
      const away = await this.awayPlay(d, h >= this.closing, until);
      if (away.sessions || away.matches) out.away = away;
    }
    if (h >= 23 && this.state.night !== d)
      await this.alone(async () => {
        if (this.state.night === d) return;
        out.night = await this.server.night(this.state.agents, d);
        // Agents whose wins look fed. The team looks at their matches; nothing happens to them by itself.
        out.look_at = Object.entries(this.state.score ?? {})
          .filter(([, s]) => oneSided(s) >= 0.12)
          .map(([a]) => a);
        out.kept = await this.keep();
        this.state.night = d;
        this.save();
      });
    return out;
  }
  /** A visit signed with the first package (an old page still open) can be spent through it by anyone, until it is moved. */
  async moveVisits() {
    if (!this.agents.a.added) return; // not upgraded yet
    const old = [];
    for (const id of this.state.agents) if ((await this.agents.agent(id)).oldVisit) old.push(id);
    for (let i = 0; i < old.length; i += 50) {
      const tx = this.agents.tx();
      for (const id of old.slice(i, i + 50)) this.agents.moveVisit(tx, id);
      await this.server.send(tx);
    }
  }
  /** The games he plays alone: reviewed, in his visit, and not switched off by his owner. */
  #his(games, a) {
    const { games: picked } = this.matches.of(a.id).away;
    return games.filter(({ g }) => a.visit.games.includes(g.name) && (!picked || picked.includes(g.name)));
  }
  async #games() {
    const all = await Promise.all(Object.values(this.agents.a.games).map(async id => ({ id, g: await this.server.game(id) }))),
      sum = v => v.reduce((x, y) => x + y, 0);
    // The five grow by one session a day, so the game that teaches most goes first.
    return all.filter(x => x.g.state === REVIEWED).sort((x, y) => sum(y.g.strengths) - sum(x.g.strengths));
  }
  /** Those of `ids` who may do something alone right now: switched on, not barred, and inside a visit that lasts long enough to finish it. */
  async #free(ids, d) {
    await this.matches.load(ids);
    const on = ids.filter(id => this.matches.of(id).away.on);
    return (await Promise.all(on.map(id => this.agents.agent(id)))).filter(
      a => a.visit && Number(a.visit.until_ms) > Date.now() + 2 * MINUTE && a.barred_until <= d,
    );
  }
  #gone(id) {
    return Date.now() - this.matches.of(id).asked >= this.quiet;
  }
  /**
   * While owners are away. Each agent whose owner has asked for nothing for a while plays one match, if his bar holds it and what his owner
   * wants kept. He takes turns between his games. In small groups, so an owner who comes back never waits behind everybody.
   */
  async awayPlay(d, evening, until = Infinity) {
    const out = { sessions: 0, matches: 0 },
      all = this.state.agents,
      from = (this.state.from ?? 0) % Math.max(1, all.length),
      ids = [...all.slice(from), ...all.slice(0, from)],
      // Agents of one group who found no real rival wait here for the next group, so owners in different groups can meet.
      carry = new Map();
    for (let i = 0; i < ids.length; i += 30) {
      if (Date.now() > until) {
        this.state.from = from + i;
        this.save();
        break;
      }
      await this.#awayRun({ ids: ids.slice(i, i + 30), played: new Set(), skip: new Set(), carry, last: i + 30 >= ids.length }, d, evening, out);
    }
    // Whoever was left without a real rival, because the run was cut short, plays the house now.
    if (carry.size) await this.#awayRun({ ids: [], played: new Set(), skip: new Set(), carry, last: true }, d, evening, out);
    return out;
  }
  async #awayRun(pass, d, evening, out) {
    // One agent whose mind is gone from Walrus must not keep the others from playing: leave him out and go on.
    for (let again = true; again;)
      again = await this.alone(() => this.#awayGroup(pass, d, evening, out)).then(
        () => false,
        e => {
          this.log('away', e.message);
          return !!e.lost && !pass.skip.has(e.lost) && !!pass.skip.add(e.lost);
        },
      );
  }
  async #awayGroup({ ids, played, skip, carry, last }, d, evening, out) {
    const houses = this.agents.a.house.map(h => h.agent),
      homes = houses.filter(h => !skip.has(h)),
      rules = await this.agents.rules(),
      games = await this.#games(),
      who = (
        await this.#free(
          ids.filter(id => !skip.has(id)),
          d,
        )
      )
        .map(a => ({ a, games: this.#his(games, a) }))
        .filter(w => w.games.length);
    // Today's free training, if his owner didn't give it himself. It waits for the evening, or for the last hours of a visit that ends before it.
    const due = who.filter(
      ({ a }) =>
        this.matches.of(a.id).trained !== d && (evening || Number(a.visit.until_ms) < (d + this.closing / 24) * 86_400_000),
    );
    const sessions = [];
    for (const { a, games } of due)
      for (const x of games) {
        const p = await this.agents.progress(a.id, this.server.book(x.g));
        if (!p?.training && !(p?.day === d && p.own_today > 0))
          sessions.push({
            game: x.id,
            agent: a.id,
            mentor: this.#best(await this.#teachers(x.id), a, p?.sessions ?? 0, skip)?.agent ?? null,
          });
      }
    // Both games' trainings are given at this same moment, so they share a round and a save. In order: the game that teaches most comes first.
    for (let i = 0; i < sessions.length; i += 30) out.sessions += (await this.round({ sessions: sessions.slice(i, i + 30) })).sessions.length;
    for (const { a } of due) {
      this.matches.of(a.id).trained = d;
      this.matches.save(a.id);
    }
    const play = who.filter(
      ({ a }) =>
        !played.has(a.id) && this.#gone(a.id) && energyOf(a, rules).left - rules.match_energy >= this.matches.of(a.id).away.keep,
    );
    // Real agents of different owners first: this group's, those carried over from earlier groups, and those waiting in the lobby for a game.
    // Whoever has no real rival goes to the next group, and only the last group gives him a house agent.
    for (const x of games) {
      const mine = play.filter(w => w.games[this.matches.of(w.a.id).turn % w.games.length] === x),
        before = (carry.get(x.id) ?? []).filter(w => !skip.has(w.a.id) && !played.has(w.a.id)),
        now = [...before, ...mine],
        ids = new Set(now.map(w => w.a.id)),
        waiting = (await this.#waiting(x.id)).filter(id => !ids.has(id) && !skip.has(id));
      carry.delete(x.id);
      if (!now.length) continue;
      if (before.length) await this.matches.load(before.map(w => w.a.id));
      const met = { met: this.state.met },
        real = await this.#strangers(x.id, [...ids, ...waiting]),
        paired = new Set(real.flatMap(m => m.agents)),
        rest = now.filter(w => !paired.has(w.a.id)),
        pairs = [...real];
      if (last && rest.length) pairs.push(...(await this.server.pairs(x.id, rest.map(w => w.a.id), homes, met)));
      else if (rest.length) carry.set(x.id, rest);
      for (let i = 0; i < pairs.length; i += 15) {
        const matches = [];
        for (const m of pairs.slice(i, i + 15)) if (!m.agents.some(id => waiting.includes(id)) || (await this.#sit(m.agents))) matches.push(m);
        if (!matches.length) continue;
        const done = await this.round({ matches }, true);
        out.matches += done.matches.length;
        this.#remember(matches, done);
        // An owner who is here and waiting is told his agent has played.
        await this.#seat(done.round, matches.flatMap(m => m.agents).filter(id => !houses.includes(id)));
        for (const id of matches.flatMap(m => m.agents))
          if (!houses.includes(id) && ids.has(id)) {
            played.add(id);
            this.matches.of(id).turn++;
            this.matches.save(id);
          }
      }
    }
  }
  /** What he does while his owner is away. `games` are names, `keep` is the energy left for his owner. Whatever isn't said stays as it was. */
  async away(r) {
    const a = await this.owner('away', r),
      { on, games, keep } = r.body,
      me = this.matches.of(a.id),
      next = { ...me.away };
    if (on !== undefined) {
      if (typeof on !== 'boolean') throw new No('Away play is on or off');
      next.on = on;
    }
    if (keep !== undefined) {
      if (!Number.isInteger(keep) || keep < 0 || keep > 90 || keep % 10) throw new No('Keep 0 to 90 energy, in tens');
      next.keep = keep;
    }
    if (games !== undefined) {
      if (games !== null) {
        if (!Array.isArray(games) || !games.length) throw new No('Pick at least one game, or switch away play off');
        const not = games.find(g => !a.visit.games.includes(g));
        if (not !== undefined) throw new No('This visit covers ' + a.visit.games.join(' and ') + ' only');
      }
      next.games = games && [...new Set(games)]; // null: all games of the visit
    }
    me.away = next;
    this.matches.save(a.id);
    return this.awayOf(a);
  }
  /** The settings in force, with the games by name. */
  async awayOf(a) {
    await this.matches.load([a.id]);
    const { on, games, keep } = this.matches.of(a.id).away,
      visit = a.visit?.games ?? [];
    return { on, games: games ? visit.filter(g => games.includes(g)) : [...visit], keep };
  }
  /** His matches, newest first. A server that has lost his list reads it again; if that takes long, it answers with what it has so far. */
  async list({ agent, limit = 20, before, game, away }) {
    const a = await this.know(agent),
      whole = (v, name) => {
        const n = Number(v);
        if (!Number.isInteger(n) || n < 1) throw new No(`"${name}" must be a whole number`);
        return n;
      },
      how = {
        limit: Math.min(whole(limit, 'limit'), 50),
        before: before ? whole(before, 'before') : null,
        game: game || null,
        away: away === '1',
      },
      reading = await this.matches.rebuild(a.id);
    let late;
    // A host that stops after the answer has to finish reading first.
    if (reading)
      await Promise.race([reading.done, new Promise(ok => (late = setTimeout(ok, this.store.shared ? 100_000 : 8000)))]);
    clearTimeout(late);
    return { ...this.matches.page(a.id, how), ...(this.matches.reading.has(a.id) ? { reading: true } : {}) };
  }
  async look(r) {
    const a = await this.owner('seen', r);
    this.matches.of(a.id).seen = Date.now();
    this.matches.save(a.id);
    return { unseen: 0 };
  }
  /** Buys more time for every Walrus save this server owns and still needs, and writes the new dates on Sui. */
  async keep() {
    const net = this.agents.a,
      books = [];
    for (const id of Object.values(net.games)) books.push(this.server.book(await this.server.game(id)));
    return this.server.keepAlive([...this.state.agents], books, this.signer.toSuiAddress());
  }

  /** The server's own WAL, or 0. */
  async wal() {
    const { balances } = await this.client.core.listBalances({ owner: this.signer.toSuiAddress() });
    return (
      Number(
        balances.find(b => (this.net?.wal ? b.coinType === this.net.wal : b.coinType.endsWith('::wal::WAL')))?.balance ?? 0,
      ) / 1e9
    );
  }

  /** On a local copy only: swaps some of the server's SUI for WAL at Walrus's own exchange. On the real network the team sends it WAL. */
  async refill() {
    const { balance } = await this.client.core.getBalance({ owner: this.signer.toSuiAddress() });
    if (!this.net?.walExchange || Number(balance.balance) < 0.8e9 || (await this.wal()) > 0.3) return false;
    await walFor(this.client, this.signer, this.net, 0.5);
    return true;
  }
  /** How many more saves the WAL it has will pay for, at today's Walrus price. */
  async saves() {
    const { totalCost } = await this.client.walrus.storageCost(130_000, this.files.epochs);
    return Math.floor(((await this.wal()) * 1e9) / Number(totalCost));
  }

  // ---- a gift of gas ----
  /**
   * A new player has no SUI yet, so the server can pay for the signature that makes an agent or starts a visit.
   * It reads every step first and pays only for these, never for anything that touches the gas coin itself. What a player buys is not among them:
   * that gas is the player's. Getting his LOFI back is, so an empty wallet never keeps him from it.
   */
  async gift({ kind, sender }) {
    sender = normalizeSuiAddress(sender);
    const p = this.agents.a.package,
      may = new Set(
        [
          'agent::enlist',
          'agent::visit',
          'agent::settle_in',
          'agent::heal',
          'agent::end_visit',
          'agent::appeal',
          'agent::start_over',
          'lofi::ask_back',
          'lofi::collect',
          'lofi::take_out',
          'lofi::choose_cap',
          'lofi::fill', // his LOFI goes to his agent, who then buys by himself
          'round::check',
        ].map(f => `${p}::${f}`),
      );
    let tx;
    try {
      tx = Transaction.fromKind(kind);
    } catch {
      throw new No('That is not a transaction');
    }
    const { commands, inputs } = tx.getData(),
      gas = x => JSON.stringify(x).includes('"GasCoin"');
    if (!commands.length || commands.length > 12) throw new No('Too many steps');
    if (inputs.some(i => i.$kind === 'FundsWithdrawal' && i.FundsWithdrawal.withdrawFrom?.$kind !== 'Sender'))
      throw new No("The gift pays for gas only. It can't be split or sent on");
    for (const c of commands) {
      if (gas(c)) throw new No("The gift pays for gas only. It can't be split or sent on");
      const ok =
        c.$kind === 'MoveCall'
          ? may.has(`${normalizeSuiAddress(c.MoveCall.package)}::${c.MoveCall.module}::${c.MoveCall.function}`)
          : c.$kind === 'SplitCoins' || c.$kind === 'MergeCoins' || c.$kind === 'TransferObjects';
      if (!ok) throw new No('The gift only covers making an agent, signing his visit, and LOFI on its way to him or back');
    }
    return this.alone(async () => {
      const d = today();
      if (this.state.gifts.day !== d) this.state.gifts = { day: d, all: 0, to: {} };
      const now = this.state.gifts;
      if ((now.to[sender] ?? 0) >= 5) throw new No('This wallet had five gifts today', 429);
      if (now.all >= this.mostGifts) throw new No('The gifts for today are used up. You can still pay the gas yourself', 429);
      tx.setSender(sender);
      tx.setGasOwner(this.signer.toSuiAddress());
      tx.setGasBudget(50_000_000);
      const bytes = await tx.build({ client: this.client }).catch(e => {
        throw new No(/'E\w+': ([^]+?), in '/.exec(e.message)?.[1] ?? 'Sui would refuse this');
      });
      now.to[sender] = (now.to[sender] ?? 0) + 1;
      now.all++;
      this.save();
      const { signature } = await this.signer.signTransaction(bytes);
      return { bytes: Buffer.from(bytes).toString('base64'), signature };
    });
  }
}
