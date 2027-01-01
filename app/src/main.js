// The app behind the first page: the login that makes an ID, his home, the games, duels and past matches. It's fetched when somebody heads for it (first.js).
import * as N from './net.js';
import { Watch } from './stage3d.js';
import { sound } from './audio.js';
import { Display, clock, calm, FILES } from './world.js';
import { film, first, films as roll } from './loops.js';
import { walk, ready as readyWalk } from './walk.js';
import { helpOthers, warm, hold } from './load.js';
import { FACE } from './tiny.js';
import { idCard, frame } from './card.js';
import * as L from './live.js'; // the real network, once it's up
import * as S from './send.js'; // LOFI out of his own wallet
import { door, onDoor, openDoor, expected, press, pressed, words as doorWords } from './login.js';
import SHOW from './show.json';
import KIT from './kit.json';

const $ = id => document.getElementById(id), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// The ten agents a player can choose from: XOXO's own characters. Each one is a temper, and walks into Scarblade as the fighter who suits it.
const AGENTS = [
  ['Mirror', 'Becomes the answer to whoever is in front.'], ['Showman', 'Would rather lose well than win ugly.'], ['Trickster', 'You saw it coming. You saw wrong.'],
  ['Shadow', 'Never where you last looked.'], ['Scholar', 'Writes down everything you do.'], ['Avalanche', 'One big answer to every question.'],
  ['Charger', 'Forward. Always forward.'], ['Zen', 'Waits. Breathes. Moves once.'], ['Daredevil', 'Losing? Good. Now it gets interesting.'], ['Glacier', 'Gives nothing. Waits for you to be tired.'],
];
const agentOf = kind => 'agent-' + kind;
const still = calm();
const desk = matchMedia('(min-width: 1000px)');
const OWNSKILLS = { scarblade: N.SKILLS, wall: KIT.wall.skills }; // each game's own skills: they stay in that game

let view = 'land', pick = 0, rival = null, when = 'rivalEnergyReady', move = 'DODGE';
let telling = null, playing = null, awayY = 0; const fresh = new Set(); // matches he played alone, new since his owner left home
let lastLesson = null, dayReport = null, busy = false, again = false, boosting = false, words = null, open = null, side = 'play', tside = 'play', born = false;

/** A note has to lie over an open sheet, and a sheet lies over everything outside it: so the note goes into it. */
const noteBox = () => { const t = $('toast'), home = $('sheet').open ? $('sheet') : document.body; if (t.parentNode !== home) home.append(t); return t; };
function toast(text) { const t = noteBox(); t.classList.remove('job'); t.textContent = text; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => { toast.t = 0; if (job) showJob(); else t.classList.remove('on'); }, job ? 2600 : 4200); }
/** What he is doing right now on the network. It stays in sight beside his face, without counting anybody's seconds, on every screen, and the page stays usable meanwhile: only a second job has to wait. */
let job = null;
function showJob() { if (!job || toast.t) return; const s = (Date.now() - job.at) / 1000, t = noteBox(), a = N.current(), say = job.lobby ? (s < 60 ? 'Looking for an opponent' : 'The match is on') : job.line; t.classList.add('on', 'long', 'job'); const w = say + (s > 75 + (job.lobby ? 60 : 0) ? '. Slower than usual, still going' : ''); const off = !!job.lobby && s < 58 && L.mayLeave(), k = w + off + !!job.off; if (t.dataset.w !== k || !t.firstElementChild) { t.dataset.w = k; t.innerHTML = `${a ? `<img src="${FACE[a.kind % 10]}" alt="">` : ''}<span>${esc(w)}</span>${off ? `<button type="button" data-off ${job.off ? 'disabled' : ''}>Cancel</button>` : ''}`; } walk.sign(w); walk.off(off, job.off); }
/** Called off while he still waits for a rival: no match, no energy, nothing in his record. Once somebody sits opposite him the match counts. */
async function callOff() {
  const mine = job, a = N.current(); if (!mine?.lobby || mine.off) return; mine.off = true; showJob();
  for (let i = 0; i < 4 && job === mine; i++) { if (i) await new Promise(r => setTimeout(r, 1300)); try { if (await L.leave(a)) return; } catch (e) { console.error(e); } } // he may not have reached the lobby yet
  if (job === mine) { mine.off = false; toast('His rival has just sat down, so this match counts.'); showJob(); }
}
const calledOff = () => { walk.shut(); toast('Cancelled. Nothing was counted.'); };
function startJob(line, o = {}) { clearTimeout(toast.t); toast.t = 0; job = { line, at: Date.now(), ...o }; showJob(); job.tick = setInterval(showJob, 1000); }
function endJob() { if (!job) return; clearInterval(job.tick); job = null; $('toast').classList.remove('job', 'long'); if (!toast.t) $('toast').classList.remove('on'); }
const taken = () => { if (!busy) return false; toast(telling ? 'He\u2019s telling you about it.' : job ? `One thing at a time: ${job.lobby ? 'he has a match to play' : job.line[0].toLowerCase() + job.line.slice(1)}.` : 'One moment.'); return true; };
const tryIt = fn => { try { return fn(); } catch (e) { console.error(e); toast(e.message); return null; } };
const breathe = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 30)));
const face = (kind, cls = '') => `<img class="face ${cls}" src="faces/${N.WHO[kind]}.webp" loading="lazy" alt="" width="84" height="67">`;
const mugOf = (kind, cls = '') => `<img class="face ${cls}" style="background-image:url(${FACE[kind % 10]})" src="faces/${agentOf(kind)}.webp" loading="lazy" alt="" width="84" height="67">`; // the agent himself, outside any game
const xo = i => `<svg aria-hidden="true"><use href="#${i ? 'io' : 'ix'}"/></svg>`;
const backIn = a => Math.max(1, a.p.injuredUntil - N.today() + 1);

// ---- his ID ----
const idOf = a => { const h = a.id.toUpperCase(); return `${h.slice(0, 4)} ${h.slice(4, 8)}`; };
/** A pattern of X's and O's that belongs to this ID alone, mirrored like a crest. */
const crest = id => { const bits = parseInt(id.slice(8, 16), 16); let o = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { const c = x > 2 ? 4 - x : x, k = y * 3 + c, v = (bits >>> (k * 2 % 30)) & 3; o += `<i class="${v === 0 ? 'x' : v === 1 ? 'o' : v === 2 ? 'x dim' : 'o dim'}" style="--d:${y + x}">${xo(v & 1)}</i>`; } return `<span class="crest" aria-hidden="true">${o}</span>`; };
const pips = (n, of = 5) => `<span class="pp" aria-label="${n} of ${of}">${Array.from({ length: of }, (_, i) => `<i${i < n ? ' class="on"' : ''}></i>`).join('')}</span>`;
/** His card in 3D, the same one as on the first page. It turns by itself and spins when it's dragged. */
function card(a, id = 'card3') {
  const e = $(id); if (!e) return; const c = idCard(e, { name: esc(a.name), id: a.id.slice(0, 8), skills: [...a.rating] }, { still }); e.setAttribute('aria-label', `${a.name}\u2019s ID card. ${N.GENERAL.map((g, i) => `${g} ${a.rating[i]}`).join(', ')}. Drag to turn it.`);
  shows[id]?.close(); const d = (shows[id] = new Display(c.canvas, { who: agentOf(a.kind), mode: 'stage', pal: 'day', quiet: true, thoughts: [], zoom: 0.62, rise: 0.02, tip: 0.35 })); still1(d); d.spin = -0.12; d.ready.catch(e => console.error(e));
}
const still1 = d => { d.T = { sense: 1.9, weigh: 1e6 }; d.AT = { sense: 0, weigh: 1.9, end: 2e6 }; }; // he stands and breathes
const cardBox = id => `<div class="holder"><div class="card3" id="${id}" tabindex="0" role="img"></div></div>`;
/** The fighter he sends into Scarblade: the player's own choice, or the one that suits him. */
const fighter = a => a.look ?? a.kind, dress = (a, rec, me = 0) => { rec.who[me] = N.WHO[fighter(a)]; return rec; };

// ---- what goes through his mind ----
const HUSH = new Set(['always', 'again']);
const cap = s => s[0] + s.slice(1).toLowerCase(), moveName = m => (m === 'ENERGY' ? 'Energy' : N.MOVE_NAME[m] ?? cap(m));
/** Outside Scarblade his choices go by plain names: the same choice, without a sword in it. */
const PLAIN = { CUT: 'Strike', THRUST: 'Rush', RAISE: 'Wind up', SMASH: 'Smash', FEINT: 'Bluff', GUARD: 'Guard', PARRY: 'Block', DODGE: 'Dodge', KICK: 'Shove', STEP: 'Step', BREATHE: 'Rest', ENERGY: 'All in' };
const plainMove = m => PLAIN[m] ?? cap(m), plainWords = t => ({ ...t, sees: t.sees.replace('My weapon is up', 'I am ready to strike').replace('His weapon is up', 'He is about to strike').replace('That one hurt', 'That one cost me') });
const thoughtOf = (beat, me = 0) => ({ odds: beat.odds[me].filter(o => o[1] > 0).map(([k, p]) => [N.MOVES[k], p]), pick: N.MOVES[beat.m[me]], sees: beat.saw[me].map(f => N.FACTS[f]).filter(f => !HUSH.has(f)).slice(-2).map(f => N.FACT_SAY[f]).join('. ') });
const rank = t => (t.odds[0][0] === t.pick ? 2 : 0) + (t.odds.length > 1 ? 1 : 0);
const good = (rec, me = 0) => { const seen = new Set(); return rec.beats.filter(b => b.odds[me] && b.odds[me][0][1] >= 24 && b.odds[me].filter(o => o[1] > 0).some(o => o[0] === b.m[me]) && b.saw[me].some(f => !HUSH.has(N.FACTS[f]))).map(b => thoughtOf(b, me)).filter(t => { const k = t.pick; if (seen.has(k)) return false; seen.add(k); return true; }).sort((x, y) => rank(y) - rank(x)).filter((t, i) => i < 3 || t.odds[0][0] === t.pick); };
/** The four parts of a thought, under the picture: which one he is in, and what is in it. */
class Mind {
  constructor(box, name, pages, short = false, say = moveName) { this.say = say; this.box = box; this.name = name; this.pages = pages; box.classList.add('mindbar'); box.innerHTML = `<ol>${(short ? ['Senses', 'Weighs', 'Chooses'] : ['Senses', 'Weighs', 'Chooses', 'Remembers']).map(s => `<li><b>${s}</b></li>`).join('')}</ol><p></p>`; this.li = $$('li', box); this.p = box.querySelector('p'); }
  at(ph, th, n) { const i = { eyes: 0, sense: 0, weigh: 1, pick: 2, go: 3, rest: 2 }[ph]; this.li.forEach((l, k) => { l.classList.toggle('on', k === i); l.classList.toggle('was', k < i); }); if (!th || ph === 'rest' || !th.sees) return;
    const t = ph === 'eyes' ? 'Opening his eyes' : ph === 'sense' ? `“${th.sees}.”` : ph === 'weigh' ? (r => r > 0 ? `Other moves share ${r}%` : 'Nothing else comes close')(100 - th.odds.reduce((s, o) => s + o[1], 0)) : ph === 'pick' ? `${th.sees.split('. ')[0]}, so: ${this.say(th.pick).toLowerCase()}` : this.pages?.length ? `“${this.pages[n % this.pages.length]}”` : 'Nothing in his diary yet';
    if (this.p.textContent !== t) { this.p.textContent = t; this.p.classList.remove('in'); void this.p.offsetWidth; this.p.classList.add('in'); } }
}

