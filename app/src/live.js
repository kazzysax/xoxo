// The real network behind the page. The server plays, Sui keeps the results and Walrus keeps his mind, his diary and his matches; this file only asks.
// It shapes what comes back into the same agent the screens already draw (see net.js), so there is one set of screens. Nothing here is saved in the browser.
// P is the Player from chain/agents.js. Every call in it is described in chain/PAGE.md.
import * as N from './net.js';
const DAY = 86_400_000, BOOK = { scar: 'scarblade', wall: 'lofi-of-wall-street' }, TAB = { scarblade: 'scar', 'lofi-of-wall-street': 'wall' };
const zeros = n => new Array(n).fill(0), num = v => Number(v ?? 0), b64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 4096) s += String.fromCharCode(...bytes.subarray(i, i + 4096)); return btoa(s); };
export const live = { on: false, login: null, houses: [], lofi: false, own: {}, trains: false }, ONE = 1e9; // trains: the server knows which coin LOFI is, so it can pay for an upgrade from his purse. Without that every LOFI call here broke before anything was signed.
// lofi: the contract has LOFI switched on. own: each game's own rules there (what one booster mark costs, upgrades a day)
const P = () => live.login.me.player, G = () => live.login.net.agents.games, gameId = g => G()[Object.keys(G()).find(k => k.split('@')[0] === BOOK[g])];

/** Called once he is logged in and the network is up. Fills N.state with the player's own agents. */
/** What something his owner presses costs in SUI beside the LOFI: 'upgrade'. 0 where the server pays for it. onRequest: this server writes LOFI's price when somebody is about to buy, and what an owner buys takes his own gas. */
export const onRequest = () => !!live.login?.me?.player?.net?.fees;
export const cost = what => num(live.login?.me?.player?.fee?.(what)) / ONE;
export async function begin(login) {
  live.on = true; live.login = login; live.lofi = P().agents.lofi; const A = P().agents.a; live.trains = !!A.coin; A.coin ??= LOFI; N.goLive(login.me.address);
  live.ready = houses().catch(e => console.error(e)); // two dozen rivals to read: nobody waits for them, they join the list in Scarblade when they're here
  if (live.lofi) await Promise.all(Object.keys(BOOK).filter(gameId).map(g => rules(g).catch(e => console.error(e))));
  await sync();
  live.settled = Promise.all(N.mine().map(a => settle(a).catch(e => console.error(e)))).then(() => { const a = N.mine().find(x => x.chain.canPlay); return a && P().suiBack?.(a.chain.agent).catch(e => console.error(e)); }); // nobody waits for it. SUI he paid for something that never came is fetched back
}
/** Logging out: forget this player, so the next login (on this page, any account) reads its own agents again. */
export function end() { live.on = false; live.login = null; live.houses = []; live.lofi = false; live.own = {}; purse.state = 'new'; purse.n = 0; asking = null; }
/** What LOFI buys in one game, as the game's own rules on Sui have it. */
const rules = async g => { const o = (await P().agents.game(gameId(g))).own; return (live.own[g] = { price: num(o.boost_price) / ONE, each: num(o.boost_each), most: num(o.boost_most), ups: num(o.burns_a_day), top: num(o.ceiling), lead: num(o.lead) }); };
/** The fighter each agent goes in as: this browser remembers it, so nobody chooses twice. */
const LOOKS = 'xoxo.looks', looks = () => { try { return JSON.parse(localStorage.getItem(LOOKS)) ?? {}; } catch { return {}; } };
export function dress(a, k) { a.look = k; try { localStorage.setItem(LOOKS, JSON.stringify({ ...looks(), [a.id]: k })); } catch {} }
/** Everybody he owns, as they stand on Sui right now. */
export async function sync() {
  const list = await Promise.all(live.login.me.agents.map(shape)), was = N.state.current;
  N.state.agents = list; N.state.current = list.some(a => a.id === was) ? was : list[0]?.id ?? null; return N.current();
}
/** One agent read again after he played or trained. The object stays the same one, so the screens keep hold of him. */
export async function again(a, whole = false) { const e = live.login.me.agents.find(x => x.agent === a.chain.agent) ?? a.chain; const b = await shape(e, whole ? null : a), look = a.look; for (const k of Object.keys(a)) delete a[k]; Object.assign(a, b, look !== undefined && { look }); for (const x of soon.get(a.id) ?? []) x.on?.(a); return a; }

