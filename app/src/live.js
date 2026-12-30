// The real network behind the page. The server plays, Sui keeps the results and Walrus keeps his mind, his diary and his matches; this file only asks.
// It shapes what comes back into the same agent the screens already draw (see net.js), so there is one set of screens. Nothing here is saved in the browser.
// P is the Player from chain/agents.js. Every call in it is described in chain/PAGE.md.
import * as N from './net.js';
const DAY = 86_400_000, BOOK = { scar: 'scarblade', wall: 'lofi-of-wall-street' }, TAB = { scarblade: 'scar', 'lofi-of-wall-street': 'wall' };
const zeros = n => new Array(n).fill(0), num = v => Number(v ?? 0), b64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 4096) s += String.fromCharCode(...bytes.subarray(i, i + 4096)); return btoa(s); };
export const live = { on: false, login: null, houses: [], lofi: false, boost: 0 }, ONE = 1e9; // lofi: the contract has LOFI switched on. boost: what one booster mark costs there
const P = () => live.login.me.player, G = () => live.login.net.agents.games, gameId = g => G()[Object.keys(G()).find(k => k.split('@')[0] === BOOK[g])];

/** Called once he is logged in and the network is up. Fills N.state with the player's own agents. */
export async function begin(login) {
  live.on = true; live.login = login; live.lofi = P().agents.lofi; N.goLive(login.me.address);
  live.ready = houses().catch(e => console.error(e)); // two dozen rivals to read: only Scarblade has to wait for them
  if (live.lofi) live.boost = await P().agents.game(gameId('scar')).then(g => num(g.own.boost_price) / ONE).catch(e => { console.error(e); return 0; });
  await sync();
}
/** Logging out: forget this player, so the next login (on this page, any account) reads its own agents again. */
export function end() { live.on = false; live.login = null; live.houses = []; live.lofi = false; live.boost = 0; purse.state = 'new'; purse.n = 0; asking = null; }
/** Everybody he owns, as they stand on Sui right now. */
export async function sync() {
  const list = await Promise.all(live.login.me.agents.map(shape)), was = N.state.current;
  N.state.agents = list; N.state.current = list.some(a => a.id === was) ? was : list[0]?.id ?? null; return N.current();
}
/** One agent read again after he played or trained. The object stays the same one, so the screens keep hold of him. */
export async function again(a) { const e = live.login.me.agents.find(x => x.agent === a.chain.agent) ?? a.chain; const b = await shape(e); for (const k of Object.keys(a)) delete a[k]; return Object.assign(a, b); }