// ---- living pictures: made when they come near the screen ----
const faces = new Map();
function wakeFaces(root = document) {
  for (const [c, d] of faces) if (!c.isConnected) { d.close(); faces.delete(c); }
  for (const c of $$('canvas[data-face]', root)) if (!faces.has(c)) { const d = new Display(c, { mode: 'face', who: c.dataset.face }); faces.set(c, d); d.ready?.catch(e => console.error(e)); }
}
const near = (el, fn) => { const o = new IntersectionObserver(es => { if (es.at(-1).isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: '500px' }); o.observe(el); };

// ---- pieces ----

// ---- logging in: once ----
/** Google's own G, in its four colours, on the white button its rules ask for. */
const WAY_ICON = { google: '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>' };
function vLogin() {
  const w = doorWords();
  const side = (k, c) => `<div class="ghostcard ${c}" aria-hidden="true">${frame()}<img src="art/face-${k}.webp" alt=""></div>`;
  return `<section class="login"><div class="fan">${side(1, 'l')}${side(2, 'r')}<div class="shut"><canvas id="shut" aria-label="An AI agent, asleep. His eyes open when you log in"></canvas></div></div><div class="box"><h1>Log in <b>once</b></h1><p>Then create your agent and name him. That’s every game on XOXO opened.</p><button type="button" class="btn google" data-act="google" aria-busy="${w.busy}"><svg viewBox="0 0 48 48" aria-hidden="true">${WAY_ICON.google}</svg><span>${w.label}</span></button><p class="fine${w.bad ? ' bad' : ''}" id="way-note" role="status">${esc(w.note)}</p></div></section>`;
}
function doorSays() { const b = document.querySelector('.google'), w = doorWords(); if (view === 'login' && b) { b.setAttribute('aria-busy', w.busy); b.querySelector('span').textContent = w.label; $('way-note').textContent = w.note; $('way-note').classList.toggle('bad', !!w.bad); } }
onDoor(() => { if (view === 'login') { if (door.me && !N.current()) return void letIn(); doorSays(); } else if (view === 'create' && !door.review && !door.me) go('login'); });
/** The way in. For real, the whole page leaves for Google and comes back to where it was. */
async function logIn() {
  if (!door.review) return press();
  if (busy) return;
  N.logIn({ address: 'review', way: 'google' }); words = lastLesson = dayReport = null; fresh.clear(); go(N.current() ? 'home' : 'create'); comeBack();
}
/** Logged in, but the agents aren't on Sui yet: he may look round, and nothing is made. */
/** From the login into the app: with the network up, his own agents are read from Sui first. */
let entering = null; // the login speaks up more than once while his agents are being read, and only the first may move him on: the second showed the creation page for a moment
const letIn = () => (entering ??= (async () => {
  if (!door.review && door.me && door.login.live && (!L.live.on || !N.current())) {
    door.reading = true; doorSays();
    try { await L.begin(door.login); } catch (e) { console.error(e); L.end(); if (door.me?.agents?.length) { door.trouble = 'Your agent couldn\u2019t be read just now. Tap the button to try again.'; door.reading = false; if (view !== 'login') go('login'); return doorSays(); } toast(e.message || 'Your agents couldn\u2019t be read just now. Try again soon.'); }
    door.reading = false;
  }
  entering = null; go(N.current() ? 'home' : 'create'); L.live.settled?.then(() => { const e = document.querySelector('.awaybox'), a = N.current(); if (e && a) e.outerHTML = awayBox(a); return thinkAlone(a); });
})().finally(() => { entering = null; door.reading = false; }));
/** Work that the network does for him takes some seconds: one line says what is going on, and nothing can be pressed twice. */
/** While the server holds him in the lobby for a real opponent (up to a minute), say so and count it down. Gives back the function that ends it. */
function looking() { startJob('Playing the match', { lobby: true }); return endJob; }
async function working(line, fn, o) { if (taken()) return null; busy = true; document.body.classList.add('busy'); startJob(line, o); try { return await fn(); } catch (e) { console.error(e); endJob(); if (e.code === 'sui') topUp(e); else toast(e.message || 'That didn\u2019t work. Try again.'); return null; } finally { busy = false; document.body.classList.remove('busy'); endJob(); } }
/**
 * What his owner presses is done at once on the screen, and the network's part goes on behind it: nobody waits for Sui, and the next press is welcome. If Sui
 * refuses, the screen goes back to how it was and says why. x: what the screens count in meanwhile (live.js, expect). cost: the LOFI that leaves his address.
 */
function later(a, x, fn, { said = '', cost = 0, bad = 'That didn’t go through, so nothing changed.', done = null } = {}) {
  const drop = L.expect(a, x), same = () => N.current() === a; L.purse.out += cost; if (said) toast(said); refresh();
  const no = async words1 => { drop(); await L.again(a).catch(() => {}); if (same()) toast(words1); };
  void fn().then(r => { if (r === false) return no(bad); drop(); done?.(r); }, async e => { console.error(e); await no(e.message ? `${e.message.replace(/[.]?$/, '.')} ${bad}` : bad); if (same() && e.code === 'sui' && $('arena').hidden && $('best').hidden) topUp(e); })
    .then(() => freshPurse()).catch(e => console.error(e)).finally(() => { L.purse.out -= cost; if (same()) refresh(); else purseChip(); });
}
/** A match goes in with everything he was just given, so that is finished first. */
const ahead1 = async () => { if (!N.live || !L.behind()) return; startJob('Finishing what you asked for first'); await L.idle(); endJob(); };
const waiting = () => !door.review && !!door.me && !door.login.live;
/** The player's own address on Sui, made with his Google login. A tap copies the whole of it. */
const addressRow = () => (door.me ? `<button type="button" class="addr" data-act="copy" aria-label="Copy your Sui address, ${esc(door.me.address)}"><span><small>Your Sui address</small><b>${shortAddress(door.me.address)}</b></span><em>Copy</em></button>` : door.review ? '<div class="addr"><span><small>Your Sui address</small><b>Made when you log in with Google</b></span></div>' : '');
const shortAddress = x => `${x.slice(0, 6)}\u2026${x.slice(-4)}`;
// Until the launch on Sui no agent can be made. What he chose is kept in this browser, by address, and is filled in again on the day.
const SETUP = 'xoxo.setup';
const draft = () => { try { return JSON.parse(localStorage.getItem(SETUP))?.[door.me?.address] ?? null; } catch { return null; } };
const keepDraft = d => { try { localStorage.setItem(SETUP, JSON.stringify({ [door.me.address]: d })); return true; } catch { return false; } };
const waitWords = () => { const d = draft(); return d ? `<b>${esc(d.name)} is saved in this browser.</b> He isn’t on Sui yet. When XOXO launches there, log in here and create him with one tap.` : '<b>You’re logged in.</b> Choose your agent and name him now. He’s created on Sui when XOXO launches there.'; };
function vCreate() {
  return `<section class="make"><canvas class="vivid" id="pick-live" aria-label="An agent to choose, in 3D. Drag to turn him"></canvas><i class="still" id="ps"></i><button type="button" class="arrow prev" data-step="-1" aria-label="Previous agent"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button type="button" class="arrow next" data-step="1" aria-label="Next agent"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>
    <div class="box"><p class="hint">Drag to turn him round</p><h1>Create <b>your agent</b></h1><p id="pd"></p><div class="faces" role="group" aria-label="Choose your agent">${AGENTS.map(([, t], i) => `<button type="button" data-pick="${i}" aria-pressed="${i === pick}" aria-label="${esc(t)}">${mugOf(i)}</button>`).join('')}</div><form id="make"><label for="nm" class="sr">Name your agent</label><input id="nm" maxlength="12" autocomplete="off" placeholder="Name him" value="${esc(draft()?.name ?? '')}"><button class="btn" type="submit">${waiting() ? 'Save him' : 'Create him'}</button></form>${waiting() ? `<div class="wait4"><p id="w4">${waitWords()}</p>${addressRow()}<button type="button" class="link" data-act="logout">Log out</button></div>` : door.first?.allows && !door.review ? `<div class="sign"><p>${esc(door.first.never[0])} He plays on his own only when you switch Agentic duel on.</p><details><summary>What you agree to</summary><ul>${[door.first.allows[0], 'He may play and train in Scarblade and Lofi of Wall Street when you send him. He can lose matches and marks too.', 'Agentic duel starts off. While it’s on he also plays alone, and you can switch it off at any time.', ...door.first.never, 'XOXO signs his permission again for you while you use the site. If you stay away for long, he waits until you’re back.'].map(x => `<li>${esc(x)}</li>`).join('')}</ul></details></div>` : ''}</div></section>`;
}
const pickWords = () => AGENTS[pick][1], agentPic = i => `stand/agent-${i}${end()}`;
function vIssue(a) {
  return `<section class="issue">${cardBox('card3')}<div class="box"><h1>${esc(a.name)} <b>has his card</b></h1><p>He walks into every game with it. Drag it to turn it round.</p><button type="button" class="btn" data-go="home">Take him home</button>${addressRow()}</div></section>`;
}

// ---- home: him on top, the games as living cards ----
function idle(a) {
  const l = N.left(a);
  if (!a.diary.length) return `I’m ${a.name}. Send me out.`;
  if (a.scar?.left) return `${a.scar.name} beat me. I want that one again.`;
  if (!l.session && !N.canPlay(a)) return 'I’m out of energy. A rest will fix that.';
  return l.session ? 'I haven’t trained today. Send me out.' : 'I’ve trained. Now I want a duel.';
}
const say = line => { words = { id: N.current()?.id, line }; const e = $('line'); if (e) { e.textContent = line; e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); } };
function mainButton(a) {
  return N.left(a).session || N.canPlay(a) ? '<button type="button" class="btn" data-act="own">Send him out</button>' : '<button type="button" class="btn" disabled>Resting</button>';
}
/** Time to rest, in words. */
const hrs = h => { const m = Math.max(1, Math.ceil(h * 60 - 0.01)); return m < 60 ? `${m} min` : m < 300 && m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${Math.ceil(m / 60)} h`; };
/** His energy: the only thing that limits how many matches he plays. */
const lofiOn = () => !N.live || L.live.lofi, markPrice = (g = inGame()) => (N.live ? L.live.own[g]?.price ?? 0 : N.PRICE.boost), inGame = () => (view === 'wall' ? 'wall' : 'scar'); // on the network: only while the contract has LOFI switched on
const energyBar = a => { const own = Math.floor(N.energy(a)), more = a.bought ?? 0, e = own + more, full = N.ENERGY.full, n = Math.min(10, Math.round(e / full * 10)); return `<div class="power ${N.canPlay(a) ? '' : 'low'}" role="img" aria-label="Energy, ${e}${more ? `, ${more} of it bought` : ` of ${full}`}"><i>${Array.from({ length: 10 }, (_, i) => `<u class="${i < n ? '' : 'off'}"></u>`).join('')}</i><p><b>${e}</b><span>${more ? `${own} his own, ${more} bought` : own >= full ? 'Fully rested' : N.canPlay(a) ? `Full in ${hrs(N.restFor(a, full))}` : `Next match in ${hrs(N.restFor(a))}`}</span></p></div>`; }; // a bought bar counts in it: he uses his own first
/** A full bar for 10 LOFI, under his energy. */
const fillLink = a => (!lofiOn() || (N.live && N.filled(a)) || (!N.live && N.energy(a) >= N.ENERGY.full - 1) ? '' : `<button type="button" class="link" data-act="fill">${N.live ? 'Add a full bar' : 'Fill it'} for 10 LOFI</button>`);
const coin = '<i class="lc" aria-hidden="true"></i>';
const GO = '<svg class="to" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const line1 = (t, n, d) => `<button type="button" ${d}><b>${t}</b><small>${n}</small>${GO}</button>`;
/** The first pictures of every place: as sharp as the screen, and the same picture its film or its 3D begins with. */
const wideMe = matchMedia('(min-width:760px)'), end = () => (wideMe.matches ? '-w' : '') + '.webp';
const PIC = { me: a => `stand/me-${a.kind}${end()}`, scar: a => first(N.WHO[fighter(a)]), wall: () => first('wall') };
const poster = url => `<i class="still" style="background-image:url(${url})"></i>`;
/** A picture he may ask for next is fetched and unpacked before he does, and stays unpacked: a press shows it in the same moment. */
const kept = new Map();
const picture = url => { let i = kept.get(url); if (!i) { i = new Image(); i.alt = ''; i.src = url; i.there = i.decode().then(() => { i.ok = true; }, () => { kept.delete(url); }); kept.set(url, i); } return i; };
const stand = (id, url) => { const box = $(id), i = picture(url); if (!box) return; box.dataset.url = url; const put = () => { if (box.isConnected && box.dataset.url === url) box.replaceChildren(i); }; if (i.ok) put(); else i.there.then(put); };
const ahead = async urls => { for (const u of urls) { while (hold.on) await new Promise(r => setTimeout(r, 300)); await picture(u).there; } };
/** The ten he may choose from, the one in front of him first and then outwards on both sides. */
const rowOf = (f, i) => [0, 1, 9, 2, 8, 3, 7, 4, 6, 5].map(d => f((i + d) % 10));
const pictures = to => { const a = N.current(), one = { home: () => Object.values(PIC).map(f => f(a)), scar: () => [PIC.scar(a)], wall: () => [PIC.wall()], fighter: () => [pickPic(fighter(a))] }[to]; return a && one ? Promise.all(one().map(u => picture(u).there)) : null; };
const gameCard = (a, id) => { const sc = id === 'scar', w = N.forGame(a, 'lofi-of-wall-street'), n = sc ? a.p.wins + a.p.losses + a.p.draws : w?.played ?? 0, won = sc ? a.p.wins : w?.wins ?? 0; return `<button type="button" class="g ${sc ? 'red' : 'ice'}" data-enter="${id}">${film(sc ? N.WHO[fighter(a)] : 'wall')}<span><b>${GAMES[id]}</b><small>${n ? `${won} won of ${n}` : 'New to him'}</small></span></button>`; };
// ---- playing while his owner is away ----
const GAMES = { scar: 'Scarblade', wall: 'Lofi of Wall Street' };
const GI = { scar: '<path d="M5 19l3-3M4 15l5 5M8 16L20 4v4L11 18"/>', wall: '<path d="M4 20h16M6 20v-7h3v7M11 20V8h3v12M16 20V4h3v16"/>' };
const many = (n, w) => `${n} ${w}${n === 1 ? '' : w.endsWith('ch') ? 'es' : 's'}`;
/** Home keeps his replays: what is new since his owner left, and every past match. */
function replays(a) {
  const n = N.unseen(a).length, all = N.matches(a).length;
  const news = telling ? `<p class="news tell" role="status"><svg aria-hidden="true"><use href="#mk"/></svg><b>He’s telling you about it</b></p>` : n ? `<button type="button" class="news" data-go="away"><i class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.5v15l12-7.5z"/></svg></i><span><b>${many(n, 'match')} while you were away</b><small>${esc(N.unseen(a)[0].hl?.title ?? 'See how he did')}. Watch the highlights</small></span></button>` : '';
  return `<div class="quick" id="replays">${news}${line1('Past matches', all ? `${all} to watch` : 'None yet', 'data-go="away"')}</div>`;
}
/** Agentic duel, in his profile: the switch and the games he plays alone. */
function awayBox(a) {
  const w = N.awayOf(a);
  return `<div class="awaybox ${w.on ? 'on' : ''}"><button type="button" class="sw" role="switch" aria-checked="${w.on}" data-act="away"><span><b>Agentic duel</b><small>${w.on ? 'He plays while you’re away, up to 6 matches a day' : 'Off. He waits for you when you leave'}</small></span><i><u></u></i></button><div class="which" role="group" aria-label="The games he plays alone">${Object.entries(GAMES).map(([k, t]) => `<button type="button" data-away="${k}" aria-pressed="${w.games[k]}" ${w.on ? '' : 'disabled'}><svg viewBox="0 0 24 24" aria-hidden="true">${GI[k]}</svg>${t}</button>`).join('')}</div></div>`;
}
/** The other game's module, for the matches he plays there alone. Null if it can't play without its screen. */
const alone = async () => {
  const { awayMatch, GAME } = await import(new URL('wall/lofi-game.js', document.baseURI).href); if (!awayMatch) return null;
  return async (a, day) => ({ game: GAME, ...(await awayMatch(who(a), N.forGame(a, GAME.id), { day })) });
};
const who = a => ({ id: idOf(a), name: a.name, kind: a.kind, general: [...a.general] });
/** His owner is back: he plays through the hours he was alone, match by match, and has something to tell. */
async function comeBack() {
  if (N.live) return tellNews();
  const a = N.current(); if (!a?.leftAt || telling) return;
  if (busy || view === 'wall' || !$('arena').hidden) return void N.returned(a); // not in the middle of a match: he tells it when you're done
  const box = () => { const e = $('replays'); if (e) e.outerHTML = replays(a); };
  telling = a.id; busy = true; let list = []; const slow = setTimeout(box, 60);
  try { list = await N.catchUp(a, { wall: alone, breathe }); } catch (e) { console.error(e); } finally { clearTimeout(slow); telling = null; busy = false; }
  if (N.current()?.id !== a.id) return;
  if (list.length) { const w = list.filter(m => m.result === 'won').length; words = { id: a.id, line: `I played ${many(list.length, 'match')} while you were away and won ${w}.` }; }
  if (view === 'away' && $('arena').hidden) render(); else if (view === 'home') { if (list.length && !$('sheet').open) render(); else box(); }
  return list.length;
}
/** On the network the server played while he was gone: read the list again, and tell what is new. */
let heard = 0;
async function tellNews() {
  const a = N.current(); if (!a || busy || telling || view === 'wall' || !$('arena').hidden || Date.now() - heard < 20_000) return; heard = Date.now();
  let list = []; try { await L.news(a); list = N.unseen(a); } catch (e) { return console.error(e); }
  if (N.current() !== a) return; if (list.length) { const w = list.filter(m => m.result === 'won').length; words = { id: a.id, line: `I played ${many(list.length, 'match')} while you were away and won ${w}.` }; }
  if ((view === 'home' || (view === 'away' && $('best').hidden)) && !$('sheet').open && !busy) render(); return list.length;
}
document.addEventListener('visibilitychange', () => { const a = N.current(); if (!a) return; if (document.hidden) N.leave(a); else comeBack(); });
addEventListener('pagehide', () => { const a = N.current(); if (a) N.leave(a); }); addEventListener('pageshow', () => comeBack());

