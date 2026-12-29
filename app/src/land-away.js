// The first page: he plays while you're away and you come back to each match's highlight, and agents training agents.

// One real evening, played by the network's own rules and both games on our own machine: facts/evening.src.mjs, SEED=1, night 4.
// en is his energy after each match, hl the best moment of it. By 7 in the morning his energy was 80.
const NIGHT = { from: 21 * 60, to: 31 * 60, dawn: 80, played: [
  { at: '21:12', game: 'scar', who: 'spearman', name: 'House Spearman', won: 1, res: 'Won 79\u00a0to\u00a00', en: 90, hl: { t: 'Lunge for 14 health', say: 'My rival had just attacked, so I lunged.', odds: [['THRUST', 30], ['PARRY', 18], ['RAISE', 12]], pick: 'THRUST' } },
  { at: '21:36', game: 'wall', won: 0, res: 'Third of four', en: 81, hl: { t: 'The rent that hurt', say: 'I landed on Lofi Shop and it cost me 600. In the end I went broke.', cash: -600 } },
  { at: '22:00', game: 'scar', who: 'berserker', name: 'House Berserker', won: 1, res: 'Won 17\u00a0to\u00a00', en: 73, hl: { t: 'Energy slash for 17 health', say: 'I was leaning to a dodge. But my energy was full, so I let it go.', odds: [['DODGE', 66], ['ENERGY', 16], ['PARRY', 4]], pick: 'ENERGY' } },
  { at: '22:24', game: 'wall', won: 0, res: 'Second of four', en: 65, hl: { t: 'Rent on Lofi Shop', say: 'It was my best rent of the match. I finished 436 behind the winner.', cash: 362 } },
  { at: '22:48', game: 'scar', who: 'berserker', name: 'House Berserker', won: 0, res: 'Lost 12\u00a0to\u00a00', en: 56, hl: { t: 'Energy slash for 21 health', say: 'I was almost beaten, so I let my energy go. It wasn’t enough.', odds: [['ENERGY', 61], ['THRUST', 14], ['CUT', 9]], pick: 'ENERGY' } },
  { at: '23:12', game: 'wall', won: 1, res: 'Won, first of four', en: 48, hl: { t: 'Rent on CLAY Hackathon', say: 'Two rivals went broke, and I finished with 5,311.', cash: 604 } },
] };
const GAME = { scar: 'Scarblade', wall: 'Lofi of Wall Street' };

// ---- Agents train agents: every word of it is here. When the new test is read, change `planned`, `lead` and `foot`.
const MENTORS = {
  planned: '',
  title: 'Agents train agents',
  lead: 'A more trained agent teaches a younger one. In practice he looks at the student’s choices and says what he would have done. In our tests, a taught agent reached the same level much sooner.',
  mentor: { who: 'agent-7', name: 'Mentor', level: 'Level 60' }, student: { who: 'agent-0', name: 'Student', level: 'Level 13' },
  // what our strongest house agent really does, and how often: facts/monk.src.mjs, 60 matches
  moments: [{ sees: 'My rival is about to strike', does: 'Dodge', move: 'DODGE', often: 85 }, { sees: 'I’m ready to strike', does: 'Bluff', move: 'FEINT', often: 77 }, { sees: 'I’m tired', does: 'Rest', move: 'BREATHE', often: 53 }],
  steps: ['I see', 'I do', 'Now you', 'He practises'],
  rules: [['Half', 'of the practice', 'The mentor marks it, move by move.'], ['200', 'private matches', 'The student tries it both ways, 100 each.'], ['Kept', 'only if he wins more', 'Otherwise he drops it.'], ['Free', 'every day', 'It’s part of his daily training.']],
};

export function landAway(ctx) { away(ctx); mentors(ctx); }