const TITLE = { decided: 'What decided it', swing: 'The big swing', turn: 'The turn', comeback: 'The comeback', end: 'The end', finish: 'The finish' };
function entry(m) {
  const others = m.seats.filter((_, i) => i !== m.seat), at = m.moments?.[0] ?? null, order = [m.seat, ...m.seats.map((_, i) => i).filter(i => i !== m.seat)];
  return { id: m.round.slice(2, 14) + '-' + m.number, at: num(m.at), game: TAB[m.game] ?? 'scar', away: !!m.away, seen: !m.new, result: m.result, place: m.of > 2 ? m.place : null, rivals: others.map(s => ({ name: s.name, kind: s.kind, house: s.house === undefined ? undefined : !!s.house })), scores: order.map(i => num(m.scores[i])), words: m.words,
    hl: at ? { title: TITLE[at.kind] ?? 'The big moment', line: at.words, from: at.from, to: at.to } : { title: 'The last moves', line: m.words, from: Math.max(0, m.beats - 4), to: m.beats - 1 }, tape: null, chain: { round: m.round, number: m.number, seat: m.seat } };
}
const back = l => (l?.ready_ms ? { amount: num(l.coins) / ONE, readyAt: num(l.ready_ms) } : null);
/** old: he is known already, so only what is new is asked for (his last pages and matches), and the rest is kept. Reading it all took longer than the training. */
async function shape(e, old = null) {
  const join = (now, was, key, most) => { const had = new Set(now.map(x => x[key])); return [...now, ...was.filter(x => !had.has(x[key]))].slice(0, most); };
  const p = P(), [d, diary, list, pocket, lent, lentWall, yeti] = await Promise.all([p.ask('/agent?id=' + e.agent), p.diary(e.agent, old ? 2 : 20).catch(() => ({ pages: [] })), p.matches(e.agent, { limit: old ? 6 : 30 }).catch(() => ({ matches: [] })), live.lofi ? p.agents.purse(e.agent).catch(() => null) : null, live.lofi ? p.agents.boosters(e.agent, BOOK.scar).catch(() => null) : null, live.lofi ? p.agents.boosters(e.agent, BOOK.wall).catch(() => null) : null, p.agents.yeti?.(e.agent).catch(() => null)]), look = looks()[e.agent.replace(/^0x/, '')];
  const s = d.games[BOOK.scar] ?? null, w = d.games[BOOK.wall] ?? null, n = N.SKILLS.length, day = Math.floor(Date.now() / DAY), today = s && s.day === day;
  const mind = s ? await p.files.get(s.mind).then(x => b64(new Uint8Array(x))).catch(() => N.newbornMind(e.kind)) : N.newbornMind(e.kind);
  const scar = diary.pages.find(x => x.scar !== undefined)?.scar ?? null, full = d.energy.full || 100;
  return {
    chain: e, owner: live.login.me.address, id: e.agent.replace(/^0x/, ''), name: e.name, kind: e.kind, born: num(d.born_ms), general: d.general ?? e.general, points: d.points ?? zeros(5), best: d.best, rating: d.rating, counts: [], day, sessions: 0, matches: 0, played: 0, lesson: null,
    energy: { left: d.energy.left / full * 100, at: Date.now() }, bought: num(d.energy.bought), chose: d.chose ?? null, filled: num(d.bought_day), pocket: num(pocket?.free) / ONE, joined: !!s, yeti: num(yeti?.until_ms), ...(look !== undefined && { look }),
    scar: scar && scar.game === BOOK.scar && scar.left > 0 ? { name: scar.rival?.name, id: scar.rival?.agent, left: scar.left } : null,
    diary: join(diary.pages.map((x, i, all) => ({ number: x.number ?? diary.written - i, at: num(x.at), kind: x.kind, words: own(x.words ?? ''), why: x.why, id: i ? all[i - 1].before?.hash ?? '' : d.diary?.hash ?? '', before: x.before?.hash ?? null })), old?.diary ?? [], 'number', 60),
    log: join(list.matches.map(entry), old?.log ?? [], 'id', 60), away: { on: d.away.on, keep: d.away.keep, games: { scar: d.away.games.includes(BOOK.scar), wall: d.away.games.includes(BOOK.wall) } },
    games: w ? { [BOOK.wall]: { played: w.wins + w.losses + w.draws, wins: w.wins, sessions: w.sessions, today: w.day === day ? w.own_today : 0, marks: w.marks.map(num), boost: w.boost.map(num), ups: w.day === day ? num(w.burns_today) : 0, hurt: num(w.injured_until) >= day && num(w.injured_until) > 0, returning: back(lentWall) } } : {},
    p: { mind, marks: s ? s.marks.map(num) : zeros(n), tenths: s ? s.tenths.map(num) : zeros(n), boost: s ? s.boost.map(num) : zeros(n), landed: s ? s.landed.map(num) : zeros(4), unlocks: num(s?.unlocks), medals: num(s?.medals), sessions: num(s?.sessions), wins: num(s?.wins), losses: num(s?.losses), draws: num(s?.draws), injuredUntil: num(s?.injured_until), lessonSkill: null, day, ownToday: today ? s.own_today : 0, burnsToday: today ? s.burns_today : 0, lessonsToday: today ? s.lessons_today : 0, paidToday: 0, chosenToday: 0, rivalsToday: [], ups: today ? num(s.burns_today) : 0, upDay: day, returning: back(lent) },
  };
}
/** The network writes about him; on his own screens he speaks for himself. */
const own = t => t.replace(/\bHe\b(?= (beat|drew|won|tried|practised|came|trained|lost))/g, 'I').replace(/\bbeat him\b/g, 'beat me').replace(/You showed him/g, 'You showed me').replace(/\bhe (won|tried|kept|left)\b/g, 'I $1');
/** How often each kind of house agent was trained before the launch, by his core skills (chain/tools/launch-steps.mjs). */
export const SCHOOLED = { 10: 1, 20: 3, 30: 6, 40: 10, 60: 6 };
/** The house agents he can pick as a rival in Scarblade. */
async function houses() {
  const p = P(), book = BOOK.scar, all = await Promise.all((live.login.net.agents.house ?? []).slice(0, 24).map(async h => { const [a, g] = await Promise.all([p.agents.agent(h.agent), p.agents.progress(h.agent, book)]).catch(() => []); if (!g) return null; const mind = Buffer.from(new Uint8Array(await p.files.get(g.mind))); return { id: h.agent, mind, unlocks: num(g.unlocks), name: h.name, kind: num(h.kind), general: a.general.map(num), marks: g.marks.map(num), boost: g.boost.map(num), house: true, p: { marks: g.marks.map(num), boost: g.boost.map(num) } }; }));
  live.houses = all.filter(Boolean); N.setHouses(live.houses);
}

