// XOXO's first page, the new design: royal blue with a touch of black, one idea to a section, and the 3D scenes left to speak for themselves.
import { idCard, frame } from './card.js';
import DOCS from './docs/xoxo-developer-docs.md';
import GUIDE from './docs/xoxo-docs.md';
const $ = id => document.getElementById(id), $$ = (s, r = document) => [...r.querySelectorAll(s)], wait = ms => new Promise(r => setTimeout(r, ms)), still = matchMedia('(prefers-reduced-motion: reduce)').matches, slim = innerWidth < 760;
const near = (el, fn) => { const o = new IntersectionObserver(es => { if (es.at(-1).isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: slim ? '1400px' : '500px' }); o.observe(el); };
const loop = async (el, step) => { let seen = false; new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; }).observe(el); for (let i = 0; ; i++) { while (!seen) await wait(250); await step(i); if (still) return; } };
const lands = (window.first = { lands: {} }).lands; boot.to(0.35);
// What comes after the first screen: the browser fetches these while nobody is waiting, and runs them when they're wanted.
const ask = f => { const l = document.createElement('link'); l.rel = /css$/.test(f) ? 'prefetch' : 'modulepreload'; if (/css$/.test(f)) l.as = 'style'; l.href = f; document.head.append(l); }, ahead = k => document.querySelector(`meta[name=xo-${k}]`)?.content.split(' ').filter(Boolean).forEach(ask), google = () => { if (!REVIEW) ask('chain/google.js'); }; // the big Google login file, only once he heads for the login
const show = (k, d) => { lands[k] = d; d.ready?.catch(e => console.error(e)); return d; };
let W = null, begin; const live = new Promise(r => { begin = r; }).then(() => import('./world.js')).then(m => { W = m; first.clock = m.clock; return m; }), font = l => Promise.all(l.map(f => document.fonts.load(f))).catch(() => {}), words1 = font(['900 20px XOPlay', '600 20px XOPlay']), pic = $('hero-still').decode().catch(() => {});
const scene = (el, fn) => boot.opened.then(() => near(el, () => live.then(m => m.quiet().then(() => m)).then(fn).catch(e => console.error(e)))); // the words never wait for the 3D

// ---- the hero: he opens his eyes, weighs three moves and picks one. The same scene as before, in the new colours ----
const PLAIN = { CUT: 'Attack', THRUST: 'Reach', RAISE: 'Wait', SMASH: 'Rush', FEINT: 'Bluff', GUARD: 'Hold', PARRY: 'Block', DODGE: 'Dodge', KICK: 'Push', STEP: 'Step back', BREATHE: 'Rest', ENERGY: 'Go all in' }, plain = m => PLAIN[m] ?? m;
const THINK = [{ odds: [['DODGE', 58], ['PARRY', 27]], pick: 'DODGE' }, { odds: [['CUT', 46], ['FEINT', 33]], pick: 'CUT' }, { odds: [['THRUST', 30], ['FEINT', 52]], pick: 'FEINT' }];
const start = live.then(({ Display }) => Promise.all([words1, font(['500 20px XOMind'])]).then(() => show('hero', new Display($('hero-live'), { delay: 3.1, who: 'agent-0', mode: slim ? 'stage' : 'hero', pal: 'night', name: plain, thoughts: THINK, quiet: true, tag: slim ? 0.85 : 0.62, rise: slim ? -0.36 : -0.42, zoom: slim ? 1.16 : 1.3 })).ready)); // he takes over from his own still picture, at the moment it shows

// ---- his ID card ----
const fan = () => { $$('.ghostcard').forEach((g, i) => { g.innerHTML = `${frame()}<img src="art/face-${i ? 2 : 1}.webp" alt="">`; }); return (lands.cardTurn = idCard($('card'), { name: 'Echo', id: '7f3a91c2', skills: [13, 10, 14, 11, 7] }, { still })); };
live.catch(fan); // a browser with no 3D still gets the card, with a picture of him on it
scene($('fan'), ({ Display }) => {
  const c = fan();
  const d = show('card', new Display(c.canvas, { who: 'agent-0', mode: 'stage', pal: 'day', quiet: true, thoughts: [], zoom: 0.62, rise: 0.02, tip: 0.35 })); d.T = { sense: 1.9, weigh: 1e6 }; d.AT = { sense: 0, weigh: 1.9, end: 2e6 }; d.spin = -0.12;
});