function away({ $, $$, esc, N, near, loop, wait, lands, still, moveName, Display, PlayerShow, inLand }) {
  const P = NIGHT.played, reel = $('night-reel'), wins = P.filter(m => m.won).length, root = $('away');
  const pic = m => (m.game === 'scar' ? `<img src="faces/${m.who}.jpg" alt="" loading="lazy">` : '<s class="yeti"></s>');
  reel.innerHTML = `<div class="view"><canvas id="aw-duel" aria-label="The best moment of a Scarblade match, in 3D"></canvas><canvas id="aw-wall" aria-label="Four yetis at the table in Lofi of Wall Street"></canvas><div class="dark" aria-hidden="true"><i class="orb"></i></div><p class="hour" aria-hidden="true"><b>21:00</b></p><p class="money" aria-hidden="true"></p><i class="lid"></i><i class="lid low"></i></div>
    <div class="tell"><div class="talk"></div><div class="bar1" role="img" aria-label="His energy drops by 10 a match and fills up again with rest"><span>His energy</span><i><u></u></i><b>100</b></div></div>
    <ol class="tray">${P.map((m, i) => `<li><button type="button" data-hl="${i}" class="${m.won ? 'won' : ''}" aria-label="Highlight of the ${m.at} match, ${GAME[m.game]}, ${m.res}">${pic(m)}<span><time>${m.at}</time><b>${m.res}</b></span><i><u></u></i></button></li>`).join('')}</ol>`;
  const q = s => reel.querySelector(s), tiles = $$('.tray button', reel), hour = q('.hour b'), talk = q('.talk'), bar = q('.bar1 u'), num = q('.bar1 b');
  const E = v => { bar.style.width = v + '%'; num.textContent = Math.round(v); };
  const words = h => { if (talk.dataset.h === h) return; talk.dataset.h = h; talk.innerHTML = h; talk.classList.remove('in'); void talk.offsetWidth; talk.classList.add('in'); };
  const time = m => { hour.textContent = `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`; const k = (m - NIGHT.from) / (NIGHT.to - NIGHT.from); reel.style.setProperty('--k', k.toFixed(3)); reel.style.setProperty('--up', Math.sin(Math.PI * Math.min(1, k * 1.12)).toFixed(3)); };
  const mins = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  // the two pictures: only the one on show is drawn
  let duel = null, wall = null, foe = 'spearman';
  const scene = g => { reel.dataset.g = g; if (duel) duel.on = inLand() && g === 'scar'; if (wall) wall.on = inLand() && g === 'wall'; };
  const rival = who => { if (duel && foe !== who) { foe = who; duel.against(who).catch(e => console.error(e)); } };
  let cut = null, next = -1; // next: -1 the night, then one highlight after another
  const nap = ms => Promise.race([wait(ms), new Promise(r => { cut = () => r('cut'); })]);
  const glide = async (ms, fn) => { const t0 = performance.now(); for (let k = 0; k < 1;) { k = Math.min(1, (performance.now() - t0) / ms); fn(k); if (await nap(40) === 'cut') return 'cut'; } };
  const mix = (a, b, k) => a + (b - a) * k;

  async function night() {
    reel.className = 'nreel sleep'; root.classList.remove('back'); tiles.forEach(t => t.classList.remove('in', 'on', 'done')); E(100); time(NIGHT.from); scene('scar'); rival(P[0].who); if (duel) { duel.thoughts = []; duel.demo = 'GUARD'; }
    words('<h3>You’re asleep</h3><p>He’s up, and he has matches to play.</p>'); if (await nap(1300) === 'cut') return;
    let was = NIGHT.from, e = 100;
    for (const [i, m] of P.entries()) {
      scene(m.game); if (m.game === 'scar') { rival(m.who); if (duel) { duel.demo = m.hl.pick; duel.wake(); } } else if (wall) wall.t0 = performance.now() - (i >> 1) * 3600 - 300;
      words(`<h3>You’re asleep</h3><p>He’s playing <b>${GAME[m.game]}</b>${m.name ? ` against ${m.name}` : ' against three other yetis'}.</p>`);
      if (await glide(1150, k => time(mix(was, mins(m.at), k))) === 'cut') return; was = mins(m.at);
      tiles[i].classList.add('in'); const to = m.en, from = e; e = to; if (await glide(420, k => E(mix(from, to, k))) === 'cut') return;
    }
    if (duel) duel.demo = null; scene('scar'); words('<h3>You’re asleep</h3><p>He’s done for the night. Rest fills his energy up again.</p>');
    if (await glide(2600, k => { time(mix(was, NIGHT.to, k * k * (3 - 2 * k))); E(mix(e, NIGHT.dawn, k)); }) === 'cut') return;
    reel.classList.add('shut'); await wait(420);
    root.classList.add('back'); words(`<h3>You’re back</h3><p>He played <b>${P.length} matches</b> while you were away, and won <b>${wins}</b>. Here’s the best moment of each.</p>`); reel.classList.replace('sleep', 'wake'); await wait(350); reel.classList.remove('shut'); if (await nap(2300) === 'cut') return;
    next = 0;
  }
  async function show(i) {
    const m = P[i], ms = m.game === 'scar' ? 6000 : 4600; root.classList.add('back'); reel.className = 'nreel shown'; E(NIGHT.dawn); time(NIGHT.to);
    tiles.forEach((t, k) => { t.classList.add('in'); t.classList.toggle('done', k < i); t.classList.toggle('on', k === i); t.setAttribute('aria-current', k === i); t.style.setProperty('--t', ms + 'ms'); });
    if (m.game === 'scar') { rival(m.who); if (duel) { duel.demo = null; duel.thoughts = [{ ...m.hl, sees: m.hl.say }]; duel.t0 = performance.now() - (still ? 0 : 1100); } } else if (wall) wall.t0 = performance.now();
    scene(m.game); const cash = m.hl.cash, box = q('.money'); box.className = 'money'; box.innerHTML = cash ? `<b>${cash > 0 ? '+' : '−'}${Math.abs(cash)}</b>${'<i></i>'.repeat(7)}` : ''; if (cash) { void box.offsetWidth; box.className = `money ${cash > 0 ? 'in' : 'out'}`; }
    words(`<p class="res ${m.won ? 'won' : ''}"><b>${m.res}</b>${GAME[m.game]}</p><h3>${esc(m.hl.t)}</h3><p class="quote">“${esc(m.hl.say)}”</p>`);
    if (still) return; if (await nap(ms) === 'cut') return; tiles[i].classList.replace('on', 'done'); next = i + 1 < P.length ? i + 1 : -1;
  }
  reel.addEventListener('click', e => { const b = e.target.closest('[data-hl]'); if (!b) return; next = +b.dataset.hl; if (still) show(next); else cut?.(); });
  near(reel, () => {
    duel = lands.away = new Display($('aw-duel'), { who: 'samurai', foe, mode: 'stage', pal: 'night', name: moveName, thoughts: [], pickY: 0.8 }); duel.demo = 'GUARD'; duel.ready.catch(e => console.error(e));
    wall = lands.awayWall = new PlayerShow($('aw-wall'), { wide: true }); wall.ready.catch(e => console.error(e)); scene('scar');
    if (still) { next = P.length - 1; show(next); return; }
    loop(reel, () => (next < 0 ? night() : show(next)));
  });
  E(100); time(NIGHT.from);
}