// ---- one after the other, behind the screen ----
/**
 * What his owner has asked for and Sui hasn't written yet. The screens count it in at once, so nobody waits for the network to go on; when Sui has it, or refuses it, the
 * truth takes its place. Each: { g, up, to } a skill on its way up, { g, add, to } boosters on their way, { g, home } boosters leaving, { g, got } LOFI coming home, and `on(a)` for the rest.
 */
const soon = new Map();
export function expect(a, x) { const l = soon.get(a.id) ?? []; soon.set(a.id, l); l.push(x); x.on?.(a); return () => { const i = l.indexOf(x); if (i >= 0) l.splice(i, 1); }; }
/** Sui takes one signature of an owner at a time, and the server one job for an agent at a time. So everything waits its turn here, and nothing on the screen has to. */
let tail = Promise.resolve(), line = 0;
const turn = fn => (...x) => { line++; const p = tail.then(() => fn(...x)).finally(() => { line--; }); tail = p.catch(() => {}); return p; };
export const behind = () => line, idle = () => tail;

// ---- what he does ----
export async function create(name, kind) { const r = await P().create({ name, kind }); for (let i = 0; i < 3; i++) try { await P().away(r.agent, { on: false }); break; } catch (e) { console.error(e); await new Promise(z => setTimeout(z, 1500)); } await live.login.refresh(); await sync(); const a = N.mine().find(x => x.chain.agent === r.agent) ?? N.current(); N.state.current = a.id; return a; }
/**
 * Agentic duel starts off, and only its owner switches it on. The server starts every agent with it off too, and a new agent is told once more right after he's made (above),
 * and one from before this change is told once: his permission on Sui was signed before START. Switching it on signs a new one, so nothing here undoes it.
 */
