// THE REPLAY PLAYER. Give it a saved match and it shows the best moments first, with the whole match one tap away.
// It knows no game. Each game brings an adapter (see HIGHLIGHTS.md): a saved match goes in, a scene comes out.
//
//   const p = new Replay(box, { games: { 'Scarblade': { files, get: () => import('./scarblade.js') } }, onclose })
//   await p.open(record)                      the highlight          await p.open(record, { full: true })   the whole match
//   p.close()                                 lets go of the match, keeps the models for the next one
import { cutReel } from './highlights.js';
import CSS from './replay.css';

const el = (tag, cls, up, text) => { const e = document.createElement(tag); e.className = cls; if (text !== undefined) e.textContent = text; up?.append(e); return e; };
const button = (cls, up, label, f) => { const b = el('button', 'hl-b ' + cls, up, label); b.type = 'button'; b.onclick = f; return b; };
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const ICON = { play: 'M8 5v14l11-7z', pause: 'M7 5h4v14H7zM13 5h4v14h-4z', again: 'M12 5V1L6 6.5 12 12V8a5 5 0 1 1-5 5H4a8 8 0 1 0 8-8z', on: 'M4 9v6h4l5 5V4L8 9zM15.5 8.5a5 5 0 0 1 0 7M18 6a9 9 0 0 1 0 12', off: 'M4 9v6h4l5 5V4L8 9zM16 9l6 6M22 9l-6 6', x: 'M5 5l14 14M19 5L5 19' };
const icon = (b, name, label) => { if (b.dataset.i === name) return; b.dataset.i = name; b.setAttribute('aria-label', label); b.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICON[name]}"/></svg>`; };
const plain = s => String(s ?? '').split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');