const TITLE = { decided: 'What decided it', swing: 'The big swing', turn: 'The turn', comeback: 'The comeback', end: 'The end', finish: 'The finish' };
function entry(m) {
  const others = m.seats.filter((_, i) => i !== m.seat), at = m.moments?.[0] ?? null, order = [m.seat, ...m.seats.map((_, i) => i).filter(i => i !== m.seat)];
  return { id: m.round.slice(2, 14) + '-' + m.number, at: num(m.at), game: TAB[m.game] ?? 'scar', away: !!m.away, seen: !m.new, result: m.result, place: m.of > 2 ? m.place : null, rivals: others.map(s => ({ name: s.name, kind: s.kind, house: s.house === undefined ? undefined : !!s.house })), scores: order.map(i => num(m.scores[i])), words: m.words,
    hl: at ? { title: TITLE[at.kind] ?? 'The big moment', line: at.words, from: at.from, to: at.to } : { title: 'The last moves', line: m.words, from: Math.max(0, m.beats - 4), to: m.beats - 1 }, tape: null, chain: { round: m.round, number: m.number, seat: m.seat } };
}
async function shape(e) {
  const p = P(), [d, diary, list, pocket, lent] = await Promise.all([p.ask('/agent?id=' + e.agent), p.diary(e.agent, 20).catch(() => ({ pages: [] })), p.matches(e.agent, { limit: 30 }).catch(() => ({ matches: [] })), live.lofi ? p.agents.purse(e.agent).catch(() => null) : null, live.lofi ? p.agents.boosters(e.agent, BOOK.scar).catch(() => null) : null]);
  const s = d.games[BOOK.scar] ?? null, w = d.games[BOOK.wall] ?? null, n = N.SKILLS.length, day = Math.floor(Date.now() / DAY), today = s && s.day === day;
  const mind = s ? await p.files.get(s.mind).then(x => b64(new Uint8Array(x))).catch(() => N.newbornMind(e.kind)) : N.newbornMind(e.kind);
  const scar = diary.pages.find(x => x.scar !== undefined)?.scar ?? null, full = d.energy.full || 100;
  return {
    chain: e, owner: live.login.me.address, id: e.agent.replace(/^0x/, ''), name: e.name, kind: e.kind, born: num(d.born_ms), general: d.general ?? e.general, points: d.points ?? zeros(5), best: d.best, rating: d.rating, counts: [], day, sessions: 0, matches: 0, played: 0, lesson: null,
    energy: { left: d.energy.left / full * 100, at: Date.now() }, bought: num(d.energy.bought), filled: num(d.bought_day), pocket: num(pocket?.free) / ONE, joined: !!s,
    scar: scar && scar.game === BOOK.scar && scar.left > 0 ? { name: scar.rival?.name, id: scar.rival?.agent, left: scar.left } : null,
    diary: diary.pages.map((x, i, all) => ({ number: x.number ?? diary.written - i, at: num(x.at), kind: x.kind, words: own(x.words ?? ''), why: x.why, id: i ? all[i - 1].before?.hash ?? '' : d.diary?.hash ?? '', before: x.before?.hash ?? null })),
    log: list.matches.map(entry), away: { on: d.away.on, keep: d.away.keep, games: { scar: d.away.games.includes(BOOK.scar), wall: d.away.games.includes(BOOK.wall) } },
    games: w ? { [BOOK.wall]: { played: w.wins + w.losses + w.draws, wins: w.wins, sessions: w.sessions, today: w.day === day ? w.own_today : 0 } } : {},
    p: { mind, marks: s ? s.marks.map(num) : zeros(n), tenths: s ? s.tenths.map(num) : zeros(n), boost: s ? s.boost.map(num) : zeros(n), landed: s ? s.landed.map(num) : zeros(4), unlocks: num(s?.unlocks), medals: num(s?.medals), sessions: num(s?.sessions), wins: num(s?.wins), losses: num(s?.losses), draws: num(s?.draws), injuredUntil: num(s?.injured_until), lessonSkill: null, day, ownToday: today ? s.own_today : 0, burnsToday: today ? s.burns_today : 0, lessonsToday: today ? s.lessons_today : 0, paidToday: 0, chosenToday: 0, rivalsToday: [], ups: today ? num(s.burns_today) : 0, upDay: day, returning: lent?.ready_ms ? { amount: num(lent.coins) / ONE, readyAt: num(lent.ready_ms) } : null },
  };
}
/** The network writes about him; on his own screens he speaks for himself. */
const own = t => t.replace(/\bHe\b(?= (beat|drew|won|tried|practised|came|trained|lost))/g, 'I').replace(/\bbeat him\b/g, 'beat me').replace(/You showed him/g, 'You showed me').replace(/\bhe (won|tried|kept|left)\b/g, 'I $1');
/** The house agents he can pick as a rival in Scarblade. */
async function houses() {
  const p = P(), book = BOOK.scar, all = await Promise.all((live.login.net.agents.house ?? []).slice(0, 24).map(async h => { const [a, g] = await Promise.all([p.agents.agent(h.agent), p.agents.progress(h.agent, book)]).catch(() => []); if (!g) return null; const mind = Buffer.from(new Uint8Array(await p.files.get(g.mind))); return { id: h.agent, mind, unlocks: num(g.unlocks), name: h.name, kind: num(h.kind), general: a.general.map(num), marks: g.marks.map(num), boost: g.boost.map(num), house: true, p: { marks: g.marks.map(num), boost: g.boost.map(num) } }; }));
  live.houses = all.filter(Boolean); N.setHouses(live.houses);
}