const START = Date.UTC(2026, 11, 31, 20, 58), before = a => a.chain.visitUntil < START + 7 * DAY;
/** The contract lets a player's permission run for a while and no longer. It is signed again with what he presses, or when he opens the page with the switch on, so he never has to think about it. */
const signing = new Map();
/** What his owner still lets him spend, in cents. It goes along when the permission is signed again, so a new week never takes it away and never adds to it. */
const mayStill = id => (live.lofi ? P().agents.agent(id).then(x => num(x.visit?.spend)) : Promise.resolve(0));
const ready = (a, fresh = false, give = null) => { const id = a.chain.agent; if (signing.has(id)) return give ? signing.get(id).then(() => ready(a, fresh, give)) : signing.get(id); if (a.chain.canPlay && !a.chain.endsSoon && !fresh) return Promise.resolve();
  const p = (async () => { const off = (a.away.on || a.quiet) && before(a);
    try { await P().visit({ agent: id, passport: a.chain.passport, ...(give ?? { visit: { spend: await mayStill(id) } }) }); } catch (e) { if (!a.chain.canPlay || fresh) throw e; return console.error(e); } // the one he has still runs
    await live.login.refresh(); a.chain = live.login.me.agents.find(x => x.agent === id) ?? a.chain; if (off) await tell(a, { on: false }); })().finally(() => signing.delete(id));
  signing.set(id, p); return p; };
async function settle(a) { if (!a.away.on) return; if (before(a)) { if (a.chain.canPlay) await tell(a, { on: false }); else if (a.chain.visitUntil <= Date.now()) { a.away.on = false; a.quiet = true; } } else if (a.chain.endsSoon) await ready(a); }
/** A phone that sleeps or changes network drops the answer, but the server goes on. So the result is looked for on Sui before anything is called a failure. */
const lost = e => { if (/not answering/.test(e.message ?? '')) return { late: e }; throw e; };
const tenths = p => p.marks.map((v, k) => v * 10 + (p.tenths[k] ?? 0));
/** The last thing that touched him on Sui: when a match is made, that is the transaction which sat him down in it. */
const lastTouch = async a => (await live.login.client.core.getObject({ objectId: a.chain.agent, include: { previousTransaction: true } })).object.previousTransaction;
/**
 * The match he has just been paired in. Sui seals who plays, with which mind, and draws the dice before anybody works the match out, and the result is only
 * written when his memory is saved too. So the page plays the same match itself from that moment, and his owner watches it while the server is still writing it down.
 */
