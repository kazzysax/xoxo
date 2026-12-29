// THE STAGE. Owns the canvas, the clock and the phone's limits. You give it a scene; it asks the scene for one moment at a time.
//
// A SCENE is an object with:
//   length            seconds
//   world, camera     a THREE.Scene and a THREE.PerspectiveCamera
//   draw(S, w, h)     put everything where it is at second S, aim the camera. Must not depend on earlier calls
//   hud(S, w, h)      the words and bars at second S                       (optional)
//   sounds            [[S, play], ...] play(sound) is called once at S    (optional)
//   hum(S, sound)     called every frame, for engines and wind            (optional)
import * as THREE from 'three'; import { light } from './look.js'; import { Sound } from './sound.js';
export { THREE };
export class Stage {
  constructor(root, { sharpest = 2, softest = .8 } = {}) {
    THREE.ColorManagement.enabled = false; this.root = root; root.classList.add('sk-stage'); const c = this.canvas = document.createElement('canvas'); c.className = 'sk-view'; root.prepend(c);
    this.gl = new THREE.WebGLRenderer({ canvas: c, antialias: true, stencil: true, powerPreference: 'high-performance', preserveDrawingBuffer: true }); this.gl.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.sound = new Sound(); this.scale = Math.min(devicePixelRatio || 1, sharpest); this.softest = softest; this.slow = 0; this.last = -1; this.scene = null;
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.scene = null; this.onfail?.('The picture stopped. Open the page again.'); });
  }
  // S0: how far in we already are. Everybody who opens the page during the same match gets the same S0, so they see the same moment.
  play(scene, S0 = 0, { over, clock = () => performance.now() } = {}) { this.scene = scene; this.clock = clock; this.t0 = clock() - S0 * 1000; this.over = over; this.last = S0; this.before = 0; if (!this.running) { this.running = true; requestAnimationFrame(t => this.frame(t)); } }
  get S() { return (this.clock() - this.t0) / 1000; }
  // exactly one picture. Tests and films use this and nothing else.
  still(scene, S, w = this.root.clientWidth, h = this.root.clientHeight, scale = 1) { const W = Math.round(w * scale), H = Math.round(h * scale); light.px.value.set(W / 2, H / 2); this.gl.setSize(W, H, false); scene.draw(S, W, H); this.gl.render(scene.world, scene.camera); scene.hud?.(S, w, h); return this.gl.info.render; }
  // for the check: is anything painted standing between the camera and this point?
  hidden(scene, point, clear = 2.6) { const from = scene.camera.position, to = point.clone().sub(from), far = to.length() - clear, ray = new THREE.Raycaster(from, to.normalize(), .05, Math.max(.06, far)), things = []; scene.world.updateMatrixWorld(); scene.world.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && o.visible && o.geometry.attributes.aN && o.material.side === THREE.DoubleSide) things.push(o); });
    const v = point.clone().project(scene.camera), box = this.root.getBoundingClientRect(), x = box.left + (v.x * .5 + .5) * box.width, y = box.top + (-v.y * .5 + .5) * box.height;   // your own panels count too: give them the class sk-panel
    for (const e of this.root.querySelectorAll('.sk-panel')) { const r = e.getBoundingClientRect(); if (+getComputedStyle(e).opacity > .5 && x > r.left && x < r.right && y > r.top && y < r.bottom) return true; }
    return ray.intersectObjects(things, false).length > 0; }
  frame(t) {
    requestAnimationFrame(t => this.frame(t)); const s = this.scene; if (!s || document.hidden) { this.before = t; return; }
    const took = t - this.before; this.before = t; if (took < 400) { if (took > 40) this.slow++; else this.slow = Math.max(0, this.slow - .5); if (this.slow > 14 && this.scale > this.softest) { this.scale = Math.max(this.softest, this.scale * .82); this.slow = 0; } } // a slow phone gets a softer picture, not a jerky one
    const S = Math.min(this.S, s.length); this.still(s, S, undefined, undefined, this.scale); if (S - this.last < .5) for (const [at, play] of s.sounds || []) if (at > this.last && at <= S) play(this.sound); if (this.sound.on) s.hum?.(S, this.sound); this.last = S; if (S >= s.length && this.over) { const f = this.over; this.over = null; this.sound.on && this.sound.quiet(); f(); }
  }
}