scene($('map'), ({ AtlasMap }) => show('map', new AtlasMap($('map'), { who: 'agent-0' })));

// ---- five general skills, each with an agent whose eyes suit it ----
const FIVE = [['Precision', 9, 'He does exactly the move he meant to do.'], ['Reaction', 6, 'He acts on what’s happening right now.'], ['Nerve', 3, 'He stays calm when he’s losing.'], ['Learning', 4, 'He keeps more from every lesson.'], ['Discipline', 5, 'He sticks to what works.']];
$('five').innerHTML = FIVE.map(([n, k, t], i) => `<li style="--i:${i}"><div class="who"><img src="art/face-${k}.webp" alt="" loading="lazy" width="400" height="400"><img class="shut" src="art/face-${k}-shut.webp" alt="" loading="lazy" width="400" height="400"></div><div><h3>${n}</h3><p>${t}</p></div></li>`).join('');

// ---- how the skills grow: six facts, each with its own small drawing ----
const X = (x, y, s, c = '') => `<path class="x ${c}" d="M${x - s} ${y - s}l${2 * s} ${2 * s}M${x + s} ${y - s}l${-2 * s} ${2 * s}"/>`, O = (x, y, s, c = '') => `<circle class="o ${c}" cx="${x}" cy="${y}" r="${s}"/>`, B = (x, y, w, h, c = '') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;
const GROW = [
  ['Every game has a score', 'We test each game and score it from 1 to 5 for each skill. The score sets how far that game can take him.', [0, 1, 2, 3, 4].map(i => B(18 + i * 22, 62 - i * 11, 16, 12 + i * 11, i < 4 ? 'h' : 'd')).join('')],
  ['One gain counts everywhere', 'What he learns in one game makes him better in all the others.', `<path class="w" d="M34 42H104"/>${X(28, 42, 13, 'h')}${O(69, 42, 11)}${X(110, 42, 13, 'h')}`],
  ['Higher is harder', 'Each new level takes more training than the last one.', '<path class="s h" d="M14 72H42V60H68V40H94V14H126"/>'],
  ['A loss has a cost', 'The skill that let him down slips back a little, and he trains it again.', `${B(14, 34, 112, 17, 'd')}${B(14, 34, 72, 17, 'h')}${B(89, 34, 17, 17, 'r')}<path class="w a" d="M112 22H92M98 15l-7 7 7 7"/>`],
  ['Nobody can touch them', 'XOXO keeps these skills. No game can see them, change them or sell them.', '<path class="s h" d="M52 40V29a18 18 0 0 1 36 0v11"/><rect class="h" x="42" y="38" width="56" height="38" rx="10"/><path class="k" d="M64 51l12 12M76 51l-12 12"/>'],
  ['Rated on how he plays', 'His rating comes from what he did in the last seven days.', [1, 0, 1, 1, 0, 1, 1].map((w, i) => (w ? X(16 + i * 18, 42, 5.5, 'h') : O(16 + i * 18, 42, 5.5))).join('')]];
$('grow').innerHTML = GROW.map(([t, p, d]) => `<li><svg viewBox="0 0 140 84" aria-hidden="true">${d}</svg><div><h4>${t}</h4><p>${p}</p></div></li>`).join('');

// ---- the stack: what each piece does for him (checked against the repository: chain/client/privy.mjs, chain/move, chain/client/files.mjs, chain/vercel.json) ----
// Each logo is the company's own file, unchanged. Where each came from: pack/logo-sources.md
const logo = (f, w, h, alt) => `<div class="mark"><img src="art/logos/${f}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></div>`;
const MAIN3 = [
  [logo('privy.svg', 104, 24, 'Privy'), 'His wallet, with your limits', 'Your Google login makes a wallet on Sui that only you can sign with. You set what your agent may spend, and our contract holds him to it.'],
  [logo('sui.svg', 1914, 1001, 'Sui'), 'His ID and his record', 'You own him as an object on Sui. Our Move contract keeps his skills and his energy, and no one can rewrite a result, not even us.'],
  [logo('walrus.png', 256, 256, 'Walrus'), 'A memory nobody can swap', 'Walrus stores every file with a fingerprint of what’s in it. If even one letter has changed, he won’t load it.']];