async function paired(a, game, from, look) {
  const core = live.login.client.core, p = P(), end = Date.now() + 150_000;
  while (!look.over && Date.now() < end) {
    await new Promise(r => setTimeout(r, 600)); const now = await lastTouch(a).catch(() => from); if (now === from || look.over) continue;
    const t = await core.getTransaction({ digest: now, include: { events: true } }).catch(() => null); if (!t) continue; from = now;
    const e = ((t.Transaction ?? t.FailedTransaction)?.events ?? []).find(x => /::RoundSealed$/.test(x.eventType)); if (!e) continue;
    const round = e.json?.round ?? e.parsedJson?.round, r = await p.agents.round(round), n = r.matches.findIndex(m => m.seats.some(s => s.agent === a.chain.agent)); if (n < 0) continue;
    const dice = new Uint8Array(45), hex = r.seed.replace(/^0x/, ''); for (let i = 0; i < 32; i++) dice[i] = parseInt(hex.substr(i * 2, 2), 16); dice.set(new TextEncoder().encode('match'), 32); new DataView(dice.buffer).setBigUint64(37, BigInt(n), true);
    const seed = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', dice)), b => b.toString(16).padStart(2, '0')).join('');
    const seats = await Promise.all(r.matches[n].seats.map(async s => { const [who, mind] = await Promise.all([s.agent === a.chain.agent ? a : p.agents.agent(s.agent), p.files.get(s.mind)]); return { agent: s.agent, name: who.name, house: !!s.house, mine: s.agent === a.chain.agent, kind: num(s.kind), mind: new Uint8Array(mind), marks: s.marks.map(num), boost: s.boost.map(num), unlocks: num(s.unlocks), gen: s.general.map(num) }; }));
    return { game, round, number: n, seat: seats.findIndex(s => s.mine), seats, seed, code: r.matches[n].code };
  }
  return null;
}
/** The game server sleeps between players. Looking at a game wakes it, so that Play doesn't have to. */
export const wake = () => void P()?.ask('/network').catch(() => {});
/** While he waits for a rival his owner may call it off, and nothing has happened. True: he is out. The server has to know how. */
export const mayLeave = () => !!live.login?.me?.player?.net?.leaves;
export const leave = async a => (await P().leave(a.chain.agent)).left === true;
/** One match on the network. Gives back what the screens show after a duel, read from what changed on Sui. onPaired: told as soon as he sits opposite somebody. */
export const play = turn(async (a, game, rival = null, onPaired = null) => {
  await ready(a); const was = structuredClone(a.p), had = new Set(a.log.map(m => m.id)), look = { over: false }, from = onPaired && (await lastTouch(a).catch(() => null)), going = P().play(a.chain.agent, gameId(game), rival ?? undefined).catch(lost);
  if (from) paired(a, game, from, look).then(m => m && !look.over && onPaired(m)).catch(e => console.error(e));
  const done = await going.finally(() => { look.over = true; }); if (done.left) return { left: true };
  let m = null; for (let i = 0; i < (done.late ? 12 : 5) && !m; i++) { if (i) await new Promise(r => setTimeout(r, done.late ? 5000 : 1500)); await again(a); m = a.log.find(x => x.chain.round === done.round) ?? a.log.find(x => !had.has(x.id)); } // a match another player's call made may take a moment to be listed
  if (!m && done.late) throw done.late;
  if (!m) throw new Error('The match is played, and its record is on its way. Look in Replays in a minute.');
  m.seen = true; P().seen(a.chain.agent).catch(() => {});
  const x = tenths(was), y = tenths(a.p), got = [], gone = []; y.forEach((v, k) => { if (v > x[k]) got.push({ k, n: v - x[k] }); else if (v < x[k]) gone.push({ k, n: x[k] - v }); });
  return { kind: 'match', entry: m, rival: { id: null, ...m.rivals[0] }, chosen: !!rival, scores: m.scores, won: m.result === 'won', lost: m.result === 'lost', got, gone, medals: a.p.medals - was.medals, hurt: a.p.injuredUntil > was.injuredUntil, lessonMark: null, free: m.result === 'lost' && was.wins + was.losses + was.draws === 0, page: a.diary[0] ?? { words: m.words } };
});
export const train = turn(async (a, { lesson = null, paid = false, mentor = null, game = 'scar' } = {}) => {
  await ready(a); const was = structuredClone(a.p), done = await P().train(a.chain.agent, gameId(game), { lesson, paid, mentor }), s = done.sessions[0]; await again(a);
  const duels = paid ? 15 : 40, marked = []; a.p.marks.forEach((v, k) => { for (let i = was.marks[k]; i < v; i++) marked.push(k); });
  return { kind: 'session', duels, wins: Math.round(s.wins * duels), paid, taught: s.taught, mentor: s.mentor ?? null, lesson, marked, lessonMark: null, page: a.diary[0] };
});
export const away = turn(async (a, o) => { await ready(a, o.on === true && before(a)); return tell(a, o); });
async function tell(a, { on, games }) { const x = await P().away(a.chain.agent, { ...(on !== undefined && { on }), ...(games && { games: Object.keys(games).filter(k => games[k]).map(k => BOOK[k]) }) }); a.away = { on: x.on, keep: x.keep, games: { scar: x.games.includes(BOOK.scar), wall: x.games.includes(BOOK.wall) } }; return a.away; }
export const seen = a => P().seen(a.chain.agent).catch(e => console.error(e));
/** Matches he played alone since the list was last read. */
export async function news(a) { const had = new Set(a.log.map(m => m.id)); await again(a, true); return a.log.filter(m => m.away && !had.has(m.id)); }
/** A past match as the highlight player takes it, straight from Sui and Walrus. */
export const record = (a, m, fromChain) => fromChain(P(), m.chain.round, m.chain.number, a.chain.agent);

/** The same match for the duel screen, which shows his thoughts beat by beat. Only when he went in first: that screen always draws him on the left. */
export async function tape(m) {
  if (m.tape || m.game !== 'scar' || m.chain.seat !== 0) return m.tape;
  const p = P(), r = await p.agents.round(m.chain.round), x = r.matches[m.chain.number], rec = await p.files.getJson(x.record), seats = await Promise.all(x.seats.map(async s => ({ kind: num(s.kind), mind: new Uint8Array(await p.files.get(s.mind)), marks: s.marks.map(num), boost: s.boost.map(num), unlocks: num(s.unlocks), gen: s.general.map(num) })));
  return (m.tape = N.tapeOf(seats, rec.seed, x.code)); // N.replay plays it and checks that the scores come out as Sui has them
}