// ---- past matches, from both games ----
let only = 'all';
const ago = t => { const m = Math.max(0, Math.round((N.now() - t) / 60_000)); return m < 1 ? 'Just now' : m < 60 ? `${m} min ago` : m < 24 * 60 ? `${Math.floor(m / 60)} h ago` : new Date(t).toLocaleString(undefined, { weekday: 'short', hour: '2-digit', minute: '2-digit' }); };
const PLACE = ['', '1st', '2nd', '3rd', '4th'];
const top1 = m => (m.game === 'scar' ? m.rivals[0] : m.rivals.map((r, i) => [r, m.scores[i + 1] ?? 0]).sort((x, y) => y[1] - x[1])[0]?.[0]); // the rival who mattered most
const mug = (m, cls = '') => (m.game === 'scar' ? face(m.rivals[0].kind, cls) : `<i class="yeti ${cls}" style="--k:${(top1(m)?.kind ?? 1) % 4}" aria-hidden="true"></i>`);
const outcome = m => (m.game === 'scar' ? `${m.result === 'won' ? 'Beat' : m.result === 'lost' ? 'Lost to' : 'Drew with'} ${esc(m.rivals[0].name)}` : m.place === 1 ? 'Won the match' : m.result === 'drew' ? 'Drew the match' : `Came ${PLACE[m.place]} of 4`);
const outcome1 = m => outcome(m).replaceAll('&#39;', '\'').replaceAll('&amp;', '&'), points = m => (m.game === 'scar' ? `${m.scores[0]} to ${m.scores[1]} health` : m.scores.length ? `Worth ${m.scores[0].toLocaleString('en')}` : '');
/** Who an opponent is, as the network says (seats[].house): a house bot, or a registered player's agent. Matches without that fact show nothing. */
const known = r => typeof r?.house === 'boolean';
const tag = r => (known(r) ? `<span class="tag ${r.house ? 'house' : 'player'}">${r.house ? 'HOUSE BOT' : 'PLAYER'}</span>` : '');
const vsLine = m => (m.rivals.length && m.rivals.every(known) ? `<p class="vs">vs ${m.rivals.map(r => `${esc(r.name)} (${r.house ? 'house bot' : 'player'})`).join(', ')}</p>` : '');
const unflag = () => $('vsflag')?.remove();
/** The banner over a replay that says who he is playing. */
function flag(m, most = 0) { unflag(); if (!m.rivals.length || !m.rivals.every(known)) return; const d = document.createElement('div'); d.id = 'vsflag'; d.className = 'vsflag'; d.setAttribute('role', 'status'); d.innerHTML = `vs ${m.rivals.map(r => `${esc(r.name)} ${tag(r)}`).join(', ')}`; document.body.append(d); if (most) setTimeout(() => d.remove(), most); }
const canShow = m => !!(m.tape || m.rec || m.chain);
function row(m, i) {
  return `<li class="${m.result} ${fresh.has(m.id) ? 'new' : ''}" style="--i:${Math.min(i, 8)}"><div class="r1">${mug(m)}<div><b>${outcome(m)}</b>${m.game === 'scar' ? tag(m.rivals[0]) : ''}<span>${points(m)}${points(m) ? ', ' : ''}${ago(m.at)}</span>${vsLine(m)}</div><em class="g ${m.game}"><svg viewBox="0 0 24 24" aria-hidden="true">${GI[m.game]}</svg><span class="sr">${GAMES[m.game]}</span></em></div>${m.hl ? `<div class="r2"><b>${esc(m.hl.title)}</b><p>${esc(m.hl.line)}</p></div>` : ''}${canShow(m) ? `<div class="r3">${m.hl ? `<button type="button" class="btn hi" data-hl="${m.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.5v15l12-7.5z"/></svg>Highlight</button>` : ''}<button type="button" class="btn" data-full="${m.id}">Full replay</button></div>` : ''}</li>`;
}
const rows = l => `<ul class="past">${l.map(row).join('')}</ul>`;
const shown = a => N.matches(a).filter(m => only === 'all' || m.game === only);
/** The order the highlights play in: the new ones first, or else the list as it stands. */
const reel = a => { const l = N.matches(a).filter(m => m.hl && canShow(m)), n = l.filter(m => fresh.has(m.id)); return n.length ? n : l; };
const hero = a => reel(a)[0] ?? null;
function vAway(a) {
  const unread = N.sawAll(a); unread.forEach(m => fresh.add(m.id)); if (N.live && unread.length) L.seen(a); const all = N.matches(a), news = all.filter(m => fresh.has(m.id)), l = news.length ? news : all, won = l.filter(m => m.result === 'won').length, h = hero(a), list = shown(a), n = g => (g === 'all' ? all.length : all.filter(m => m.game === g).length);
  return `<section class="away"><div class="ahead"><button type="button" class="backb" data-go="home" aria-label="Back to home"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><h1>${news.length ? 'While you were away' : 'Past matches'}</h1></div>
    <div class="acols"><div class="lead">${all.length ? `<div class="sum"><div><b>${l.length}</b><span>${l.length === 1 ? 'match' : 'matches'}</span></div><div><b>${won}</b><span>won</span></div><div><b>${Math.floor(N.energy(a)) + (a.bought ?? 0)}</b><span>energy now</span></div></div>` : ''}
    ${h ? `<button type="button" class="hreel ${h.game}" data-hl="${h.id}">${h.game === 'scar' ? `<i class="still" style="background-image:url(${PIC.scar(a)})"></i>` : ''}<canvas class="vivid" id="best-now" aria-hidden="true"></canvas><i class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.5v15l12-7.5z"/></svg></i><span class="cap3"><small>${GAMES[h.game]}. ${outcome(h)}</small><b>${esc(h.hl.title)}</b><span>${esc(h.hl.line)}</span></span></button>` : ''}
    ${all.length ? '' : `<div class="none"><h2>He hasn’t played yet</h2><p>Send him out, or close the page and he plays on his own. Every match lands here, and you can watch how it went.</p><button type="button" class="btn" data-go="home">Back to ${esc(a.name)}</button></div>`}</div>
    ${all.length ? `<div class="alist"><div class="which filt" role="group" aria-label="Show">${[['all', 'All'], ...Object.entries(GAMES)].map(([k, t]) => `<button type="button" data-only="${k}" aria-pressed="${only === k}">${t} <small>${n(k)}</small></button>`).join('')}</div>${list.length ? rows(list) : `<p class="empty">No matches at ${GAMES[only]} yet.</p>`}</div>` : ''}</div></section>`;
}
/** The picture behind the big play button: the real choices of the moment it plays. */
function reelShow(a) {
  const h = hero(a); if (!h || !$('best-now')) return;
  if (h.game === 'wall') { shows.reel = new PlayerShow($('best-now'), { wide: true }); shows.reel.ready.catch(e => console.error(e)); return; }
  let t = []; if (!h.chain) try { const rec = N.replay(a, h); t = rec.beats.slice(h.hl.from, h.hl.to + 1).filter(b => b.odds[0]).map(b => thoughtOf(b)).filter(x => x.odds.length > 1); } catch (e) { console.error(e); }
  allMoves(live('best-now', { light: true, who: N.WHO[fighter(a)], foe: N.WHO[h.rivals[0].kind], mode: 'stage', pal: 'red', quiet: true, lift: 0.2, thoughts: t.length ? t : thoughts(a) }), 'best-now');
}
/** Watch a past match: only its highlight, or all of it. */
function openMatch(id, full = false) {
  const m = N.matches(N.current()).find(x => x.id === id); openMatch1(id, full); if (m && canShow(m)) flag(m);
}
function openMatch1(id, full) {
  const a = N.current(), m = N.matches(a).find(x => x.id === id); if (!m || !canShow(m)) return;
  const only1 = !full && m.hl;
  if (m.chain) return void showChain(a, m, full);
  if (m.game === 'wall') { if (!$('arena').hidden) shutArena(); return go('wall', { replay: { match: m.tape, from: only1 ? m.hl.from : null, to: only1 ? m.hl.to : null } }); }
  const rec = tryIt(() => N.replay(a, m)); if (!rec) return;
  const plain = () => openArena(rec, { won: m.result === 'won', lost: m.result === 'lost', scores: m.scores, rival: m.rivals[0], replay: true, match: m, hl: only1 ? m.hl : null });
  if (only1) best3(a, m, rec).catch(e => { console.error(e); closeBest(); plain(); }); else plain();
}
/** The highlight of a duel: its three best moments in about 20 seconds, cut from the match itself. The whole match is one tap away. */
/** A match from the network: its highlight or the whole of it, played again here from Walrus and Sui. A whole duel goes to the duel screen, where his thoughts are. */
async function showChain(a, m, full) {
  if (taken()) return; const shown = { scar: N.WHO[fighter(a)], wall: 'wall' }[m.game]; walk.open({ who: shown, name: a.name, lines: [`${outcome1(m)}. ${points(m)}`.replace(/\. $/, '.')], leave: () => {} });
  if (full && m.game === 'scar' && m.chain.seat === 0) { const rec = await working('Fetching the match from Walrus', async () => { await L.tape(m); return N.replay(a, m); }); if (!rec) return walk.shut(0); return openArena(rec, { won: m.result === 'won', lost: m.result === 'lost', scores: m.scores, rival: m.rivals[0], replay: true, match: m }); }
  await working('Fetching the match from Walrus', async () => { const { fromChain } = await bestPlayer(); const rec = await L.record(a, m, fromChain); if (!$('arena').hidden) shutArena(); $('best').hidden = false; clock.paused = true; try { await films.open(rec, { full }); walk.shut(); } catch (e) { closeBest(); throw e; } }); if ($('best').hidden) walk.shut(0);
}
async function bestPlayer() { helpOthers(); const base = new URL('./', document.baseURI).href, code = await import(base + 'hl/highlights.js'); if (!films) { films = code.player($('best').firstElementChild, { files: { scarblade: base, lofi: base + 'wall/' }, onclose: closeBest }); sound.onMute(m => films.setSound(!m)); } return code; }
let films = null;
function closeBest() { unflag(); walk.shut(0); films?.close(); $('best').hidden = true; clock.paused = false; if (now) { now.open = false; startJob('Writing the result'); } else if (after1) { toast(after1); after1 = ''; render(); } }
async function best3(a, m, rec) {
  await bestPlayer();
  $('best').hidden = false; clock.paused = true;
  await films.open({ game: 'Scarblade', seats: [{ name: a.name, mine: true }, { name: m.rivals[0].name }], rec: dress(a, rec) });
}
function vHome(a) {
  return `<section class="mine">${poster(PIC.me(a))}<canvas class="vivid" id="me-live" aria-label="${esc(a.name)}, your agent, in 3D. He blinks and looks down at his games. Drag to turn him."></canvas><div class="under"><h1>${esc(a.name)}</h1><p class="speech" id="line" aria-live="polite">${esc(words?.id === a.id ? words.line : idle(a))}</p>${mainButton(a)}${energyBar(a)}${fillLink(a)}</div></section>
    <section class="rooms"><h2>Games</h2><div class="cards">${gameCard(a, 'scar')}${gameCard(a, 'wall')}</div>${replays(a)}</section>`;
}
// ---- inside a game ----
const PANELS = [['play', 'Duel'], ['teach', 'Teach'], ['skills', 'Skills'], ['record', 'Record'], ['memory', 'Memory']];
const tabs = (list, on) => `<div class="tabs" style="--n:${list.length}" role="tablist">${list.map(([k, t]) => `<button type="button" role="tab" data-side="${k}" aria-selected="${on === k}">${t}</button>`).join('')}</div>`;
const inside = (a, title, id, as = '', film1 = '') => `<header class="ghead">${film1 && film(film1)}<canvas class="vivid" id="${id}" aria-hidden="true"></canvas><button type="button" class="backb" data-go="home" aria-label="Back to the games"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><div class="gtitle"><h1>${title}</h1>${as ? `<button type="button" class="as" data-go="fighter">${esc(a.name)} fights as the ${esc(as)}<em>Change</em></button>` : `<p class="as">${esc(a.name)} is in</p>`}</div><div class="mind" id="g-mind"></div></header>`;
/** Which fighter he sends in: ten to choose from, each turned round with a finger. */
let trying = 0;
const fightWords = () => `The <b>${N.KINDS[trying]}</b>`;
function vFighter(a) {
  return `<section class="make fighter"><canvas class="vivid" id="fight-live" aria-label="The ${N.KINDS[trying]}, in 3D. Drag to turn him."></canvas><i class="still" id="fs"></i><button type="button" class="backb" data-go="${a.look === undefined ? 'home' : 'scar'}" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button type="button" class="arrow prev" data-fstep="-1" aria-label="Previous fighter"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button type="button" class="arrow next" data-fstep="1" aria-label="Next fighter"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button>
    <div class="box"><p class="hint" id="fh">Drag to turn him round</p><h1 id="fd">${fightWords()}</h1><div class="faces" role="group" aria-label="Choose his fighter">${N.WHO.map((_, i) => `<button type="button" data-fight="${i}" aria-pressed="${i === trying}" aria-label="${N.KINDS[i]}">${face(i)}</button>`).join('')}</div><button type="button" class="btn" data-act="fightas">Fight as him</button></div></section>`;
}
/** The sharp picture of each fighter on his ground is there at once. He can be turned a moment later, when the 3D has taken its place. */
const pickPic = i => `stand/${N.WHO[i]}${end()}`;
/** While he's looking at one, the two beside him are fetched in 3D too. */
const beside = () => { const now = trying, n = N.WHO.length; setTimeout(() => { if (view === 'fighter' && now === trying) warm([1, n - 1].map(d => `light/${N.WHO[(now + d) % n]}.glb`)).catch(() => {}); }, 700); };
/** The picture changes with the press; the 3D comes when he stays with one, so going through them never waits. */
function turnTo(id, still2, url, show) { const c = $(id); c?.classList.remove('ready'); stand(still2, url); const d = shows[id]; if (d) d.held = true; clearTimeout(turnTo.t); turnTo.t = setTimeout(() => Promise.resolve(show()).finally(() => { if (d) d.held = false; }), 260); }
function tryOn(i) {
  trying = (i + N.WHO.length) % N.WHO.length; $('fd').innerHTML = fightWords(); $$('.fighter .faces button').forEach((b, k) => b.setAttribute('aria-pressed', k === trying)); $$('.fighter .faces button')[trying].scrollIntoView({ block: 'nearest', inline: 'center', behavior: still ? 'auto' : 'smooth' });
  const now = trying; turnTo('fight-live', 'fs', pickPic(now), () => shows['fight-live']?.show(N.WHO[now]).then(() => { if (now === trying && view === 'fighter') { $('fight-live').classList.add('ready'); beside(); } }, e => console.error(e)));
}
function vScar(a) {
  return `${inside(a, 'Scarblade', 'versus', N.KINDS[fighter(a)], N.WHO[fighter(a)])}<div class="gbody">${tabs(PANELS, side)}<div id="panel">${panel(side)}</div></div>`;
}
/** Lofi of Wall Street on the network: the server seats him with three others, and the table is played again here. */
function panelTable(a) {
  const w = a.games['lofi-of-wall-street'], list = N.matches(a).filter(m => m.game === 'wall'), can = N.canPlay(a), trained = w?.today >= 1;
  return tside === 'skills' ? panelSkills(a, 'wall') : tside === 'record' ? (list.length ? rows(list) : '<p class="empty">He hasn’t played here yet.</p>')
    : `${energyBar(a)}${fillLink(a)}<button type="button" class="btn" data-act="table" ${can ? '' : 'disabled'}>${can ? 'Take a seat' : 'He’s out of energy'}</button><p class="fine">Three others near his level sit down with him.</p><button type="button" class="btn line" data-act="tabletrain" ${trained ? 'disabled' : ''}>${trained ? 'He has trained here today' : 'Train him here'}</button>`;
}
const vTable = a => `${inside(a, 'Lofi of Wall Street', 'table3', '', 'wall')}<div class="gbody">${tabs([['play', 'Play'], ['skills', 'Skills'], ['record', 'Record']], tside)}<div id="panel">${panelTable(a)}</div></div>`;
const vLofi = a => N.live ? vTable(a) : '<div id="wall" aria-label="Lofi of Wall Street"></div>';
/** Lofi of Wall Street, as its own game. It gets his ID, name, kind and skills from here: no login of its own. */
let table = null;
const closeWall = () => { if (table) sound.hush(); table?.stop(); table = null; clock.paused = false; };
const rest = a => { const full = N.ENERGY.full, left = Math.floor(N.energy(a)); return { left, full, match: N.ENERGY.match, ready: N.canPlay(a), rest: left >= full ? 'Fully rested' : N.canPlay(a) ? `Full in ${hrs(N.restFor(a, full))}` : `Next match in ${hrs(N.restFor(a))}` }; };
async function openWall(a, replay) {
  if (N.live) return;
  const files = new URL('wall/', document.baseURI).href, { mount, GAME, awayMatch } = await import(files + 'lofi-game.js'); if (view !== 'wall' || !$('wall')) return;
  if (!awayMatch && replay) { toast('This match can’t be shown yet.'); return go('away'); } // the game as it was before it could show a past match
  if (!awayMatch && !N.canPlay(a)) { toast(`He’s resting. Next match in ${hrs(N.restFor(a))}.`); return go('home'); }
  const back = () => go(replay ? 'away' : 'home');
  clock.paused = true; const g = await mount($('wall'), { files, agent: who(a), record: N.forGame(a, GAME.id), day: N.today, energy: () => rest(a), ...(replay && { replay: replay.match, ...(replay.from !== null && { from: replay.from, to: replay.to }) }), onRecord: (record, report) => { if (!replay) N.fromGame(a, GAME, record, report); }, onExit: back });
  if (view !== 'wall') return g.stop(); table = g; sound.load('wall'); sound.music('wall', 1);
  const b = $('wall').shadowRoot?.querySelector('[data-a=sound]'); if (b) { b.onclick = () => sound.setMuted(!sound.muted); let off; off = sound.onMute(m => { if (!b.isConnected) return off?.(); b.dataset.off = m; b.setAttribute('aria-label', m ? 'Turn the sound on' : 'Turn the sound off'); }); }
}
/** Who stands opposite him: the one you chose, or the fair match. */
/** A balance that always fits the header: 9,999, then 12.5K, then 1.2M, never rounded up. */
const short = n => { for (const [d, k, m] of [[1e9, 'B', 1e9], [1e6, 'M', 1e6], [1e4, 'K', 1e3]]) if (n >= d) { const v = n / m; return (v >= 100 ? Math.floor(v) : Math.floor(v * 10) / 10) + k; } return n.toLocaleString('en'); };
const foeOf = a => { if (!N.live) return N.WHO[(rival ? N.houses().find(h => h.id === rival) : N.rivalFor(a, null)).kind]; const h = L.live.houses; return N.WHO[(h.find(x => x.id === rival) ?? (h.length ? N.rivalFor(a, null) : { kind: (fighter(a) + 7) % 10 })).kind]; };
const ownSkills = g => `<ul class="own">${OWNSKILLS[g].map(n => `<li>${n}</li>`).join('')}</ul>`;
const panel = name => { const a = N.current(); if (!a) return ''; return name === 'teach' ? panelTeach(a) : name === 'play' ? panelPlay(a) : name === 'day' ? panelDay(a) : name === 'record' ? panelRecord(a) : name === 'memory' ? panelMemory(a) : panelSkills(a); };
function panelPlay(a) {
  const l = N.left(a), hurt = N.injured(a), H = N.live ? L.live.houses : N.houses(), can = N.canPlay(a), fair = N.live ? null : N.rivalFor(a, null);
  const rows = [['', 'Fair match', N.live ? 'Near his level' : fair.name, null], ...H.map(h => [h.id, h.name, N.live ? `Level ${lvl(h)}, trained ${times(h)}` : N.level(h) >= 40 ? 'Tough' : 'Even', h.kind])], now = rival ? H.find(h => h.id === rival) : fair, last = now && N.matches(a).find(m => m.game === 'scar' && m.rivals[0].name === now.name);
  return `${energyBar(a)}${fillLink(a)}${hurt ? `<p class="hurt">He took a heavy loss. Training earns him no marks for ${backIn(a)} day${backIn(a) > 1 ? 's' : ''}.${!N.live && a.p.medals >= N.RULES.heal ? ` <button type="button" class="link" data-act="heal">Heal him, ${N.RULES.heal} medals</button>` : ''}</p>` : ''}
    <button type="button" class="btn" data-act="watch" ${can ? '' : 'disabled'}>${can ? 'Start the duel' : 'He’s out of energy'}</button>
    <p class="recall">${!now ? '“Somebody near my level, please.”' : last ? `“${last.result === 'won' ? `I beat ${esc(now.name)}` : last.result === 'lost' ? `${esc(now.name)} beat me` : `${esc(now.name)} and I drew`}, ${Math.max(...last.scores)} to ${Math.min(...last.scores)}.”` : `“I’ve never met ${esc(now.name)}.”`}</p>
    <div class="versus">${rows.map(([id, n, t, k]) => `<button type="button" data-rival="${id}" aria-pressed="${(now ? rival ?? '' : '') === id}">${k === null ? '<span class="any"><svg><use href="#mk"/></svg></span>' : face(k)}<b>${esc(n)}</b><small>${esc(t)}</small></button>`).join('')}</div>${N.live ? `<p class="fine">These are our house agents. A level is a rival’s average skill here, and ${esc(a.name)} is level ${lvl(a.p)}. House agents never buy, never train and never go up, so level 0 stays level 0.</p>` : ''}`;
}
/** A rival's level in this game: the average of his skills, boosters counted in. The network pairs by the same number. */
const lvl = x => Math.floor(x.marks.reduce((s, v, k) => s + v + (x.boost?.[k] ?? 0), 0) / x.marks.length);
/** How often a house agent was trained before the launch. Nobody trains him since. */
const times = h => { const n = L.SCHOOLED[h.general?.[0]] ?? 1; return n === 1 ? 'once' : `${n} times`; };
/** What he did on his own: one line a turn, each with what it earned. */
function panelDay(a) {
  if (dayReport?.id !== a.id) return '';
  const log = dayReport.log, wins = log.filter(r => r.won).length, fights = log.filter(r => r.kind === 'match');
  const rows = log.map((r, i) => {
    const what = r.kind === 'session' ? `<b>Trained</b><span>Won ${r.wins} of ${r.duels} practice duels</span>`
      : `<b>${r.won ? 'Beat' : r.lost ? 'Lost to' : 'Drew with'} ${esc(r.rival.name)}</b>${tag(r.rival)}<span>${esc(r.page.why ?? `${r.scores[0]} health to ${r.scores[1]}`)}</span>`;
    const chips = r.kind === 'session' ? r.marked.map(k => `<b>+1 ${N.SKILLS[k]}</b>`).join('') : gains(r);
    return `<li class="${r.won ? 'won' : r.lost ? 'lost' : ''}" style="--i:${i}">${r.kind === 'session' ? '<span class="any"><svg><use href="#mk"/></svg></span>' : face(r.rival.kind)}<div>${what}<div class="gains">${chips}</div></div></li>`;
  }).join('');
  const best = fights.find(r => r.won);
  return `<ol class="day ${dayReport.fresh ? 'fresh' : ''}">${rows}</ol>
    ${best ? `<button type="button" class="btn" data-full="${best.entry.id}">Watch his win</button>` : `<button type="button" class="btn" data-open="teach">Teach him an answer</button>`}
    <p class="fine">${fights.length ? `He won ${wins} of ${fights.length} duels. ` : ''}It’s all in his diary.</p>`;
}
/** The names of a game's own skills. */
const skillsOf = (g = inGame()) => (g === 'wall' ? OWNSKILLS.wall : N.SKILLS);
/** One game's own skills, and what LOFI does for them there. The same panel serves every game. */
function panelSkills(a, g = 'scar') {
  const live1 = N.live, o = live1 ? L.live.own[g] : { ups: 2, top: N.OWN.ceiling, most: N.OWN.boostMost }, names = skillsOf(g), zero = names.map(() => 0), t = (live1 ? L.part(a, g) : { marks: a.p.marks, boost: a.p.boost, returning: a.p.returning, left: N.upsLeft(a) }) ?? { marks: zero, boost: zero, returning: null, left: 0, out: true };
  const p = a.p, top = o?.top ?? N.OWN.ceiling, ups = lofiOn() && o?.ups > 0, price = markPrice(g), lifted = a.yeti > Date.now();
  const bars = names.map((s, k) => {
    const m = t.marks[k], b = t.boost[k], y = lifted ? Math.max(0, Math.min(100, Math.floor((m + b) * 12 / 10)) - m - b) : 0;
    return `<li${t.saving?.has(k) ? ' class="saving"' : ''}><span>${s}</span><i style="--m:${Math.min(1, m / top)};--b:${b / top};"><u></u><u class="boost"></u></i><em>${m}${b ? `<small>+${b}</small>` : ''}${y ? `<small class="y">+${y}</small>` : ''}</em>${boosting && price ? `<button type="button" data-ask="${k}" aria-label="Boost ${s}" ${t.returning ? 'disabled' : ''}>Boost</button>` : ups ? `<button type="button" data-up="${k}" aria-label="Raise ${s} by one for 1 LOFI">+1</button>` : ''}</li>`;
  }).join('');
  const boosted = t.boost.reduce((x, y) => x + y, 0), ret = t.returning;
  const lofi = `<h3>His skills here</h3><p class="fine">They stay in ${GAMES[g]}.${!ups ? '' : ` Raise one by one for 1 LOFI. Half is burnt, half pays for his memory on Walrus. ${t.out ? 'He joins with his first match or training here.' : t.left ? `${t.left} left today.` : 'No more today.'}`}${lifted ? ' His Mystic Yeti adds the blue ones.' : ''}</p>
    <ul class="bars${boosting ? ' boosting' : ''}">${bars}</ul>${t.saving?.size ? '<p class="fine" role="status">Sui is writing it down. You can go on.</p>' : ''}
    ${!lofiOn() || !price ? '' : `<h3>Boosters</h3><p class="fine">One booster adds one mark for ${price} LOFI. It’s lent, not spent: take it out and your LOFI is back in 3 days. $50 is the most in one game.${boosted ? ` He has ${boosted} here.` : ''}${g === 'scar' ? ' They count most on the two skills of a combo he owns.' : ''}</p>
    <button type="button" class="btn line" data-act="boosting">${boosting ? 'Done' : 'Use boosters'}</button>${boosted ? `<button type="button" class="link" data-act="back">Take all ${boosted} back</button>` : ''}`}
    ${ret ? `<button type="button" class="btn line" data-act="collect" ${N.now() < ret.readyAt ? 'disabled' : ''}>${ret.amount} LOFI returns ${new Date(ret.readyAt).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</button>` : ''}
    ${N.live && a.pocket ? `<button type="button" class="btn line" data-act="empty">Take back the ${a.pocket} LOFI he holds</button>` : ''}`;
  if (g !== 'scar') return lofi;
  const list = N.combosOf(a.kind).map((c, t) => {
    const own = (p.unlocks >> t) & 1, [x, y] = N.pairOf(a.kind, t), need = N.OWN.unlockMarks[t], land = N.OWN.unlockLanded[t];
    const parts = [...new Set([x, y])].map(k => [N.SKILLS[k], Math.min(p.marks[k], need), need]);
    parts.push(['Landed', Math.min(p.landed[t], land), land]);
    return { c, own, parts, done: parts.reduce((s, [, v, of]) => s + v / of, 0) / parts.length };
  });
  const next = list.find(q => !q.own);
  const moves = c => c.seq.map(m => N.MOVE_NAME[N.MOVES[m]]).join(' · ');
  const combos = list.map(q => q === next
    ? `<li class="next"><div><b>Next: ${esc(q.c.name)}</b><span>${moves(q.c)}</span></div><dl>${q.parts.map(([n, v, of]) => `<dt>${n}</dt><dd><i style="--v:${v / of}"><u></u></i></dd><dd>${v}/${of}</dd>`).join('')}</dl></li>`
    : `<li class="${q.own ? 'own' : 'locked'}"><div><b>${esc(q.c.name)}</b><span>${moves(q.c)}</span></div>${q.own ? '<em>Owned</em>' : `<i style="--v:${q.done}" aria-label="Locked, ${Math.round(q.done * 100)}% there"><u></u></i>`}</li>`).join('');
  return `${lofi}
    <h3>His combos</h3><ul class="combos">${combos}</ul>`;
}
function panelRecord(a) {
  const p = a.p;
  const list = N.matches(a).filter(m => m.game === 'scar');
  return `<div class="tiles"><div><b>${p.wins}</b><span>Wins</span></div><div><b>${p.losses}</b><span>Losses</span></div><div><b>${p.draws}</b><span>Draws</span></div><div><b class="gold">${p.medals}</b><span>Medals</span></div></div>
    ${list.length ? `<h3>Past matches</h3>${rows(list)}` : '<p class="empty">No fights yet. Send him to Scarblade and his record starts here.</p>'}`;
}
function panelMemory(a) {
  const pages = a.diary.map(d => `<li><div><b>Page ${d.number}</b><time>${new Date(d.at).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</time></div><p>${esc(d.words)}</p>${d.why ? `<p class="why">${esc(d.why)}</p>` : ''}<code>${d.id.slice(0, 8)}${d.before ? ' ← ' + d.before.slice(0, 8) : ''}</code></li>`).join('');
  return `<p class="fine">His diary. Each page carries the fingerprint of the one before. ${N.live ? 'They’re kept on Walrus.' : ''}</p>
    ${pages ? `<ul class="diary">${pages}</ul>` : '<p class="empty">Nothing written yet. He writes a page after every session and duel.</p>'}`;
}
const RIVAL = [['rivalRaised', 'raises his weapon'], ['rivalJustAttacked', 'just attacked'], ['rivalJustDefended', 'just defended'], ['rivalStaminaLow', 'is tired'], ['rivalEnergyReady', 'has full energy']];
const SELF = [['near', 'is close to him'], ['myStaminaLow', 'is tired'], ['iAmBehind', 'is behind'], ['iAmAhead', 'is ahead']];
const ORDER = { rivalRaised: 'the rival raises his weapon', rivalJustAttacked: 'the rival has just attacked', rivalJustDefended: 'the rival has just defended', rivalStaminaLow: 'the rival is tired', rivalEnergyReady: 'the rival has full energy', near: 'we are close', myStaminaLow: 'I am tired', iAmBehind: 'I am behind', iAmAhead: 'I am ahead' };
const DO = ['PARRY', 'GUARD', 'DODGE', 'CUT', 'THRUST', 'RAISE', 'SMASH', 'FEINT', 'KICK', 'STEP', 'BREATHE', 'ENERGY'];

const dial = (k, l, t) => `<div class="dial"><button type="button" data-dial="${k}" data-by="-1" aria-label="${l}: the one before"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><p aria-live="polite"><small>${l}</small><b>${esc(t)}</b></p><button type="button" data-dial="${k}" data-by="1" aria-label="${l}: the next one"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button></div>`;
function panelTeach(a) {
  const l = N.left(a), free = l.session > 0, can = free || false, price = '';
  const r = lastLesson?.id === a.id ? lastLesson.r : null, t = r?.taught;
  if (t && !again) {
    const marks = Object.entries([...r.marked, ...(r.lessonMark !== null ? [r.lessonMark] : [])].reduce((o, k) => ({ ...o, [k]: (o[k] ?? 0) + 1 }), {}));
    const l2 = N.left(a), out = N.canPlay(a);
    return `<div class="report ${t.kept ? 'good' : 'bad'}"><p class="order">When ${esc(ORDER[N.FACTS[r.lesson.when]])}, I ${esc(N.MOVE_SAY[N.MOVES[r.lesson.move]])}.</p><h3>${t.kept ? 'He kept it' : 'He tried it and left it'}</h3><p class="delta">${Math.round(t.before)}%<svg viewBox="0 0 24 24" aria-label="to"><path d="M3 12h17M13 5l7 7-7 7"/></svg><b>${Math.round(t.after)}%</b></p><p class="fine">His wins in 200 private duels, before and with your move. He keeps a move only if he wins at least as often.</p><div class="gains">${marks.map(([k, n]) => `<b>+${n} ${N.SKILLS[k]}</b>`).join('')}</div></div>
      ${out ? '<button type="button" class="btn" data-act="own">Send him out</button>' : ''}
      <button type="button" class="link" data-act="again" ${can ? '' : 'disabled'}>${can ? 'Teach another move' : 'No more lessons today'}</button>`;
  }
  return `<div class="lesson">${dial('when', 'When', ORDER[when])}${dial('move', 'I', N.MOVE_SAY[move])}</div>
    <button type="button" class="btn" data-act="teach" ${can ? '' : 'disabled'}>${can ? 'Teach him' : 'No more lessons today'}</button>
    <p class="fine">He tries your move in 200 private duels and keeps it only if he wins at least as often. ${free ? 'This uses today’s training.' : 'He’s had today’s training. The next one is tomorrow.'}</p>
    <button type="button" class="link" data-act="solo" ${can ? '' : 'disabled'}>Let him train on his own${price}</button>`;
}
function gains(r) {
  const out = [];
  const count = list => Object.entries(list.reduce((o, k) => ({ ...o, [k]: (o[k] ?? 0) + 1 }), {}));
  for (const { k, n } of r.got) out.push(`<b>+${n / 10} ${N.SKILLS[k]}</b>`);
  if (r.lessonMark !== null) out.push(`<b class="ice">+1 ${N.SKILLS[r.lessonMark]}, your lesson worked</b>`);
  if (r.medals) out.push(`<b class="gold">+${r.medals} medal${r.medals > 1 ? 's' : ''}</b>`);
  for (const { k, n } of r.gone) out.push(`<b class="bad">−${n / 10} ${N.SKILLS[k]}</b>`);
  if (r.hurt) out.push('<b class="bad">Heavy loss. It took extra energy</b>');
  if (r.free) out.push('<b>First loss is free</b>');
  return out.join('');
}
const after = r => (r.lost ? `<b>${r.gone.length ? 'He will study' : 'No marks lost. He will study'} ${esc(r.rival.name)}</b>` : '');



// ---- drawing ----
const shows = {}; // the displays on the page now
function drop() { closeWall(); for (const k in shows) { shows[k].close(); delete shows[k]; } }
const live = (id, opt) => { const c = $(id); if (!c) return null; const d = new Display(c, { name: moveName, ...opt }); d.ready?.catch(e => { console.error(e); toast('The 3D didn’t load. Check your connection.'); }); shows[id] = d; return d; };
const muse = new Map(); // a private bout in his head, so what he weighs on the screen is his own mind at work
const thoughts = a => { const k = a.id + a.diary.length; if (!muse.has(k)) { if (N.live && !L.live.houses.length) return good(SHOW.rec); let t = []; try { t = good(N.muse(a)); } catch (e) { console.error(e); } muse.set(k, t.length ? t : good(SHOW.rec)); } return muse.get(k); };

/** The phone's own Back button: each place is a step in the browser's history. The way in (login, making him, his card, choosing a fighter) leaves no step behind. */
const ONWARD = new Set(['login', 'create', 'issue', 'fighter']), place = () => history.state?.xo ?? 'land'; let stepping = false;
function step(from) {
  if (from === view || (from === 'land' && place() === view)) return;
  try {
    history.scrollRestoration = 'manual'; // each place opens at its top
    if (place() !== from) history.replaceState({ ...history.state, xo: from }, '');
    const { prev } = history.state ?? {};
    if (prev === view) { stepping = true; history.back(); } // he went back with a button on the page
    else if (from !== 'land' && (ONWARD.has(from) || view === 'login')) history.replaceState({ xo: view, prev }, ''); else history.pushState({ xo: view, prev: from }, '');
  } catch (e) { console.error(e); } // a frame may forbid it
}
const shutTop = () => walk.on && $('arena').hidden && $('best').hidden ? walk.back() : $('sheet').open ? $('sheet').close() : $('docs').open ? $('docs').close() : !$('best').hidden ? closeBest() : !$('arena').hidden ? closeArena() : false;
addEventListener('popstate', () => {
  if (stepping) { stepping = false; return; } const to = place();
  if (shutTop() !== false) { if (to !== view) history.pushState({ xo: view, prev: to }, ''); return; } // Back closes what lies on top, and he stays where he was
  if (to !== view) go(to, { popped: true }); else if (view !== 'land') history.back();
});
function go(to, { top = true, replay = null, force = false, popped = false } = {}) { unflag();
  const a = N.current(); if (to === 'scar' && a && a.look === undefined) to = 'fighter'; if (to === 'fighter' && a) trying = fighter(a);
  if (['home', 'scar', 'wall', 'issue', 'away', 'fighter'].includes(to) && !a) to = 'login';
  if (to === 'login' && a && !force) to = 'home';
  if (to === 'login' && !a && door.me && !entering && !door.trouble) to = 'create'; if (to === 'create' && view !== 'create' && draft()) pick = draft().pick; if (to === 'create' && !door.review && !door.me) to = 'login'; if (to === 'login') openDoor();
  if (view === 'away' && to === 'wall') awayY = scrollY; const from = view; if (to === 'home') fresh.clear();
  view = to; playing = replay; if (!popped) step(from); else if (place() !== view) history.replaceState({ ...history.state, xo: view }, ''); render(); if (top) scrollTo({ top: to === 'away' && from === 'wall' ? awayY : 0, behavior: 'instant' }); // not the slow scroll of the first page
  if (to === 'home' || to === 'away') comeBack();
}
/** From place to place nothing closes: the next one stands there with its own sharp picture, and its film and 3D go on from that picture. */
const settled = () => view === 'home' || N.current() ? null : Promise.race([Promise.all(Object.values(shows).map(d => d.ready?.catch(() => {}))), new Promise(r => setTimeout(r, 1200))]);
const arrive = async to => { hold.on = true; try { await Promise.race([pictures(to), new Promise(r => setTimeout(r, 300))]); go(to); if (!still) $('app').animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' }); } finally { hold.on = false; } };
const enter = to => (N.current() ? arrive(to) : go('login'));
/** His LOFI in the header. For real it is what his own address on Sui holds, read again whenever he moves about; the review copy has a practice sum. */
const real = () => !door.review && !!door.me, held = () => (real() ? Math.max(0, L.purse.n - L.purse.out) : N.state.lofi), purseKnown = () => !real() || L.purse.state === 'known';
function purseChip(a = N.current()) {
  const p = $('purse'); p.hidden = !(a || real()); if (p.hidden) return;
  p.innerHTML = `${coin}<b>${purseKnown() ? short(held()) : L.purse.state === 'failed' ? '?' : '\u2026'}</b> <span>LOFI</span>`; p.setAttribute('aria-label', purseKnown() ? `You have ${held().toLocaleString('en')} LOFI` : 'Your LOFI');
  if (real() && Date.now() - L.purse.at > 30_000) freshPurse();
}
/** He is buying and has too little SUI. It is his own address that needs it. */
const topUp = e => sheet('Top up your SUI', `<p class="big">This takes about <b>${e.need} SUI</b>. You have ${e.have}.</p><p class="fine">What you buy takes a little SUI from your own address. Whatever Sui doesn’t use stays yours, and matches and training are free. Send SUI to this address, then try again.</p>${addressRow()}`);
const andSui = what => (N.live && L.cost(what) ? ` and ${L.cost(what)} SUI` : '');
const freshPurse = () => L.readPurse(door.login).then(() => { purseChip(); if (open === 'purse' && $('sheet').open) $('sheet-body').innerHTML = purseSheet(); });
const USES = '<ul class="lofi-uses"><li><b>1 LOFI</b><span>Raises one skill, inside each game under Skills. Half burnt, half for Walrus.</span></li><li><b>10 LOFI</b><span>Fills his energy, once a day. Burnt.</span></li><li><b>$50</b><span>The most you can put in boosters in one game. It comes back.</span></li><li><b>SUI</b><span>An upgrade also takes 0.02 SUI from your address. Matches, training and what he buys himself are free.</span></li></ul>';
const purseSheet = () => `<i class="lc big" aria-hidden="true"></i><p class="big">${purseKnown() ? (held() ? `You have <b>${held().toLocaleString('en')}</b> LOFI.` : 'You have no LOFI yet.') : L.purse.state === 'failed' ? 'Sui didn\u2019t answer just now.' : 'Reading your LOFI on Sui.'}</p>${real() ? `${L.purse.state === 'failed' ? '<button type="button" class="btn line" data-act="purse">Try again</button>' : ''}<p class="fine">This is the LOFI at your own address on Sui.</p>${L.live.lofi ? USES : ''}${purseKnown() && held() ? '<button type="button" class="btn" data-act="send">Send LOFI</button>' : ''}${addressRow()}` : USES}`;
/** Sending: what and where, then one look at the whole of it, then the send itself. One at a time, and never twice. */
let parcel = null, sending = false;
const back = '<button type="button" class="link" data-act="purse">Back to my LOFI</button>', whole = a => `<b class="whole">${a.match(/.{1,4}/g).map((x, i) => `<i${i < 2 || i > 14 ? ' class="end"' : ''}>${x}</i>`).join('')}</b>`;
const sendForm = (to = '', n = '') => `<form id="send" class="send" novalidate autocomplete="off"><label>To a Sui address<textarea id="send-to" rows="3" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="0x">${esc(to)}</textarea></label><label>How much LOFI<input id="send-n" inputmode="decimal" autocomplete="off" placeholder="0" value="${esc(n)}"></label><button type="button" class="link" data-act="send-all">All of it</button><p class="fine bad" id="send-note" role="alert"></p><button type="submit" class="btn">Check it</button></form>${back}`;
const sendLook = p => `<p class="big">Send <b>${p.amount}</b> LOFI?</p><div class="send"><small>To this address</small>${whole(p.to)}<small>Sui’s fee</small><b>${p.fee} SUI at most</b></div><p class="fine">Check every part of the address. Nobody can undo this, not even us.</p><p class="fine bad" id="send-note" role="alert"></p><button type="button" class="btn" data-act="send-now">Send ${p.amount} LOFI</button><button type="button" class="link" data-act="send-edit">Change it</button>`;
const sendEnd = p => p.state === 'sent' ? `<p class="big"><b>${p.amount}</b> LOFI is sent.</p><div class="send"><small>To this address</small>${whole(p.to)}</div>${back}`
  : p.state === 'failed' ? `<p class="big">Nothing was sent.</p><p class="fine">Sui didn’t take it, and your LOFI is still yours. Try once more from the start.</p>${back}`
  : p.state === 'refused' ? `<p class="big">Sui refused it.</p><p class="fine">Your LOFI didn’t move. Sui may have kept its small fee.</p>${back}`
  : `<p class="big">Sui hasn’t confirmed it yet.</p><p class="fine">It may still go through. Check again here, and don’t send it a second time. Checking can never send it twice.</p><button type="button" class="btn" data-act="send-now">Check again</button>`;
const sendSheet = (title, body) => sheet(title, body, 'send');
const sendNote = t => { const n = $('send-note'); if (n) n.textContent = t; else toast(t); };
const plainly = e => { console.error(e); return e.plain || e.code === 'again' ? e.message : 'Sui didn’t answer, so nothing was sent. Try again.'; };
async function sendCheck() {
  if (sending) return; const to = $('send-to').value, n = $('send-n').value, b = $('send').querySelector('[type=submit]'); sending = true; b.disabled = true; b.textContent = 'Checking with Sui'; sendNote('');
  try { const p = await S.prepare(door.login, to, n); parcel = p; if (open === 'send' && $('sheet').open) sendSheet('Send LOFI', sendLook(p)); }
  catch (e) { sendNote(plainly(e)); if (b.isConnected) { b.disabled = false; b.textContent = 'Check it'; } }
  finally { sending = false; }
}
async function sendNow() {
  const p = parcel; if (sending || !p || !['ready', 'unsure'].includes(p.state)) return; sending = true; $$('#sheet-body button').forEach(b => { b.disabled = true; }); const b = document.querySelector('[data-act=send-now]'); if (b) b.textContent = p.state === 'unsure' ? 'Checking' : 'Sending';
  try { await S.send(door.login, p); if (p.state !== 'unsure') parcel = null; const seen = open === 'send' && $('sheet').open; if (seen) sendSheet('Send LOFI', sendEnd(p)); else toast(p.state === 'sent' ? `${p.amount} LOFI is sent.` : p.state !== 'unsure' ? 'Your LOFI didn’t move.' : 'Sui hasn’t confirmed your LOFI yet. Open LOFI to check.'); L.purse.at = 0; await freshPurse(); }
  catch (e) { console.error(e); if (open === 'send' && $('sheet').open) sendSheet('Send LOFI', sendLook(p)); sendNote(e.code === 'again' ? e.message : 'Your wallet didn’t sign, so nothing was sent. Try again.'); }
  finally { sending = false; }
}
function header(a) { $('myid').hidden = !a; purseChip(a); $$('[data-in]').forEach(b => { b.dataset.out ??= b.textContent; b.textContent = a ? b.dataset.in : b.dataset.out; b.dataset.go = a ? 'home' : 'login'; }); if (!a) return; $('myid').innerHTML = `<img class="face" src="${FACE[a.kind % 10]}" alt="" width="30" height="30"><b>${esc(a.name)}</b><svg class="down" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>`; $('myid').setAttribute('aria-label', `${a.name}\u2019s profile`); }
function render() {
  const a = N.current(); document.body.dataset.view = view === 'wall' && N.live ? 'scar' : view; document.body.dataset.game = view === 'wall' ? 'wall' : ''; drop(); FILES.fighters = view === 'land' ? 'look/' : 'fighters/';
  header(a); if (view === 'land') { $('app').innerHTML = ''; return; }
  $('app').innerHTML = view === 'login' ? vLogin() : view === 'create' ? vCreate() : view === 'issue' ? vIssue(a) : view === 'home' ? vHome(a) : view === 'scar' ? vScar(a) : view === 'away' ? vAway(a) : view === 'fighter' ? vFighter(a) : vLofi(a);
  if (view === 'login') { live('shut', { mode: 'face', who: agentOf(0), shut: true }); }
  if (view === 'create') { $('pd').innerHTML = pickWords(); live('pick-live', { who: agentOf(pick), mode: 'stage', pal: 'night', drag: true, delay: 1.95, quiet: true, thoughts: [], ...(innerWidth >= 760 && { rise: -0.42, zoom: 1.34 }) }); stand('ps', agentPic(pick)); void ahead(rowOf(agentPic, pick)); }
  if (view === 'scar' || view === 'fighter') setTimeout(() => { if ((view === 'scar' || view === 'fighter') && sound.x) { sound.load('scar'); sound.loadSong('scar'); } }, 1500); // ahead of the duel, and after the pictures
  if (view === 'issue') card(a);
  if (view === 'scar' || (view === 'wall' && N.live)) void getReady(a, view);
  if (view === 'fighter') { const d = live('fight-live', { light: true, who: N.WHO[trying], mode: 'stage', pal: 'red', drag: true, quiet: true, thoughts: [], rise: innerWidth >= 760 ? -0.34 : -0.22, zoom: innerWidth >= 760 ? 1.25 : 0.96 }); still1(d); d.ready?.then(beside, () => {}); stand('fs', pickPic(trying)); void Promise.resolve(d.ready).catch(() => {}).then(() => ahead(rowOf(pickPic, trying))); }
  if (view === 'home') {
    still1(live('me-live', { who: agentOf(a.kind), mode: 'stage', pal: 'night', drag: true, quiet: true, thoughts: [], down: true, zoom: innerWidth >= 760 ? 1.04 : 0.98, rise: 0, tip: 0.5 }));
  }
  if (view === 'scar') { shows.muse = new Muse(new Mind($('g-mind'), a.name, null, true), thoughts(a)); if (side === 'teach') teach3(a); else $('g-mind').classList.remove('off'); rivalsIn(); }
  if (view === 'wall' && !N.live) openWall(a, playing).catch(e => { console.error(e); toast('The game didn’t load. Check your connection and try again.'); go('home'); });
  if (view === 'away') reelShow(a);
  wakeFaces($('app')); roll($('app'));
}
/** What goes through his mind, under his picture: words only, so it costs a phone nothing. */
class Muse {
  constructor(mind, list) { this.ready = Promise.resolve(); let n = 0, i = 0; const P = [['sense', 1900], ['weigh', 2700], ['pick', 2600]], next = () => { const [ph, ms] = P[i]; if (!document.hidden && list.length) mind.at(ph, list[n % list.length], n); if (++i === P.length) { i = 0; n++; } this.t = setTimeout(next, ms); }; next(); }
  close() { clearTimeout(this.t); }
}
/** Only while he is taught a move is he in 3D here: he shows the move you choose, against the rival. */
function teach3(a) {
  if (shows.versus) return; $('g-mind').classList.add('off');
  const v = live('versus', { light: true, who: N.WHO[fighter(a)], foe: foeOf(a), mode: 'stage', pal: 'red', lift: desk.matches ? 0 : 0.1, pickY: desk.matches ? 0.62 : 0.66, thoughts: [] }); v.demo = move; allMoves(v);
}
const untaught = () => { shows.versus?.close(); delete shows.versus; $('versus')?.classList.remove('ready'); $('g-mind')?.classList.remove('off'); };
/** He stands there first with the small files. All his moves, and the rival's, are fetched next: the choices on this screen use them, and so does the duel. */
const allMoves = (v, id = 'versus') => v.ready.then(() => warm([v.who, v.foeName].map(w => `fighters/${w}.glb`))).then(() => { if (shows[id] === v) return v.full(); }).catch(e => console.error(e));
/** The house rivals join the list when they've been read. */
const rivalsIn = () => { if (N.live && !L.live.houses.length) L.live.ready?.then(() => { if (view === 'scar' && side === 'play' && L.live.houses.length) refresh(); }); };
/** At home only his numbers change: his 3D and the films stay as they are. */
function homeNumbers(a) {
  const u = document.querySelector('.mine .under'); if (!a || !u) return render(); const t = document.createElement('template'); t.innerHTML = vHome(a); const now1 = t.content;
  for (const s of ['.power', '#line']) { const x = u.querySelector(s), y = now1.querySelector(s); if (x && y && x.outerHTML !== y.outerHTML) x.replaceWith(y); }
  const b = u.querySelector('.btn'), c = now1.querySelector('.under .btn'); if (b && c && b.outerHTML !== c.outerHTML) b.replaceWith(c);
  const l = u.querySelector('[data-act=fill]'), m = now1.querySelector('[data-act=fill]'); if (l && !m) l.hidden = true; else if (!l && m) u.querySelector('.power').after(m);
  const old = $$('.cards .g small'), fresh1 = now1.querySelectorAll('.cards .g small'); old.forEach((x, i) => { if (fresh1[i]) x.textContent = fresh1[i].textContent; });
}
function refresh() { if (view === 'home') homeNumbers(N.current()); else if (view === 'scar') { $('panel').innerHTML = panel(side); } else if (view === 'wall' && N.live) { $('panel').innerHTML = panelTable(N.current()); } if (open && $('sheet').open) $('sheet-body').innerHTML = open === 'about' ? about() : open === 'diary' ? diary() : open === 'purse' ? purseSheet() : open === 'send' || open === 'nfts' ? $('sheet-body').innerHTML : panel(open); if (open === 'about') card(N.current(), 'card4'); purseChip(); }

// ---- sheets ----
function sheet(title, body, name = null) { shows.card4?.close(); delete shows.card4; open = name; $('sheet-title').textContent = title; $('sheet-body').innerHTML = body; if (!$('sheet').open) $('sheet').showModal(); $('sheet').scrollTop = 0; wakeFaces($('sheet')); }
// The browser says 'closed' a moment late. If another sheet is open by then, its words must stay.
$('sheet').addEventListener('close', () => { if ($('sheet').open) return; document.body.append($('toast')); shows.card4?.close(); delete shows.card4; open = null; if (dayReport) dayReport.fresh = false; $('sheet-body').innerHTML = ''; wakeFaces(); });
/** The other wallet: the one that holds his LOFI NFTs. It is loaded when the profile opens, so that a press can open it at once. */
let W = null, yetis = { of: null, n: null, state: 'new' };
const other = () => (W && door.me ? W.kept(door.me.address) : null);
const nftRow = () => (door.me ? `<button type="button" class="addr" data-act="nfts"><span><small>Your LOFI NFTs</small><b>${other() ? (yetis.n === null ? shortAddress(other().address) : many(yetis.n, 'Mystic Yeti')) : 'Connect the wallet that holds them'}</b></span><em>${other() ? 'Open' : 'Connect'}</em></button>` : '');
const nftSheet = () => { const x = other(), up = '<button type="button" class="link up" data-open="about">Back to his profile</button>';
  if (!x) return `${up}<p class="fine">Connect the wallet that holds your Mystic Yetis. XOXO only looks at what’s in it. It can’t move anything, and you still log in with Google. The 1.2× boost needs the Yeti in your XOXO address.</p><div class="rivals">${W.wallets().map(w => `<button type="button" data-wallet="${esc(w.name)}"><img src="${esc(w.icon)}" alt="" width="40" height="40"><span><b>${esc(w.name)}</b></span></button>`).join('')}</div><p class="fine bad" id="send-note" role="alert"></p>`;
  return `${up}<p class="big">${yetis.state === 'known' ? (yetis.n ? `This wallet holds <b>${many(yetis.n, 'Mystic Yeti')}</b>.` : 'There’s no Mystic Yeti in this wallet.') : yetis.state === 'failed' ? 'Sui didn’t answer just now.' : 'Looking in your wallet.'}</p><p class="fine">${esc(x.name)}, ${shortAddress(x.address)}</p><button type="button" class="btn line" data-act="nft-look">Look again</button><div class="links"><button type="button" class="link" data-act="nft-off">Disconnect this wallet</button></div>`; };
const showNfts = () => { if (open === 'nfts' && $('sheet').open) $('sheet-body').innerHTML = nftSheet(); };
async function look() { const x = other(); if (!x) return; if (yetis.of !== x.address) yetis = { of: x.address, n: null, state: 'reading' }; else if (yetis.state === 'failed') yetis.state = 'reading'; showNfts();
  try { const n = await W.count(door.login.client.core, x.address); if (other()?.address === x.address) yetis = { of: x.address, n, state: 'known' }; } catch (e) { console.error(e); yetis.state = 'failed'; } showNfts(); }
const about = () => { const a = N.current(), all = N.mine(); return `${cardBox('card4')}<p class="fine">His five skills are measured from how he plays. Drag the card to turn it.</p>${awayBox(a)}${allowBox(a)}<div class="quick">${line1('His diary', a.diary.length ? many(a.diary.length, 'page') : 'No pages yet', 'data-open="diary"')}</div>${addressRow()}${nftRow()}${all.length > 1 ? `<div class="rivals">${all.map(b => `<button type="button" data-agent="${b.id}" aria-pressed="${b.id === a.id}">${mugOf(b.kind)}<span><b>${esc(b.name)}</b><small>ID ${idOf(b)}</small></span></button>`).join('')}</div>` : ''}<div class="links"><button type="button" class="link" data-go="create">Add another agent</button>${N.state.owner ? '<button type="button" class="link" data-act="logout">Log out</button>' : ''}</div>`; };
/** In his profile: what his owner lets him spend, and what he bought with it. He chooses, the contract keeps him to it. */
function allowBox(a) {
  if (!N.live || !L.live.lofi || !L.live.own.scar?.price && !L.live.own.wall?.price) return ''; const b = a.budget, late = b && !b.one, nice = n => (Math.floor(n * 100) / 100).toLocaleString('en');
  const c = L.lastChoice(a), has = g => (b?.boosters[g] ?? []).map((n, k) => (n ? `<li><b>+${n}</b> ${esc(skillsOf(g)[k])}<small>${GAMES[g]}</small></li>` : '')).join(''), list = has('scar') + has('wall');
  const why = c && (c.got.length ? `“I tried ${c.tried} ways in ${c.matches} private matches. ${c.got.slice(0, 2).map(x => `${skillsOf(x.g)[x.k]} ${x.win > x.base ? `took me from ${x.base}% to ${x.win}% wins` : 'gave me a bigger lead'}`).join(', and ')}.”` : c.tried ? '“I tried them all and none won me more, so I kept your LOFI.”' : '');
  return `<div class="awaybox allow" id="allow"><div><b>His own LOFI</b><p>${!b ? 'Reading his limit from Sui.' : b.may > 0 ? `He may spend <strong>${nice(b.may)} LOFI</strong> on boosters. He picks the skills, and our contract on Sui holds him to it.${L.onRequest() ? N.awayOf(a).on ? ' While you’re away he buys on his own.' : ' Switch Agentic duel on and he also buys while you’re away.' : ''}` : list ? 'He has these boosters. Set a new limit and he buys more.' : 'Set what he may spend, and he buys his own boosters. He picks the skills, and our contract on Sui holds him to your limit.'}</p>${list ? `<ul>${list}</ul>` : ''}${why ? `<p class="say">${esc(why)}</p>` : ''}</div>
    ${late ? '<p class="fine">Sui has no fresh LOFI price right now, so nobody can buy boosters. It comes back by itself.</p>' : ''}${b && !late ? `<div class="two"><button type="button" class="btn${b.may > 0 ? ' line' : ''}" data-act="limit">${b.may > 0 ? 'Change limit' : 'Set his limit'}</button>${b.may > 0 ? '<button type="button" class="btn" data-act="choose">Let him choose</button>' : ''}</div>${b.has > 0 ? `<button type="button" class="link" data-act="empty">Take back the ${nice(b.has)} LOFI he holds</button>` : ''}` : ''}</div>`;
}
const freshAllow = async a => { try { await L.budget(a); } catch (e) { return console.error(e); } const e = $('allow'); if (e && N.current() === a) e.outerHTML = allowBox(a); };
/** The limit: a few whole boosters, or any sum. */
function limitSheet(a) {
  const b = a.budget, prices = ['scar', 'wall'].map(g => L.live.own[g]?.price).filter(Boolean), one = Math.min(...prices), most = Math.min(b.most, purseKnown() ? Math.floor(held() + b.has) : b.most), lots = [1, 2, 4, 8].map(n => n * one).filter(n => n <= most);
  return `<i class="lc big" aria-hidden="true"></i><p>One booster is ${one.toLocaleString('en')} LOFI. You sign once: that LOFI moves to him, and he can’t spend more than you say. It’s lent, not burnt, so it comes back 3 days after you ask for it. $50 is the most in one game.</p>${most < one ? `<p class="fine">You have ${(purseKnown() ? held() : 0).toLocaleString('en')} LOFI, so you need ${Math.ceil(one - (purseKnown() ? held() : 0) - b.has).toLocaleString('en')} more for one booster.</p><button type="button" class="btn" data-act="purse">Get LOFI</button>` : `<form id="limit" class="send" novalidate autocomplete="off"><div class="lots">${lots.map(n => `<button type="button" class="btn line" data-lot="${n}">${n.toLocaleString('en')}</button>`).join('')}</div><label>How much LOFI he may spend<input id="limit-n" inputmode="decimal" autocomplete="off" value="${lots[0]}"></label><p class="fine bad" id="send-note" role="alert"></p><button type="submit" class="btn">Let him spend it</button></form>`}<button type="button" class="link" data-open="about">Back to his profile</button>`;
}
/** His owner signs the limit, and he goes straight to work on it. */
async function setLimit(a, text) {
  const n = Number(String(text).replaceAll(',', '').trim()), b = a.budget; if (!(n > 0)) return sendNote('Write how much LOFI he may spend.'); if (n > b.most) return sendNote(`$50 is the most he can hold. That’s ${b.most.toLocaleString('en')} LOFI today.`);
  if (purseKnown() && n > held() + b.has) return sendNote(`You have ${held().toLocaleString('en')} LOFI.`); $('sheet').close(); if (taken()) return;
  if (!await working('Setting his limit on Sui', () => L.allow(a, n))) return void freshAllow(a);
  freshPurse(); if (['scar', 'wall'].some(g => L.part(a, g))) return choosing(a); toast('His limit is set. He buys after his first match or training.'); refresh();
}
/** He works out what to buy and buys it. Quietly when he starts on it himself. */
async function choosing(a, alone = false) {
  const name = (g, k) => skillsOf(g)[k], c = await L.decide(a, (step, g, k, n) => { if (!alone) toast(step === 'think' ? `He’s trying boosters in ${GAMES[g]}. You can go on.` : `Buying +${n} ${name(g, k)}.`); }).catch(e => { if (alone) return void console.error(e); return sorry(e); }); if (!c) return void freshAllow(a);
  if (c.got.length) { words = { id: a.id, line: `I bought ${c.got.map(x => `+${x.n} ${name(x.g, x.k)}`).join(' and ')}.` }; toast(words.line); } else if (!alone) toast(c.tried ? 'None of them won him more, so he kept your LOFI.' : 'He has nothing to buy right now.');
  freshPurse(); refresh(); await freshAllow(a);
}
/** When his owner comes in and he still has LOFI he may spend, he thinks about it once a day. */
async function thinkAlone(a) { if (!a || !N.live || !L.live.lofi) return; const c = L.lastChoice(a); if (c && Date.now() - c.at < 20 * 3_600_000) return; try { const b = await L.budget(a), one = Math.min(...['scar', 'wall'].map(g => (L.part(a, g) && L.live.own[g]?.price) || Infinity)); if (b.may >= one && !busy && N.current() === a) await choosing(a, true); } catch (e) { console.error(e); } }
const diary = () => panel('memory').replace('His diary. ', '');
function openPanel(name) { const a = N.current(); if (!a) return go('login'); if (name === 'about') { if (door.me && !W) import('./nft.js').then(m => { W = m; if (other()) return look(); }).then(() => { const b = document.querySelector('#sheet [data-act=nfts]'); if (b && other()) b.outerHTML = nftRow(); }).catch(e => console.error(e)); sheet(`${a.name}\u2019s profile`, about(), 'about'); if (N.live && L.live.lofi) freshAllow(a); return card(a, 'card4'); } if (name === 'diary') { shows.card4?.close(); delete shows.card4; return sheet('His diary', `<button type="button" class="link up" data-open="about">Back to his profile</button>${diary()}`, 'diary'); } if (name === 'day') return sheet(`${a.name} reports back`, panel('day'), 'day'); side = name; if ($('sheet').open) $('sheet').close(); go('scar'); }

// ---- coming out ----
/** What there is to say about him while he comes out: only what his own record holds. */
function aboutHim(a, g) {
  const p = (N.live ? L.part(a, g) : g === 'scar' ? a.p : N.forGame(a, 'lofi-of-wall-street')) ?? {}, marks = p.marks ?? [], k = marks.indexOf(Math.max(0, ...marks)), last = N.matches(a).find(m => m.game === g), page = a.diary.at(-1), said = page?.why ?? page?.words ?? '';
  return [g === 'wall' ? 'The four come out of the exchange and take their places.' : 'He comes out of the shrine, into the ring.', marks[k] > 0 && `His best here is ${skillsOf(g)[k]}, ${marks[k]} of 100.`,
    last && (g === 'wall' ? (last.place === 1 ? 'He won the last match here.' : last.place ? `Last time he came ${PLACE[last.place]} of 4.` : '') : `Last time he ${last.result === 'won' ? 'beat' : last.result === 'lost' ? 'lost to' : 'drew with'} ${last.rivals[0].name}.`), said && said.length <= 110 && `“${said}”`].filter(Boolean);
}
/** He walks out while the network finds him a rival. His owner can go back to the page, and the match still comes. */
const walkOut = (a, g) => { if (view !== g || $('sheet').open || walk.on) return; walk.open({ who: g === 'wall' ? 'wall' : N.WHO[fighter(a)], name: a.name, lines: aboutHim(a, g), leave: () => {} }); setTimeout(() => { if (g === 'scar') ring().then(w => w.prepare(N.WHO[fighter(a)])).catch(e => console.error(e)); else bestPlayer().catch(e => console.error(e)); }, 500); };
/** What a game needs is fetched while he looks at its page: the film of him coming out, then the match itself. */
async function getReady(a, g) { await new Promise(r => setTimeout(r, 900)); const same = () => view === g && N.current() === a; if (!same()) return;
  if (N.live) L.wake(); const top = document.querySelector('.ghead video'); if (top?.paused) await Promise.race([new Promise(r => top.addEventListener('playing', r, { once: true })), new Promise(r => setTimeout(r, 8000))]); if (!same()) return;
  const who = g === 'wall' ? 'wall' : N.WHO[fighter(a)], v = readyWalk(who); await Promise.race([new Promise(r => v.addEventListener('canplaythrough', r, { once: true })), new Promise(r => setTimeout(r, 6000))]); if (!same()) return;
  if (g === 'scar') { await warm([`fighters/${who}.glb`]); await ahead(rowOf(pickPic, fighter(a))); } else if (N.live) for (const f of ['hl/highlights.js', 'hl/lofi.js', 'wall/board.glb', 'wall/yetis.glb']) { if (!same()) return; await fetch(f, { priority: 'low' }).then(r => r.arrayBuffer()).catch(() => {}); }
}

// ---- a duel ----
let watch = null, showing = null;
function mindAt(box, b, rec, me = 0) {
  const beat = rec.beats[b], odds = beat?.odds?.[me]; if (!odds) return; const saw = beat.saw[me].map(f => N.FACTS[f]).filter(f => !HUSH.has(f)).slice(-2).map(f => N.FACT_SAY[f]);
  box.innerHTML = `<p class="sees"><small>${esc(rec.names[me])} sees</small><b>${saw.length ? saw.map(esc).join('. ') + '.' : 'Nothing new.'}</b></p><ul>${odds.map(([k, p]) => `<li class="${k === beat.m[me] ? 'did' : ''}">${k === beat.m[me] && p * 2 <= odds[0][1] ? '<em>surprise</em>' : ''}<b>${p < 1 ? '&lt;1' : p}%</b><span>${esc(moveName(N.MOVES[k]))}</span><u style="--v:${Math.max(3, p) / 100}"></u></li>`).join('')}</ul>`;
}
const ring = async () => (watch ??= new Watch($('arena'), verdict, (b, r) => mindAt($('arena-mind'), b, r, showing?.me ?? 0)));
function openArena(rec, result) {
  const me = result.me ?? 0; dress(N.current(), rec, me); showing = result; if ($('sheet').open) $('sheet').close(); const box = $('arena');
  box.hidden = false; box.classList.remove('over'); $('verdict').hidden = true; $('skip').hidden = false; $('arena-mind').innerHTML = `<p class="sees"><small>${esc(rec.names[me])} sees</small><b>${esc(rec.names[1 - me])}. Not close yet.</b></p>`;
  document.body.classList.add('fighting'); clock.paused = true;
  const h = result.hl; titleCard(h); box.classList.toggle('hl', !!h);
  if (!walk.on) walk.open({ who: rec.who[me], name: rec.names[me] }); walk.rival({ name: rec.names[1 - me], pic: `stand/${rec.who[1 - me]}${end()}`, line: result.levels ? `Level ${result.levels[0]} against level ${result.levels[1]}` : '' });
  ring().then(w => w.open(structuredClone(rec), { replay: result.replay, live: result.live, me, cover: true, ...(h && { from: h.from, to: h.to }) })).then(() => walk.seen(result.live ? 1100 : 700)).then(() => { if (showing !== result) return; watch.begin(); walk.shut(); $('hlcap')?.classList.add('go'); }).catch(noShow);
}
/**
 * He's been paired: the match opens now, from its first move, while the server is still working it out and writing it down. Both games.
 * now: what is on the screen. The result from Sui joins it when it comes, before or after the last move.
 */
let now = null;
function watchNow(a, m) {
  if (view !== m.game || $('sheet').open || !$('arena').hidden || !$('best').hidden) return; // he has gone elsewhere: he hears the result
  const foes = m.seats.filter(s => !s.mine).map(({ name, house, kind }) => ({ name, house, kind })), told = { rivals: foes };
  if (m.game === 'scar') {
    const { rec, scores } = N.fresh(m); endJob(); now = { game: 'scar', open: true };
    openArena(rec, { live: true, waits: true, me: m.seat, levels: [m.seats[m.seat], m.seats[1 - m.seat]].map(lvl), won: rec.win === m.seat, lost: rec.win === 1 - m.seat, scores: m.seat ? [...scores].reverse() : scores, rival: foes[0] }); flag(told, 6000); return;
  }
  endJob(); const mine = (now = { game: m.game, open: true }); walk.sign(`Against ${foes.map(f => f.name).join(', ')}`);
  void (async () => { try { await bestPlayer(); $('best').hidden = false; clock.paused = true; await films.open({ game: 'lofi-of-wall-street', seats: m.seats.map(s => ({ ...s, mind: N.b64(s.mind) })), seed: m.seed }, { full: true }); films.title.textContent = 'Live match'; flag(told, 6000); walk.shut(); } catch (e) { console.error(e); if (mine.open) closeBest(); } })();
}
/** The result is on Sui. If the match is still on the screen it joins the last card, otherwise he says how it went. */
function written(a, r) {
  const n = now; now = null; if (!r) { if (showing?.waits) { showing.waits = false; if (!$('verdict').hidden) verdict(); } return; }
  words = { id: a.id, line: n.game === 'wall' ? (r.won ? 'I won at the table.' : 'I’ll do better at the next table.') : r.won ? `I beat ${r.rival.name}.` : r.lost ? `${r.rival.name} beat me. I’ll study that one.` : `${r.rival.name} and I drew.` };
  if (showing?.live && !$('arena').hidden) { Object.assign(showing, r, { live: true, waits: false, me: showing.me }); if (!$('verdict').hidden) verdict(); }
  else if (!$('best').hidden) after1 = r.entry.words; else { toast(r.entry.words); render(); }
}
let after1 = '';
function noShow(e) { console.error(e); walk.shut(0); closeArena(); toast('This device couldn’t show the fight in 3D. The result is in his record.'); }
/** The highlight's title, over the start of it. */
function titleCard(h) { $('hlcap')?.remove(); if (h) $('arena').querySelector('.field').insertAdjacentHTML('beforeend', `<div id="hlcap"><b>${esc(h.title)}</b></div>`); }
const backTo = () => (view === 'away' ? 'Back to matches' : view === 'home' ? 'Back home' : 'Back to Scarblade');
/** What comes after a highlight: the match it is from, or the next highlight. */
function afterHighlight(r) {
  const m = r.match, l = reel(N.current()), next = l[l.findIndex(x => x.id === m.id) + 1] ?? null, v = $('verdict');
  v.innerHTML = `<div class="vcard hlcard"><small>${outcome(m)}, ${points(m)}</small><h2>${esc(m.hl.title)}</h2><p>“${esc(m.hl.line)}”</p><div class="two"><button type="button" class="btn line" data-full="${m.id}">Full replay</button>${next ? `<button type="button" class="btn" data-hl="${next.id}">Next highlight</button>` : '<button type="button" class="btn" data-act="shut">' + backTo() + '</button>'}</div></div>`;
  v.hidden = false; $('skip').hidden = true; $('arena').classList.add('over'); v.querySelector('.btn:not(.line)').focus({ preventScroll: true });
}
const showingNames = () => [N.current()?.name ?? 'Echo'];
function verdict() {
  const v = $('verdict'), r = showing; if (!r) return; if (r.hl) return afterHighlight(r); const full = !r.replay;
  v.innerHTML = `<h2 class="slam ${r.won ? 'good' : r.lost ? 'bad' : ''}">${r.won ? 'Victory' : r.lost ? 'Defeat' : 'A draw'}</h2><div class="vcard"><div class="score2"><b class="${r.scores[0] >= r.scores[1] ? 'hi' : ''}">${r.scores[0]}</b><span>${esc(showingNames()[0])}</span><i>health left</i><b class="${r.scores[1] > r.scores[0] ? 'hi' : ''}">${r.scores[1]}</b><span>${esc(r.rival.name)}</span></div>${r.levels ? `<p class="fine">${esc(showingNames()[0])} is level ${r.levels[0]}. ${esc(r.rival.name)} is level ${r.levels[1]}${r.rival.house ? ', one of our house agents' : ', another player’s agent'}.</p>` : ''}${full && r.page ? `<div class="gains">${gains(r).replaceAll('+', '<i>+</i>')}</div><div class="page"><small>Page ${r.page.number}, ${N.live ? 'saved to his memory on Walrus' : 'in his diary'}</small><p>“${esc(r.page.why ?? r.page.words)}”</p></div>` : ''}${r.waits ? '<p class="fine">Writing the result on Sui and his memory on Walrus.</p>' : ''}<button type="button" class="btn" id="done">${backTo()}</button></div>`;
  v.hidden = false; $('skip').hidden = true; $('arena').classList.add('over'); $('done').onclick = closeArena; $('done').focus();
}
function shutArena() { unflag(); walk.shut(0); if (now?.open) { now.open = false; startJob('Writing the result'); } watch?.close(); $('arena').hidden = true; $('arena').classList.remove('over', 'hl'); $('hlcap')?.remove(); document.body.classList.remove('fighting'); clock.paused = false; }
/** A past match closes back onto the list it was opened from. */
function closeArena() { const past = showing?.match; shutArena(); showing = null; if (past) { if (N.current()?.leftAt) comeBack(); return; } go(view === 'home' ? 'home' : 'scar'); }

// ---- doing ----
/** What needs nothing from the network works also while he is busy. */
const FREE = new Set(['copy', 'shut', 'boosting', 'fill', 'again', 'purse', 'nfts', 'login', 'limit']), BEHIND = new Set(['away', 'dofill', 'empty', 'back', 'collect']); // these go on behind the screen, also while he is in a match
async function act(name) {
  if (name === 'fightas') { L.dress(N.current(), trying); if (!N.live) N.save(); return enter('scar'); }
  if (!FREE.has(name) && !(N.live && BEHIND.has(name)) && taken()) return;
  if (name === 'google') return logIn();
  if (name === 'copy') { try { await navigator.clipboard.writeText(door.me.address); toast('Address copied.'); } catch { toast(door.me.address); } return; }
  if (name === 'purse') return $('purse').click();
  if (name === 'nfts') { try { W ??= await import('./nft.js'); } catch { return toast('That didn’t load. Check your connection.'); } sheet('Your LOFI NFTs', nftSheet(), 'nfts'); return look(); }
  if (name === 'nft-look') return look();
  if (name === 'nft-off') { await W.forget(door.me.address); yetis = { of: null, n: null, state: 'new' }; return showNfts(); }
  if (name === 'send') { if (!real()) return; if (sending) return toast('One moment, your last one is still going.'); return sendSheet('Send LOFI', parcel?.state === 'unsure' ? sendEnd(parcel) : sendForm()); }
  if (name === 'send-edit') return parcel && !sending ? sendSheet('Send LOFI', sendForm(parcel.to, parcel.amount.replaceAll(',', ''))) : undefined;
  if (name === 'send-now') return sendNow();
  if (name === 'send-all') { try { const { have, places } = await S.held(door.login); if ($('send-n')) $('send-n').value = S.show(have, places, false); } catch (e) { sendNote(plainly(e)); } return; }
  if (name === 'logout') { if (door.me) await Promise.race([door.login.signOut().catch(e => console.error(e)), new Promise(r => setTimeout(r, 4000))]); L.end(); N.logOut(); parcel = null; $('sheet').close(); words = null; return go('login', { force: true }); }
  if (name === 'login') { $('sheet').close(); return go('login', { force: true }); }
  const a = N.current(); if (!a) return go('login');
  if (name === 'shut') return closeArena();
  if (name === 'away' && N.live) { const on = !N.awayOf(a).on; return later(a, { on: x => { x.away = { ...N.awayOf(x), on }; } }, () => L.away(a, { on }), { bad: on ? 'He still waits for you.' : 'He still plays while you’re away.', said: on ? 'He’ll play when you leave, and tell you when you’re back.' : 'He’ll wait for you.' }); }
  if (name === 'away') { const w = N.awayOf(a); w.on = !w.on; N.save(); const e = document.querySelector('.awaybox'); e.outerHTML = awayBox(a); document.querySelector('.awaybox .sw').focus({ preventScroll: true }); return toast(w.on ? 'He’ll play when you leave, and tell you when you’re back.' : 'He’ll wait for you.'); }
  if (name === 'fill') { const no = N.filled(a) ? 'You’ve done that today.' : purseKnown() && held() < N.FILL ? 'You have ' + (held() || 'no') + ' LOFI.' : ''; return sheet('Fill his energy', `<i class="lc big" aria-hidden="true"></i><p>${N.live ? 'He gets a full bar of 100 beside his own for 10 LOFI, once a day. That LOFI is burnt. He uses it when his own runs out, and those matches don’t move his core skills.' + (L.onRequest() ? ' Sui’s own small fee comes from your address.' : '') : 'His bar goes to 100 for 10 LOFI, once a day. That LOFI is burnt.'}${no ? ' ' + no : ''}</p><button type="button" class="btn" data-act="dofill" ${no ? 'disabled' : ''}>Fill it for 10 LOFI</button>`); }
  if (name === 'dofill' && N.live) { $('sheet').close(); return later(a, { on: x => { x.bought = N.ENERGY.full; x.filled = Math.floor(Date.now() / 86_400_000); } }, () => L.fill(a), { said: 'He has a full bar to use.', cost: N.FILL, bad: 'His energy is as it was.' }); }
  if (name === 'empty') { return later(a, { on: x => { x.pocket = 0; if (x.budget) x.budget = { ...x.budget, has: 0, may: 0 }; } }, () => L.empty(a), { said: 'It’s on its way to your address.', bad: 'He still holds it.', done: () => { toast('Your LOFI is back at your address.'); void freshAllow(a); } }); }
  if (name === 'limit') return a.budget && sheet('What he may spend', limitSheet(a));
  if (name === 'choose') return choosing(a);
  if (name === 'dofill') { tryIt(() => N.fill(a)); $('sheet').close(); return render(); }
  if (name === 'heal') { N.heal(a); words = null; say('I’m back on my feet.'); return render(); }
  if (name === 'again') { again = true; return refresh(); }
  if (name === 'boosting') { boosting = !boosting; return refresh(); }
  if (name === 'back' && N.live) { const g = inGame(), sum = (L.part(a, g)?.boost ?? []).reduce((x, y) => x + y, 0); return later(a, { g, home: { amount: sum * markPrice(g), readyAt: Date.now() + 3 * 86_400_000 } }, () => L.askBack(a, g), { said: 'Boosters are on their way back. 3 days.', bad: 'His boosters are still with him.' }); }
  if (name === 'collect' && N.live) { const g = inGame(); return later(a, { g, got: true }, () => L.collect(a, g), { said: 'It’s on its way to your address.', bad: 'It’s still waiting for you here.', done: () => toast('Your LOFI is back at your address.') }); }
  if (name === 'back') { N.askBack(a); toast('Boosters are on their way back. 3 days.'); return refresh(); }
  if (name === 'collect') { N.collect(a); return refresh(); }
  busy = true; document.body.classList.add('busy');
  try {
    if (name === 'own') {
      await ahead1(); say('On it.'); await breathe(); const log = N.live ? await liveDay(a) : tryIt(() => N.ownDay(a)); if (!log?.length) return;
      dayReport = { id: a.id, log, fresh: !still }; const w = log.filter(r => r.won).length, f = log.filter(r => r.kind === 'match').length;
      words = { id: a.id, line: f ? `I fought ${f} and won ${w}.` : 'I trained. It’s in my diary.' }; if (view !== 'home') return refresh(); render(); openPanel('day');
    } else if (name === 'solo' && N.live && N.left(a).session) {
      later(a, { on: x => { x.p.ownToday = 1; } }, () => L.train(a, { mentor: 'best' }), { said: 'He’s training. You can go on.', bad: 'He hasn’t trained yet.', done: r => { words = { id: a.id, line: `I trained and won ${r.wins} of ${r.duels}.` }; toast(`Trained. ${r.marked.map(k => '+1 ' + N.SKILLS[k]).join(', ') || 'No marks this time'}.`); } });
    } else if (name === 'teach' || name === 'solo') {
      const paid = !N.left(a).session; if (N.live) startJob('He\u2019s practising'); else toast('He’s practising'); await breathe();
      const lesson = name === 'teach' ? { when: N.FACTS.indexOf(when), move: N.MOVES.indexOf(move) } : null, r = N.live ? await L.train(a, { lesson, paid, mentor: name === 'solo' && !paid ? 'best' : null }).finally(endJob).catch(sorry) : tryIt(() => N.train(a, { lesson, paid })); if (!r) return;
      if (lesson && !still && $('panel')) await tally(r.taught); lastLesson = { id: a.id, r }; again = false; words = { id: a.id, line: lesson ? (r.taught.kept ? 'That one works. I’m keeping it.' : 'I tried it and won less. I left it.') : `I trained and won ${r.wins} of ${r.duels}.` };
      if (name === 'solo') toast(`Trained. ${r.marked.map(k => '+1 ' + N.SKILLS[k]).join(', ') || 'No marks this time'}.`); refresh();
    } else if (name === 'table') {
      walkOut(a, 'wall'); await ahead1(); const stop = looking(), r = await L.play(a, 'wall', null, m => watchNow(a, m)).finally(stop).catch(sorry); if (r?.left) return calledOff(); if (now) return written(a, r); if (!r) return; words = { id: a.id, line: r.won ? 'I won at the table.' : 'I’ll do better at the next table.' }; const here = view === 'wall' && !$('sheet').open; if (here || view === 'home') render(); toast(r.entry.words); if (here) setTimeout(() => showChain(a, r.entry, true), 0);
    } else if (name === 'tabletrain') {
      later(a, { on: x => { const w = x.games['lofi-of-wall-street']; if (w) w.today = 1; } }, () => L.train(a, { game: 'wall', mentor: 'best' }), { said: 'He’s training here. You can go on.', bad: 'He hasn’t trained here yet.', done: r => toast(`He won ${r.wins} of ${r.duels} practice matches.`) });
    } else if (name === 'watch') {
      if (N.live) walkOut(a, 'scar'); await ahead1(); if (N.live) { if (rival) startJob('Playing the match'); else looking(); warm([`fighters/${N.WHO[fighter(a)]}.glb`]).catch(() => {}); } const r = N.live ? await L.play(a, 'scar', rival, m => watchNow(a, m)).finally(endJob).catch(sorry) : tryIt(() => N.duel(a, rival)); if (r?.left) return calledOff(); if (now) return written(a, r); if (!r) return; if (N.live && (view !== 'scar' || $('sheet').open)) { words = { id: a.id, line: r.won ? `I beat ${r.rival.name}.` : `${r.rival.name} beat me.` }; toast(r.entry.words); return refresh(); } if (N.live) { startJob('Opening the fight'); await L.tape(r.entry).catch(e => console.error(e)).finally(endJob); if (view !== 'scar') { toast(r.entry.words); return refresh(); } try { r.rec = N.replay(a, r.entry); } catch (e) { console.error(e); words = { id: a.id, line: r.won ? `I beat ${r.rival.name}.` : `${r.rival.name} beat me.` }; toast(r.entry.words); render(); return setTimeout(() => showChain(a, r.entry, true), 0); } } words = { id: a.id, line: r.won ? `I beat ${r.rival.name}.` : r.lost ? `${r.rival.name} beat me. I’ll study that one.` : `${r.rival.name} and I drew.` }; openArena(r.rec, r);
    }
  } finally { busy = false; document.body.classList.remove('busy'); if (walk.on && $('arena').hidden && $('best').hidden) walk.shut(); comeBack(); if (!N.kept) toast('This browser won’t save. He will be gone when you close the page.'); }
}
const sorry = e => { console.error(e); toast(e.message || 'That didn\u2019t work. Try again.'); return null; };
/** Sent out on the network: his training, then match after match while he has the energy he may use. Each is a round of its own, so it takes a while. */
async function liveDay(a) {
  const out = []; const say1 = t => { say(t); };
  if (N.left(a).session) { say1('I’m training.'); startJob('He\u2019s practising'); const t = await L.train(a, { mentor: 'best' }).finally(endJob).catch(sorry); if (t) out.push(t); }
  for (let i = 0; i < 6 && N.canPlay(a); i++) { say1(`I’m in match ${i + 1}.`); looking(); const r = await L.play(a, 'scar').finally(endJob).catch(sorry); if (r?.left) { calledOff(); break; } if (!r) break; out.push(r); }
  return out;
}
/** His 200 private duels, counted on the screen: before your move, then with it. The two shares are the real result. */
async function tally(t) {
  $('panel').innerHTML = `<div class="tally"><p>200 private duels</p><b>0</b><div class="vs"><span>Before</span><i><u></u></i><em>0%</em><span>With your move</span><i class="with"><u></u></i><em>0%</em></div></div>`; const box = $('panel').querySelector('.tally'), n = box.querySelector('b'), u = $$('u', box), e = $$('em', box);
  for (let i = 1; i <= 40; i++) { n.textContent = i * 5; const k = Math.min(1, i / 20), q = Math.max(0, i / 20 - 1); u[0].style.width = t.before * k + '%'; e[0].textContent = Math.round(t.before * k) + '%'; u[1].style.width = t.after * q + '%'; e[1].textContent = Math.round(t.after * q) + '%'; await new Promise(z => setTimeout(z, 38)); }
  await new Promise(z => setTimeout(z, 260));
}
function choose(i) { pick = (i + AGENTS.length) % AGENTS.length; $('pd').innerHTML = pickWords(); $$('.make .faces button').forEach((b, k) => b.setAttribute('aria-pressed', k === pick)); $$('.make .faces button')[pick].scrollIntoView({ block: 'nearest', inline: 'center', behavior: still ? 'auto' : 'smooth' }); const now = pick; turnTo('pick-live', 'ps', agentPic(now), () => shows['pick-live']?.show(agentOf(now)).then(() => { if (now === pick) $('pick-live')?.classList.add('ready'); }, e => console.error(e))); }

sound.onMute(m => { $('snd').textContent = m ? 'Sound off' : 'Sound on'; $('snd').setAttribute('aria-pressed', !m); });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; if (view === 'scar' || view === 'fighter') { sound.wake(); sound.play('scar', 'tap', { vol: 0.5 }); }
  if (d.off !== undefined) return void callOff();
  if (d.enter) return enter(d.enter);
  if (d.go) { if ($('sheet').open) $('sheet').close(); return view === 'land' ? arrive(d.go) : go(d.go); }
  if (d.step) return choose(pick + +d.step);
  if (d.fstep) return tryOn(trying + +d.fstep); if (d.fight !== undefined) return tryOn(+d.fight);
  if (d.up !== undefined) { const k = +d.up, a = N.current(), none = purseKnown() && held() + (a.pocket ?? 0) < 1, no = none ? 'You have no LOFI yet.' : N.live ? L.cantRaise(a, k, inGame()) ?? '' : !N.upsLeft(a) ? 'He’s had both of today’s upgrades here.' : ''; return sheet(`Raise ${skillsOf()[k]}`, `<i class="lc big" aria-hidden="true"></i><p>It goes up by one for 1 LOFI. Half is burnt, and half pays for his memory on Walrus.${andSui('upgrade') ? ` Sui takes ${L.cost('upgrade')} SUI for the work. If it fails, that comes back to you.` : ''}${N.live ? ' Sui writes it down behind the screen, so you can go on.' : ''}${no ? ' ' + no : ''}</p><button type="button" class="btn" data-doup="${k}" ${no ? 'disabled' : ''}>Raise it for 1 LOFI${andSui('upgrade')}</button>`); }
  if (d.doup !== undefined && N.live) { const a = N.current(), k = +d.doup; $('sheet').close(); const g = inGame(), nm = skillsOf()[k], no = L.cantRaise(a, k, g); if (no) return toast(no); const to = L.part(a, g).marks[k] + 1; return later(a, { g, up: k, to }, () => L.raise(a, k, g), { said: `+1 ${nm}.`, cost: Math.max(0, 1 - (a.pocket ?? 0)), bad: `His ${nm} stays at ${to - 1}, and your LOFI is still yours.` }); }
  if (d.doup !== undefined) { tryIt(() => N.upgrade(N.current(), +d.doup)); $('sheet').close(); return refresh(); }
  if (d.pick !== undefined) return choose(+d.pick);
  if (d.open) return openPanel(d.open);
  if (d.side && view === 'wall') { tside = d.side; $$('[data-side]').forEach(x => x.setAttribute('aria-selected', x.dataset.side === tside)); return refresh(); }
  if (d.side) { side = d.side; again = false; $$('[data-side]').forEach(x => x.setAttribute('aria-selected', x.dataset.side === side)); $('panel').innerHTML = panel(side); if (side === 'teach') teach3(N.current()); else untaught(); return; }
  if (d.rival !== undefined) { rival = d.rival || null; if (rival && N.live) warm([`fighters/${foeOf(N.current())}.glb`]).catch(() => {}); refresh(); shows.versus?.against(foeOf(N.current())).catch(e => console.error(e)); return; }
  if (d.lot) { $('limit-n').value = d.lot; return; }
  if (d.dial) { const L = d.dial === 'when' ? [...RIVAL, ...SELF].map(x => x[0]) : DO, v = d.dial === 'when' ? when : move, n = L[(L.indexOf(v) + +d.by + L.length) % L.length]; if (d.dial === 'when') when = n; else { move = n; if (shows.versus) { shows.versus.demo = n; shows.versus.t0 = performance.now(); } } $('panel').innerHTML = panel('teach'); $('panel').querySelector(`[data-dial=${d.dial}][data-by="${d.by}"]`)?.focus({ preventScroll: true }); return; }
  if (d.act) return act(d.act);
  if (d.wallet) { sendNote('Open your wallet and allow XOXO to see your address.'); return void W.connect(door.me.address, d.wallet).then(look, e => { console.error(e); sendNote(/reject|denied|clos|cancel/i.test(e?.message ?? '') ? 'Nothing was connected.' : e?.message || 'The wallet didn’t answer. Try again.'); }); }
  if (d.ask !== undefined && N.live) { const a = N.current(), k = +d.ask, g = inGame(), o = L.live.own[g], on = L.part(a, g)?.boost ?? []; if (!on.length) return toast('He joins this game with his first match or training here.'); const room = Math.min(o.each - on[k], o.most - on.reduce((x, y) => x + y, 0)), cost = o.price, lots = [1, 5, 15].filter(n => n <= room), dear = n => purseKnown() && held() < n * cost;
    return sheet(`Boost ${skillsOf()[k]}`, `<i class="lc big" aria-hidden="true"></i><p>One booster mark is ${cost} LOFI. It’s lent, not spent: take the boosters out and the LOFI comes back after 3 days. $50 is the most in one game.${N.live && L.onRequest() ? ' Sui’s own small fee comes from your address.' : ''}${purseKnown() ? ` You have ${held().toLocaleString('en')} LOFI.` : ''}${!lots.length ? ' He can’t carry more here.' : dear(1) ? ` You need ${(cost - Math.floor(held())).toLocaleString('en')} more for one.` : ''}</p>${lots.length && dear(1) ? '<button type="button" class="btn" data-act="purse">Get LOFI</button>' : ''}${lots.map(n => `<button type="button" class="btn${n === 1 ? '' : ' line'}" data-boost="${k}" data-marks="${n}" ${dear(n) ? 'disabled' : ''}>+${n} for ${(n * cost).toLocaleString('en')} LOFI</button>`).join('')}`); }
  if (d.boost !== undefined && N.live) { const a = N.current(), k = +d.boost, n = +d.marks, g = inGame(), nm = skillsOf()[k]; $('sheet').close(); return later(a, { g, add: k, to: (L.part(a, g)?.boost[k] ?? 0) + n }, () => L.boost(a, k, n, g), { said: `+${n} booster${n > 1 ? 's' : ''} on ${nm}.`, cost: n * markPrice(g), bad: `No booster went on his ${nm}, and your LOFI is still yours.` }); }
  if (d.ask !== undefined) return sheet(`Boost ${N.SKILLS[+d.ask]}`, `<i class="lc big" aria-hidden="true"></i><p>One booster mark for ${N.PRICE.boost} LOFI. You have ${N.state.lofi.toLocaleString('en')}. Take the booster out and the LOFI comes back after 3 days.</p><button type="button" class="btn" data-boost="${d.ask}" ${N.state.lofi < N.PRICE.boost ? 'disabled' : ''}>Boost for ${N.PRICE.boost} LOFI</button>`);
  if (d.boost !== undefined) { tryIt(() => N.boost(N.current(), +d.boost)); $('sheet').close(); return refresh(); }
  if (d.hl) return openMatch(d.hl); if (d.full) return openMatch(d.full, true);
  if (d.away) { const a = N.current(), g = N.awayOf(a).games; if (g[d.away] && Object.values(g).filter(Boolean).length === 1) return toast('He needs at least one game.'); const want = { ...g, [d.away]: !g[d.away] }; if (N.live) return later(a, { on: x => { x.away = { ...N.awayOf(x), games: want }; } }, () => L.away(a, { games: want }), { bad: 'His games are as they were.' }); g[d.away] = !g[d.away]; N.save(); b.setAttribute('aria-pressed', g[d.away]); return; }
  if (d.only) { only = d.only; const e = document.querySelector('.alist'), t = document.createElement('div'); t.innerHTML = vAway(N.current()); e.replaceWith(t.querySelector('.alist')); document.querySelector(`[data-only=${only}]`)?.focus({ preventScroll: true }); return; }
  if (d.agent) { const was = N.current(); if (was && was.id !== d.agent) N.leave(was); N.state.current = d.agent; fresh.clear(); N.save(); $('sheet').close(); words = lastLesson = dayReport = null; return go('home'); }
  switch (b.id) {
    case 'home': return go(view === 'land' && N.current() ? 'land' : ['login', 'create'].includes(view) || view === 'home' ? 'land' : N.current() && view !== 'land' ? 'home' : 'land');
    case 'myid': return openPanel('about');
    case 'purse': if (real()) { if (L.purse.state === 'failed') L.purse.state = 'reading'; void freshPurse(); } return sheet('LOFI', purseSheet(), 'purse');
    case 'sheet-x': return $('sheet').close();
    case 'leave': return closeArena(); case 'skip': return watch?.skip();
    case 'snd': return sound.setMuted(!sound.muted);
  }
});
$('sheet').addEventListener('click', e => { if (e.target === $('sheet')) $('sheet').close(); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('best').hidden) return closeBest(); if (!$('arena').hidden) return closeArena(); } const by = /^Arrow(Left|Right)$/.test(e.key) && e.target.tagName !== 'INPUT' ? (e.key === 'ArrowRight' ? 1 : -1) : 0; if (by && view === 'create') choose(pick + by); if (by && view === 'fighter') tryOn(trying + by); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'send') return void sendCheck(); if (e.target.id === 'limit') return void setLimit(N.current(), $('limit-n').value); if (e.target.id !== 'make') return; const nm = $('nm');
  if (!nm.value.trim()) { nm.value = ''; nm.placeholder = 'Give him a name'; nm.classList.add('need'); return nm.focus(); }
  const made = a => { if (!a) return; words = null; side = 'play'; go('issue'); }; if (N.live) return void working('Making him on Sui', () => L.create(nm.value.trim(), pick)).then(made); if (waiting()) { nm.blur(); if (!keepDraft({ name: nm.value.trim(), pick })) return toast('This browser won’t save him. Try outside private mode.'); $('w4').innerHTML = waitWords(); return toast(`${nm.value.trim()} is saved.`); } if (!door.review) return; made(tryIt(() => N.create(nm.value, pick))); });

document.documentElement.style.setProperty('--coin', `url(${new URL('art/lofi-turn.webp', document.baseURI).href})`); // the small LOFI coins: a picture made once from the 3D coin (lab/coins.mjs)
window.app = { N, live: L.live, go, act, enter, SHOW, clock, shows, openArena, get watch() { return watch; }, get table() { return table; }, get view() { return view; } };
/** Called by the first page: a press on its buttons, a player who is still logged in, or one who comes back from Google. */
export async function start(to, step) {
  if (door.back || pressed) to = 'login'; else if (to === 'login' && N.current()) to = 'home';
  await Promise.race([pictures(to), new Promise(r => setTimeout(r, 2500))]); go(to); step?.(0.7); await settled(); step?.(1);
  if (expected()) openDoor().then(() => { if (door.me && (view === 'land' || view === 'login')) letIn(); }); else if (pressed) press();
  setTimeout(() => warm(N.WHO.map(w => `faces/${w}.webp`)).catch(() => {}), 2500);
}