// ---- what he does ----
export async function create(name, kind) { const r = await P().create({ name, kind }); await live.login.refresh(); await sync(); const a = N.mine().find(x => x.chain.agent === r.agent) ?? N.current(); N.state.current = a.id; return a; }
export async function renew(a) { await P().visit({ agent: a.chain.agent, passport: a.chain.passport }); await live.login.refresh(); return again(a); }
const tenths = p => p.marks.map((v, k) => v * 10 + (p.tenths[k] ?? 0));
/** One match on the network. Gives back what the screens show after a duel, read from what changed on Sui. */
export async function play(a, game, rival = null) {
  const was = structuredClone(a.p), had = new Set(a.log.map(m => m.id)), done = await P().play(a.chain.agent, gameId(game), rival ?? undefined);
  let m = null; for (let i = 0; i < 5 && !m; i++) { if (i) await new Promise(r => setTimeout(r, 1500)); await again(a); m = a.log.find(x => x.chain.round === done.round) ?? a.log.find(x => !had.has(x.id)); } // a match another player's call made may take a moment to be listed
  if (!m) throw new Error('The match is played, and its record is on its way. Look in Replays in a minute.');
  m.seen = true; P().seen(a.chain.agent).catch(() => {});
  const x = tenths(was), y = tenths(a.p), got = [], gone = []; y.forEach((v, k) => { if (v > x[k]) got.push({ k, n: v - x[k] }); else if (v < x[k]) gone.push({ k, n: x[k] - v }); });
  return { kind: 'match', entry: m, rival: { id: null, ...m.rivals[0] }, chosen: !!rival, scores: m.scores, won: m.result === 'won', lost: m.result === 'lost', got, gone, medals: a.p.medals - was.medals, hurt: a.p.injuredUntil > was.injuredUntil, lessonMark: null, free: m.result === 'lost' && was.wins + was.losses + was.draws === 0, page: a.diary[0] ?? { words: m.words } };
}
export async function train(a, { lesson = null, paid = false, mentor = null, game = 'scar' } = {}) {
  const was = structuredClone(a.p), done = await P().train(a.chain.agent, gameId(game), { lesson, paid, mentor }), s = done.sessions[0]; await again(a);
  const duels = paid ? 15 : 40, marked = []; a.p.marks.forEach((v, k) => { for (let i = was.marks[k]; i < v; i++) marked.push(k); });
  return { kind: 'session', duels, wins: Math.round(s.wins * duels), paid, taught: s.taught, mentor: s.mentor ?? null, lesson, marked, lessonMark: null, page: a.diary[0] };
}
export async function away(a, { on, games }) { const x = await P().away(a.chain.agent, { ...(on !== undefined && { on }), ...(games && { games: Object.keys(games).filter(k => games[k]).map(k => BOOK[k]) }) }); a.away = { on: x.on, keep: x.keep, games: { scar: x.games.includes(BOOK.scar), wall: x.games.includes(BOOK.wall) } }; return a.away; }
export const seen = a => P().seen(a.chain.agent).catch(e => console.error(e));
/** Matches he played alone since the list was last read. */
export async function news(a) { const had = new Set(a.log.map(m => m.id)); await again(a); return a.log.filter(m => m.away && !had.has(m.id)); }
/** A past match as the highlight player takes it, straight from Sui and Walrus. */
export const record = (a, m, fromChain) => fromChain(P(), m.chain.round, m.chain.number, a.chain.agent);

/** The same match for the duel screen, which shows his thoughts beat by beat. Only when he went in first: that screen always draws him on the left. */
export async function tape(m) {
  if (m.tape || m.game !== 'scar' || m.chain.seat !== 0) return m.tape;
  const p = P(), r = await p.agents.round(m.chain.round), x = r.matches[m.chain.number], rec = await p.files.getJson(x.record), seats = await Promise.all(x.seats.map(async s => ({ kind: num(s.kind), mind: new Uint8Array(await p.files.get(s.mind)), marks: s.marks.map(num), boost: s.boost.map(num), unlocks: num(s.unlocks), gen: s.general.map(num) })));
  return (m.tape = N.tapeOf(seats, rec.seed)); // N.replay plays it and checks that the scores come out as Sui has them
}