export class Replay {
  constructor(box, { games, onclose = null, onchange = null, most = 3, total = 26, share = true } = {}) {
    if (!document.getElementById('hl-css')) { const s = el('style', '', document.head, CSS); s.id = 'hl-css'; }
    Object.assign(this, { box, games, onclose, onchange, cut: { most, total }, sets: new Map(), soft: 1, slow: 0, id: 0, speed: 1, loud: false }); box.classList.add('hl');
    this.sceneBox = el('div', 'hl-scene', box); this.wipe = el('div', 'hl-wipe', box);
    const top = this.top = el('div', 'hl-top', box); this.segs = el('div', 'hl-segs', top); const row = el('div', 'hl-row', top); this.title = el('b', 'hl-title', row); this.title.setAttribute('aria-live', 'polite');
    this.sound = button('hl-ic', row, '', () => this.setSound(!this.loud)); if (onclose) icon(button('hl-ic', row, '', () => { this.close(); onclose(); }), 'x', 'Close');
    const bot = this.bot = el('div', 'hl-bot', box); this.go = button('hl-ic hl-play', bot, '', () => this.toggle());
    this.line = el('input', 'hl-line', bot); Object.assign(this.line, { type: 'range', min: 0, max: 1000, value: 0 }); this.line.setAttribute('aria-label', 'Place in the match'); this.line.oninput = () => { this.jump(this.line.value / 1000 * this.scene.length); };
    this.marks = el('div', 'hl-marks', bot); this.time = el('span', 'hl-time', bot); this.fast = button('hl-speed', bot, '1x', () => { this.speed = this.speed === 1 ? 2 : this.speed === 2 ? 4 : 1; this.fast.textContent = this.speed + 'x'; });
    this.swap = button('hl-main', bot, '', () => this.show(!this.full));
    this.share = button('hl-clip', bot, 'Make clip', () => this.clip()); this.share.hidden = !share || !globalThis.MediaRecorder;
    this.card = el('div', 'hl-card', box); this.cardWho = el('span', '', this.card); this.cardWin = el('b', '', this.card); this.cardGame = el('i', '', this.card);
    this.wait = el('div', 'hl-wait', box, 'Opening the match'); this.loop = this.loop.bind(this); this.setSound(false); box.dataset.state = 'empty';
  }
  /** 'Scarblade@1.2.0' and 'scarblade' are the same game. */
  nameOf(record) { return Object.keys(this.games).find(k => plain(k) === plain(record.game)) ?? String(record.game); }
  /** Which adapter plays this match, loaded once. */
  async adapter(name) { const g = this.games[name]; if (!g) throw new Error('No replay for this game: ' + name); g.mod ??= Promise.resolve(g.get()).then(async m => { await m.load({ files: g.files }); return m; }); g.mod.catch(() => { g.mod = null; }); return g.mod; }
  // every game has a canvas of its own, kept for the next match, because each sets up its light in its own way
  place(name) { let p = this.sets.get(name); if (!p) { const b = el('div', 'hl-set', this.sceneBox), canvas = el('canvas', 'hl-canvas', b), root = el('div', 'hl-words', b); p = { b, canvas, root }; this.sets.set(name, p); } for (const q of this.sets.values()) q.b.hidden = q !== p; return p; }
  async open(record, { full = false, play = true } = {}) {
    this.close(); const id = ++this.id; this.box.dataset.state = 'wait'; this.wait.textContent = 'Opening the match';
    try { const name = this.nameOf(record), m = await this.adapter(name), p = this.place(name), files = this.games[name].files; const s = await m.scene(record, { root: p.root, canvas: p.canvas, files, small: this.box.clientWidth < 700 }); if (id !== this.id) return s.free(); this.scene = s; }
    catch (e) { if (id === this.id) { this.box.dataset.state = 'fail'; this.wait.textContent = 'This match could not be opened. Try again.'; } throw e; }
    this.record = record; this.clips = cutReel(this.scene.moments, { length: this.scene.length, ...this.cut });
    this.cardWho.textContent = this.scene.names.length > 2 ? this.scene.names.slice(0, -1).join(', ') + ' and ' + this.scene.names.at(-1) : this.scene.names.join(' against '); this.cardWin.textContent = this.scene.result; this.cardGame.textContent = this.nameOf(record);
    this.segs.replaceChildren(...this.clips.map(c => { const s = el('i', ''); s.style.flexGrow = c.to - c.from; el('u', '', s); return s; }));
    this.marks.replaceChildren(...this.clips.map(c => { const m = el('button', 'hl-mark'); m.type = 'button'; m.style.left = 100 * c.at / this.scene.length + '%'; m.setAttribute('aria-label', c.title); m.onclick = () => this.jump(Math.max(0, c.from)); return m; }));
    this.box.dataset.state = 'on'; this.show(full, play); if (this.loud) this.scene.wake(); if (!this.running) { this.running = true; requestAnimationFrame(this.loop); } return this;
  }
  /** Highlight (false) or whole match (true). The whole match starts at its beginning, with a mark at each best moment. */
  show(full, play = true) { this.full = full; this.box.dataset.mode = full ? 'full' : 'reel'; this.over = false; this.playing = play; this.speed = 1; this.fast.textContent = '1x'; this.k = 0; this.S = full ? 0 : this.clips[0].from; this.fresh = 1; this.swap.textContent = full ? 'Highlight' : 'Full match'; this.titles(); this.onchange?.(this); }
  titles() { const T = this.title; T.textContent = this.full ? 'Full match' : this.clips[this.k].title; T.style.fontSize = ''; const w = T.clientWidth, x = T.scrollWidth; if (x > w) T.style.fontSize = Math.max(13, parseFloat(getComputedStyle(T).fontSize) * w / x * .985) + 'px'; if (!this.full) { this.title.style.setProperty('--c', this.scene.colours[this.clips[this.k].side] ?? '#fff'); this.title.classList.remove('in'); void this.title.offsetWidth; this.title.classList.add('in'); } }
  toggle() { if (this.over) return this.full ? (this.jump(0), this.playing = true) : this.show(false); this.playing = !this.playing; }
  jump(S) { this.S = S; this.over = false; this.fresh = 1; this.still = 1; }
  setSound(on) { this.loud = on; icon(this.sound, on ? 'on' : 'off', on ? 'Turn the sound off' : 'Turn the sound on'); if (this.scene) on ? this.scene.wake() : this.scene.sleep(); }
  /**
   * The highlight as an upright video, 720 x 1280, made while it plays once. Returns a File. onpart(0..1) tells how far it is.
   * The picture is the match itself; title, names and score are painted on it, because a video can't hold the page's own words.
   */
  async save({ onpart = null, w = 720, h = 1280, fps = 30 } = {}) {
    const type = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => globalThis.MediaRecorder?.isTypeSupported(t)); if (!type) throw new Error('This browser can\'t make a video.');
    const s = this.scene, id = this.id, loud = this.loud, back = [this.k, this.S, this.playing, this.over, this.full]; this.busy = true; this.box.classList.add('saving'); s.wake();
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), out = c.captureStream(fps); await 0; const a = s.stream?.(); if (a) for (const t of a.getAudioTracks()) out.addTrack(t);
    const rec = new MediaRecorder(out, { mimeType: type, videoBitsPerSecond: 7e6 }), parts = []; rec.ondataavailable = e => e.data.size && parts.push(e.data); const ended = new Promise(ok => { rec.onstop = ok; }), all = this.clips.reduce((n, q) => n + (q.to - q.from) / (q.rate ?? 1), 0) + 2; rec.start(500);
    try {
      let k = 0, S = this.clips[0].from, done = 0, card = 0, last = performance.now(), inClip = 0;
      while (card < 2 && id === this.id) { await new Promise(requestAnimationFrame); const now = performance.now(), dt = Math.min(.1, (now - last) / 1000), q = this.clips[k]; last = now; done += dt; inClip += dt; if (card) card += dt; else { const to = Math.min(q.to, S + dt * (q.rate ?? 1)); s.tick(S, to); S = to; if (S >= q.to) { if (k < this.clips.length - 1) { S = this.clips[++k].from; inClip = 0; } else card = 1e-6; } }
        s.draw(S, w / 2, h / 2, 2); this.poster(x, w, h, S, this.clips[k], inClip, card); onpart?.(Math.min(1, done / all)); }
    } finally { rec.stop(); await ended; for (const t of out.getTracks()) t.stop(); this.busy = false; this.box.classList.remove('saving'); if (!loud) s.sleep(); [this.k, this.S, this.playing, this.over, this.full] = back; this.still = 1; }
    if (id !== this.id) return null; const ext = type.startsWith('video/mp4') ? 'mp4' : 'webm'; return new File(parts, s.result.replace(/[^\w]+/g, '-').toLowerCase() + '.' + ext, { type: type.split(';')[0] });
  }
  poster(x, w, h, S, clip, t, card) {
    const P = 'XOPlay,system-ui,sans-serif', T = 'XOText,system-ui,sans-serif', s = this.scene, fit = (str, font, size, room) => { x.font = font(size); const n = x.measureText(str).width; if (n > room) x.font = font(size * room / n); }; x.drawImage(this.place(this.nameOf(this.record)).canvas, 0, 0, w, h);
    let g = x.createLinearGradient(0, 0, 0, 230); g.addColorStop(0, '#060a3ae8'); g.addColorStop(1, '#060a3a00'); x.fillStyle = g; x.fillRect(0, 0, w, 230); g = x.createLinearGradient(0, h - 250, 0, h); g.addColorStop(0, '#060a3a00'); g.addColorStop(.6, '#060a3ad8'); x.fillStyle = g; x.fillRect(0, h - 250, w, 250);
    x.textBaseline = 'middle'; x.textAlign = 'left'; x.fillStyle = '#fff'; const slide = Math.min(1, t / .3); x.globalAlpha = slide; fit(clip.title, z => `italic 900 ${z}px ${P}`, 54, w - 64); x.fillText(clip.title, 32 - 40 * (1 - slide) ** 2, 78); x.globalAlpha = 1;
    const L = s.score?.(S) ?? s.names.map((name, i) => ({ name, colour: s.colours[i], part: 1, text: '' })), n = L.length, cw = (w - 64 - (n - 1) * 14) / n; L.forEach((q, i) => { const X = 32 + i * (cw + 14), Y = h - 128; x.fillStyle = '#ffffff33'; x.fillRect(X, Y, cw, 12); x.fillStyle = q.colour; x.fillRect(X, Y, cw * q.part, 12); x.fillStyle = '#fff'; fit(q.name, z => `700 ${z}px ${T}`, n > 2 ? 26 : 32, n > 2 ? cw : cw - 90); x.fillText(q.name, X, Y + 40); x.font = `900 ${n > 2 ? 32 : 34}px ${P}`; if (n > 2) x.fillText(q.text, X, Y + 78); else { x.textAlign = 'right'; x.fillText(q.text, X + cw, Y + 40); x.textAlign = 'left'; } });
    if (card) { x.globalAlpha = Math.min(1, card / .35); x.fillStyle = '#060a3af0'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.fillStyle = '#dfe6ff'; fit(this.cardWho.textContent, z => `600 ${z}px ${T}`, 34, w - 80); x.fillText(this.cardWho.textContent, w / 2, h * .42); x.fillStyle = '#fff'; fit(s.result, z => `italic 900 ${z}px ${P}`, 104, w - 70); x.fillText(s.result, w / 2, h * .49); x.fillStyle = '#ffd60a'; x.font = `800 34px ${P}`; x.fillText(this.cardGame.textContent, w / 2, h * .56); x.fillStyle = '#fff'; x.font = `900 44px ${P}`; x.fillText('XOXO', w / 2, h * .92); x.globalAlpha = 1; x.textAlign = 'left'; }
  }
  /** The button: makes the clip, then offers it to the phone's own share sheet, or saves it where there is none. */
  async clip() {
    if (this.file) return this.hand(); if (this.busy) return; const b = this.share; this.playing = false; b.disabled = true;
    try { this.file = await this.save({ onpart: v => { b.textContent = Math.round(v * 100) + '%'; } }); if (this.file) { b.textContent = navigator.canShare?.({ files: [this.file] }) ? 'Share clip' : 'Save clip'; } } catch (e) { b.textContent = 'No clip here'; console.error(e); } b.disabled = false;
  }
  hand() { const f = this.file; if (navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(() => {}); const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); }
  close() { this.file = null; if (this.share) { this.share.textContent = 'Make clip'; this.share.disabled = false; } this.id++; this.scene?.sleep(); this.scene?.free(); this.scene = null; this.running = false; this.box.dataset.state = 'empty'; }
  /** One exact picture. Films and tests use this and nothing else. */
  picture(S, scale = 1) { const w = this.box.clientWidth, h = this.box.clientHeight; this.scene.draw(S, w, h, scale); this.scene.words(S, w, h, !this.full); }
  loop(t) {
    if (!this.scene) return; requestAnimationFrame(this.loop); const gap = t - (this.before ?? t); this.before = t; if (this.busy || document.hidden || !this.box.clientWidth) return;
    if (gap < 400) { if (gap > 40) this.slow++; else this.slow = Math.max(0, this.slow - .5); if (this.slow > 14 && this.soft > .5) { this.soft *= .82; this.slow = 0; } } // a slow phone gets a softer picture, not a jerky one
    const dt = this.playing && !this.over && !this.fresh ? Math.min(gap, 100) / 1000 : 0; this.fresh = 0; this.step(dt); if (!dt && this.drawn === this.S && !this.still && this.size === this.box.clientWidth + 'x' + this.box.clientHeight) return this.paint();
    this.size = this.box.clientWidth + 'x' + this.box.clientHeight; this.still = 0; this.drawn = this.S; this.picture(this.S, Math.min(devicePixelRatio || 1, 2) * this.soft); this.paint();
  }
  step(dt) {
    if (!dt) return; const c = this.full ? null : this.clips[this.k], from = this.S, rate = this.full ? this.speed : c.rate ?? 1, end = this.full ? this.scene.length : c.to; this.S = Math.min(end, from + dt * rate); if (this.loud) this.scene.tick(from, this.S);
    if (this.S >= end) { if (!this.full && this.k < this.clips.length - 1) { this.k++; this.S = this.clips[this.k].from; this.titles(); this.cutAt = performance.now(); } else { this.over = true; this.playing = false; this.onchange?.(this); } }
  }
  paint() {
    const L = this.scene.length; icon(this.go, this.over ? 'again' : this.playing ? 'pause' : 'play', this.over ? 'Play again' : this.playing ? 'Pause' : 'Play'); this.box.classList.toggle('over', this.over && !this.full);
    if (this.full) { if (document.activeElement !== this.line || this.playing) this.line.value = 1000 * this.S / L; this.line.style.setProperty('--at', 100 * this.S / L + '%'); const w = clock(this.S) + ' / ' + clock(L); if (this.time.textContent !== w) this.time.textContent = w; }
    else [...this.segs.children].forEach((s, i) => { const c = this.clips[i]; s.firstChild.style.transform = `scaleX(${i < this.k || this.over ? 1 : i > this.k ? 0 : (this.S - c.from) / (c.to - c.from)})`; });
    const x = this.cutAt ? (performance.now() - this.cutAt) / 320 : 1; this.wipe.style.opacity = x < 1 ? 1 : 0; if (x < 1) this.wipe.style.transform = `translateX(${-20 + 140 * x}%) skewX(-14deg)`;
  }
}