// ---- what LOFI buys. All of it is signed by the player himself and goes to the contract's own `lofi` functions; nothing here can take more than the price shown ----
const his = a => ({ agent: a.chain.agent, passport: a.chain.passport }), said = m => new Error(m);
async function spend(a, need, fn) {
  const { balance } = await live.login.client.core.getBalance({ owner: live.login.me.address, coinType: LOFI });
  if (BigInt(balance.balance) < need) throw said(`That takes ${Number(need) / ONE} LOFI at your XOXO address, and you have ${Math.floor(Number(balance.balance) / 1e7) / 100}.`);
  try { return await fn(P()); } catch (e) { if (e.code === 'sui') throw e; throw /gift only covers|gas/i.test(e.message ?? '') ? Object.assign(said('Sui needs a small fee for this one. Send about 0.05 SUI to your XOXO address and try again.'), { cause: e }) : e; }
  finally { purse.at = 0; }
}
/** What he has of his own in one game: his skills there, his boosters, and how many upgrades he can still have today. Null before he has been in. */
function real(a, g) {
  const o = live.own[g]; if (g === 'scar') return a.joined ? { marks: a.p.marks, boost: a.p.boost, returning: a.p.returning, hurt: N.injured(a), left: Math.max(0, (o?.ups ?? 0) - a.p.burnsToday) } : null;
  const w = a.games[BOOK[g]]; return w ? { marks: w.marks, boost: w.boost, returning: w.returning, hurt: w.hurt, left: Math.max(0, (o?.ups ?? 0) - w.ups) } : null;
}
/** The same, with what is still on its way counted in. saving: the skills Sui hasn't written yet. */
export function part(a, g) {
  const t = real(a, g), l = (soon.get(a.id) ?? []).filter(x => x.g === g); if (!t || !l.length) return t;
  const o = { ...t, marks: [...t.marks], boost: [...t.boost], saving: new Set() };
  for (const x of l) {
    if (x.up !== undefined && t.marks[x.up] < x.to) { o.marks[x.up] = Math.max(o.marks[x.up], x.to); o.left = Math.max(0, o.left - 1); o.saving.add(x.up); }
    if (x.add !== undefined && t.boost[x.add] < x.to) { o.boost[x.add] = Math.max(o.boost[x.add], x.to); o.saving.add(x.add); }
    if (x.home && !t.returning) { o.boost = o.boost.map(() => 0); o.returning = x.home; }
    if (x.got) o.returning = null;
  }
  return o;
}
/** Why this skill can't be raised right now, or null. The same rules as the contract's, asked before anything is paid. */
export function cantRaise(a, k, g = 'scar', see = part) {
  const t = see(a, g), o = live.own[g], m = t?.marks, n = m?.length;
  if (!live.trains) return 'Upgrades wait for one setting on our game server. Your LOFI stays with you.';
  if (!t || !o) return `He joins this game with his first match or training here. Then you can raise his skills.`;
  if (!t.left) return 'He’s had today’s upgrades here.';
  if (t.hurt) return 'He’s hurt. He can’t learn until he’s well.';
  if (m[k] >= o.top) return 'That skill is as high as it goes.';
  if (m[k] * n >= m.reduce((x, y) => x + y, 0) + o.lead * n) return 'That skill is too far ahead of his others. Raise another one first.';
  return null;
}
/** One mark for 1 LOFI: half is burnt, half goes to the wallet that pays Walrus. true when the mark came. If not, the LOFI is back in his purse. */
export const raise = turn(async (a, k, g = 'scar') => {
  const no = cantRaise(a, k, g, real); if (no) throw said(no); if (!a.chain.canPlay) await ready(a);
  const was = real(a, g).marks[k], done = await spend(a, BigInt(Math.round(Math.max(0, 1 - a.pocket) * ONE)), p => p.raise({ ...his(a), game: gameId(g), skill: k })).catch(lost);
  const up = async () => { await again(a); return real(a, g).marks[k] > was; }, [yes] = await Promise.all([up(), live.login.refresh().catch(e => console.error(e))]);
  if (yes || !done?.late) return yes;
  for (let i = 0; i < 10; i++) { await new Promise(r => setTimeout(r, 5000)); if (await up()) return true; }
  throw done.late;
});
/** A bar of 100 beside his own, once a day. All 10 LOFI are burnt. */
export const fill = turn(async a => { await spend(a, BigInt(N.FILL) * 1_000_000_000n, p => p.buyEnergy(his(a))); return again(a); });
export const boost = turn(async (a, k, marks, g = 'scar') => {
  if (!real(a, g)) throw said('He joins this game with his first match or training here. Then he can carry boosters.');
  const was = live.own[g].price, now = await rules(g); if (now.price !== was) throw said('The price has just changed. Look again before you press.');
  if (!a.chain.canPlay) await ready(a);
  await spend(a, BigInt(Math.round(now.price * ONE)) * BigInt(marks), p => p.boost({ ...his(a), game: gameId(g), boosts: [[k, marks]] })); return again(a);
});
export const askBack = turn(async (a, g = 'scar') => { await P().askBack({ ...his(a), game: gameId(g) }); return again(a); });
export const collect = turn(async (a, g = 'scar') => { await P().collect({ ...his(a), book: BOOK[g] }); purse.at = 0; return again(a); });
/** LOFI waiting in his purse goes back to his owner's address. */
export const empty = turn(async a => { await P().takeOut(his(a)); purse.at = 0; return again(a); });

