// Where something has to be waited for, nobody looks at a loading sign: his fighter comes out of the shrine and warms up in the ring, or the four yetis come out
// of the exchange and take their places. When the rival is known he steps up, and the match opens from there. Two films a phone plays without 3D, so the
// fight itself is made ready behind them.
import { calm } from './world.js';
const LOOP = { wall: 4.65 }, AGAIN = 3.7; // after this second a film goes round: they are out by then
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const films = new Map();
/** His film, fetched before it's wanted. */
export function ready(who) {
  let v = films.get(who); if (v) return v; for (const [k, x] of films) if (k !== on?.who) { x.removeAttribute('src'); x.load(); films.delete(k); }
  v = document.createElement('video'); Object.assign(v, { muted: true, defaultMuted: true, playsInline: true, preload: 'auto', disablePictureInPicture: true, poster: `films/out-${who}.webp`, src: `films/out-${who}.mp4` }); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
  v.addEventListener('ended', () => { v.currentTime = LOOP[who] ?? AGAIN; v.play().catch(() => {}); }); films.set(who, v); return v;
}
let on = null, box = null, n = 0; const wait = ms => new Promise(r => setTimeout(r, ms));
const saying = lines => { clearInterval(on.tick); let i = 0; const p = box.querySelector('.say'), put = () => { p.textContent = lines[i++ % lines.length] ?? ''; if (!calm()) p.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); }; put(); if (lines.length > 1) on.tick = setInterval(put, 3400); };
export const walk = {
  get on() { return !!on; },
  /** who: the film. name, lines: whose walk it is, and what there is to say about him. sign: what the network is doing. leave: he may go back to the page while it goes on. */
  open({ who, name, lines = [], sign = '', leave = null }) {
    if (!box) { box = document.createElement('div'); box.id = 'walk'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); document.body.append(box); }
    clearInterval(on?.tick); const v = ready(who), game = who === 'wall' ? 'wall' : 'scar'; on = { who, at: performance.now(), id: ++n, tick: 0 };
    box.className = game; box.hidden = false; box.setAttribute('aria-label', `${name} comes out`); box.getAnimations().forEach(a => a.cancel());
    box.innerHTML = `<div class="film"></div><div class="foe"></div><button type="button" class="backb" aria-label="Back" ${leave ? '' : 'hidden'}><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><div class="call"><h2>${esc(name)}</h2><p class="say"></p><p class="sign" role="status"></p><button type="button" class="btn line" data-off hidden>Cancel</button></div>`;
    box.querySelector('.film').append(v); box.querySelector('.backb').onclick = () => { this.shut(0); leave?.(); }; on.leave = leave; this.sign(sign); saying(lines); document.body.classList.add('walking');
    try { v.currentTime = 0; } catch {} if (!calm()) v.play().catch(() => {});
  },
  sign(t) { if (on) box.querySelector('.sign').textContent = t; },
  /** He may still call it off: the same button as in the note on the page. */
  off(may, busy = false) { const b = on && box.querySelector('[data-off]'); if (b) { b.hidden = !may; b.disabled = busy; } },
  /** The rival is known: he comes in from the other side. */
  rival({ name, pic = '', line = '' }) {
    if (!on) return; this.off(false); on.leave = null; on.vs = performance.now(); box.classList.add('vs'); box.querySelector('.foe').innerHTML = `${pic ? `<img src="${pic}" alt="">` : ''}<h2>${esc(name)}</h2>`; this.sign(''); saying(line ? [line] : ['']);
  },
  /** Resolves when he has been seen for a moment, so that nothing flashes past. */
  seen(ms) { return wait(on ? Math.max(0, ms - (performance.now() - (on.vs ?? on.at))) : 0); },
  back() { const f = on?.leave; if (!f) return false; this.shut(0); f(); },
  shut(ms = 280) {
    if (!on) return; const id = on.id, v = films.get(on.who); clearInterval(on.tick); on = null; document.body.classList.remove('walking');
    const end = () => { if (n !== id || on) return; box.hidden = true; box.textContent = ''; v?.pause(); }; if (!ms || calm()) return end(); const a = box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: 'forwards' }); a.onfinish = end; setTimeout(end, ms + 200);
  },
};