// ---- what LOFI buys. All of it is signed by the player himself and goes to the contract's own `lofi` functions; nothing here can take more than the price shown ----
const his = a => ({ agent: a.chain.agent, passport: a.chain.passport }), said = m => new Error(m);
async function spend(a, need, fn) {
  const { balance } = await live.login.client.core.getBalance({ owner: live.login.me.address, coinType: LOFI });
  if (BigInt(balance.balance) < need) throw said(`That takes ${Number(need) / ONE} LOFI at your XOXO address, and you have ${Math.floor(Number(balance.balance) / 1e7) / 100}.`);
  try { return await fn(P()); } catch (e) { throw /gift only covers|gas/i.test(e.message ?? '') ? Object.assign(said('Sui needs a small fee for this one. Send about 0.05 SUI to your XOXO address and try again.'), { cause: e }) : e; }
  finally { purse.at = 0; }
}
/** Why this skill can't be raised right now, or null. The same rules as the contract's, asked before anything is paid. */
export function cantRaise(a, k) {
  const m = a.p.marks, n = m.length;
  if (!a.joined) return 'He joins Scarblade with his first match or training. Then you can raise his skills.';
  if (!N.upsLeft(a)) return 'He’s had both of today’s upgrades here.';
  if (N.injured(a)) return 'He’s hurt. He can’t learn until he’s well.';
  if (m[k] >= N.OWN.ceiling) return 'That skill is as high as it goes.';
  if (m[k] * n >= m.reduce((x, y) => x + y, 0) + N.OWN.lead * n) return 'That skill is too far ahead of his others. Raise another one first.';
  return null;
}
/** One mark for 1 LOFI: half is burnt, half goes to the wallet that pays Walrus. true when the mark came. If not, the LOFI is back in his purse. */
export async function raise(a, k) {
  const no = cantRaise(a, k); if (no) throw said(no);
  const was = a.p.marks[k]; await spend(a, BigInt(Math.round(Math.max(0, 1 - a.pocket) * ONE)), p => p.raise({ ...his(a), game: gameId('scar'), skill: k }));
  await live.login.refresh(); await again(a); return a.p.marks[k] > was;
}
/** A bar of 100 beside his own, once a day. All 10 LOFI are burnt. */
export async function fill(a) { await spend(a, BigInt(N.FILL) * 1_000_000_000n, p => p.buyEnergy(his(a))); return again(a); }
export async function boost(a, k, marks) {
  if (!a.joined) throw said('He joins Scarblade with his first match or training. Then he can carry boosters.');
  const g = await P().agents.game(gameId('scar')); if (num(g.own.boost_price) !== live.boost * ONE) { live.boost = num(g.own.boost_price) / ONE; throw said('The price has just changed. Look again before you press.'); }
  await spend(a, BigInt(g.own.boost_price) * BigInt(marks), p => p.boost({ ...his(a), game: gameId('scar'), boosts: [[k, marks]] })); return again(a);
}
export async function askBack(a) { await P().askBack({ ...his(a), game: gameId('scar') }); return again(a); }
export async function collect(a) { await P().collect({ ...his(a), book: BOOK.scar }); purse.at = 0; return again(a); }
/** LOFI waiting in his purse goes back to his owner's address. */
export async function empty(a) { await P().takeOut(his(a)); purse.at = 0; return again(a); }

// ---- his LOFI: the real coin on Sui, only read ----
/** The coin's own type on Sui mainnet, the same as in the network's chain/networks.json. */
export const LOFI = '0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503::LOFI::LOFI';
export const purse = { state: 'new', n: 0, at: 0 }; // state: new, reading, known, failed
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
