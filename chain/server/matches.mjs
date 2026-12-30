// What the server remembers for each agent: his last matches, whether his owner has seen them, and how he plays while his owner is away.
// One small document per agent, so a match changes only those of the ones who played it.
// The matches can be read again from Sui and the diary on Walrus. What can't: which ones he played alone, what was seen, and the away settings.
import { FileGone } from '../client/files.mjs';
import { highlights } from '../highlights/find.mjs';
import { moments } from '../highlights/tidy.mjs';
import { wordsOf } from './server.mjs';

export const KEEP = 40;
const key = m => m.round + ' ' + m.number;

export class Matches {
  constructor({ store, agents, files, log = () => {}, most = 300, finder = highlights }) {
    Object.assign(this, { store, agents, files, log, most, finder });
    this.open = new Map();
    this.reading = new Map();
  }
  /** Reads the pages of these agents, those not read yet. Always before `of`. */
  async load(agents) {
    const need = [...new Set(agents)].filter(a => !this.open.has(a)),
      got = await this.store.load(
        need.map(a => 'matches/' + a),
        () => ({ fresh: true, asked: 0, seen: 0, trained: 0, turn: 0, away: { on: true, games: null, keep: KEEP }, list: [] }),
      );
    need.forEach((a, i) => this.open.has(a) || this.open.set(a, got[i]));
  }
  /** One agent's own page here. `fresh` stays true until this server knows his whole list. */
  of(agent) {
    const me = this.open.get(agent);
    if (!me) throw new Error('The page of ' + agent + ' was not read yet');
    return me;
  }
  save(agent) {
    this.store.save('matches/' + agent, this.of(agent));
  }
  /** Lets go of what was read, so the next `load` sees what other requests wrote. */
  forget() {
    this.open.clear();
  }
  /** Adds one finished match to the list of everybody at the table who has an owner. */
  add({ record, gameId, frames }, { away = false, added = Date.now(), only = null } = {}) {
    const found = moments(this.finder, { game: record.game.split('@')[0], record, frames }, { log: this.log }),
      { round, number, at, scores, places, beats } = record,
      seats = record.seats.map(({ agent, name, kind, house }) => ({ agent, name, kind, house }));
    seats.forEach((s, seat) => {
      if (s.house || (only && s.agent !== only)) return;
      const me = this.of(s.agent),
        entry = {
          round,
          number,
          at,
          game: record.game.split('@')[0],
          gameId,
          away,
          added,
          seat,
          place: places[seat],
          of: seats.length,
          result: record.winner === seat ? 'won' : places[seat] > 1 ? 'lost' : 'drew',
          scores,
          seats,
          beats,
          words: wordsOf(record, seat),
          moments: found,
        };
      if (me.list.some(m => key(m) === key(entry))) return;
      me.list.push(entry);
      me.list.sort((a, b) => b.at - a.at || b.number - a.number);
      me.list.length = Math.min(me.list.length, this.most);
      this.save(s.agent);
    });
  }
  /** The same, from Sui and Walrus alone. */
  async fetch(round, number, how) {
    const r = await this.agents.round(round),
      m = r.matches[number];
    if (!m || m.record.blob === '0') return;
    await this.load(how?.only ? [how.only] : m.seats.map(s => s.agent));
    this.add({ record: await this.files.getJson(m.record), gameId: m.game }, how);
  }
  /** Reads an agent's list again when this server has none for him. Old matches never come back as new. */
  async rebuild(agent) {
    await this.load([agent]);
    if (!this.of(agent).fresh) return null;
    if (!this.reading.has(agent))
      this.reading.set(
        agent,
        this.#read(agent)
          .catch(e => this.log('list of', agent, e.message))
          .finally(() => this.reading.delete(agent)),
      );
    return { done: this.reading.get(agent) }; // in a box, so that waiting for the box isn't waiting for the reading
  }
  async #read(agent) {
    const a = await this.agents.agent(agent);
    let n = 0,
      some = [];
    const add = p =>
        this.fetch(p.round, p.item, { added: 0, only: agent }).catch(e => {
          this.log('match', p.round, p.item, e.message);
          // Walrus had a bad moment: the list stays open and is read again the next time somebody asks.
          if (!(e instanceof FileGone) || e.state === 'unreachable') throw e;
        }),
      // Eight records at a time, so that whoever waits sees the newest first.
      adds = () => Promise.all(some.splice(0).map(add));
    try {
      for await (const p of this.files.diary(a.diary)) {
        if (p.kind !== 'match') continue;
        if (some.push(p) === 8) await adds();
        if (++n >= this.most) break;
      }
    } catch (e) {
      if (!(e instanceof FileGone) || (e.state !== 'expired' && e.state !== 'missing')) throw e;
      // His older pages can't be reached any more, so the list starts here.
    }
    await adds();
    this.of(agent).fresh = false;
    this.save(agent);
  }

  /** One page of the list. `before` is the `next` of the page above. Matches of the same moment are never split over two pages. */
  page(agent, { limit = 20, before = null, game = null, away = false } = {}) {
    const me = this.of(agent),
      fits = me.list.filter(
        m => (!before || m.at < before) && (!game || m.game === game || m.gameId === game) && (!away || m.away),
      );
    let n = Math.min(limit, fits.length);
    while (n && n < fits.length && fits[n].at === fits[n - 1].at) n++;
    return {
      matches: fits.slice(0, n).map(({ added, ...m }) => ({ ...m, new: added > me.seen })),
      next: n && n < fits.length ? fits[n - 1].at : null,
      unseen: me.list.filter(m => m.added > me.seen).length,
    };
  }
}