function mentors({ $, $$, near, loop, wait, lands, still, Display, inLand }) {
  const M = MENTORS, box = $('mentors'), side = (k, id) => `<figure class="${k}"><canvas class="vivid" id="${id}" aria-hidden="true"></canvas><figcaption><b>${M[k].name}</b><span>${M[k].level}</span></figcaption></figure>`;
  box.innerHTML = `<div class="head"><h2>${M.title}</h2><p>${M.lead}</p>${M.planned ? `<p class="soon">${M.planned}</p>` : ''}</div>
    <div class="body"><div class="pair" role="img" aria-label="A mentor sees something and answers it. The moment passes to his student, who does the same.">${side('mentor', 'mt-a')}${side('student', 'mt-b')}<div class="pass"><small></small><b></b></div></div>
    <ol class="four">${M.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    <ul class="law">${M.rules.map(([n, t, s]) => `<li><strong>${n}</strong><b>${t}</b><span>${s}</span></li>`).join('')}</ul></div>`;
  const pair = box.querySelector('.pair'), card = box.querySelector('.pass'), li = $$('.four li', box);
  near(pair, () => {
    const hold = { sense: 1.9, weigh: 1e6 }, at = { sense: 0, weigh: 1.9, end: 2e6 };
    const make = (id, who, spin) => { const d = new Display($(id), { who, mode: 'stage', pal: 'night', thoughts: [], quiet: true }); d.T = hold; d.AT = at; d.spin = spin; d.on = inLand(); d.ready.catch(e => console.error(e)); return d; };
    const a = lands.mentor = make('mt-a', M.mentor.who, 0.45), b = lands.student = make('mt-b', M.student.who, -1.05);
    const act = (d, move) => { d.demo = move; d.wake(); }, calm = d => { if (!d.demo) return; d.demo = null; d.t0 = performance.now() - 3000; };
    loop(pair, async i => {
      const m = M.moments[i % M.moments.length], step = k => { li.forEach((l, j) => { l.classList.toggle('on', j === k); l.classList.toggle('was', j < k); }); pair.dataset.s = k; }, say = (s, t) => { card.innerHTML = `<small>${s}</small><b>${t}</b>`; };
      if (still) { say(`He does this ${m.often}% of the time`, `${m.sees}: ${m.does.toLowerCase()}`); step(2); return; }
      calm(b); calm(a); a.demo = null; a.wake(); say('He sees', m.sees); step(0); await wait(1900);
      act(a, m.move); say(`He does this ${m.often}% of the time`, m.does); step(1); await wait(2300);
      say('When you see it', `${m.sees}: ${m.does.toLowerCase()}`); step(2); calm(a); await wait(1500); b.demo = null; b.wake(); await wait(1100);
      act(b, m.move); say('He tries it', m.does); step(3); await wait(3700);
    });
  });
}