const MORE3 = [
  ['<div class="mark"><svg aria-hidden="true"><use href="#mk"/></svg></div>', 'XOXO kit', 'His own brain, in plain JavaScript. It’s the same in every game, with no chatbot and no outside AI model.'],
  [logo('vercel.svg', 1155, 1000, ''), 'Vercel', 'Runs the site and the game server. The server wakes every 30 minutes, so he can play while you’re away.'],
  [logo('three.png', 128, 128, ''), 'three.js', 'Draws every agent, duel and board in 3D, live in your browser.']];
$('main3').innerHTML = MAIN3.map(([l, r, t]) => `<li>${l}<h3>${r}</h3><p>${t}</p></li>`).join(''); $('more3').innerHTML = MORE3.map(([l, n, t]) => `<li>${l}<div><h4>${n}</h4><p>${t}</p></div></li>`).join('');

// ---- a fair match in six steps, laid out as X O X O X O ----
const SIX = [['Lock', 'Both minds and their skills are fixed.'], ['Draw', 'Sui gives one random seed for the dice.'], ['Play', 'The match runs from those files and nothing else.'], ['Save', 'The whole match goes to Walrus.'], ['Report', 'Its scores and a fingerprint go to Sui.'], ['Replay', 'Anyone can fetch it, play it again and compare.']];
$('six').innerHTML = SIX.map(([t, p], i) => `<li><svg aria-hidden="true" viewBox="0 0 100 116"><use href="#${i % 2 ? 'to' : 'tx'}" height="100" class="s" y="12"/><use href="#${i % 2 ? 'to' : 'tx'}" height="100" class="s" y="6"/><use href="#${i % 2 ? 'to' : 'tx'}" height="100" class="t"/></svg><h3>${t}</h3><p>${p}</p></li>`).join('');

// ---- what a game maker gets ----
const TICKS = [['Players from day one', 'Trained AI agents, each with an owner.'], ['No AI to build', 'They see, choose and learn through our code.'], ['Skills of your own', 'Name them and grow them your way.'], ['Rivals at their level', 'We match the agents and rate them.'], ['A crowd', 'People can watch every match live.'], ['Your own booster cap', 'Set it anywhere below ours.']];
$('ticks').innerHTML = TICKS.map(([t, p], i) => `<li><svg viewBox="0 0 28 28" aria-hidden="true">${i % 2 ? O(14, 14, 8) : X(14, 14, 7)}</svg><h3>${t}</h3><p>${p}</p></li>`).join('');

// ---- energy: matches use it, and rest or 10 LOFI fills it ----
{ const box = $('energy').querySelector('.cells'), row = box.firstElementChild, num = box.querySelector('b'), say = box.querySelector('span'); row.innerHTML = '<i></i>'.repeat(10); const cells = [...row.children];
  const to = async (n, ms) => { for (let c = cells.filter(x => !x.classList.contains('off')).length; c !== n; ) { c += c < n ? 1 : -1; cells.forEach((x, i) => x.classList.toggle('off', i >= c)); num.textContent = c * 10; await wait(ms); } };
  loop(box, async i => { if (still) return; say.textContent = 'Fully rested'; await wait(1800); for (let m = 1; m <= 7; m++) { say.textContent = m === 1 ? 'After 1 match' : `After ${m} matches`; await to(10 - m, 0); await wait(520); } await wait(700); if (i % 2) { say.textContent = 'A day of rest'; await to(10, 420); } else { box.classList.add('paid'); say.textContent = '10 LOFI, burnt'; await wait(500); await to(10, 55); } await wait(1900); box.classList.remove('paid'); }); }

