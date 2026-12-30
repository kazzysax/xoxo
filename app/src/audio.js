// What a player hears: real recordings, cut and mixed for a phone. One file of effects for each game, a loop of music for the board game, and only the quiet air of the place for the duel, fetched when the game opens and played through Web Audio.
// Nothing plays before the first tap. Turning the sound off is kept for the next visit. pack/sound/SOURCES.md says where every recording comes from.
import MAP from './sound-map.json';
const FILES = { scar: ['sound/scarblade.mp3', 'sound/scarblade-air.mp3'], wall: ['sound/lofi.mp3', 'sound/lofi-music.mp3'] }, KEY = 'xoxo-sound', MOST = 18;
// how often one sound may start again, in seconds, and how many of it at once
const GAP = { hit: 0.05, clash: 0.05, step: 0.07, cloth: 0.12, combo: 0.4, shift: 0.3, ready: 0.12, tap: 0.05 }, SAME = 4;
const kept = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

class Sound {
  constructor() { this.muted = kept() === 'off'; this.packs = {}; this.songs = {}; this.live = new Set(); this.last = {}; this.turn = {}; this.song = null; this.want = null; this.heard = new Set(); }
  /** Called from a tap. The first one opens the sound; later ones wake it up again. */
  wake() {
    if (!this.x) {
      const C = globalThis.AudioContext ?? globalThis.webkitAudioContext; if (!C) return; const x = (this.x = new C({ latencyHint: 'interactive' })), g = v => { const n = x.createGain(); n.gain.value = v; return n; };
      this.out = g(this.muted ? 0 : 1); this.bus = g(0.9); this.fx = g(1); this.tune = g(0.5); this.dip = g(1);
      const c = x.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 5; c.attack.value = 0.003; c.release.value = 0.16; c.knee.value = 8;
      this.fx.connect(this.bus); this.tune.connect(this.dip).connect(this.bus); this.bus.connect(c).connect(this.out).connect(x.destination); this.mix = c;
    }
    if (this.x.state !== 'running' && !document.hidden) this.x.resume().catch(() => {});
    if (this.want) this.music(this.want);
  }
  get running() { return this.x?.state === 'running'; }
  setMuted(m) { this.muted = m; try { m ? localStorage.setItem(KEY, 'off') : localStorage.removeItem(KEY); } catch {} if (this.x) { this.out.gain.setTargetAtTime(m ? 0 : 1, this.x.currentTime, 0.03); } if (!m) this.wake(); this.heard.forEach(f => f(m)); }
  /** f(muted) runs now and on every change. Returns a way to stop. */
  onMute(f) { this.heard.add(f); f(this.muted); return () => this.heard.delete(f); }
  async decode(file) { const b = await (await fetch(new URL(file, document.baseURI))).arrayBuffer(); this.wake(); return new Promise((ok, no) => this.x.decodeAudioData(b, ok, no)); }
  /** The files of one game. Effects first, then its music. A file that doesn't come leaves the game silent, never stuck. */
  load(game) { return (this.packs[game] ??= this.decode(FILES[game][0]).then(b => (this.packs[game].b = b)).catch(e => { delete this.packs[game]; console.error(e); })); }
  loadSong(game) { return (this.songs[game] ??= this.decode(FILES[game][1]).then(b => (this.songs[game].b = b)).catch(e => { delete this.songs[game]; console.error(e); })); }
  /** One sound. at: seconds from now. rate: its pitch. Each time another take of it, never the same one twice running, at a pitch a little apart. */
  play(game, name, { vol = 1, at = 0, rate = 1, pan = 0, vary = 0.045, most = null } = {}) {
    const b = this.packs[game]?.b, takes = MAP[game].clips[name]; if (!b || !takes || !this.running || this.muted) return;
    const now = this.x.currentTime, t = now + Math.max(0, at), id = game + name; if (Math.abs(t - (this.last[id] ?? -9)) < (GAP[name] ?? 0.02)) return; this.last[id] = t;
    const same = [...this.live].filter(v => v.id === id); if (same.length >= SAME) this.end(same[0]); if (this.live.size >= MOST) this.end([...this.live].sort((a, c) => a.vol - c.vol || a.t - c.t)[0]);
    let k = Math.floor(Math.random() * takes.length); if (takes.length > 1 && k === this.turn[id]) k = (k + 1) % takes.length; this.turn[id] = k;
    const [from, len] = takes[k], s = this.x.createBufferSource(), g = this.x.createGain(); s.buffer = b; s.playbackRate.value = rate * (1 + (Math.random() * 2 - 1) * vary); g.gain.value = vol * (0.92 + Math.random() * 0.16);
    let to = g; if (pan && this.x.createStereoPanner) { to = this.x.createStereoPanner(); to.pan.value = Math.max(-0.7, Math.min(0.7, pan)); g.connect(to); } s.connect(g); to.connect(this.fx);
    const v = { id, s, g, to, vol, t }; this.live.add(v); s.onended = () => { this.live.delete(v); to.disconnect(); }; s.start(t, Math.max(0, from - 0.004), Math.min(len, most ?? 9) + 0.012); return v;
  }
  end(v) { if (!v) return; this.live.delete(v); const t = this.x.currentTime; v.g.gain.setTargetAtTime(0, t, 0.012); try { v.s.stop(t + 0.07); } catch {} }
  /** The music steps back for a big blow and comes up again. */
  duck(to = 0.45, hold = 0.12, up = 0.35) { if (!this.x) return; const p = this.dip.gain, t = this.x.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(to, t, 0.015); p.setTargetAtTime(1, t + hold, up); }
  /** The loop of a game, or null for none. It comes in when its file is there, and one fades into the other. */
  music(game, vol = 1) {
    this.want = game; if (!game) return this.fade(); if (!this.x || this.song?.game === game) return; const b = this.songs[game]?.b;
    if (!b) return void this.loadSong(game).then(() => { if (this.want === game && this.songs[game]?.b) this.music(game, vol); });
    this.fade(); const x = this.x, s = x.createBufferSource(), g = x.createGain(), [from, to] = MAP[game].loop; s.buffer = b; s.loop = true; s.loopStart = from; s.loopEnd = to; g.gain.value = 0; g.gain.setTargetAtTime(vol, x.currentTime, 0.25); s.connect(g).connect(this.tune); s.start(0, from); this.song = { game, s, g };
  }
  fade(d = 0.35) { const m = this.song; if (!m) return; this.song = null; const t = this.x.currentTime; m.g.gain.cancelScheduledValues(t); m.g.gain.setTargetAtTime(0, t, d / 3); m.s.stop(t + d * 2); }
  /** How loud the music is under the rest: lower under a result than in the fight. */
  level(v, d = 0.4) { if (this.x) this.tune.gain.setTargetAtTime(0.5 * v, this.x.currentTime, d); }
  /** Leaving a game: its music and whatever still rings. */
  hush() { this.music(null); if (this.x) { for (const v of [...this.live]) this.end(v); this.level(1, 0.05); } }
}
export const sound = (globalThis.xoxoSound ??= new Sound());
if (!sound.ready) { sound.ready = true; for (const e of ['pointerup', 'keydown', 'touchend']) addEventListener(e, () => { if (sound.x || sound.want) sound.wake(); }, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (!sound.x) return; if (document.hidden) sound.x.suspend().catch(() => {}); else sound.x.resume().catch(() => {}); }); }