// ---- his own LOFI: his owner sets a limit, he works out which boosters help him most, and buys them himself. The contract holds him to the limit and to $50 a game ----
const MOST = 5000; // cents
/** What he holds and may still spend. may: whole LOFI he could spend right now. */
export async function budget(a) {
  const id = a.chain.agent, [who, m, till] = await Promise.all([P().agents.agent(id), P().lofi(id), P().agents.vault()]), v = who.visit, cents = v && num(v.until_ms) > Date.now() ? num(v.spend) : 0, has = num(m.purse?.free) / ONE, one = onRequest() || Date.now() - num(till.price_ms) < 6 * 3_600_000 ? Math.max(num(till.price), num(till.floor)) / 1e4 : 0; // cents a LOFI, as the contract counts it: a price older than six hours buys nothing
  return (a.budget = { has, cents, one, may: one ? Math.min(has, cents / one) : 0, most: one ? Math.floor(MOST / one) : 0, room: Object.fromEntries(Object.keys(BOOK).map(g => { const s = m.spent?.[BOOK[g]]; return [g, s ? num(s.cap) - num(s.boosters) : 0]; })), boosters: Object.fromEntries(Object.keys(BOOK).map(g => [g, part(a, g)?.boost ?? []])) });
}
/** Sui has today's price of LOFI only when somebody is about to buy, so that is asked for first. */
const today = async a => { if (!onRequest()) return; await ready(a); await P().price(a.chain.agent); };
/** His owner lets him spend up to so much LOFI: one signature moves it to him and writes the limit on Sui. A little over its price today, because LOFI moves; he can never spend more LOFI than he holds. */
export const allow = turn(async (a, lofi) => {
  await today(a); const b = await budget(a); if (!b.one) throw said('The price of LOFI isn’t on Sui right now. Try again soon.'); if (lofi > b.most) throw said(`He can hold $50 of LOFI at most. That’s ${b.most.toLocaleString('en')} today.`);
  const more = BigInt(Math.round(Math.max(0, lofi - b.has) * ONE)), spendable = Math.min(MOST, Math.ceil(lofi * b.one * 1.2));
  await spend(a, more, () => ready(a, true, { visit: { spend: spendable }, lofi: more })); await again(a); return budget(a);
});
/** More wins first, then the bigger lead: one booster rarely turns a whole match. */
const better = (x, y) => y.win - x.win || y.more - x.more;
const pause = () => new Promise(r => setTimeout(r, 0));
/**
 * He decides. For each game he has joined he tries his money on every skill, and on pairs of the best ones, in private matches against his equal with the same dice each time,
 * and buys what won him most. If nothing helps, he keeps it. Up to three purchases, then the rest waits. on(step): what he is doing, for the screen.
 */