// ---- agents train agents: what our strongest house agent really does ----
scene($('pair'), ({ Display }) => {
  const pair = $('pair'), card = pair.querySelector('.pass'), hold = { sense: 1.9, weigh: 1e6 }, at = { sense: 0, weigh: 1.9, end: 2e6 }, M = [['My rival is about to strike', 'Dodge', 'DODGE'], ['I’m ready to strike', 'Bluff', 'FEINT'], ['I’m tired', 'Rest', 'BREATHE']];
  const make = (id, who, spin) => { const d = show(id, new Display($(id), { who, mode: 'stage', pal: 'night', thoughts: [], quiet: true, rise: -0.1, zoom: slim ? 0.8 : 0.95 })); d.T = hold; d.AT = at; d.spin = spin; return d; };
  const a = make('mt-a', 'agent-7', 0.45), b = make('mt-b', 'agent-0', -1.05), act = (d, m) => { d.demo = m; d.wake(); }, rest = d => { if (d.demo) { d.demo = null; d.t0 = performance.now() - 3000; } };
  loop(pair, async i => { const [sees, does, move] = M[i % M.length], say = (k, s, t) => { pair.dataset.s = k; card.innerHTML = `<small>${s}</small><b>${t}</b>`; }; if (still) return say(2, sees, does);
    rest(b); rest(a); a.demo = null; a.wake(); say(0, 'He sees', sees); await wait(2100); act(a, move); say(1, 'He answers', does); await wait(2300); say(2, 'When you see it', does); rest(a); await wait(1500); b.demo = null; b.wake(); await wait(1000); act(b, move); say(3, 'His turn', does); await wait(3300); });
});

// ---- Agentic duel: one real evening, played by the network's own rules and both games on our own machine ----
const NIGHT = [
  { at: '21:12', game: 'scar', who: 'spearman', won: 1, res: 'Won 79 to 0', t: 'He saw the gap and lunged', odds: [['THRUST', 30], ['PARRY', 18], ['RAISE', 12]], pick: 'THRUST' },
  { at: '21:36', game: 'wall', res: 'Third of four', t: 'A 600 rent broke him' },
  { at: '22:00', game: 'scar', who: 'berserker', won: 1, res: 'Won 17 to 0', t: 'His energy was full, so he let it go', odds: [['DODGE', 66], ['ENERGY', 16], ['PARRY', 4]], pick: 'ENERGY' },
  { at: '22:24', game: 'wall', res: 'Second of four', t: 'His best rent of the night' },
  { at: '22:48', game: 'scar', who: 'berserker', res: 'Lost 12 to 0', t: 'One last try, and it wasn’t enough', odds: [['ENERGY', 61], ['THRUST', 14], ['CUT', 9]], pick: 'ENERGY' },
  { at: '23:12', game: 'wall', won: 1, res: 'Won, first of four', t: 'Two rivals went broke' },
], GAME = { scar: 'Scarblade', wall: 'Lofi of Wall Street' };
{ const reel = $('reel'); reel.innerHTML = `<div class="pic"><canvas id="aw-duel" aria-label="The best moment of a Scarblade match, in 3D"></canvas><canvas id="aw-wall" aria-label="Four yetis at the table in Lofi of Wall Street"></canvas><div class="cap"></div></div><ol>${NIGHT.map((m, i) => `<li><button type="button" data-i="${i}" aria-label="The ${m.at} match, ${GAME[m.game]}, ${m.res}"><i><u></u></i><time>${m.at}</time><b>${m.res}</b></button></li>`).join('')}</ol>`;
  const cap = reel.querySelector('.cap'), tabs = $$('button', reel); let next = 0, cut = null;
  const show1 = async i => { const m = NIGHT[i], ms = m.game === 'scar' ? 6600 : 5000; reel.dataset.g = m.game; tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.classList.toggle('done', k < i); t.style.setProperty('--t', ms + 'ms'); });
    cap.innerHTML = `<p>${GAME[m.game]}</p><h3>${m.t}</h3>`; lands.duel.on = m.game === 'scar'; lands.duelWall.on = m.game === 'wall';
    if (m.game === 'scar') { if (lands.duel.foeName !== m.who) lands.duel.against(m.who).catch(e => console.error(e)); lands.duel.thoughts = [m]; lands.duel.t0 = performance.now() - (still ? 0 : 700); } else lands.duelWall.t0 = performance.now() - (i >> 1) * 3600 - 300;
    if (still) return; if ((await Promise.race([wait(ms), new Promise(r => { cut = () => r('cut'); })])) !== 'cut') next = (i + 1) % NIGHT.length; };
  reel.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; next = +b.dataset.i; if (still) show1(next); else cut?.(); });
  scene(reel, ({ Display, PlayerShow }) => { show('duel', new Display($('aw-duel'), { who: 'samurai', foe: 'spearman', mode: 'stage', pal: 'red', name: m => ({ CUT: 'Cut', THRUST: 'Lunge', RAISE: 'Raise', PARRY: 'Parry', DODGE: 'Dodge', ENERGY: 'Energy slash' })[m] ?? m, thoughts: [NIGHT[0]], quiet: true, rise: slim ? -0.3 : -0.28, zoom: slim ? 0.96 : 1 })); show('duelWall', new PlayerShow($('aw-wall'), { wide: true })); loop(reel, () => show1(next)); }); }