// ---- Scarblade: what each moment of a duel sounds like ----
const side = w => (w === 0 ? -0.16 : w === 1 ? 0.16 : 0);
const MOVE = ['CUT', 'THRUST', 'RAISE', 'SMASH', 'FEINT', 'GUARD', 'PARRY', 'DODGE', 'KICK', 'STEP', 'BREATHE', 'ENERGY', 'OPEN'];
/** Every sound of one duel, in order, from the choreography: the blows, and the feet and cloth between them. */
export function duelEvents(C) {
  const E = [], S = u => C.toS(u), add = (...e) => E.push(e);
  for (const f of C.fx) {
    const i = f.i ?? 0;
    if (f.type === 'swing') add(S((f.spec?.rel && f.rel) || f.at) - 0.12, 'swing', i, null, 0, null, !!f.spec?.smash);
    if (f.type === 'energy') { add(Math.max(S(f.u), S(f.at) - 0.95), 'charge', i); add(S(f.at) - 0.02, 'release', i); }
    if (f.type === 'dash') add(S(f.u), 'dash', i); if (f.type === 'win') add(S(f.u) + 0.75, 'win', i); if (f.type === 'time') add(f.S ?? S(f.u), 'win', i); if (f.type === 'finish') add(S(f.u) - 0.02, 'finish', i);
    if (f.type === 'combo' && f.tier < 3) add(S(f.u), 'combo', i); if (f.type === 'broke') add(S(f.u) + 0.03, 'broke', i);
  }
  for (const c of C.chains ?? []) if (c.done && !c.fin) add(c.atS.at(-1), 'combo', c.i);
  const ends = C.fx.filter(f => f.type === 'finish').map(f => S(f.u));
  const ko = C.koAt == null ? null : C.imp.filter(q => q.res === 'hit').at(-1); if (ko && !ends.some(t => Math.abs(t - ko.S) < 0.3)) { add(ko.S - 0.02, 'finish'); ends.push(ko.S); } // whatever ends the duel lands like it
  for (const q of C.imp) if (!(ends.some(t => Math.abs(t - q.S) < 0.12) && q.res === 'hit')) add(q.S - 0.015, 'hit', q.j ?? q.i, q.res, q.dmg ?? 0, MOVE[q.kind] ?? q.kind, q.ko || q.heavy);
  // one blow after another by the same fighter is a combo, and sounds like one
  C.imp.forEach((q, n) => { const b = C.imp[n - 1]; if (b && b.i === q.i && b.res === 'hit' && q.res === 'hit' && q.S - b.S < 1.3) add(q.S - 0.1, 'combo', q.i); });
  C.T.forEach((T, i) => {
    for (const m of T.mv) { if (!(m.D > 0.3) || m.t0 < 0) continue; if (m.mode === 'air') { add(S(m.t0), 'cloth', i); add(S(m.t1), 'step', i, null, 1.4); continue; } const n = Math.min(4, Math.max(1, m.n ?? 1)); for (let k = 0; k < n; k++) add(S(m.t0 + ((k + 0.6) / n) * (m.t1 - m.t0)), 'step', i, null, 0.6 + Math.min(0.5, m.D * 0.25)); }
    for (const e of T.ev) if (/^(sspin|bflip|duck|dodge|bow|jump)$/.test(e.clip) && !e.auto) add(S(e.t + 0.03), 'cloth', i);
  });
  // a raised blade, and the small sounds of a fighter between two moves: nobody stands in silence
  C.T.forEach((T, i) => { for (const e of T.ev) if (/^(raise|block|blockhi|blocklo|parry2?|toready|flourish|spin|whirl)$/.test(e.clip) && !e.auto) add(S(e.t + 0.04), 'ready', i); });
  if (C.fightFrom) for (const i of [0, 1]) { const own = E.filter(e => e[2] === i).map(e => e[0]).sort((a, b) => a - b); let t = C.fightFrom + 0.3 * i, n = 0; const end = C.koAt ?? C.length - 5; while (t < end) { const gap = 0.75 + 0.5 * (((n++ * 7 + i * 3) % 10) / 10); if (!own.some(o => Math.abs(o - t) < 0.28)) add(t, 'shift', i); t += gap; } }
  if (C.koAt != null) add(C.koAt + 0.75, 'fall', C.imp.at(-1).j ?? 1);
  if (C.fightFrom) { add(0.25, 'meet'); add(1.75, 'meet'); add(Math.max(0, C.fightFrom - 0.35), 'start'); }
  return E.filter(e => Number.isFinite(e[0])).sort((a, b) => a[0] - b[0]);
}
/** e: [second, what, who, result, damage, move, heavy] from the choreography. */
export function duel([, k, w, res, dmg = 0, mv, big]) {
  const S = sound, P = (n, o) => S.play('scar', n, o), kick = mv === 'KICK', pan = side(w);
  if (k === 'swing') { P(big ? 'swingbig' : 'swing', { vol: 1.5, pan }); P('cloth', { vol: 1.1, pan }); }
  else if (k === 'shift') P('shift', { vol: 1.8, pan });
  else if (k === 'ready') P('ready', { vol: 1.7, pan });
  else if (k === 'step') P('step', { vol: 1.7 * (dmg || 1), pan });
  else if (k === 'cloth') P('cloth', { vol: 1.6, pan });
  else if (k === 'dash') P('dash', { vol: 0.8, pan });
  else if (k === 'fall') { P('fall', { vol: 0.9, pan }); }
  else if (k === 'meet') P('meet', { vol: 0.9 });
  else if (k === 'pass') P('swingbig', { vol: 0.6 });
  else if (k === 'charge') { P('charge', { vol: 0.85, vary: 0 }); S.duck(0.55, 0.7, 0.2); }
  else if (k === 'release') { P('release', { vol: 0.95 }); S.duck(0.35, 0.25, 0.4); }
  else if (k === 'start') { P('start', { vol: 0.95, vary: 0 }); S.duck(0.4, 0.4, 0.4); }
  else if (k === 'win') { P('win', { vol: 0.95, vary: 0 }); S.duck(0.35, 0.8, 0.7); }
  else if (k === 'finish') { P('finish', { vol: 1, vary: 0.02 }); S.duck(0.18, 0.7, 0.8); }
  else if (k === 'combo' || k === 'mark') P('combo', { vol: 1.3, at: 0.05 });
  else if (k === 'log') P('step', { vol: 0.8 });
  else if (k === 'broke') { P('broke', { vol: 0.8, pan }); S.duck(0.6, 0.1, 0.3); }
  else if (k === 'hit') {
    if (res === 'dodge' || res === 'graze') return void P('cloth', { vol: 1.6, pan });
    const d = Math.min(1, 0.62 + dmg / 40);
    if (res === 'parry') P('parry', { vol: 1.3, pan }); else if (res === 'block' || res === 'clash' || res === 'crush') P(kick ? 'kick' : 'clash', { vol: res === 'clash' ? 1.3 : 1.15, pan, rate: big ? 0.9 : 1 });
    if (res === 'hit' || res === 'crush' || res === 'hurt') { P(kick ? 'kick' : big ? 'heavy' : 'hit', { vol: big ? 1 : d, pan }); S.duck(big ? 0.32 : 0.7, big ? 0.22 : 0.06, big ? 0.45 : 0.25); }
  }
}