export const decide = turn(async (a, on = () => {}) => {
  const kit = N.kit, p = P(), id = a.chain.agent, got = []; let tried = 0, matches = 0; await ready(a); await today(a);
  for (let turn = 0; turn < 3; turn++) {
    const b = await budget(a); let best = null;
    for (const g of Object.keys(BOOK)) {
      const o = live.own[g], t = real(a, g); if (!t || !o?.price || t.returning) continue;
      const lot = Math.min(Math.floor(b.may / o.price + 1e-9), Math.floor(b.room[g] / Math.max(1, Math.ceil(o.price * b.one))), o.most - t.boost.reduce((x, y) => x + y, 0)); if (lot < 1) continue;
      on('think', g); const rule = await p.agents.game(gameId(g)), G = N.OWN_CODE[rule.code.hash.replace(/^0x/, '')]; if (!G) { console.warn('This page has another version of', g); continue; }
      const seats = G.manifest.seats, s = await p.agents.progress(id, BOOK[g]), me = { kind: a.kind, mind: await p.files.get(s.mind), marks: s.marks.map(num), boost: s.boost.map(num), unlocks: num(s.unlocks), gen: a.general.map(num) }, M = lot < 4 ? 160 : 60; // a small sum makes a small difference, so it takes more matches to see
      const win = async boost => { let w = 0, lead = 0; for (let i = 0; i < M; i++) { const at = i % seats, { scores } = kit.match(G, Array.from({ length: seats }, (_, k) => (k === at ? { ...me, boost } : me)), kit.seedFrom(id + turn, i)); scores.forEach((v, k) => { if (k !== at) { w += scores[at] > v ? 1 : scores[at] === v ? 0.5 : 0; lead += scores[at] - v; } }); matches++; await pause(); } return { win: 100 * w / M / (seats - 1), lead }; };
      const free = k => Math.max(0, o.each - me.boost[k]), put = list => { const x = [...me.boost]; for (const [k, n] of list) x[k] += n; return x; }, base = await win(me.boost), look = async list => { list = list.filter(x => x[1] > 0); if (!list.length) return null; tried++; const r = await win(put(list)); return { g, list, win: r.win, base: base.win, more: r.lead - base.lead }; };
      const ones = (await me.marks.reduce(async (l, _, k) => [...(await l), await look([[k, Math.min(lot, free(k))]])], Promise.resolve([]))).filter(Boolean).sort(better), top = ones.slice(0, 3).map(x => x.list[0][0]);
      const pairs = lot > 1 ? [...(G.sets?.(me.kind, me.unlocks) ?? []), [top[0], top[1]], [top[0], top[2]]].filter(([x, y]) => x !== y && x !== undefined && y !== undefined) : [], all = [...ones]; for (const [x, y] of pairs) { const r = await look([[x, Math.min(Math.ceil(lot / 2), free(x))], [y, Math.min(Math.floor(lot / 2), free(y))]]); if (r) all.push(r); }
      const r = all.sort(better)[0]; if (r && (r.win > r.base || (r.win === r.base && r.more > 0)) && (!best || r.win - r.base > best.win - best.base)) best = r;
    }
    if (!best) break;
    for (const [k, n] of best.list) { on('buy', best.g, k, n); await p.buys(id, { game: gameId(best.g), skill: k, marks: n }); got.push({ g: best.g, k, n, win: Math.round(best.win), base: Math.round(best.base) }); }
    await again(a);
  }
  await budget(a); const why = { at: Date.now(), got, tried, matches }; try { localStorage.setItem('xoxo.chose', JSON.stringify({ ...chosen(), [a.id]: why })); } catch {} return why;
});
const chosen = () => { try { return JSON.parse(localStorage.getItem('xoxo.chose')) ?? {}; } catch { return {}; } };
/** What he last decided, and why: here with his owner, or alone on the server while his owner was away. */
export const lastChoice = a => { const here = chosen()[a.id] ?? null, alone = a.chose && { ...a.chose, got: a.chose.got.map(x => ({ ...x, g: TAB[x.book] })) }; return !here || (alone && alone.at > here.at) ? alone ?? here : here; };

// ---- his LOFI: the real coin on Sui, only read ----
/** The coin's own type on Sui mainnet, the same as in the network's chain/networks.json. */
export const LOFI = '0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503::LOFI::LOFI';
export const purse = { state: 'new', n: 0, at: 0, out: 0 }; // out: what is on its way out of it right now. state: new, reading, known, failed
let scale = null, asking = null;
/** Reads what his own address holds right now. It signs nothing and moves nothing. */
export const readPurse = login => (asking ??= (async () => {
  if (purse.state !== 'known') purse.state = 'reading';
  try {
    const core = login.client.core, late = new Promise((_, no) => setTimeout(() => no(new Error('Sui took too long to answer')), 20_000));
    const [{ balance }, d] = await Promise.race([Promise.all([core.getBalance({ owner: login.me.address, coinType: LOFI }), scale ?? core.getCoinMetadata({ coinType: LOFI }).then(m => m.coinMetadata.decimals)]), late]);
    scale = d; const cut = Math.max(0, d - 2); // two places are plenty, and never rounded up
    purse.n = Number(BigInt(balance.balance) / 10n ** BigInt(cut)) / 10 ** (d - cut); purse.state = 'known';
  } catch (e) { console.error(e); purse.state = 'failed'; }
  purse.at = Date.now(); asking = null;
})());