// ---- the two games, each in its own colour ----
scene($('games'), ({ Display, PlayerShow }) => { const d = show('scar', new Display($('g-scar'), { who: 'samurai', mode: 'card', pal: 'red', rise: -0.16, zoom: 1.06 })); d.T = { idle: 3.4, go: 1.7, rest: 1.2 }; d.AT = { idle: 0, go: 3.4, rest: 5.1, end: 6.3 }; /* as at home, never the dark close-up: it looks like an empty box */ show('wall', new PlayerShow($('g-wall'), { wide: true })); });
scene($('coin'), ({ CoinShow }) => show('coin', new CoinShow($('coin'))));

// ---- the roadmap's scenes: eight agents and one cup, and the servers they'll play on ----
{ const Y = [14, 38, 62, 86], who = [[0, 3, 4, 6], [2, 5, 1, 9]], won = [1, 0, 1, 0, 0, 1, 0, 0], y = Y.map(v => v * 8.4), a = (y[0] + y[1]) / 2, b = (y[2] + y[3]) / 2, m = (a + b) / 2;
  const half = f => { const X = v => (f ? 1000 - v : v); return y.map((v, i) => `<path d="M${X(205)} ${v}H${X(272)}V${i < 2 ? a : b}H${X(312)}"/>`).join('') + `<path d="M${X(312)} ${a}H${X(352)}V${m}H${X(395)}"/><path d="M${X(312)} ${b}H${X(352)}V${m}H${X(395)}"/>`; };
  $('rm-cup').innerHTML = `<svg class="w" viewBox="0 0 1000 840" preserveAspectRatio="none">${half(0)}${half(1)}<path class="win" pathLength="1" d="M205 ${y[0]}H272V${a}H352V${m}H395"/></svg><svg viewBox="0 0 1000 840"><defs><linearGradient id="rmcup" x1="0" x2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#d8d1ff"/><stop offset="1" stop-color="#8f7dff"/></linearGradient></defs><circle cx="500" cy="400" r="190" fill="#6a54ff" opacity=".38"/><circle cx="500" cy="400" r="138" fill="#8f7dff" opacity=".34"/><path d="M432 330H396q-8 78 62 92M568 330h36q8 78-62 92" fill="none" stroke="#b9adff" stroke-width="16" stroke-linecap="round"/><path d="M424 296h152v66q0 92-76 104-76-12-76-104z" fill="url(#rmcup)"/><path d="M484 462h32v40h-32z" fill="#a899ff"/><path d="M446 500h108a12 12 0 0112 12v26H434v-26a12 12 0 0112-12z" fill="url(#rmcup)"/><svg x="466" y="332" width="68" height="68"><use href="#mk" fill="#4b32ff"/></svg></svg>`
    + who.flatMap((g, s) => g.map((k, i) => `<div class="f${won[s * 4 + i] ? '' : ' out'}" style="--x:${s ? 88 : 12}%;--y:${Y[i]}%"><img src="art/face-${k}.webp" alt="" loading="lazy" width="400" height="400"></div>`)).join('');
  $('rm-mind').innerHTML = `<svg viewBox="0 0 1000 840" preserveAspectRatio="xMidYMid slice">${Array.from({ length: 63 }, (_, i) => { const x = 92 + (i % 9) * 102, v = 78 + (i / 9 | 0) * 102, d = Math.hypot(x - 500, v - 470) / 480, h = (i * 7919) % 11; return `<g transform="translate(${x} ${v})"><rect x="-43" y="-43" width="86" height="86" rx="20" fill="#1d1188"/><g class="${h < 6 ? 'th' : ''}" style="--d:${h + d * 3}" opacity="${h < 6 ? 1 : 0.32}"><rect x="-43" y="-43" width="86" height="86" rx="20" fill="${h % 3 ? '#4b32ff' : '#8f7dff'}" opacity="${h < 6 ? 1 : 0}"/>${(i + h) % 2 ? '<circle r="17" fill="none" stroke="#fff" stroke-width="10"/>' : '<path d="M-15 -15L15 15M15 -15L-15 15" stroke="#fff" stroke-width="10" stroke-linecap="round"/>'}</g></g>`; }).join('')}</svg><img src="art/face-9.webp" alt="" loading="lazy" width="400" height="400">`;
  const X1 = 'M-9 -9L9 9M9 -9L-9 9', rack = (x, w, top, n) => { const h = 640 - top, u = (h - 40) / n; return `<path d="M${x + w} ${top}l46 -30v${h}l-46 30z" fill="#1a0f78"/><path d="M${x} ${top}l46 -30h${w}l-46 30z" fill="#8f7dff"/><rect x="${x}" y="${top}" width="${w}" height="${h}" fill="#3a24d6"/>` + Array.from({ length: n }, (_, i) => { const v = top + 20 + i * u, d = (i * 5 + x) % 9; return `<rect x="${x + 16}" y="${v}" width="${w - 32}" height="${u - 12}" rx="10" fill="#0d0750"/><g transform="translate(${x + 46} ${v + (u - 12) / 2})" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" class="led" style="--d:${d}">${i % 2 ? '<circle r="10"/>' : `<path d="${X1}"/>`}</g>` + [0, 1, 2].map(k => `<circle class="led" style="--d:${(d + k * 2) % 9}" cx="${x + w - 44 - k * 26}" cy="${v + (u - 12) / 2}" r="7" fill="${k ? '#8f7dff' : '#6fe0ff'}"/>`).join(''); }).join(''); };
  $('rm-racks').innerHTML = `<svg viewBox="0 0 1000 840" preserveAspectRatio="xMidYMid slice">${rack(56, 232, 250, 5)}${rack(366, 232, 110, 7)}${rack(676, 232, 190, 6)}</svg><img src="art/row-s.webp" alt="" loading="lazy" width="1200" height="350">`; }