sound.duelEvents = duelEvents; sound.duel = duel;

// ---- Lofi of Wall Street: what each move at the table sounds like. s: how fast the match is being played ----
export function table(e, s = 1) {
  const S = sound, P = (n, o) => S.play('wall', n, o), k = e.k, d = (e.d ?? 0) / s;
  if (k === 'dice') { P('shake', { vol: 0.75, at: d + 0.02 / s, most: 0.42 / s }); P('throw', { vol: 0.95, at: d + 0.42 / s }); }
  else if (k === 'go') { const n = Math.min(e.steps, 12), l = (e.len - 0.12) / e.steps / s; for (let i = 0; i < n; i++) P('step', { vol: 0.75, at: l * (i + 0.8), rate: 0.94 + i * 0.022, vary: 0.02 }); }
  else if (k === 'buy') { P('buy', { vol: 0.8, at: d + 0.58 / s, vary: 0.02 }); }
  else if (k === 'build') { if (e.run?.n > 1 && e !== e.run.head) return void P('build', { vol: 0.5, vary: 0.08 }); P('build', { vol: 0.8, at: d + 0.45 / s }); }
  else if (k === 'pay') P('pay', { vol: 0.8, at: d + 0.2 / s });
  else if (k === 'gain') P('gain', { vol: 0.85, at: d + 0.2 / s });
  else if (k === 'take') { P('gain', { vol: 0.9, at: 0.1 }); P('deal', { vol: 0.7, at: 0.35, vary: 0 }); }
  else if (k === 'card') P('card', { vol: 0.8, at: 0.04 });
  else if (k === 'auction') { [0.35, 0.57, 0.79, 1.01].forEach((c, i) => P('bid', { vol: 0.8, at: c / s, rate: 1 + i * 0.05 })); P('gavel', { vol: 0.95, at: 1.45 / s }); }
  else if (k === 'deal') P('deal', { vol: 0.75, at: d, vary: 0 });
  else if (k === 'nodeal') P('nodeal', { vol: 0.75, at: d, vary: 0 });
  else if (k === 'jail') P('jail', { vol: 0.8, at: d });
  else if (k === 'out') { P('out', { vol: 0.85, vary: 0 }); S.duck(0.25, 1.6, 0.5); }
  else if (k === 'end') { P('end', { vol: 0.9, at: 0.1, vary: 0 }); S.duck(0.12, 2, 0.8); }
}
sound.table = table;
