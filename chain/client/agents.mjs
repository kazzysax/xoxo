// Reads agents, games and rounds from Sui, and builds every transaction a player or the server can sign.
// It holds no key. In a browser the player's own wallet signs what these functions return.
import { bcs } from '@mysten/sui/bcs';
import { Transaction } from '@mysten/sui/transactions';
import { deriveDynamicFieldID } from '@mysten/sui/utils';
import { hex, unhex } from './files.mjs';

const { u8, u16, u32, u64, u256, bool, string, Address, struct, vector, option } = {
  u8: bcs.u8(),
  u16: bcs.u16(),
  u32: bcs.u32(),
  u64: bcs.u64(),
  u256: bcs.u256(),
  bool: bcs.bool(),
  string: bcs.string(),
  Address: bcs.Address,
  struct: bcs.struct,
  vector: bcs.vector,
  option: bcs.option,
};
const hash = vector(u8).transform({ input: s => (typeof s === 'string' ? Array.from(unhex(s)) : s), output: b => hex(b) });
export const FileT = struct('File', { blob: u256, hash, until: u32 });
const Visit = struct('Visit', {
  until_ms: u64,
  games: vector(string),
  spend: u64,
  helper: Address,
});
const AgentT = struct('Agent', {
  id: Address,
  owner: Address,
  number: u64,
  name: string,
  kind: u8,
  house: bool,
  born_ms: u64,
  general: vector(u8),
  points: vector(u32),
  best: vector(u8),
  rating: vector(u8),
  rated_day: u32,
  counts: FileT,
  diary: FileT,
  diary_pages: u32,
  today: struct('Today', { day: u32, sessions: u8 }),
  energy: u16,
  energy_ms: u64,
  bought: u16,
  bought_day: u32,
  met: struct('Table', { id: Address, size: u64 }),
  barred_until: u32,
  strikes: u8,
  bars: u32,
  visit: option(Visit),
  open: u16,
  never_finished: u32,
  boosted: u8,
  taught: u32,
  thanked_day: u32,
});
const ProgressT = struct('Progress', {
  game: Address,
  mind: FileT,
  minds: u32,
  training: bool,
  marks: vector(u16),
  tenths: vector(u8),
  boost: vector(u16),
  landed: vector(u16),
  unlocks: u32,
  medals: u32,
  sessions: u32,
  wins: u32,
  losses: u32,
  draws: u32,
  places: vector(u32),
  injured_until: u32,
  lesson: option(u8),
  day: u32,
  own_today: u8,
  burns_today: u8,
  lessons_today: u8,
  rivals_today: vector(Address),
});
const Own = struct('Own', {
  ceiling: u16,
  lead: u16,
  session_marks: u8,
  lesson_marks: u8,
  burn_marks: u8,
  burns_a_day: u8,
  burn_price: u64,
  win_marks: vector(u8),
  margins: vector(u64),
  chosen_marks: u8,
  rival_below: u16,
  loss_marks: u8,
  crushed_marks: u8,
  boost_price: u64,
  boost_most: u16,
  boost_each: u16,
  boost_wait_ms: u64,
  unlock_marks: vector(u16),
  unlock_landed: vector(u16),
  unlock_skills: vector(u8),
});
const GameT = struct('Game', {
  id: Address,
  name: string,
  version: string,
  builder: Address,
  seats: u8,
  code: FileT,
  stage: FileT,
  skills: vector(string),
  newborns: vector(FileT),
  own: Own,
  state: u8,
  tested: vector(u8),
  strengths: vector(u8),
  review: option(FileT),
  note: string,
  waiting: option(struct('Waiting', { value: vector(u8), counts_from_ms: u64 })),
});
const Seat = struct('Seat', {
  agent: Address,
  owner: Address,
  house: bool,
  kind: u8,
  mind: FileT,
  general: vector(u8),
  marks: vector(u16),
  boost: vector(u16),
  unlocks: u32,
  level: u8,
  game_level: u16,
  bought: bool,
  applied: bool,
});
const MatchT = struct('Match', {
  game: Address,
  book: string,
  size: u8,
  code: hash,
  chosen: bool,
  seats: vector(Seat),
  state: u8,
  scores: vector(u64),
  moves: hash,
  record: FileT,
  best_skill: vector(u8),
  worst_skill: vector(u8),
  used_lesson: vector(bool),
  let_down: vector(u8),
  agree: u32,
  disagree: u32,
});
const SessionT = struct('Session', {
  game: Address,
  book: string,
  code: hash,
  agent: Address,
  price: u64,
  skill: u8,
  before: FileT,
  plan: FileT,
  general: vector(u8),
  marks: vector(u16),
  boost: vector(u16),
  unlocks: u32,
  after: FileT,
  state: u8,
  mentor: option(Address),
  mentor_mind: FileT,
});
const RoundT = struct('Round', {
  id: Address,
  day: u32,
  sealed_ms: u64,
  deadline_ms: u64,
  seed: hash,
  rules_version: u32,
  kit: FileT,
  matches: vector(MatchT),
  sessions: vector(SessionT),
});
const BarT = struct('Bar', {
  reason: string,
  evidence: FileT,
  from_day: u32,
  until_day: u32,
  taken: vector(u8),
  appeal: option(string),
  answer: option(string),
  lifted: bool,
});
const PurseT = struct('Purse', { free: u64, held: u64 }),
  BoostersT = struct('Boosters', { coins: u64, cents: u64, ready_ms: option(u64) }),
  VaultT = struct('Lofi', { id: Address, on: bool, burned: u64, price: u64, price_ms: u64, recipient: Address, upgrade_burn: u64, energy_burn: u64, cap_cents: u64, purse_cents: u64, floor: u64 }),
  ENERGY_PRICE = 10_000_000_000n; // 10 LOFI, as the contract has it