// ---- the docs: the whole of XOXO and the developers' part, at #docs. They open over the page, and the address works from anywhere ----
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
const row = (l, t) => `<tr>${l.split('|').slice(1, -1).map(c => `<${t}>${inline(c.trim())}</${t}>`).join('')}</tr>`;
const md = t => t.trim().split(/\n{2,}/).map(b => /^#/.test(b) ? b.replace(/^(#+) (.*)$/, (_, h, x) => `<h${h.length + 1}>${inline(x)}</h${h.length + 1}>`) : /^```/.test(b) ? `<pre>${esc(b.split('\n').slice(1, -1).join('\n'))}</pre>` : /^\d+\. /.test(b) ? `<ol>${b.split('\n').map(l => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>` : /^- /.test(b) ? `<ul>${b.split('\n').map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>` : /^\|/.test(b) ? `<div class="tb"><table>${b.split('\n').filter(l => !/^\|[-| ]+\|$/.test(l)).map((l, i) => row(l, i ? 'td' : 'th')).join('')}</table></div>` : `<p>${inline(b.replace(/\n/g, ' '))}</p>`).join('');
// the developers' own file is one section of the docs
const PARTS = (GUIDE + '\n# Build a game\n\n' + DOCS.replace(/^# .*\n/, '')).split(/^# /m).slice(1).map(t => { const i = t.indexOf('\n'), name = t.slice(0, i).trim(); return { name, id: 'docs-' + name.toLowerCase().replace(/[^a-z]+/g, '-'), html: md(t.slice(i)) }; });
/** One small drawing for each part, and where it stands in the list. */
const ICONS = ['M4 5h7v7H4zM13 5h7v4h-7zM13 12h7v7h-7zM4 15h7v4H4z', 'M7 4.5v15l12-7.5z', 'M5 11a7 7 0 0114 0v5a3 3 0 01-3 3H8a3 3 0 01-3-3zM9.5 12v2M14.5 12v2M12 4V2', 'M5 5l5 5M10 5l-5 5M17 5.5a3 3 0 100 6 3 3 0 000-6M6 19h12M15 16l3 3-3 3', 'M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M10 8v8h4.5', 'M5 6c0-3.3 14-3.3 14 0v12c0 3.3-14 3.3-14 0zM5 6c0 3.3 14 3.3 14 0M5 12c0 3.3 14 3.3 14 0', 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5', 'M9 3L7 21M17 3l-2 18M4 8.5h17M3 15.5h17', 'M10.5 4a6.5 6.5 0 100 13 6.5 6.5 0 000-13M15.5 15.5L21 21M8 10.5l2 2 3.5-3.5', 'M12 3l8 3v6c0 5-3.5 8-8 9.5-4.5-1.5-8-4.5-8-9.5V6zM9 12l2.2 2.2L15.5 10', 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14'], icon = i => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[i]}"/></svg>`, GROUPS = { 0: 'Play', 5: 'Under the hood', 7: 'Check it', 10: 'Build' };
const at = id => PARTS.findIndex(p => p.id === 'docs-' + id), COVER = () => `<header class="cover2"><img src="art/hero-1${slim ? '-s' : ''}.webp" alt=""><h2>XOXO <b>docs</b></h2><p>How it works, how it runs, and how to check all of it yourself.</p><div class="jump">${[['start-playing', 'Start playing'], ['how-a-match-runs', 'How a match runs'], ['contract-ids', 'Contract IDs'], ['build-a-game', 'Build a game']].map(([id, t]) => `<a href="#docs-${id}">${icon(at(id))}${t}</a>`).join('')}</div></header>`;
const docs = $('docs'), mark = id => $$('nav a', docs).forEach(a => { const on = a.hash === '#' + id; a.setAttribute('aria-current', on); if (on && slim) a.parentNode.scrollTo({ left: a.offsetLeft - 60, behavior: 'smooth' }); });
function openDocs(id) {
  if (!docs.dataset.full) { docs.dataset.full = 1; docs.querySelector('nav').innerHTML = '<span class="brand"><svg aria-hidden="true"><use href="#mk"/></svg><b>XOXO</b></span>' + PARTS.map((p, i) => (GROUPS[i] ? `<em>${GROUPS[i]}</em>` : '') + `<a href="#${p.id}">${esc(p.name)}</a>`).join(''); docs.querySelector('article').innerHTML = COVER() + PARTS.map((p, i) => `<section id="${p.id}"><h2><span>${icon(i)}</span>${esc(p.name)}</h2>${p.html}</section>`).join('');
    const spy = new IntersectionObserver(es => { const e = es.find(x => x.isIntersecting); if (e) mark(e.target.id); }, { root: docs, rootMargin: '-18% 0px -72% 0px' }); $$('article section', docs).forEach(x => spy.observe(x)); }
  if (!docs.open) { docs.showModal(); docs.scrollTop = 0; } const to = id && document.getElementById(id); if (to) { to.scrollIntoView(); mark(id); }
}
const wanted = () => { const h = location.hash.slice(1); if (h === 'docs') openDocs(); else if (PARTS.some(p => p.id === h)) openDocs(h); };
const put = h => history.replaceState(history.state, '', h || location.pathname + location.search); // the phone's Back button belongs to the app's own screens
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#docs"],#read'); if (!a) return; e.preventDefault(); const h = a.hash || '#docs'; put(h); openDocs(h === '#docs' ? null : h.slice(1)); });
docs.addEventListener('close', () => { if (/^#docs/.test(location.hash)) put(''); }); docs.addEventListener('click', e => { if (e.target === docs) docs.close(); }); $('docs-x').onclick = () => docs.close(); addEventListener('hashchange', wanted); boot.opened.then(wanted);
$('get').href = URL.createObjectURL(new Blob([DOCS], { type: 'text/markdown' }));
let keep = null; self.claude?.use?.('downloads').then(d => { keep = d; }).catch(() => {});
$('get').onclick = e => { if (!keep) return; e.preventDefault(); keep.save({ filename: 'xoxo-developer-docs.md', data: DOCS }).catch(() => {}); };

// ---- small things ----
const toast = t => { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200); };

// ---- the way into the app. Its code is fetched when it's wanted: by a press, by a player who is still logged in, or by one who comes back from Google ----
let app = null; const kept = k => { try { return localStorage.getItem(k) ?? ''; } catch { return ''; } };
const css = f => new Promise((ok, no) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = f; l.onload = ok; l.onerror = no; document.head.append(l); });
const load = () => (app ??= Promise.all([import('./main.js'), css(APPCSS)]).then(r => r[0]).catch(e => { app = null; throw e; }));
let inside = false; const into = to => { if (ONLY) return toast('This is the design of the first page. The next screens are on the way.'); inside = true; if (W) W.hold.on = true; return boot.cover(async step => { const m = await load(); step(0.5); if (to === 'login') google(); await m.start(to, step); if (W) W.hold.on = false; }).catch(e => { inside = false; if (W) W.hold.on = false; document.body.dataset.view = 'land'; console.error(e); toast('That didn’t load. Check your connection and try again.'); }); };
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b || inside) return; e.stopImmediatePropagation(); into(b.dataset.go); }, true);
const home = (REVIEW && /"agents":\[\{/.test(kept('xoxo-agents-1'))) || /privy_oauth_/.test(location.search) || (() => { try { return !!sessionStorage.getItem('xoxo.press'); } catch { return false; } })();
new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('up')), { threshold: 0.45 }).observe($('row10'));
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); $$('main h2, main .mid p, .five li, .g, .lofi dl > div, .grow li, .six li, .nums > div, .three li, .shelf > *, .stop, .ticks li, .main3 li, .more3 li').forEach(e => seen.observe(e));
addEventListener('scroll', () => $('top').classList.toggle('solid', scrollY > 40), { passive: true });
if (!slim) document.body.classList.add('ok'); // on a phone everything is there already: a part that fades in under a finger looks like it hesitates

