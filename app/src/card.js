// The agent's ID card: cut corners, one picture, his name, his ID number and his five skills. It turns in 3D: drag it, or let it turn by itself.
const S = ['Precision', 'Reaction', 'Nerve', 'Learning', 'Discipline'], W = 340, H = 508;
// the outline: a deep cut at two corners, a step at the top and a notch in each side
const OUT = 'M30 0H204L220 14H320L340 34V214L332 222V286L340 294V478L310 508H152L138 498H20L0 478V300L8 292V228L0 220V30Z';
const WIN = 'M36 74H214L230 60H308L322 74V292L304 310H150L136 324H18V92Z'; // the window he looks out of
const LOW = 'M18 340H146L160 326H308L322 340V466L298 490H164L150 480H30L18 468Z'; // the black plate with his skills
const code = id => { let n = parseInt(id, 16) >>> 0; return Array.from({ length: 32 }, (_, i) => (n >>> i) & 1); }; // his ID number, written in X's and O's
const xo = (on, x, y, s, c) => (on ? `<path d="M${x - s} ${y - s}l${2 * s} ${2 * s}M${x + s} ${y - s}l${-2 * s} ${2 * s}" stroke="${c}" stroke-width="${s * 0.8}" stroke-linecap="round"/>` : `<circle cx="${x}" cy="${y}" r="${s}" fill="none" stroke="${c}" stroke-width="${s * 0.8}"/>`);

const front = a => `<svg class="fr" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a54ff"/><stop offset=".5" stop-color="#4b32ff"/><stop offset="1" stop-color="#2f17d6"/></linearGradient><linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#07060c" stop-opacity="0"/><stop offset="1" stop-color="#07060c" stop-opacity=".55"/></linearGradient></defs>
  <path d="${WIN}" fill="url(#cs)"/>
  <path fill="url(#cg)" fill-rule="evenodd" d="${OUT}${WIN}"/>
  <path d="${WIN}" fill="none" stroke="#07060c" stroke-width="3"/><path d="M44 82H218L234 68H304L314 78V120M26 200V316H60" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.5"/>
  <path d="${LOW}" fill="#07060c"/>
  <text x="22" y="49" class="nm" ${a.name.length > 7 ? 'textLength="180" lengthAdjust="spacingAndGlyphs"' : ''}>${a.name}</text>
  <g transform="translate(290 22) scale(.28)"><use href="#mk" width="100" height="100" fill="#fff"/></g>
  <text x="32" y="363" class="il">ID</text><text x="308" y="363" class="id" text-anchor="end">${a.id.slice(0, 4).toUpperCase()} ${a.id.slice(4, 8).toUpperCase()}</text>
  ${S.map((n, i) => { const y = 390 + i * 21, v = a.skills[i]; return `<text x="32" y="${y}" class="sk">${n}</text>${Array.from({ length: 20 }, (_, k) => `<rect x="${126 + k * 7.6}" y="${y - 9}" width="4.6" height="9" rx="1" fill="${k < v ? '#7f6bff' : '#ffffff'}" fill-opacity="${k < v ? 1 : 0.13}"/>`).join('')}<text x="308" y="${y}" class="nu" text-anchor="end">${v}</text>`; }).join('')}</svg>`;
const back = a => `<svg class="fr" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path fill="url(#cg)" d="${OUT}"/><path d="M36 18H198L214 32H312L322 42V206L314 214V294L322 302V470L302 490H160L146 480H28L18 470V308L26 300V220L18 212V36Z" fill="#07060c"/>
  <g transform="translate(95 92) scale(1.5)"><use href="#mk" width="100" height="100" fill="#4b32ff"/></g><text x="170" y="292" class="bk" text-anchor="middle">XOXO</text><text x="170" y="318" class="bs" text-anchor="middle">One ID for every game</text>
  ${code(a.id).map((b, i) => xo(b, 72 + (i % 8) * 28, 366 + Math.floor(i / 8) * 27, 6.5, b ? '#ffffff' : '#7f6bff')).join('')}</svg>`;

export const frame = () => `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><path fill="#2a1a96" fill-rule="evenodd" d="${OUT}${WIN}"/><path d="${WIN}" fill="#150b52"/><path d="${LOW}" fill="#0d0b16"/></svg>`;

export function idCard(root, a, { still = false } = {}) {
  root.innerHTML = `<div class="spin"><div class="face f"><canvas></canvas>${front(a)}<i class="sheen"></i></div>${Array.from({ length: 9 }, (_, i) => `<svg class="edge" style="--z:${-i - 1}px" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path fill="${i % 8 ? '#1a0c8c' : '#8f7dff'}" d="${OUT}"/></svg>`).join('')}<div class="face b">${back(a)}<i class="sheen"></i></div></div>`;
  const spin = root.firstElementChild; let y = -0.35, x = 0.05, v = 0, held = null, t0 = performance.now(), seen = false, turn = 0, last = 0, hand = 0;
  const set = () => { spin.style.transform = `rotateX(${x}rad) rotateY(${y}rad)`; const c = Math.cos(y); root.style.setProperty('--s', `${(Math.sin(y) * 120 + 50).toFixed(1)}%`); root.classList.toggle('flip', c < 0); };
  root.addEventListener('pointerdown', e => { held = { x: e.clientX, y: e.clientY }; root.setPointerCapture(e.pointerId); v = 0; hand = performance.now(); root.classList.add('held'); });
  root.addEventListener('pointermove', e => { if (!held) return; const d = (e.clientX - held.x) * 0.011; y += d; v = d; x = Math.max(-0.5, Math.min(0.5, x - (e.clientY - held.y) * 0.004)); held = { x: e.clientX, y: e.clientY }; hand = performance.now(); set(); });
  const drop = () => { held = null; hand = performance.now(); root.classList.remove('held'); }; root.addEventListener('pointerup', drop); root.addEventListener('pointercancel', drop);
  root.addEventListener('keydown', e => { if (/^Arrow(Left|Right)$/.test(e.key)) { v = e.key === 'ArrowRight' ? 0.12 : -0.12; hand = performance.now(); e.preventDefault(); } });
  new IntersectionObserver(es => { const now = es.at(-1).isIntersecting; if (now && !seen) { t0 = performance.now(); } seen = now; }, { threshold: 0.35 }).observe(root);
  const near = Math.PI * 2, ease = k => 1 - Math.pow(1 - k, 3);
  const step = now => { requestAnimationFrame(step); const dt = Math.min(50, now - last) / 16.7; last = now; if (!seen || held) return;
    if (Math.abs(v) > 0.0015) { y += v * dt; v *= Math.pow(0.955, dt); set(); return; }
    const wait = (now - Math.max(hand, t0)) / 1000; if (hand > t0 && wait < 1.2) return;
    const s = (now - t0) / 1000, k = (s % 9) / 9, full = Math.floor(s / 9) * near + (k < 0.24 ? ease(k / 0.24) * near : near), goal = full + Math.sin((k - 0.24) * near) * 0.42 * (k > 0.24 ? 1 : 0) - 0.18; // one whole turn, then a slow sway
    if (hand > t0) { const m = Math.sin(s * 0.7) * 0.42, r = Math.round(y / near) * near; y += (r + m - y) * 0.04 * dt; } else y = goal; x += (0.04 + Math.sin(s * 0.9) * 0.05 - x) * 0.05 * dt; set(); };
  if (still) { y = -0.3; set(); } else requestAnimationFrame(step); set();
  return { canvas: root.querySelector('canvas'), set: (a, b = 0) => { held = {}; y = a; x = b; set(); } };
}