const RulesT = struct('Rules', {
  full_energy: u16,
  match_energy: u16,
  beating_energy: u16,
  refill_ms: u64,
  sessions_a_day: u8,
  session_worth: u16,
  win_worth: u16,
  loss_worth: u16,
  cost_base: u8,
  cost_step: u8,
  reach: u8,
  rival_below: u8,
  same_rival_days: u32,
  same_house_days: u32,
  behind_after: u8,
  behind_step: u8,
  behind_most: u8,
  setback: u16,
  floor: u8,
  level_gap: u16,
});
const NetworkHead = struct('Network', { id: Address, rules: RulesT }); // only the start of it is read
const field = (K, V) => struct('Field', { id: Address, name: K, value: V });
const NameKey = struct('K', { name: string }),
  NumberKey = struct('K', { number: u32 }),
  EmptyKey = struct('K', { dummy: bool });
const Signed = struct('Signed', { owner: Address, visit: Visit }),
  Entries = struct('Entries', { matches: vector(MatchT), sessions: vector(SessionT) });

export const NOBODY = 255,
  SEALED = 0,
  REPORTED = 1,
  NEVER_CAME = 2,
  REVIEWED = 1,
  PAUSED = 2;
/** His energy right now: what was left, plus the rest since then. The same sum as `agent::energy` on Sui. */
export function energyOf(agent, rules, now = Date.now()) {
  const per = Number(rules.refill_ms),
    rested = Math.max(0, Math.floor((now - Number(agent.energy_ms)) / per)),
    left = Math.min(rules.full_energy, agent.energy + rested),
    at = points => (points <= agent.energy + rested ? null : Number(agent.energy_ms) + (points - agent.energy) * per);
  return {
    left,
    // Bought with LOFI, used after his own. Matches on it never move the general skills.
    bought: agent.bought,
    full: rules.full_energy,
    match: rules.match_energy,
    beating: rules.beating_energy,
    matches: Math.floor(left / rules.match_energy) + Math.floor(agent.bought / rules.match_energy),
    next_match_ms: left >= rules.match_energy || agent.bought >= rules.match_energy ? null : at(rules.match_energy),
    full_ms: at(rules.full_energy),
  };
}
export const today = ms => Math.floor((ms ?? Date.now()) / 86_400_000);

export class Agents {
  /** net: { agents: { package, original, added?, network, vault?, coin?, teamKey?, serverKey? } } from networks.json */
  constructor(client, net) {
    this.client = client;
    this.a = net.agents;
    if (!this.a?.package) throw new Error('This network has no contract yet. Launch it first: see LAUNCH.md');
    this.type = this.a.original ?? this.a.package;
    // A type that came with an upgrade is named after the package that added it, not the first one. It never changes again.
    this.added = this.a.added ?? this.type;
    this.shared = new Map();
  }