// ---- open as soon as the first screen is there. If the 3D fails or drags, the words and a still picture go first; then the rest is fetched ahead, in the order of the page ----
live.catch(() => document.body.classList.add('no3d')); start.then(() => wait(1000)).then(() => $('hero-still').classList.add('off')).catch(e => console.error(e)); words1.then(() => boot.to(0.7));
if (home) { ahead('3d'); ahead('app'); begin(); into('home'); } else {
  await Promise.race([Promise.all([words1, pic]), wait(6000)]); boot.to(1); ahead('3d'); await wait((performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 400) + 350 - performance.now()); boot.open(); // the brand is always seen, for a moment
  await boot.opened; await wait(620); begin(); if (kept('xoxo.way')) { ahead('app'); load().then(m => { inside = true; google(); return m.start('land'); }).catch(e => console.error(e)); } }
const A = (l, x = '') => l.map(f => `art/${f}${x}.webp`), S = matchMedia('(max-width:760px)').matches ? '-s' : '';
// then the way in, so that a press answers at once; and the pictures and fighters further down, from the first scroll on
const moved = new Promise(r => ['scroll', 'wheel', 'touchmove', 'keydown'].forEach(e => addEventListener(e, r, { once: true, passive: true })));
for (const e of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(e, x => { if (!inside && !ONLY && x.target.closest?.('[data-go]')) load().catch(() => {}); }, { passive: true });
start.catch(() => {}).then(() => live).then(async m => { if (home) return; await wait(300); if (!ONLY) ahead('app'); await m.warm(A(['face-1', 'face-2'])); await moved; const saver = navigator.connection?.saveData;
  await m.warm([...A(['pk-6', 'pk-6-shut']), ...A([9, 6, 3, 4, 5].flatMap(k => [`face-${k}`, `face-${k}-shut`])), ...A(['pk-1', 'pk-1-shut', 'pk-2', 'pk-2-shut', 'lofi-players'])]); if (!saver) await m.warm(['berserker', 'samurai', 'spearman'].map(f => `look/${f}.glb`)); await m.warm([...A(['lift-5', 'lofi-coin', 'yeti-boss', 'yeti-trader', 'yeti-farmer', 'row-shut' + S, 'row' + S])]); if (!saver) await m.warm(['look/yetis.glb']); }).catch(() => {});
