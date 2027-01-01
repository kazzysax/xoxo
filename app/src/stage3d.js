// The two 3D places in the app: his stand (one fighter, breathing) and the fight itself (the Scarblade arena from ../game).
import * as THREE from 'three';
import { loadFighter, shared } from '../../game/src/fighter.js';
import { choreograph } from '../../game/src/stage.js';
import { DuelView } from '../../game/src/duel-view.js';
import { Hud } from '../../game/src/hud.js';
import { sound, duelEvents, duel } from './audio.js';
import { cleared, redden } from './ground.js';
import './load.js';

// The models' pictures then load as ordinary images, which every browser allows here.
try { delete window.createImageBitmap; window.createImageBitmap = undefined; } catch {}
THREE.ColorManagement.enabled = false;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const renderer = canvas => {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' });
  R.outputColorSpace = THREE.LinearSRGBColorSpace; R.debug.checkShaderErrors = false;
  return R;
};

const lin = c => new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace);
export const MINE = '#ffffff', THEIRS = '#ff6b78';
export class Watch {
  /** onBeat(b): the beat now on screen, so that the page can show what he was thinking. */
  constructor(box, onEnd, onBeat) { this.box = box; this.onEnd = onEnd; this.onBeat = onBeat; this.on = true; this.soft = 1; this.slow = 0; }
  /** A ring under each of them, so two of the same fighter can't be mistaken: ice is yours, ember is the rival's. */
  rings() {
    return [MINE, THEIRS].map(c => {
      const m = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.64, 40), new THREE.MeshBasicMaterial({ color: lin(c), transparent: true, opacity: 0.85, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.position.y = 0.02; this.view.sc.add(m); return m;
    });
  }
  /** Plays a fight. replay: it happened before. from, to: play only these beats (the highlight), starting a moment early, and hold on
      the last picture. start and stop, in seconds of the film, come from the choreography. */
  /** The ring, and his fighter in it, made ready while something else is on the screen. */
  async prepare(who) { await this.build(); const a = await this.view.load(who); a.busy = 0; const go = (o, in1) => Promise.race([this.R.compileAsync(o, this.view.cam, in1), new Promise(r => setTimeout(r, 5000))]).catch(() => {}); await go(this.view.sc, null); await go(a.root, this.view.sc); }
  async build() {
    this.facts ??= await (await fetch('facts.json')).json(); if (this.R) return; const box = this.box;
    this.canvas = box.querySelector('canvas');
    this.R = renderer(this.canvas);
    this.view = cleared(() => new DuelView(this.R, '')); redden(this.view.world.group);
    this.hud = new Hud(box.querySelector('.field'));
    requestAnimationFrame(t => this.frame(t));
  }
  /** What was hidden behind the walk begins now, from its first moment. */
  begin() { this.cover = 0; this.held = null; this.last = -1; this.beat = -1; this.over = false; this.t0 = performance.now() - this.start * 1000; }
  async open(rec, { me = 0, replay = false, live = false, from = null, to = null, cover = false } = {}) {
    const box = this.box, id = (this.id = (this.id || 0) + 1); sound.wake(); const heard = sound.load('scar'); sound.level(1, 0.05);
    await this.build(); if (id !== this.id) return;
    this.C = null;
    let C;
    C = choreograph(rec, this.facts);
    C.rec.names = rec.names;
    await this.view.start(C, this.facts);
    if (id !== this.id) return;
    await Promise.all([document.fonts.ready, Promise.race([heard, new Promise(r => setTimeout(r, 2500))])]); if (id !== this.id) return; sound.music('scar');
    this.hud.start(C, rec.who.map((w, i) => (i !== me ? 'Rival' : 'Your agent')));
    box.querySelectorAll('.hud .side').forEach((e, i) => e.style.setProperty('--c', i !== me ? THEIRS : MINE));
    box.querySelectorAll('.live').forEach(e => { e.textContent = live ? 'Live' : from !== null ? 'Highlight' : 'Replay'; e.classList.toggle('re', !live); e.style.display = replay || live ? '' : 'none'; });
    this.mark ??= this.rings(); this.me = me;
    const beatAt = b => C.toS(C.beatsU[b]), n = C.beatsU.length;
    this.start = from === null ? 0 : Math.max(0, beatAt(Math.max(0, Math.min(from, n - 1))) - 0.8);
    this.stop = to === null || to >= n - 1 ? C.length : Math.min(C.length, beatAt(to + 1) + 0.45);
    if (to !== null && to >= n - 1 && C.koAt) this.stop = Math.min(C.length, C.koAt + 3.4); // he falls, the other stands
    this.beat = -1; this.cover = cover ? 3 : 0; this.C = C; this.ev = duelEvents(C); this.t0 = performance.now() - this.start * 1000; this.held = null; this.last = -1; this.over = false;
  }
  skip() { this.held = null; if (this.C) this.t0 = performance.now() - (this.stop + 0.2) * 1000; this.last = 1e9; }
  close() { this.id++; this.C = null; sound.hush(); }
  frame(t) {
    requestAnimationFrame(t => this.frame(t));
    const gap = t - (this.was ?? t); this.was = t; if (this.C && gap < 400) { this.slow = gap > 36 ? this.slow + 1 : Math.max(0, this.slow - 0.4); if (this.slow > 12 && this.soft > 0.5) { this.soft *= 0.82; this.slow = 0; } } // a phone that can't keep up gets a softer picture, not a slower fight
    const C = this.C;
    if (!C || document.hidden) return;
    if (!this.on) { this.held ??= performance.now(); return; }
    if (this.held) { this.t0 += performance.now() - this.held; this.held = null; }
    if (this.cover && --this.cover < 1) { this.cover = 1; return; } // behind the walk: two pictures, so that every shader is made, and then it stands still
    const S = this.cover ? this.start : Math.min((performance.now() - this.t0) / 1000, this.stop < C.length ? this.stop : C.length + 0.2);
    const w = this.box.querySelector('.field').clientWidth, h = this.box.querySelector('.field').clientHeight, s = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.5 : 1.75) * this.soft;
    this.view.render(S, Math.round(w * s), Math.round(h * s));
    this.hud.update(S, this.view.cam, w, h);
    this.view.A?.forEach((a, i) => this.mark[i === this.me ? 0 : 1].position.set(a.root.position.x, 0.02, a.root.position.z));
    if (!this.cover && this.last >= 0 && S - this.last < 0.5) for (const e of this.ev) if (e[0] > this.last && e[0] <= S) duel(e);
    this.last = S;
    if (this.onBeat) { let b = 0; while (b < C.beatsU.length && C.toS(C.beatsU[b]) <= S + 0.25) b++; if (b - 1 !== this.beat) { this.beat = b - 1; if (b) this.onBeat(b - 1, C.rec); } }
    if (S >= this.stop - 0.05 && !this.over) { this.over = true; sound.level(0.55, 0.8); this.onEnd(); }
  }
}