  // ---- reading ----
  async #read(id, T) {
    const { object } = await this.client.getObject({ objectId: id, include: { content: true } });
    return T.parse(object.content);
  }
  #child(parent, type, K, key) {
    return deriveDynamicFieldID(parent, `${this.type}::${type}`, K.serialize(key).toBytes());
  }
  async #maybe(id, T) {
    const {
      objects: [o],
    } = await this.client.getObjects({ objectIds: [id], include: { content: true } });
    return o instanceof Error || !o ? null : T.parse(o.content).value;
  }
  /** `visit` is the one that counts now. `oldVisit`: it was signed with the first package and still has to be moved (`moveVisit`). */
  async agent(id) {
    const a = await this.#read(id, AgentT);
    if (a.visit) return Object.assign(a, { oldVisit: true });
    const signed = await this.#maybe(this.#added(id, 'agent::VisitKey'), field(EmptyKey, Signed));
    if (signed?.owner === a.owner) a.visit = signed.visit;
    return a;
  }
  #added(parent, type) {
    return deriveDynamicFieldID(parent, `${this.added}::${type}`, EmptyKey.serialize({ dummy: false }).toBytes());
  }
  /** Today's rules, straight from Sui. */
  async rules() {
    return (await this.#read(this.a.network, NetworkHead)).rules;
  }
  game(id) {
    return this.#read(id, GameT);
  }
  /** Only what was in it when it was sealed. Since the upgrade that is kept beside the round, where the first package can't add to it. */
  async round(id) {
    const [r, kept] = await Promise.all([
      this.#read(id, RoundT),
      this.#maybe(this.#added(id, 'round::EntriesKey'), field(EmptyKey, Entries)),
    ]);
    return kept ? Object.assign(r, kept) : r;
  }
  progress(id, book) {
    return this.#maybe(this.#child(id, 'agent::GameKey', NameKey, { name: book }), field(NameKey, ProgressT));
  }
  barRecord(id, number) {
    return this.#maybe(this.#child(id, 'agent::BarKey', NumberKey, { number }), field(NumberKey, BarT));
  }
  purse(id) {
    return this.#maybe(this.#child(id, 'agent::PurseKey', EmptyKey, { dummy: false }), field(EmptyKey, PurseT));
  }
  boosters(id, book) {
    return this.#maybe(deriveDynamicFieldID(id, `${this.added}::lofi::BoostKey`, NameKey.serialize({ name: book }).toBytes()), field(NameKey, BoostersT));
  }
  /** LOFI is switched on once the team has opened the vault. Until then nothing here can take a coin from anybody. */
  get lofi() {
    return !!this.a.vault && this.a.lofiOff !== true;
  }
  /** { burned, price, price_ms }: price in millionths of a dollar for one LOFI. */
  vault() {
    return this.#read(this.a.vault, VaultT);
  }
  /** What stands in boosters in one game, in cents: { boosters, cap }. `book` is the game's book. */
  async boosted(id, book) {
    const [b, cap] = await Promise.all([
      this.boosters(id, book),
      this.#maybe(this.#added(id, 'lofi::CapKey'), field(EmptyKey, u64)),
    ]);
    return { boosters: Number(b?.cents ?? 0), cap: Number(cap ?? 5000) };
  }
  /** The passports in a wallet, newest number last. */
  async passports(owner) {
    const out = [];
    let cursor;
    do {
      const p = await this.client.listOwnedObjects({
        owner,
        type: `${this.type}::agent::Passport`,
        include: { content: true },
        cursor,
      });
      for (const o of p.objects)
        out.push({
          passport: o.objectId,
          ...struct('Passport', { id: Address, agent: Address, number: u64, name: string, kind: u8 }).parse(o.content),
        });
      cursor = p.hasNextPage ? p.cursor : null;
    } while (cursor);
    return out.sort((x, y) => Number(x.number) - Number(y.number));
  }

  // ---- small helpers for building ----
  tx() {
    return new Transaction();
  }
  file(tx, f) {
    return tx.moveCall({
      target: `${this.a.package}::file::new`,
      arguments: [tx.pure.u256(f.blob), tx.pure.vector('u8', Array.from(unhex(f.hash))), tx.pure.u32(f.until)],
    });
  }
  #files(tx, list) {
    return tx.makeMoveVec({ type: `${this.type}::file::File`, elements: list.map(f => this.file(tx, f)) });
  }
  call(tx, target, args, types) {
    return tx.moveCall({ target: `${this.a.package}::${target}`, arguments: args, typeArguments: types });
  }
  get #coin() {
    return [this.a.coin];
  }
  net(tx) {
    return tx.object(this.a.network);
  }
  key(tx) {
    return tx.object(this.a.serverKey);
  }
  team(tx) {
    return tx.object(this.a.teamKey);
  }

  // ---- what a player signs ----
  /** The visit: one signature that covers everything until it runs out. `spend` is the most he may spend by himself, in cents. */
  #visit(tx, passport, agent, { games, days = 7, spend = 0, helper = '0x0' }) {
    this.call(tx, 'agent::visit', [
      passport,
      agent,
      this.net(tx),
      tx.pure.vector('string', games),
      tx.pure.u8(days),
      tx.pure.u64(spend),
      tx.pure.address(helper),
      tx.object.clock(),
    ]);
  }
  #coins(tx, amount) {
    if (!this.lofi) throw new Error("LOFI isn't switched on yet");
    return tx.coin({ type: this.a.coin, balance: BigInt(amount) });
  }
  #fill(tx, passport, agent, lofi) {
    this.call(
      tx,
      'lofi::fill',
      [passport, agent, tx.object(this.a.vault), this.#coins(tx, lofi), tx.object.clock()],
      this.#coin,
    );
  }
  /** First time: makes the agent, signs his first visit and settles him in, all in one signature. `lofi` goes into his purse. */
  enlist({ name, kind, visit, lofi = 0n, sender }) {
    const tx = this.tx();
    if (sender) tx.setSender(sender);
    const [passport, agent] = this.call(tx, 'agent::enlist', [
      this.net(tx),
      tx.pure.string(name),
      tx.pure.u8(kind),
      tx.object.clock(),
    ]);
    this.#visit(tx, passport, agent, visit);
    if (lofi > 0n) this.#fill(tx, passport, agent, lofi);
    this.call(tx, 'agent::settle_in', [passport, agent]);
    return tx;
  }
  /** Every later visit: again one signature. */
  visit({ passport, agent, visit, lofi = 0n, sender }) {
    const tx = this.tx();
    if (sender) tx.setSender(sender);
    this.#visit(tx, tx.object(passport), tx.object(agent), visit);
    if (lofi > 0n) this.#fill(tx, tx.object(passport), tx.object(agent), lofi);
    return tx;
  }
  /** Puts LOFI into his purse, for what he buys by himself. Never more than 50 dollars' worth. */
  fill({ passport, agent, lofi, sender }) {
    const tx = this.tx();
    if (sender) tx.setSender(sender);
    this.#fill(tx, tx.object(passport), tx.object(agent), lofi);
    return tx;
  }
  /** A lower cap on boosters than 50 dollars for each game, or back up to it. In cents. */
  chooseCap({ passport, agent, cents }) {
    const tx = this.tx();
    this.call(tx, 'lofi::choose_cap', [tx.object(passport), tx.object(agent), tx.pure.u64(cents)]);
    return tx;
  }
  /**
   * Binds a Mystic Yeti to an agent so his skills count 1.2 times (at most 100) in the matches pinned in the next six hours. The owner has
   * to present the NFT every time: either the NFT itself (`nft`, an object in his wallet), or the NFT's id inside his kiosk (`kiosk`,
   * `kioskCap`, `nft`). Binding it to another agent takes it off the first; a new owner's bind takes it off the old owner's agent.
   */
  bindYeti({ passport, agent, nft, type, kiosk, kioskCap }) {
    const tx = this.tx();
    if (kiosk)
      this.call(tx, 'yeti::bind_from_kiosk', [tx.object(passport), tx.object(agent), this.net(tx), tx.object(kiosk), tx.object(kioskCap), tx.pure.id(nft), tx.object.clock()], [type]);
    else this.call(tx, 'yeti::bind', [tx.object(passport), tx.object(agent), this.net(tx), tx.object(nft), tx.object.clock()], [type]);
    return tx;
  }
  unbindYeti({ passport, agent }) {
    const tx = this.tx();
    this.call(tx, 'yeti::unbind', [tx.object(passport), tx.object(agent), this.net(tx)]);
    return tx;
  }
  /** { nft, owner, until_ms } while a Yeti is bound to him, else null. It only counts while the book on the network still agrees. */
  yeti(id) {
    return this.#maybe(this.#added(id, 'yeti::HeldKey'), field(EmptyKey, struct('Held', { nft: Address, owner: Address, until_ms: u64 }))).then(f => f ?? null);
  }
  /** A full bar of energy, once a day: 10 LOFI, burned. */
  refill({ passport, agent, sender }) {
    const tx = this.tx();
    tx.setSender(sender);
    const money = this.#coins(tx, ENERGY_PRICE);
    this.call(
      tx,
      'lofi::refill',
      [tx.object(passport), tx.object(agent), this.net(tx), tx.object(this.a.vault), money, tx.object.clock()],
      this.#coin,
    );
    tx.transferObjects([money], sender);
    return tx;
  }
  endVisit({ passport, agent }) {
    const tx = this.tx();
    this.call(tx, 'agent::end_visit', [tx.object(passport), tx.object(agent)]);
    return tx;
  }
  /** Anyone can send this. It changes nothing the owner signed for. */
  moveVisit(tx, agent) {
    this.call(tx, 'agent::move_visit', [tx.object(agent)]);
  }
  /** boosts: [[skill, marks], ...]. price is read from the game. */
  boost({ passport, agent, game, price, boosts }) {
    const tx = this.tx();
    for (const [skill, marks] of boosts)
      this.call(
        tx,
        'lofi::boost',
        [
          tx.object(passport),
          tx.object(agent),
          tx.object(this.a.vault),
          tx.object(game),
          tx.pure.u8(skill),
          tx.pure.u16(marks),
          this.#coins(tx, BigInt(price) * BigInt(marks)),
          tx.object.clock(),
        ],
        this.#coin,
      );
    return tx;
  }
  askBack({ passport, agent, game }) {
    const tx = this.tx();
    this.call(tx, 'lofi::ask_back', [tx.object(passport), tx.object(agent), tx.object(game), this.net(tx), tx.object.clock()], this.#coin);
    return tx;
  }
  collect({ passport, agent, book, sender }) {
    const tx = this.tx();
    tx.transferObjects(
      [
        this.call(
          tx,
          'lofi::collect',
          [tx.object(passport), tx.object(agent), tx.pure.string(book), tx.object.clock()],
          this.#coin,
        ),
      ],
      sender,
    );
    return tx;
  }
  takeOut({ passport, agent, sender }) {
    const tx = this.tx();
    tx.transferObjects([this.call(tx, 'lofi::take_out', [tx.object(passport), tx.object(agent)], this.#coin)], sender);
    return tx;
  }
  heal({ passport, agent, book }) {
    const tx = this.tx();
    this.call(tx, 'agent::heal', [tx.object(passport), tx.object(agent), tx.pure.string(book), tx.object.clock()]);
    return tx;
  }
  startOver({ passport, agent, game }) {
    const tx = this.tx();
    this.call(tx, 'agent::start_over', [tx.object(passport), tx.object(agent), tx.object(game)]);
    return tx;
  }
  appeal({ passport, agent, number, words }) {
    const tx = this.tx();
    this.call(tx, 'agent::appeal', [tx.object(passport), tx.object(agent), tx.pure.u32(number), tx.pure.string(words)]);
    return tx;
  }
  handOver({ passport, agent, to }) {
    const tx = this.tx();
    this.call(tx, 'agent::hand_over', [tx.object(passport), tx.object(agent), tx.pure.address(to)]);
    return tx;
  }

  // ---- what a builder signs ----
  /** Returns the new game; finish with `game::list` in the same transaction. */
  addGame(tx, g) {
    const o = g.own,
      v = (t, a) => tx.pure.vector(t, a);
    const own = this.call(tx, 'game::own', [
      tx.pure.u16(o.ceiling),
      tx.pure.u16(o.lead),
      tx.pure.u8(o.sessionMarks),
      tx.pure.u8(o.lessonMarks),
      tx.pure.u8(o.burnMarks),
      tx.pure.u8(o.burnsADay),
      tx.pure.u64(o.burnPrice),
      v('u8', o.winMarks),
      v('u64', o.margins),
      tx.pure.u8(o.chosenMarks),
      tx.pure.u16(o.rivalBelow),
      tx.pure.u8(o.lossMarks),
      tx.pure.u8(o.crushedMarks),
      tx.pure.u64(o.boostPrice),
      tx.pure.u16(o.boostMost),
      tx.pure.u16(o.boostEach),
      tx.pure.u64(o.boostWaitMs),
      v('u16', o.unlockMarks),
      v('u16', o.unlockLanded),
      v('u8', o.unlockSkills),
    ]);
    return this.call(tx, 'game::add', [
      this.net(tx),
      tx.pure.string(g.name),
      tx.pure.string(g.version),
      tx.pure.u8(g.seats),
      this.file(tx, g.code),
      this.file(tx, g.stage),
      v('string', g.skills),
      this.#files(tx, g.newborns),
      own,
    ]);
  }

  // ---- what the team signs ----
  review(tx, game, { tested, strengths, report, note }) {
    this.call(tx, 'game::review', [
      this.team(tx),
      tx.object(game),
      tx.pure.vector('u8', tested),
      tx.pure.vector('u8', strengths),
      this.file(tx, report),
      tx.pure.string(note),
    ]);
  }
  addHouse(tx, game, h) {
    this.call(tx, 'agent::add_house', [
      this.team(tx),
      this.net(tx),
      tx.object(game),
      tx.pure.string(h.name),
      tx.pure.u8(h.kind),
      this.file(tx, h.mind),
      tx.pure.vector('u8', h.general),
      tx.pure.vector('u16', h.marks),
      tx.pure.u32(h.unlocks),
      tx.object.clock(),
    ]);
  }
  bar(tx, agent, { reason, evidence, generalBefore }) {
    this.call(tx, 'agent::bar', [
      this.team(tx),
      this.net(tx),
      tx.object(agent),
      tx.pure.string(reason),
      this.file(tx, evidence),
      tx.pure.vector('u8', generalBefore),
      tx.object.clock(),
    ]);
  }
  answer(tx, agent, { number, lift, words }) {
    this.call(tx, 'agent::answer_appeal', [
      this.team(tx),
      tx.object(agent),
      tx.pure.u32(number),
      tx.pure.bool(lift),
      tx.pure.string(words),
    ]);
  }

  // ---- what the server signs ----
  postPrice(tx, price) {
    this.call(
      tx,
      'lofi::post_price',
      [this.key(tx), this.net(tx), tx.object(this.a.vault), tx.pure.u64(price), tx.object.clock()],
      this.#coin,
    );
  }
  /** What he buys by himself, from his purse, inside what his owner signed for. */
  refillHimself(tx, agent) {
    this.call(
      tx,
      'lofi::refill_himself',
      [this.key(tx), this.net(tx), tx.object(agent), tx.object(this.a.vault), tx.object.clock()],
      this.#coin,
    );
  }
  boostHimself(tx, agent, game, skill, marks) {
    this.call(
      tx,
      'lofi::boost_himself',
      [
        this.key(tx),
        this.net(tx),
        tx.object(agent),
        tx.object(this.a.vault),
        tx.object(game),
        tx.pure.u8(skill),
        tx.pure.u16(marks),
        tx.object.clock(),
      ],
      this.#coin,
    );
  }
  /** matches: [{ game, chosen, agents: [id, ...] }], sessions: [{ game, agent, plan, paid, skill, mentor }]. A paid one is an upgrade of `skill`. Pins everything, then draws the seed last. */
  openRound({ matches = [], sessions = [] }) {
    const tx = this.tx(),
      r = this.call(tx, 'round::begin', [this.key(tx), this.net(tx)]);
    for (const m of matches) {
      this.call(tx, 'round::add_match', [r, tx.object(m.game), tx.pure.bool(!!m.chosen)]);
      for (const a of m.agents)
        this.call(tx, 'round::seat', [r, this.net(tx), tx.object(a), tx.object(m.game), tx.object.clock()]);
    }
    for (const s of sessions)
      s.paid
        ? this.call(
            tx,
            'round::skill_upgrade',
            [
              r,
              tx.object(s.agent),
              tx.object(this.a.vault),
              tx.object(s.game),
              tx.pure.u8(s.skill),
              this.file(tx, s.plan),
              tx.object.clock(),
            ],
            this.#coin,
          )
        : s.mentor
          ? this.call(tx, 'round::train_with', [
              r,
              tx.object(s.agent),
              tx.object(s.mentor),
              tx.object(s.game),
              this.file(tx, s.plan),
              tx.object.clock(),
            ])
          : this.call(tx, 'round::train', [r, tx.object(s.agent), tx.object(s.game), this.file(tx, s.plan), tx.object.clock()]);
    this.call(tx, 'round::seal', [r, this.net(tx), tx.object.random(), tx.object.clock()]);
    return tx;
  }
  report(tx, round, number, game, x) {
    const v = (t, a) => tx.pure.vector(t, a);
    this.call(tx, 'round::report', [
      this.key(tx),
      this.net(tx),
      tx.object(round),
      tx.pure.u64(number),
      tx.object(game),
      v('u64', x.scores),
      v('u8', Array.from(unhex(x.moves))),
      this.file(tx, x.record),
      v('u8', x.best),
      v('u8', x.worst),
      v('bool', x.used),
      v('u8', x.blame ?? x.scores.map(() => NOBODY)),
    ]);
  }
  apply(tx, round, number, seat, agent, game) {
    this.call(tx, 'round::apply', [
      tx.object(round),
      this.net(tx),
      tx.pure.u64(number),
      tx.pure.u64(seat),
      tx.object(agent),
      tx.object(game),
      tx.object.clock(),
    ]);
  }
  trained(tx, round, number, agent, game, x) {
    const v = (t, a) => tx.pure.vector(t, a),
      head = [this.key(tx), this.net(tx), tx.object(round), tx.pure.u64(number), tx.object(agent)],
      mid = [tx.object(game), this.file(tx, x.after), this.file(tx, x.page), v('u8', x.credit), v('u16', x.landed)];
    if (x.paid) this.call(tx, 'round::skill_upgraded', [...head, tx.object(this.a.vault), ...mid, tx.object.clock()], this.#coin);
    else {
      const end = [...mid, tx.pure.option('u8', x.lesson ?? null), tx.object.clock()];
      if (x.mentor) this.call(tx, 'round::trained_with', [...head, tx.object(x.mentor), ...end]);
      else this.call(tx, 'round::trained', [...head, ...end]);
    }
  }
  saveDiary(tx, agent, page) {
    this.call(tx, 'agent::save_diary', [this.key(tx), this.net(tx), tx.object(agent), this.file(tx, page)]);
  }
  rate(tx, agent, rating, counts) {
    this.call(tx, 'agent::rate', [
      this.key(tx),
      this.net(tx),
      tx.object(agent),
      tx.pure.vector('u8', rating),
      this.file(tx, counts),
      tx.object.clock(),
    ]);
  }
  postMiddle(tx, middle) {
    this.call(tx, 'network::post_middle', [this.key(tx), this.net(tx), tx.pure.u16(middle), tx.object.clock()]);
  }
  renewed(tx, agent, blob, until) {
    this.call(tx, 'agent::renewed', [this.key(tx), this.net(tx), tx.object(agent), tx.pure.u256(blob), tx.pure.u32(until)]);
  }
  mindRenewed(tx, agent, book, until) {
    this.call(tx, 'agent::mind_renewed', [
      this.key(tx),
      this.net(tx),
      tx.object(agent),
      tx.pure.string(book),
      tx.pure.u32(until),
    ]);
  }

  // ---- anyone ----
  release({ round, matches = [], sessions = [] }) {
    const tx = this.tx();
    for (const m of matches)
      this.call(tx, 'round::release_match', [
        tx.object(round),
        this.net(tx),
        tx.pure.u64(m.number),
        tx.pure.u64(m.seat),
        tx.object(m.agent),
        tx.object.clock(),
      ]);
    for (const s of sessions)
      s.paid
        ? this.call(
            tx,
            'round::release_upgrade',
            [
              tx.object(round),
              tx.pure.u64(s.number),
              tx.object(s.agent),
              tx.object(this.a.vault),
              tx.object(s.game),
              tx.object.clock(),
            ],
            this.#coin,
          )
        : this.call(tx, 'round::release_session', [
            tx.object(round),
            tx.pure.u64(s.number),
            tx.object(s.agent),
            tx.object(s.game),
            tx.object.clock(),
          ]);
    return tx;
  }
  check({ round, number, moves }) {
    const tx = this.tx();
    this.call(tx, 'round::check', [tx.object(round), tx.pure.u64(number), tx.pure.vector('u8', Array.from(unhex(moves)))]);
    return tx;
  }
}
/** The seed of one match or session: sha-256 of the round's seed, "match" or "session", and its number. The same sum as `seed_of` on Sui. */
export function seedOf(sha256, roundSeed, isMatch, number) {
  return sha256(
    Uint8Array.from([
      ...unhex(roundSeed),
      ...new TextEncoder().encode(isMatch ? 'match' : 'session'),
      ...u64.serialize(number).toBytes(),
    ]),
  );
}
