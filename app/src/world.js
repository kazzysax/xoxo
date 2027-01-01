// The living displays: one agent on a board of X's and O's, seen from close to far. His eyes open, he senses,
// he weighs his moves (each move is a ghost of himself), he picks one, he goes to the next place.
// Everything is worked out from the clock, so a film, a replay or a slow phone shows the same thing.
// One WebGL context draws every display; each display is an ordinary 2D canvas that also carries its own words.
import * as THREE from 'three';
import { clone as cloneRig } from 'three/addons/utils/SkeletonUtils.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
export const fonts = () => Promise.all(['900 20px XOPlay', 'italic 900 20px XOPlay', '600 20px XOPlay', '500 20px XOMind'].map(f => document.fonts.load(f)));
import { loadFighter, shared } from '../../game/src/fighter.js';
import { agentBody } from './agents3d.js';
export { warm, hold } from './load.js';
/** Where the fighters come from: look/ holds the few moves the first page needs, light/ holds only standing and walking, fighters/ holds everything. */
export const FILES = { fighters: 'look/' };
import { ground } from './ground.js';

try { delete window.createImageBitmap; window.createImageBitmap = undefined; } catch {}
THREE.ColorManagement.enabled = false;
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// The brand is royal blue with a touch of black. Each picture takes its light from its own palette (PAL), so a game can keep a colour of its own.
export const INK = '#07060c', PAPER = '#f4f2ff', LILAC = '#b7abff', ROYAL = '#4b32ff', YELLOW = PAPER, BLUE = ROYAL, NIGHT = INK;
const rgb = c => { const k = new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace); return new THREE.Vector3(k.r, k.g, k.b); };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const out = x => 1 - Math.pow(1 - cl(x), 4), back = x => { x = cl(x); const s = 1.9; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };

// ---- one renderer, many displays ----
let R = null; const cells = new Set();
const sizes = { w: 0, h: 0 };
export function renderer() {
  if (R) return R;
  R = new THREE.WebGLRenderer({ antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' });
  R.debug.checkShaderErrors = false; // asking for errors makes the page stand still until each shader is made
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 0.86; R.setPixelRatio(1); // only Lofi's own materials read these two; everything else writes its colour as it is
  return R;
}
export const clock = { manual: null, paused: false };
// How sharp and how often: a picture is never drawn softer than 1.5 (on a phone 1 looked hazy). A phone that can't keep up holds its pictures
// still while the page moves under a finger, and lets them take turns when it stands still. pace: the usual time between two pictures, in ms.
const SMALL = innerWidth < 760; let last = 0, cap = SMALL ? 1.5 : 2, rest = 0, pace = SMALL ? 30 : 17, light = 0, tired = false, turn = 0, drawn = false, moved = -1e4;
addEventListener('scroll', () => { moved = performance.now(); }, { passive: true, capture: true });
export const moving = () => performance.now() - moved < 180;
/** Waits for a moment when the page isn't moving, but not for ever. */
export const quiet = async (most = 1500) => { const from = performance.now(); while (moving() && performance.now() - from < most) await new Promise(r => setTimeout(r, 60)); };
/** Makes a scene's shaders before it is drawn, without holding up the page, and one scene at a time. */
let line = Promise.resolve();
const prepare = (sc, cam) => (line = line.then(() => new Promise(r => setTimeout(r, 0))).then(() => quiet()).then(() => { const R = renderer(); return R.extensions.has('KHR_parallel_shader_compile') ? Promise.race([R.compileAsync(sc, cam), new Promise(r => setTimeout(r, 6000))]) : R.compile(sc, cam); }).catch(() => {}));
function tick(t) {
  requestAnimationFrame(tick);
  const dt = t - last; last = t; if (clock.manual !== null || clock.paused || document.hidden) return;
  // a picture behind a sheet, a duel or the closed curtain stands still
  const from = performance.now(), sheet = document.querySelector('dialog[open],#arena:not([hidden]),#best:not([hidden])'), shut = document.documentElement.classList.contains('booting');
  if (drawn && dt < 700) pace += (dt - pace) * 0.06; drawn = false; // the phone's own rhythm: longer than a screen's when it can't keep up
  if (pace > 24) { light = 0; if (cap > 1.5) { cap = 1.5; tired = true; pace = 20; } } else if (pace < 19 && !tired && cap < 2 && ++light > 90) cap = 2; // a quick phone gets every detail
  const heavy = pace > 24 || cap < 2, hold = heavy && moving(), list = [...cells].filter(c => c.on && !c.held && (c.seen || (!c.drew && !moving())) && c.canvas.clientWidth && !(c.drew && (shut || (sheet && !sheet.contains(c.canvas)))));
  if (t < rest) return;
  // held pictures go on from where they stopped, so nothing jumps
  if (hold) for (const c of list) if (c.drew) c.t0 += dt;
  const fresh = list.find(c => !c.drew), now = hold ? (fresh ? [fresh] : []) : pace > 24 && list.length > 1 ? [fresh ?? list[turn++ % list.length]] : list;
  drawn = now.length > 0; for (const c of now) try { c.draw((t - c.t0) / 1000); c.drew = !!(c.b ?? c.me); } catch (e) { c.on = false; console.error(e); } // one picture that fails doesn't stop the others
  const cost = performance.now() - from; if (cost > 24) rest = performance.now() + Math.min(cost, 250); // a phone that struggles gets time for his fingers between two pictures
}
let ticking = false;
export function drawAll(t) { for (const c of cells) if (c.on) c.draw(t + (c.shift ?? 0)); }

// ---- the board: X's and O's as far as he can see ----
const PITCH = 1.7;
function tileShapes() {
  const o = new THREE.Shape(); o.absarc(0, 0, 0.74, 0, Math.PI * 2); const hole = new THREE.Path(); hole.absarc(0, 0, 0.3, 0, Math.PI * 2); o.holes.push(hole);
  const x = new THREE.Shape(), a = 0.27, L = 0.7, r = 0.1; // an X is a plus, turned
  const p = [[a, a], [L, a], [L, -a], [a, -a], [a, -L], [-a, -L], [-a, -a], [-L, -a], [-L, a], [-a, a], [-a, L], [a, L]];
  p.forEach(([u, v], i) => { const [pu, pv] = p[(i + 11) % 12], [nu, nv] = p[(i + 1) % 12], k = i % 3 === 0 ? 0 : r;
    const A = [u + Math.sign(pu - u) * k, v + Math.sign(pv - v) * k], B = [u + Math.sign(nu - u) * k, v + Math.sign(nv - v) * k];
    if (i === 0) x.moveTo(...A); else x.lineTo(...A); if (k) x.quadraticCurveTo(u, v, ...B); });
  const ex = s => { const g = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 2, curveSegments: 22 }); g.rotateX(-Math.PI / 2); g.translate(0, -0.535, 0); return g; };
  const gx = ex(x); gx.rotateY(Math.PI / 4);
  return [gx, ex(o)];
}
const BOARDV = `attribute float h; varying vec3 vP,vN; varying float vH; varying vec2 vC; uniform vec4 wave; uniform vec3 him;
void main(){ vec4 w=instanceMatrix*vec4(position,1.); vec2 c=vec2(instanceMatrix[3].x,instanceMatrix[3].z); vC=c; float d=distance(c,wave.xy); float ring=exp(-pow((d-wave.z)*1.15,2.))*wave.w; w.y+=ring*.34; float me=smoothstep(.7,.2,distance(c,him.xy)); w.y-=me*.05*him.z;
 vH=max(h,max(ring*.9,me)); vP=(modelMatrix*w).xyz; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const BOARDF = `varying vec3 vP,vN; varying float vH; varying vec2 vC; uniform vec3 top,side,far,lit,him; uniform float reach,time,plain;
float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){ float up=smoothstep(.55,.8,vN.y); float edge=smoothstep(.12,.3,vN.y)*(1.-up); float r=h1(floor(vC*3.)); vec3 t=mix(top,top*1.16+.02,step(.6,r)); t=mix(t,top*.8,step(.86,r));
 vec3 c=mix(mix(side,side*.55,smoothstep(0.,-.55,vP.y)),t,up); c=mix(c,t*1.35+.08,edge); float q=clamp(vH,0.,1.); vec3 hot=mix(mix(top,lit,.45),lit*mix(vec3(.62,.56,.86),vec3(1.),up),smoothstep(.38,.55,q)); c=mix(c,hot,smoothstep(.02,.4,q)*mix(.9,1.,up));
 float s=1.-smoothstep(.10,.62,length((vP.xz-him.xy)*vec2(1.,1.25))); c*=1.-.42*s*up;
 float d=distance(vP,cameraPosition); c=mix(c,far,smoothstep(reach*.42,reach,d)); gl_FragColor=vec4(c,1.); }`;
class Board {
  constructor(sc, pal) {
    this.n = 17; const [gx, go] = (Board.g ??= tileShapes());
    this.u = { wave: { value: new THREE.Vector4(0, 0, 0, 0) }, him: { value: new THREE.Vector3(0, 0, 1) }, top: { value: rgb(pal.top) }, side: { value: rgb(pal.side) }, far: { value: rgb(pal.far) }, lit: { value: rgb(pal.lit) }, reach: { value: 24 }, time: { value: 0 }, plain: { value: 0 } };
    const m = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: BOARDV, fragmentShader: BOARDF });
    const N = this.n * this.n; this.sets = [gx, go].map(g0 => { const g = g0.clone(); g.setAttribute('h', new THREE.InstancedBufferAttribute(new Float32Array(N), 1)); const i = new THREE.InstancedMesh(g, m, N); i.frustumCulled = false; sc.add(i); return i; });
    this.M = new THREE.Matrix4();
  }
  set(cx, cz, lit) { // the board follows him, so it never ends
    const k = [0, 0], h = (this.n - 1) / 2, gx = Math.round(cx / PITCH), gz = Math.round(cz / PITCH);
    for (let a = -h; a <= h; a++) for (let b = -h; b <= h; b++) {
      const i = gx + a, j = gz + b, w = (i + j) & 1, s = this.sets[w], d = Math.hypot(i * PITCH - cx, j * PITCH - cz);
      const r = Math.sin(i * 127.1 + j * 311.7) * 43758.5453, f = r - Math.floor(r), y = (Math.abs(j) < 1 ? 0 : (f - 0.62) * 0.5 * sm(1.2, 5, d) - (f > 0.8 && d > 4 ? 0.9 : 0)) ;
      this.M.makeTranslation(i * PITCH, y, j * PITCH); s.setMatrixAt(k[w], this.M); s.geometry.attributes.h.setX(k[w], lit(i, j, f)); k[w]++;
    }
    this.sets.forEach((s, w) => { s.count = k[w]; s.instanceMatrix.needsUpdate = true; s.geometry.attributes.h.needsUpdate = true; });
  }
}

// ---- the sky: his eye, very large, behind him ----
const SKYF = `varying vec2 q; uniform vec3 a,b,lit; uniform vec2 eye; uniform float open,asp,size,time,think,spin;
void main(){ vec2 p=q*vec2(asp,1.); float y=q.y*.5+.5; vec3 c=mix(b,a,smoothstep(.0,.95,y)); vec2 e=p-eye; float r=length(e)/size, an=atan(e.y,e.x);
 float lidT=open*sqrt(max(0.,1.-pow(e.x/size,2.)*.55)); float in_=1.-smoothstep(.985,1.,r); float slit=1.-smoothstep(lidT-.012,lidT+.012,abs(e.y)/size); float disc=in_*slit*step(.02,open); float pup=(1.-smoothstep(think*.86-.012,think*.86+.012,r))*step(.02,think);
 float ticks=step(.62,fract((an+spin)*36./6.28318))*step(1.06,r)*step(r,mix(1.10,1.17,think))*step(.001,open);
 vec3 y0=lit; float ring=smoothstep(.70,.705,r)-smoothstep(.73,.735,r); float seg=step(.18,fract((an-spin*1.7)*6./6.28318)); y0=mix(y0,lit*vec3(.74,.70,.96),ring*seg*.75*think);
 c=mix(c,c+vec3(.05,.08,.10)*(1.-smoothstep(.9,2.4,r)),open); vec3 iris=mix(b,a,.55); iris+=lit*.10*step(.5,fract((an+spin*2.)*9./6.28318))*smoothstep(.45,.84,r/max(think,.01)); c=mix(c,y0,disc); c=mix(c,iris,disc*pup); c=mix(c,lit,ticks*.9*open); gl_FragColor=vec4(c,1.); }`;

// ---- his ghosts: each move he weighs, played by a see-through copy of him ----
const GHOSTF = `uniform vec3 c; uniform float a,time; varying vec3 vN,vP; void main(){ float f=1.-abs(dot(normalize(vN),normalize(cameraPosition-vP))); float s=step(.16,fract(vP.y*22.-time*1.4)); float l=dot(normalize(vN),vec3(.45,.65,.6)); vec3 k=c*mix(.80,1.,step(.15,l)); k=mix(k,vec3(1.),smoothstep(.62,.70,f)); gl_FragColor=vec4(k,a*mix(.55,1.,s)); }`;
const GHOSTV = `#include <common>
#include <skinning_pars_vertex>
varying vec3 vN,vP; void main(){
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); gl_Position=projectionMatrix*viewMatrix*w; }`;
const HIDE = new THREE.MeshBasicMaterial({ visible: false });
class Ghost {
  constructor(body, c = LILAC) {
    this.scene = cloneRig(body.scene); this.u = { c: { value: rgb(c) }, a: { value: 0 }, time: { value: 0 } };
    const front = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: GHOSTV, fragmentShader: GHOSTF, transparent: true, depthWrite: true });
    this.scene.traverse(o => { if (!o.isMesh) return; o.frustumCulled = false; o.castShadow = false; const keep = body.agent ? !o.userData.fur : o.material.uniforms ? !!o.material.uniforms.map : !/eye$/.test(o.material.name); o.material = keep ? front : HIDE; o.visible = keep; o.renderOrder = 4; });
    this.mix = new THREE.AnimationMixer(this.scene); this.act = {}; this.clips = body.clips;
  }
}
const posed = (b, list) => { // [clip, seconds, weight]: an exact pose, whatever came before
  const on = new Set(); for (const [n, t, w] of list) { const c = b.clips[n] ?? b.clips.idle; const a = (b.act[c.name] ??= b.mix.clipAction(c)); if (!a.isRunning()) { a.play(); a.paused = true; } a.enabled = true; a.setEffectiveWeight(w); a.time = Math.min(t, c.duration - 0.001); on.add(c.name); }
  for (const n in b.act) if (!on.has(n)) b.act[n].setEffectiveWeight(0); b.mix.update(0); };
const loopT = (b, n, t) => { const d = (b.clips[n] ?? b.clips.idle).duration; return ((t % d) + d) % d; };

// ---- eyelids for the painted fighters: where the eyes sit on each face picture (pixels of 2048) ----
const EYES = { samurai: [1050, 344, 1], archer: [509.5, 355, 1.027], assassin: [427.5, 355.5, 1.027], berserker: [384.5, 335, 0.963], mage: [408, 355, 1.032], monk: [408, 355, 1.032], ninja: [427.5, 355, 1.027], paladin: [352.5, 306, 0.888], ronin: [509.5, 354.5, 1.027], spearman: [1241.5, 334, 0.963] };
function lids(f, who) {
  const u = { lid: { value: 1 }, iris: { value: 0 }, face: { value: new THREE.Vector3(...EYES[who]) } };
  const m = f.mats[0]; Object.assign(m.uniforms, u);
  m.fragmentShader = 'uniform float lid,iris; uniform vec3 face;\n' + m.fragmentShader.replace('vec3 c=texture2D(map,vUv).rgb;', `vec3 c=texture2D(map,vUv).rgb; { vec2 t=(vUv*2048.-face.xy)/face.z; float sx=(abs(t.x)-94.+4.)/60.; float ax=abs(sx);
   if(ax<1.02 && t.y>-31. && t.y<22.){ vec3 skin=texture2D(map,vec2(face.x,face.y-10.*face.z)/2048.).rgb; float up=-30.+(sx<0.?37.:23.)*pow(ax,1.65); float low=13.5-6.5*ax*ax; float k=1.-lid; float L=mix(up,min(low-3.,mix(low-9.,up,smoothstep(.8,1.,ax))),k);
    if(iris>0. && c.b>c.r*1.08 && ax<.40 && t.y>up+10.) c=mix(c,vec3(1.,.84,.04)*(.35+1.1*dot(c,vec3(.33))+.4*step(.45,c.b)),iris);
    if(k>.02){ float th=mix(17.,8.,k)*(1.-.6*ax*ax); if(t.y<L && t.y>up-1.) c=mix(skin,skin*vec3(.86,.74,.72),.55); else if(t.y>=L && t.y<L+th) c=vec3(.03,.03,.07); else if(t.y>L+th && t.y<up+18. ) c=skin; } } }`);
  m.needsUpdate = true; return u;
}

// ---- who is on the board ----
const bodies = new Map();
async function body(who, dir = FILES.fighters) { // 'agent-3' is one of XOXO's own; any other name is a fighter of Scarblade
  if (who.startsWith('agent-')) return agentBody(+who.slice(6)); {
    const f = await loadFighter(`${dir}${who}.glb`, { who }); await f.mats[0].uniforms.map.value.image?.decode?.().catch(() => {}); f.eyes = lids(f, who); f.mix = f.mixer; f.act = {}; f.tall = 1.78; f.eyeY = 1.63; f.head = f.bones.head;
    return f;
  }
}
const get = (who, dir = FILES.fighters) => { const k = who.startsWith('agent-') ? who : dir + who; if (!bodies.has(k)) bodies.set(k, body(who, dir).catch(e => { bodies.delete(k); throw e; })); return bodies.get(k); };

// ---- what each choice looks like ----
const CLIP = { CUT: 'slash', THRUST: 'thrust', RAISE: 'raise', SMASH: 'slam', FEINT: 'spin', GUARD: 'block', PARRY: 'parry', DODGE: 'dodge', KICK: 'kick', STEP: 'hop', BREATHE: 'breathe', ENERGY: 'skill', BUY: 'deal', BUILD: 'win', SELL: 'pay', SAVE: 'walk' };
export const PAL = {
  day: { a: '#1c0ac0', b: '#5a3dff', top: '#4b30ff', side: '#120670', far: '#3a1ff0', lit: '#e9e5ff', hi: '#4b32ff', ghost: '#c3b8ff' },
  night: { a: '#07060c', b: '#2a14b8', top: '#3a22e6', side: '#0a0438', far: '#150a62', lit: '#d9d2ff', hi: '#4b32ff', ghost: '#b7abff' },
  black: { a: '#07060c', b: '#14101f', top: '#1d1832', side: '#08060f', far: '#0b0912', lit: '#7f6bff', hi: '#4b32ff', ghost: '#b7abff' },
  red: { a: '#120205', b: '#5c0812', top: '#7d0c18', side: '#1a0306', far: '#3d050c', lit: '#ff2338', hi: '#e8152b', ghost: '#ff8a94', ground: true },
  yeti: { a: '#0a3f86', b: '#7cc6ff', top: '#58b4ff', side: '#0b3f7a', far: '#6abdff', lit: '#ffffff', hi: '#1f86e8', ghost: '#ffffff' },
};
// the length of each part of a turn, in seconds
export const TURN = { eyes: 1.9, sense: 1.9, weigh: 2.7, pick: 1.7, go: 1.7 };
const at = T => { let t = 0; const o = {}; for (const k in T) { o[k] = t; t += T[k]; } o.end = t; return o; };
const CARD = { eyes: 2.6, idle: 1.5, go: 1.7, rest: 1.2 }, VERSUS = { sense: 1.9, weigh: 2.7, pick: 1.7, rest: 0.9 };

export class Display {
  /** opt: who, pal, mode 'stage' | 'card' | 'hero' | 'face', words(thought) -> {sees, options:[{name,pct,did}], did}, onPhase(phase, thought) */
  constructor(canvas, opt = {}) {
    this.canvas = canvas; this.g = canvas.getContext('2d'); this.o = { mode: 'stage', pal: 'day', ...opt }; this.on = true; this.seen = true; this.t0 = performance.now() + (opt.delay ?? 0) * -1000; this.thoughts = opt.thoughts ?? []; this.spin = 0; this.phase = ''; this.big = {};
    this.T = this.o.mode === 'card' ? CARD : this.o.foe ? VERSUS : TURN; this.AT = at(this.T);
    this.sc = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(28, 1, 0.05, 90); const P = PAL[this.o.pal]; this.P = P;
    this.land = P.ground ? ground() : null; this.board = this.land ? null : new Board(this.sc, P);
    this.sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { a: { value: rgb(P.a) }, b: { value: rgb(P.b) }, lit: { value: rgb(P.lit) }, eye: { value: new THREE.Vector2(0, 0.1) }, open: { value: 0 }, asp: { value: 1 }, size: { value: 0.7 }, time: { value: 0 }, think: { value: 0 }, spin: { value: 0 } }, vertexShader: 'varying vec2 q; void main(){ q=position.xy; gl_Position=vec4(position.xy,1.,1.); }', fragmentShader: SKYF }));
    this.sky.frustumCulled = false; this.sky.renderOrder = -50; if (!this.land) this.sc.add(this.sky);
    let x0 = null; if (this.o.drag) { canvas.addEventListener('pointerdown', e => { x0 = e.clientX; }); addEventListener('pointerup', () => { x0 = null; }); canvas.addEventListener('pointermove', e => { if (x0 !== null) { this.spin += (e.clientX - x0) * 0.01; x0 = e.clientX; } }); }
    new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; }, { rootMargin: '80px' }).observe(canvas);
    cells.add(this); if (!ticking) { ticking = true; requestAnimationFrame(tick); }
    if (opt.who) this.show(opt.who);
  }
  async show(who) {
    if (this.who === who) return this.ready; this.who = who; const job = (this.job = (this.job ?? 0) + 1);
    this.ready = (async () => {
      const dir = this.o.light ? 'light/' : FILES.fighters, src = await get(who, dir), P = this.P; if (job !== this.job) return;
      let b = src; if (src.busy) { // the same fighter on two displays: each needs a body of its own
        b = await body(who, dir); if (job !== this.job) return; } b.busy = true;
      if (this.o.foe) await this.against(this.o.foe); if (job !== this.job) { b.busy = false; return; }
      const ghosts = this.o.mode === 'face' || !this.thoughts.length ? [] : [0, 1, 2].map(() => new Ghost(b, P.ghost)), come = [b, ...ghosts].map(x => x.scene); come.forEach(x => { x.visible = false; this.sc.add(x); }); this.land?.scene(this.sc); await prepare(this.sc, this.cam);
      if (job !== this.job) { come.forEach(x => this.sc.remove(x)); b.busy = false; return; }
      if (this.b) { this.sc.remove(this.b.scene); this.ghosts.forEach(x => this.sc.remove(x.scene)); this.b.busy = false; }
      this.b = b; this.ghosts = ghosts; b.scene.visible = true;
      this.t0 = performance.now() - (this.o.delay ?? 0) * 1000; this.held = false; this.draw?.(0); this.canvas.classList.add('ready');
    })();
    return this.ready;
  }
  /** The rival opposite him. */
  async against(who, dir = this.o.light ? 'light/' : FILES.fighters) { this.foeName = who; const src = await get(who, dir), f = src.busy ? await body(who, dir) : src; if (this.foeName !== who) return; f.busy = true; if (this.f2) { this.sc.remove(this.f2.scene); this.f2.busy = false; } if (f.eyes) { f.eyes.lid.value = 1; f.eyes.iris.value = 0; } this.f2 = f; this.sc.add(f.scene); }
  /** Trades the small files, which only stand and walk, for the ones that hold every move. */
  full() { const who = this.who; this.o.light = false; this.who = null; return this.show(who); }
  /** Starts his turn again from the moment his eyes open. */
  wake() { this.t0 = performance.now(); }
  draw(t) {
    if (!this.b || (this.o.foe && !this.f2)) return; const TURN = this.T, AT = this.AT, cv = this.canvas, cw = cv.clientWidth, ch = cv.clientHeight; if (!cw || !ch) return;
    const mode = this.o.mode, quiet = calm() && clock.manual === null; if (quiet) t = (AT.weigh ?? 1.2) + 1.5;
    const dpr = clock.manual !== null ? devicePixelRatio : Math.min(devicePixelRatio || 1, mode === 'hero' ? Math.min(cap, 1.5) : cap), W = Math.round(cw * dpr), H = Math.round(ch * dpr);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const r = renderer(); if (sizes.w < W || sizes.h < H) { sizes.w = Math.max(sizes.w, W); sizes.h = Math.max(sizes.h, H); r.setSize(sizes.w, sizes.h, false); }
    const b = this.b, n = mode === 'face' ? 0 : Math.max(0, Math.floor(t / AT.end)), u = Math.max(0, t) - n * AT.end, asp = W / H, think = this.demo ? { odds: [[this.demo, 100]], pick: this.demo } : this.thoughts.length ? this.thoughts[n % this.thoughts.length] : null, foe = this.f2, U = this.sky.material.uniforms;
    let ph = 'eyes'; for (const k in TURN) if (u >= AT[k]) ph = k; if (this.demo) ph = 'pick'; if (mode === 'face') ph = 'eyes'; const k = this.demo ? t % 1.9 : u - (AT[ph] ?? 0);
    if (this.phase !== ph + n) { this.phase = ph + n; this.o.onPhase?.(ph, think, n); }
    // ---- where he is: he moves two places a turn
    const hop = PITCH * 2, g = ph === 'go' ? sm(0.05, 0.95, k / TURN.go) : ph === 'rest' && TURN.go ? 1 : 0, x = foe ? 0 : this.land ? ((n % 2 ? 1 - g : g) - 0.5) * hop : (n + g) * hop, jump = n % 2 === 1, air = ph === 'go' ? (jump ? Math.sin(Math.PI * sm(0.18, 0.82, k / TURN.go)) * 0.62 : 0) : 0;
    const act = think ? CLIP[think.pick] ?? 'slash' : 'slash', lean = mode === 'hero' ? 0.42 : 0.3;
    let yaw = foe ? Math.PI / 2 - 0.42 : lean; const run = sm(0, 0.16, k / TURN.go) * (1 - sm(0.84, 1, k / TURN.go)); if (ph === 'go') yaw = mix(lean, Math.PI / 2 * (this.land && n % 2 ? -1 : 1), run);
    b.scene.position.set(x, air + (mode === 'face' ? 0 : 0), 0); b.scene.rotation.y = yaw + this.spin;
    // ---- his body
    const idle = ['idle', loopT(b, 'idle', t), 1]; let list = [idle];
    if (ph === 'pick' && think) { const d = (b.clips[act] ?? b.clips.idle).duration, s = Math.min(d, k * (b.pbr ? 1 : 1.05)), w = sm(0, 0.08, k) * (1 - sm(TURN.pick - 0.25, TURN.pick, k)); list = [[act, s, w], ['idle', loopT(b, 'idle', t), 1 - w]]; }
    if (ph === 'go') list = [[jump ? 'jump' : 'run', jump ? (k / TURN.go) * b.clips.jump.duration : loopT(b, 'run', k * 1.25), run], ['idle', loopT(b, 'idle', t), 1 - run]];
    posed(b, list);
    if (foe) { const hit = ph === 'pick' && k > 0.3 && k < 0.8 && !/BREATHE|GUARD|PARRY|DODGE|STEP/.test(think?.pick); foe.scene.position.set(2.3, 0, -0.1); foe.scene.rotation.y = -Math.PI / 2 + 0.5; posed(foe, [hit ? ['hit', k - 0.3, 1] : ['idle', loopT(foe, 'idle', t + 1), 1]]); }
    // ---- his eyes
    const blink = 1 - Math.max(0, 1 - Math.abs(((t * 0.31) % 1) - 0.5) / 0.018);
    let lid = ph === 'eyes' && mode !== 'plain' ? sm(0.42, 0.72, k) * (k < 0.9 ? 1 : 1) : blink; if (mode === 'face') lid = this.o.shut ? 0 : Math.min(sm(0.5, 0.85, t), blink);
    const iris = mode === 'face' ? sm(0.8, 1.3, t) : ph === 'eyes' ? sm(0.75, 1.15, k) : ph === 'sense' || ph === 'weigh' ? 1 : ph === 'pick' ? 1 - sm(0.8, 1.5, k) : 0;
    if (b.eyes) { b.eyes.lid.value = lid; b.eyes.iris.value = iris; }
    if (this.o.down && b.eyes?.look) { const u1 = Math.sin(t * 0.5) * 0.5; b.head.rotation.x += 0.34; b.head.rotation.y = u1 * 0.5; b.eyes.look.value.set(u1, -0.75); } else b.eyes?.look?.value.set(0, 0); // at home he looks down at his games, from one to the other
    // ---- the board lights up where he looks
    const Bu = this.board?.u; if (Bu) { Bu.him.value.set(x, 0, 1 - air); const wv = ph === 'sense' ? out(k / 1.7) : 0; Bu.wave.value.set(x, 0, wv * 15, ph === 'sense' ? 1 - sm(0.7, 1, k / 1.7) : 0); }
    const col = Math.round(x / PITCH), next = (n + 1) * 2;
    this.board?.set(x, 0, (i, j, f) => (j === 0 && i <= col && i > col - 7 && ((i & 1) === 0) ? 0.75 - (col - i) * 0.1 : 0) + (ph === 'go' && j === 0 && i === next ? 0.9 : 0) + (f > 0.94 ? 0.6 * sm(0.2, 0.5, Math.sin(t * 1.3 + f * 900)) : 0));
    // ---- the ghosts
    const G = this.ghosts, all = mode === 'card' || this.demo ? [] : think?.odds ?? [], narrow = asp < 1.5, opts = foe && all.length > 2 ? [all[0], all.find((o, i) => i && o[0] === think.pick) ?? all[1]] : all, /* two is all that fits beside a rival: the third lands on the first */ hero = mode === 'hero', spread = narrow ? 1.12 : hero ? 1.5 : 1.85;
    const spots = foe ? [[-1.5, -0.2], [0.25, -2.7], [-1.5, 1.2]] : opts.length === 2 ? [[-spread * 0.82, 0.25], [spread * 0.82, 0.25]] : hero ? [[-1.2, -1.7], [1.35, -1.1], [0.05, -4.4]] : narrow ? [[-spread, -0.35], [spread, -0.35], [0.05, -3.3]] : [[-spread, 0.1], [spread, 0.1], [spread * 1.75, -1.5]];
    const labels = []; G.forEach((q, i) => {
      const o = opts[i]; let a = 0, p = 0; if (o && ph === 'weigh') { const s = k - 0.12 - i * 0.16; p = back(s / 0.5); a = sm(0, 0.3, s); } else if (o && ph === 'pick') { const did = o[0] === think.pick; p = did ? 1 - out(k / 0.2) : 1; a = did ? 1 - sm(0.08, 0.24, k) : 1 - out(k / 0.35); }
      q.scene.visible = a > 0.01; if (!q.scene.visible) return; const did = o[0] === think.pick; q.u.a.value = a * (ph === 'pick' && !did ? 0.5 : 0.62 + 0.38 * cl(o[1] / 60)); q.u.time.value = t;
      const [dx, dz] = spots[i], fall = ph === 'pick' && !did ? out(k / 0.35) : 0; q.scene.position.set(x + dx * p, -fall * 1.1, dz * p); q.scene.rotation.y = lean + this.spin + dx * -0.10; q.scene.scale.setScalar(mix(0.6, 1, cl(p)));
      const c = CLIP[o[0]] ?? 'slash', d = (b.clips[c] ?? b.clips.idle).duration; posed(q, [[c, ph === 'weigh' ? Math.max(0, k - 0.3 - i * 0.16) % (d + 0.35) : k * 0.2 + d * 0.4, 1]]);
      labels.push({ o, did, a: a * (ph === 'pick' && !did ? 1 - fall : 1), p: q.scene.position, k: ph === 'pick' ? 1 : sm(0.35, 1.2, k - i * 0.12) }); });
    // ---- the camera
    const tan = Math.tan((28 * Math.PI) / 360), H2 = b.tall / 1.78;
    const card = mode === 'card', far = { x: x + (foe ? 0.75 : 0), y: (card ? 1.0 : 0.93) * H2, d: Math.max((mode === 'hero' ? 1.62 : card ? 1.12 : 1.34) * H2 / tan, (foe ? 2.35 : card ? 0.86 : narrow ? 1.02 : 1.9) / (tan * asp)), up: this.o.tip ?? 0.9, side: 0 }; far.d *= this.o.zoom ?? 1; far.y += this.o.rise ?? 0;
    const wideD = Math.max(far.d, foe ? 2.75 / (tan * asp) : narrow ? (spread + 0.62) / (tan * asp) : far.d), shot = { ...far };
    const near = b.agent ? 0.46 : 0.2, close = { y: b.eyeY, d: Math.max(near / tan, near / (tan * asp)) };
    if (mode === 'face') Object.assign(shot, { y: close.y - 0.07, d: Math.max((b.agent ? 0.62 : 0.185) / tan, (b.agent ? 0.62 : 0.21) / (tan * asp)), up: 0.02 });
    else if (ph === 'eyes' && mode !== 'plain') { const z = sm(TURN.eyes - 0.65, TURN.eyes, k), cr = k * 0.05; if (z < 1) { shot.y = mix(close.y, far.y, z); shot.d = mix(close.d * (1.12 - cr), far.d, z * z); shot.up = mix(0, far.up, z); } }
    else if (ph === 'weigh') { const z = sm(0, 1, k); shot.d = mix(far.d, opts.length ? wideD : far.d, z); }
    else if (ph === 'pick' && !this.demo) { const z = sm(0, 0.18, k) * (1 - sm(0.9, TURN.pick, k)); shot.d = k < 0.18 ? mix(wideD, far.d * 0.84, z) : mix(far.d, far.d * 0.84, z); const hit = Math.exp(-Math.pow((k - 0.42) * 5, 2)) * 0.05; shot.x += Math.sin(k * 90) * hit; shot.y += Math.cos(k * 77) * hit; }
    const eyeing = mode === 'face' ? 1 : ph === 'eyes' && mode !== 'plain' ? 1 - sm(TURN.eyes - 0.65, TURN.eyes, k) : 0;
    let hx = 0; if (eyeing > 0) { b.scene.updateMatrixWorld(true); const v = new THREE.Vector3(); b.head.getWorldPosition(v); hx = (v.x - x) * eyeing; shot.y = mix(shot.y, v.y + (b.agent ? 0.03 : 0.105 - (mode === 'face' ? 0.03 : 0)), eyeing); this.eyeAt = v; }
    b.scene.rotation.y = mix(b.scene.rotation.y, mode === 'face' ? 0.12 + this.spin : 0.08, eyeing);
    if (this.o.lift) shot.y += this.o.lift * (shot.d / far.d) * (1 - eyeing); const off = this.o.off ?? 0, dx = off * shot.d * tan * asp * (1 - eyeing * (this.o.eyeOff ?? 0)); // he may stand to one side, to leave room for words
    const px = shot.x + hx - dx; this.cam.aspect = asp; this.cam.position.set(px + (this.o.orbit ?? 0) * shot.d * (1 - eyeing) + Math.sin(t * 0.4) * 0.06, shot.y + shot.up * (shot.d / 7), shot.d); this.cam.lookAt(px, shot.y, 0); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    // ---- the big eye behind him
    const v = new THREE.Vector3(x, 1.05 * H2, -3).project(this.cam); U.eye.value.set(v.x * asp, v.y + (narrow ? 0.12 : 0.1)); U.asp.value = asp; U.size.value = narrow ? Math.min(0.62, asp * 0.86) : 0.66; U.open.value = mode === 'face' ? (this.o.shut ? 0 : out((t - 0.9) / 0.6)) : eyeing > 0.5 ? 0 : ph === 'eyes' ? out((k - TURN.eyes + 0.5) / 0.5) : ph === 'go' ? 1 - 0.0 : 1; U.think.value = ph === 'sense' ? sm(0, 0.5, k) * 0.5 : ph === 'weigh' && opts.length ? 1 : ph === 'pick' && opts.length ? 1 - out(k / 0.3) : 0; U.spin.value = t * 0.12 + (ph === 'weigh' ? k * 0.35 : 0); U.time.value = t;
    // ---- the picture
    if (this.land) { this.land.scene(this.sc); this.land.set(t, this.cam); }
    shared.px.value.set(W / 2, H / 2); shared.sun.value.set(0.55, 0.8, 0.75).normalize();
    r.setViewport(0, 0, W, H); r.setScissor(0, 0, W, H); r.setScissorTest(true); r.render(this.sc, this.cam);
    const c = this.g; c.drawImage(r.domElement, 0, sizes.h - H, W, H, 0, 0, W, H);
    this.words(c, W, H, dpr, { ph, k, t, think, labels, eyeing, x, n });
    this.o.paint?.(c, W, H, dpr, { ph, k, t, think, labels, eyeing });
  }
  /** Gives the bodies back, so that the next picture can use them. */
  close() { this.on = false; cells.delete(this); for (const b of [this.b, this.f2]) if (b) { this.sc.remove(b.scene); b.busy = false; } this.b = this.f2 = null; this.who = null; this.job = -1; }
  at(p, up) { const v = new THREE.Vector3(p.x, p.y + up, p.z).project(this.cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; }
  words(c, W, H, s, { ph, k, t, think, labels, eyeing, x, n }) {
    if (this.o.mode === 'face') return; const HI = this.P.hi, card = this.o.mode === 'card', N = this.o.name ?? (m => m), f = Math.min(W, H * 0.9) / s;
    c.textBaseline = 'alphabetic';
    // the two bars of a close shot, like a lid opening
    if (eyeing > 0) { const o = ph === 'eyes' ? sm(0.05, 0.5, k) : 1, bar = H * (0.5 - 0.36 * o) * eyeing; c.fillStyle = INK; if (bar > 0.5 && ph === 'eyes') { c.fillRect(0, 0, W, bar * (1 - 0.7 * sm(0.5, 1.2, k))); c.fillRect(0, H - bar * (1 - 0.7 * sm(0.5, 1.2, k)), W, H); } }
    if (!think || card) return;
    // the page he wrote flies up into his eye, where he keeps it
    if (ph === 'go' && this.o.pages?.length) { const q = cl((k - 0.1) / 1.05), a = sm(0, 0.1, q) * (1 - sm(0.86, 1, q)); if (a > 0) { const [u, v] = this.at(this.b.scene.position, 1.2), E = this.sky.material.uniforms.eye.value, ex = (E.x / (W / H) + 1) / 2 * W, ey = (1 - E.y) / 2 * H, e = q * q * (3 - 2 * q), z = mix(1, 0.28, e * e), F = Math.max(13, Math.min(20, W / s / 34)) * s, tx = this.o.pages[n % this.o.pages.length]; c.save(); c.translate(mix(u * W, ex, e), mix(v * H, ey, e) - Math.sin(Math.PI * e) * H * 0.05); c.rotate(-0.12 * e); c.scale(z, z); c.globalAlpha = a; c.font = `500 ${F}px XOMind`; const tw = Math.min(W * 0.8, c.measureText(tx).width + F * 2); c.fillStyle = INK; c.beginPath(); c.roundRect(-tw / 2, -F * 1.5, tw, F * 3, F * 0.7); c.fill(); c.fillStyle = HI; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tx, 0, F * 0.05, tw - F * 1.4); c.restore(); c.textBaseline = 'alphabetic'; } }
    // a percentage over each ghost
    for (const l of labels) { const [u, v] = this.at(l.p, this.b.agent ? 1.5 : 1.62), big = Math.max(card ? 17 : 24, Math.min(card ? 24 : 54, f * (card ? 0.12 : 0.075))) * s * (this.o.tag ?? 1), full = !card || W / s > 230, x = cl(u * W, big * 1.25, W - big * 1.25), y = Math.max(v * H, big * 2.1); c.globalAlpha = l.a; c.textAlign = 'center';
      { const w = big * 2.35, h = big * (full ? 1.72 : 1.12), won = l.did && k > 1.6 && ph === 'weigh'; c.fillStyle = won ? HI : INK; c.beginPath(); c.roundRect(x - w / 2, y - h + big * 0.2, w, h, big * 0.26); c.fill(); c.beginPath(); c.moveTo(x - big * 0.2, y + big * 0.18); c.lineTo(x + big * 0.2, y + big * 0.18); c.lineTo(x, y + big * 0.42); c.fill(); l.won = won; }
      c.font = `900 ${big}px XOPlay`; c.fillStyle = '#fff'; c.fillText(Math.round(l.o[1] * l.k) + '%', x, y); if (full) { c.font = `600 ${big * 0.46}px XOPlay`; c.fillStyle = l.won ? '#fff' : LILAC; c.fillText(N(l.o[0]), x, y - big * 0.9); } }
    c.globalAlpha = 1;
    // the move he picked, thrown across the picture
    if (ph === 'pick' && !this.o.quiet && !this.demo) { const a = sm(0.05, 0.16, k) * (1 - sm(1.15, 1.45, k)), z = 1 + (1 - out((k - 0.05) / 0.3)) * 0.8; if (a > 0.01) { const name = N(think.pick); let z0 = Math.min(card ? 44 : 150, f * (card ? 0.24 : 0.26)) * s; c.font = `italic 900 ${z0}px XOPlay`; const w = c.measureText(name).width; if (w > W * 0.88) z0 *= (W * 0.88) / w; const cx = W * (0.5 + (this.o.off ?? 0) * 0.5);
      c.save(); c.globalAlpha = a; c.translate(cx, H * (this.o.pickY ?? 0.9)); c.transform(z, 0, 0, z, 0, 0); c.font = `italic 900 ${z0}px XOPlay`; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = z0 * 0.16; c.strokeStyle = INK; c.strokeText(name, 0, 0); c.fillStyle = '#fff'; c.fillText(name, 0, 0); c.restore(); } }
  }
}

// ---- a small board of streets: dice, pawns, towers. It is what Lofi of Wall Street shows until its own characters are here ----
const FLATV = 'varying vec3 n,c; void main(){ n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal); c=instanceColor; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }';
const FLATF = 'varying vec3 n,c; void main(){ float k=n.y>.6?1.:n.z>.45?.78:n.x>.4?.62:.5; gl_FragColor=vec4(c*mix(vec3(.62,.66,1.),vec3(1.),smoothstep(.45,1.,k))*mix(.72,1.,k),1.); }';
const HUES = ['#4b32ff', '#8f7dff', '#ffffff', '#cfc7ff', '#0c0920', '#58b4ff'].map(rgb), hash = x => { const v = Math.sin(x * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
class Lot { // many of one shape
  constructor(g, n, parent) { this.m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ vertexShader: FLATV, fragmentShader: FLATF }), n); this.m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); this.m.frustumCulled = false; parent.add(this.m); this.n = 0; this.o = new THREE.Object3D(); }
  put(x, y, z, sx, sy, sz, hue, rx = 0, ry = 0, rz = 0) { const o = this.o, c = HUES[hue]; o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, ry, rz); o.updateMatrix(); this.m.setMatrixAt(this.n, o.matrix); this.m.instanceColor.setXYZ(this.n++, c.x, c.y, c.z); }
  done() { this.m.count = this.n; this.n = 0; this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor.needsUpdate = true; }
}
// the four yetis, small, for the board on the map (the game's own light models)
let yetis = null;
const loadYetis = () => (yetis ??= new GLTFLoader().loadAsync('look/yetis.glb').then(g => [0, 1, 2, 3].map(i => {
  const o = cloneRig(g.scene), mats = new Map(); o.traverse(m => { if (!m.isMesh) return; m.frustumCulled = false; m.material = mats.get(m.material) ?? (() => { const n = m.material.name, x = /glint/.test(n) ? new THREE.MeshBasicMaterial({ color: '#fff' }) : new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); mats.set(m.material, x); return x; })(); });
  o.children.concat(...o.children.map(c => c.children)).forEach(c => { const y = /^Yeti(\d)$/.exec(c.name); if (y) c.visible = +y[1] === i; });
  const box = new THREE.Box3().setFromObject(o), root = new THREE.Group(); o.scale.multiplyScalar(1 / Math.max(0.01, box.max.y - box.min.y)); root.add(o); const mix = new THREE.AnimationMixer(o), act = Object.fromEntries(['idle', 'hop', 'win'].map(n => { const a = mix.clipAction(THREE.AnimationClip.findByName(g.animations, n)); a.play(); a.setEffectiveWeight(0); return [n, a]; }));
  return { root, pose(name, t) { for (const n in act) { act[n].setEffectiveWeight(n === name ? 1 : 0); act[n].time = n === name ? t % act[n].getClip().duration : 0; } mix.update(0); } };
})));
export class MiniBoard {
  constructor() { this.g = new THREE.Group(); const box = new THREE.BoxGeometry(1, 1, 1); this.box = new Lot(box, 420, this.g); const pawn = new THREE.LatheGeometry([[0, 0], [0.13, 0], [0.13, 0.05], [0.06, 0.12], [0.045, 0.26], [0.08, 0.28], [0.045, 0.3], [0.085, 0.36], [0.085, 0.42], [0.05, 0.48], [0, 0.5]].map(p => new THREE.Vector2(...p)), 18); this.pawn = new Lot(pawn, 4, this.g); this.disc = new Lot(new THREE.CylinderGeometry(0.5, 0.5, 1, 14), 60, this.g); this.L = 5.2; loadYetis().then(y => { this.y = y; y.forEach(q => this.g.add(q.root)); }).catch(e => console.error(e)); }
  spot(i) { i = ((i % 24) + 24) % 24; const s = Math.floor(i / 6), k = i % 6; let x = -1.62 + k * 0.54, z = 1.62; for (let q = 0; q < s; q++) [x, z] = [z, -x]; return [x, z]; }
  set(t) { t = Math.max(0, t);
    const n = Math.floor(t / this.L), u = t - n * this.L, B = this.box, first = n - (n % 20), pos = [0, 6, 12, 18], lvl = {}; let now = null;
    for (let i = first; i <= n; i++) { const p = i % 4, st = 3 + Math.floor(hash(i) * 6), from = pos[p]; if (i === n) { now = { p, st, from }; } pos[p] = from + st; const at = pos[p] % 24; if (i < n && at % 6) lvl[at] = Math.min(3, (lvl[at] ?? 0) + 1); }
    B.put(0, -0.1, 0, 3.86, 0.16, 3.86, 4); B.put(0, 0.0, 0, 2.66, 0.06, 2.66, 0);
    const hopT = u - 1.1, step = cl(hopT / 0.26, 0, now.st), land = 1.1 + now.st * 0.26, at = (now.from + now.st) % 24;
    for (let i = 0; i < 24; i++) { const [x, z] = this.spot(i), corner = i % 6 === 0, hot = i === at && u > land; B.put(x, 0.03 + (hot ? 0.04 * Math.exp(-(u - land) * 4) : 0), z, 0.5, 0.1, 0.5, corner ? 2 : hot ? 2 : lvl[i] ? 1 : 0); if (!corner && !hot) { const s = Math.floor(i / 6), a = 0.18; B.put(x + (s === 1 ? -a : s === 3 ? a : 0), 0.085, z + (s === 0 ? -a : s === 2 ? a : 0), s % 2 ? 0.1 : 0.46, 0.02, s % 2 ? 0.46 : 0.1, [2, 3, 1, 2][s]); } }
    const tower = (i, h, k = 1) => { const [x, z] = this.spot(i), s = Math.floor(i / 6), ix = s === 1 ? -0.42 : s === 3 ? 0.42 : 0, iz = s === 0 ? -0.42 : s === 2 ? 0.42 : 0, H = (0.28 + h * 0.36) * k; B.put(x + ix, 0.03 + H / 2, z + iz, 0.34, H, 0.34, h > 2 ? 2 : h > 1 ? 1 : 3); B.put(x + ix, 0.03 + H + 0.02, z + iz, 0.38, 0.04, 0.38, 4); for (let f = 0; f < Math.floor(H / 0.2); f++) B.put(x + ix, 0.14 + f * 0.2, z + iz, 0.355, 0.05, 0.2, 4); };
    for (const i in lvl) tower(+i, lvl[i]);
    const done = land + 1.0, done0 = done; if (at % 6 && u > done) tower(at, Math.min(3, (lvl[at] ?? 0) + 1), back((u - done) / 0.35));
    if (u > done && at % 6) for (let i = 0; i < 9; i++) { const q = (u - done) / 0.9, a = i * 0.7, [x, z] = this.spot(at); if (q < 1) this.disc.put(x + Math.cos(a) * q * 0.8, 0.3 + Math.sin(Math.PI * q) * (0.7 + hash(i) * 0.6), z + Math.sin(a) * q * 0.8, 0.13, 0.03, 0.13, 2, q * 9, a, 0); }
    for (let p = 0; p < 4; p++) { let a = pos[p], y = 0.08; if (p === now.p) { a = now.from + step; const f = step % 1; y += Math.sin(Math.PI * f) * 0.3; } const i = Math.floor(a), f = a - i, [x0, z0] = this.spot(i), [x1, z1] = this.spot(i + 1), dx = (p % 2) * 0.16 - 0.08, dz = (p > 1 ? 1 : 0) * 0.16 - 0.08; if (this.y) { const Y = this.y[p], go = p === now.p && step > 0 && step < now.st; Y.root.position.set(mix(x0, x1, f) + dx * 2.2, y, mix(z0, z1, f) + dz * 2.2); Y.root.rotation.y = go ? Math.atan2(x1 - x0, z1 - z0) : 0.35 + p * 0.1; Y.root.scale.setScalar(1.05); Y.pose(go ? 'hop' : p === now.p && u > done0 && at % 6 ? 'win' : 'idle', go ? f * 0.8 : p === now.p && u > done0 ? u - done0 : t + p); } else this.pawn.put(mix(x0, x1, f) + dx, y, mix(z0, z1, f) + dz, 1.15, 1.15, 1.15, [2, 3, 5, 1][p]); if (p === now.p) this.who = [mix(x0, x1, f), y, mix(z0, z1, f)]; }
    const roll = cl(u / 0.9), d1 = 1 + (now.st >> 1), d2 = now.st - (now.st >> 1); for (const [s, v] of [[-1, d1], [1, d2]]) { const y = 0.26 + Math.abs(Math.sin(roll * Math.PI * 2.5)) * (1 - roll) * 1.5, r = (1 - out(roll)) * 9 * s, x = s * 0.3, z = 0.15 * s; B.put(x, y, z, 0.42, 0.42, 0.42, 3, r, r * 0.7 + 0.4 * s, r * 0.5); if (roll >= 1) { const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]] }[Math.min(5, v)] ?? [[0, 0]], a = 0.4 * s; for (const [i, j] of P) { const px = i * 0.11, pz = j * 0.11; this.disc.put(x + px * Math.cos(a) + pz * Math.sin(a), y + 0.215, z - px * Math.sin(a) + pz * Math.cos(a), 0.085, 0.012, 0.085, 4); } } }
    B.done(); this.pawn.done(); this.disc.done(); this.now = { ...now, u, land, done, n };
  }
}
// ---- the four players of Lofi of Wall Street, from the picture their game made. Their own eyelids are pulled down and let up again ----
const PLAYERS = [ // to swap the art: a new art/lofi-players.jpg (2000 x 760) and these numbers. Where each stands, and for each eye: lid from x to x, its top and edge, the lower lid, and the two corners of the eye
  { x: 290, eyes: [[203, 254, 214, 229, 267, 244, 241], [288, 346, 212, 229, 267, 244, 253]] },
  { x: 755, eyes: [[681, 740, 208, 222, 267, 248, 239], [770, 837, 208, 222, 267, 242, 254]] },
  { x: 1240, eyes: [[1161, 1226, 217, 239, 267, 254, 250], [1259, 1317, 217, 239, 267, 250, 256]] },
  { x: 1695, eyes: [[1642, 1712, 212, 227, 268, 253, 247], [1741, 1802, 212, 226, 268, 249, 252]] }];
let players = null;
export class PlayerShow {
  constructor(canvas, opt = {}) {
    this.canvas = canvas; this.g = canvas.getContext('2d'); this.o = opt; this.on = true; this.seen = true; this.t0 = performance.now(); players ??= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'art/lofi-players.webp'; });
    new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; }, { rootMargin: '80px' }).observe(canvas); cells.add(this); if (!ticking) { ticking = true; requestAnimationFrame(tick); }
    this.ready = players.then(i => { this.b = i; this.t0 = performance.now(); canvas.classList.add('ready'); });
  }
  close() { this.on = false; cells.delete(this); }
  draw(t) {
    if (!this.b) return; const cv = this.canvas, cw = cv.clientWidth, ch = cv.clientHeight; if (!cw || !ch) return; const still = calm() && clock.manual === null; if (still) t = 1.6; t = Math.max(0, t);
    const dpr = clock.manual !== null ? devicePixelRatio : Math.min(devicePixelRatio || 1, cap), W = Math.round(cw * dpr), H = Math.round(ch * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    // the picture moves from one to the next, and each opens his eyes as it reaches him
    const T = 3.6, n = Math.floor(t / T), u = t - n * T, go = sm(T - 0.75, T, u), a = n % 4, b = (n + 1) % 4, wide = this.o.wide, near = wide ? 700 : 560, h = near * (1 - 0.05 * Math.sin(Math.PI * Math.min(1, u / (T - 0.5)))), w = h * W / H, k = H / h;
    const x = cl(mix(PLAYERS[a].x, PLAYERS[b].x, go) + (wide ? 0 : -8), w / 2, 2000 - w / 2), y = wide ? 380 : 330, c = this.g; c.setTransform(k, 0, 0, k, W / 2 - x * k, H / 2 - Math.max(h / 2, y - 0) * k); c.imageSmoothingQuality = 'high'; c.drawImage(this.b, 0, 0);
    PLAYERS.forEach((d, i) => { const blink = Math.max(0, 1 - Math.abs(((t * 0.23 + i * 0.29) % 1) - 0.5) / 0.022); let shut = blink; if (i === a) shut = Math.max(blink, 1 - sm(0.25, 0.7, u)) ; else if (!wide || i !== (n + 3) % 4) shut = Math.max(blink, wide ? 0 : 1); if (!wide && i === (n + 3) % 4 && u < 0.2) shut = blink; if (still) shut = 0; if (shut > 0.01) d.eyes.forEach(e => this.lid(e, shut)); });
    c.setTransform(1, 0, 0, 1, 0, 0);
  }
  lid([x0, x1, top, edge, low, yl, yr], k) { const c = this.g, m = (x0 + x1) / 2, y = mix(edge, low, k); c.save(); c.beginPath(); c.moveTo(x0, yl); c.quadraticCurveTo(m, 2 * edge - (yl + yr) / 2 - 9, x1, yr); c.quadraticCurveTo(m, 2 * y - (yl + yr) / 2 + 1, x0, yl); c.clip(); c.drawImage(this.b, x0, top, x1 - x0, edge - top, x0 - 1, edge - 8, x1 - x0 + 2, y - edge + 10); c.restore(); c.beginPath(); c.moveTo(x0, yl); c.quadraticCurveTo(m, 2 * y - (yl + yr) / 2, x1, yr); c.strokeStyle = '#0a1450cc'; c.lineWidth = 3.2; c.lineCap = 'round'; c.stroke(); }
}

// ---- the map: one agent, one ID, walking between the games. O's stack up for memory, X's for checks ----
const FLOORF = `varying vec3 vP; uniform vec3 a,b,lit; uniform vec4 pulse; void main(){ vec2 g=vP.xz/1.1; vec2 id=floor(g), f=fract(g)-.5; float o=mod(id.x+id.y,2.); float l=length(f); float ring=smoothstep(.028,.012,abs(l-.115)); vec2 q=abs(vec2(f.x+f.y,f.x-f.y))*.7071; float x=smoothstep(.030,.014,min(q.x,q.y))*step(max(q.x,q.y),.15); float m=mix(ring,x,o); float d=length(vP.xz-vec2(0.,-2.)); float w=exp(-pow((distance(vP.xz,pulse.xy)-pulse.z)*.9,2.))*pulse.w; vec3 c=mix(b,a,smoothstep(3.,19.,d)); c+=m*mix(vec3(.12,.08,.42),lit,w)*smoothstep(20.,8.,d); gl_FragColor=vec4(c,1.); }`;
export const STOPS = { hub: [0, 2.4], scar: [-5.6, -1.9], wall: [5.6, -1.9], yours: [0, -6.6], walrus: [-4.6, 4.1], sui: [4.6, 4.1] };
export const STEPS = [['id', 2.6, 'hub'], ['go', 1.9, 'hub', 'scar'], ['read', 1.5, 'scar'], ['play', 3.0, 'scar'], ['save', 2.4, 'scar'], ['go', 3.4, 'scar', 'wall'], ['read', 1.6, 'wall'], ['play', 2.8, 'wall'], ['go', 3.2, 'wall', 'yours'], ['plug', 3.4, 'yours'], ['go', 2.2, 'yours', 'hub']];
const LOOP = STEPS.reduce((t, s) => t + s[1], 0);
const path = (a, b, k) => { // from stop to stop, by way of the hub
  const A = STOPS[a], B = STOPS[b], H = STOPS.hub, L = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]); const pts = a === 'hub' || b === 'hub' ? [A, B] : [A, [0, -1.6], B]; let tot = 0; for (let i = 1; i < pts.length; i++) tot += L(pts[i - 1], pts[i]); let d = k * tot;
  for (let i = 1; i < pts.length; i++) { const l = L(pts[i - 1], pts[i]); if (d <= l || i === pts.length - 1) { const u = Math.min(1, d / l); return [mix(pts[i - 1][0], pts[i][0], u), mix(pts[i - 1][1], pts[i][1], u), Math.atan2(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])]; } d -= l; } };
export class AtlasMap {
  constructor(canvas, opt = {}) {
    this.canvas = canvas; this.g = canvas.getContext('2d'); this.o = opt; this.on = true; this.seen = true; this.t0 = performance.now(); this.step = -1;
    this.sc = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(26, 1, 0.1, 90); const P = { top: '#3a22e6', side: '#0a0438', far: '#07060c', lit: '#e9e5ff' };
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), new THREE.ShaderMaterial({ uniforms: { a: { value: rgb(NIGHT) }, b: { value: rgb('#150b52') }, lit: { value: rgb(YELLOW) }, pulse: { value: new THREE.Vector4() } }, vertexShader: 'varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader: FLOORF })); this.floor.rotation.x = -Math.PI / 2; this.floor.position.y = -0.55; this.sc.add(this.floor);
    this.board = new Board(this.sc, P); this.board.u.reach.value = 60; this.M = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.eul = new THREE.Euler();
    const way = []; const lay = (a, b, n) => { for (let i = 1; i < n; i++) way.push([mix(a[0], b[0], i / n), mix(a[1], b[1], i / n)]); }; const J = [0, -1.6]; lay(STOPS.hub, J, 3); way.push(J); for (const k of ['scar', 'wall', 'yours']) lay(J, STOPS[k], 5); this.way = way;
    new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; }).observe(canvas); cells.add(this); if (!ticking) { ticking = true; requestAnimationFrame(tick); }
    this.ready = Promise.all([opt.who ?? 'samurai', 'berserker'].map(async w => { const s = await get(w); const b = s.busy ? await body(w) : s; b.busy = true; this.sc.add(b.scene); return b; })).then(async ([me, rival]) => { const g = new Ghost(me); this.sc.add(g.scene); this.unknown = g;
      this.mini = new MiniBoard(); this.mini.g.position.set(STOPS.wall[0] + 0.75, 0.02, STOPS.wall[1] - 0.2); this.mini.g.scale.setScalar(0.92); this.sc.add(this.mini.g, new THREE.HemisphereLight('#ffffff', '#5a78ff', 2.4)); const sun = new THREE.DirectionalLight('#ffffff', 2.2); sun.position.set(3, 8, 6); this.sc.add(sun);
      await prepare(this.sc, this.cam); Object.assign(this, { me, rival }); this.t0 = performance.now(); canvas.classList.add('ready'); });
  }
  at(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.cam); return [(v.x + 1) / 2, (1 - v.y) / 2]; }
  tile(w, x, y, z, s, h, tall = 1, ry = 0) { const S = this.board.sets[w], i = this.k[w]++; this.eul.set(0, ry, 0); this.q.setFromEuler(this.eul); this.M.compose(new THREE.Vector3(x, y, z), this.q, new THREE.Vector3(s, tall, s)); S.setMatrixAt(i, this.M); S.geometry.attributes.h.setX(i, h); }
  draw(t) {
    if (!this.me) return; const cv = this.canvas, cw = cv.clientWidth, ch = cv.clientHeight; if (!cw || !ch) return;
    if (calm() && clock.manual === null) t = 8.2;
    const dpr = clock.manual !== null ? devicePixelRatio : Math.min(devicePixelRatio || 1, cap, cw > 900 ? 1.5 : 2), W = Math.round(cw * dpr), H = Math.round(ch * dpr); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const r = renderer(); if (sizes.w < W || sizes.h < H) { sizes.w = Math.max(sizes.w, W); sizes.h = Math.max(sizes.h, H); r.setSize(sizes.w, sizes.h, false); }
    const n = Math.max(0, Math.floor(t / LOOP)); let u = Math.max(0, t) - n * LOOP, i = 0; while (u >= STEPS[i][1]) { u -= STEPS[i][1]; i++; } const [kind, len, a, b] = STEPS[i], k = u / len; if (i !== this.step) { this.step = i; this.o.onStep?.(i, kind, a, b); }
    // who stands where
    const me = this.me, side = { scar: 1.0, wall: -1.75, yours: -0.5, hub: 0 }, home = s => [STOPS[s][0] + side[s], STOPS[s][1] + (s === 'hub' ? 0 : s === 'wall' ? 1.0 : 0.35), s === 'scar' ? -Math.PI / 2 + 0.35 : s === 'wall' ? Math.PI / 2 - 0.35 : 0];
    let p, moving = 0; if (kind === 'go') { const e = sm(0, 1, k), q = path(a, b, mix(e, k, 0.6)), A = home(a), B = home(b), w0 = 1 - sm(0, 0.18, k), w1 = sm(0.82, 1, k); p = [q[0] + (A[0] - STOPS[a][0]) * w0 + (B[0] - STOPS[b][0]) * w1, q[1], q[2]]; moving = sm(0, 0.05, k) * (1 - sm(0.94, 1, k)); if (moving < 1) p[2] = mix(k < 0.5 ? home(a)[2] : home(b)[2], q[2], moving); } else p = home(a);
    me.scene.position.set(p[0], 0, p[1]); me.scene.rotation.y = p[2]; me.scene.scale.setScalar(1.62);
    const strike = kind === 'play' && a === 'scar' ? ['slash', 'thrust', 'spin'][Math.min(2, Math.floor(u / 0.95))] : null, su = u % 0.95, idle = b => ['idle', loopT(b, 'idle', t), 1];
    posed(me, moving > 0.01 ? [['run', loopT(me, 'run', u * 1.35), moving], ['idle', loopT(me, 'idle', t), 1 - moving]] : strike ? [[strike, su * 1.1, 1]] : kind === 'play' ? [['bow', Math.min(1.45, u), 1]] : [idle(me)]);
    if (me.eyes) { me.eyes.lid.value = 1; me.eyes.iris.value = 1; }
    this.rival.scene.position.set(STOPS.scar[0] - 1.25, 0, STOPS.scar[1]); this.rival.scene.rotation.y = Math.PI / 2 - 0.4; this.rival.scene.scale.setScalar(1.62); posed(this.rival, strike ? [[['blockhi', 'hit', 'block'][Math.min(2, Math.floor(u / 0.95))], Math.max(0, su - 0.22), 1]] : [idle(this.rival)]);
    this.mini.set(t);
    const gh = this.unknown; gh.scene.visible = true; gh.u.a.value = 0.85; gh.u.time.value = t; gh.scene.position.set(STOPS.yours[0] + 1.6, 0, STOPS.yours[1] - 0.2); gh.scene.rotation.y = -0.4; gh.scene.scale.setScalar(1.62); posed(gh, [['stand', loopT(me, 'stand', t), 1]]);
    // the pads, the way between them, and the two stacks
    this.k = [0, 0]; const here = s => (kind !== 'go' && a === s ? 1 : kind === 'go' && b === s ? sm(0.8, 1, k) : kind === 'go' && a === s ? 1 - sm(0, 0.3, k) : 0), pads = [['hub', 0, 1.75], ['scar', 0, 3.2], ['wall', 1, 3.0], ['yours', 0, 3.2]];
    for (const [s, w, z] of pads) this.tile(w, STOPS[s][0], -0.02, STOPS[s][1], z, s === 'yours' ? 0.18 + 0.82 * here(s) + 0.14 * Math.sin(t * 3) : Math.max(here(s), s === 'hub' ? 0.5 + 0.5 : 0), 1); this.tile(0, STOPS.wall[0], -0.16, STOPS.wall[1], 1.9, here('wall') * 0.99, 0.7);
    this.way.forEach(([x, z], j) => { const d = Math.hypot(x - p[0], z - p[1]); this.tile((j + 1) & 1, x, -0.2, z, 0.52, kind === 'go' ? 1 - sm(0.5, 2.2, d) : 0, 0.6); });
    const saves = n + (i > 4 ? 1 : i === 4 ? sm(0.55, 0.75, k) : 0), stack = (s, w) => { const c = 5 + (Math.floor(saves) % 6), pop = saves % 1; for (let j = 0; j < c; j++) this.tile(w, STOPS[s][0], -0.28 + j * 0.27, STOPS[s][1], 1.05, j === c - 1 && kind !== 'go' ? 1 : 0, 0.42, j * 0.22 * (w ? 0 : 1)); return c; };
    const hO = stack('walrus', 1), hX = stack('sui', 0);
    if (kind === 'save') { const e = sm(0.05, 0.62, k); for (const [s, w, h] of [['walrus', 1, hO], ['sui', 0, hX]]) for (let j = 0; j < 3; j++) { const q = cl((e - j * 0.1) / 0.8); if (q <= 0 || q >= 1) continue; const A = STOPS[a], B = STOPS[s]; this.tile(w, mix(A[0], B[0], q), mix(1.4, h * 0.27, q) + Math.sin(Math.PI * q) * 2.4, mix(A[1], B[1], q), 0.34 - j * 0.05, 1, 0.35, t * 3 + j); } }
    if (i === 5) { const q = sm(0.1, 0.92, k), A = STOPS.walrus, B = STOPS.wall; this.tile(1, mix(A[0], B[0], q), mix(1.6, 1.0, q) + Math.sin(Math.PI * q) * 2.2, mix(A[1], B[1], q), 0.46, 1, 0.4, t * 3); } // his memory gets there with him
    this.board.sets.forEach((S, w) => { S.count = this.k[w]; S.instanceMatrix.needsUpdate = true; S.geometry.attributes.h.needsUpdate = true; }); this.board.u.him.value.set(p[0], p[1], 1); this.board.u.wave.value.set(0, 0, 0, 0);
    this.floor.material.uniforms.pulse.value.set(kind === 'read' || kind === 'plug' || kind === 'id' ? STOPS[a][0] : 0, kind === 'read' || kind === 'plug' || kind === 'id' ? STOPS[a][1] : 0, out(((u * 0.7) % 1)) * 9, kind === 'read' || kind === 'plug' || kind === 'id' ? 1 - ((u * 0.7) % 1) : 0);
    // the camera: the whole map on a wide screen, walking with him on a phone
    const asp = W / H, tan = Math.tan((26 * Math.PI) / 360), slim = asp < 1.15; this.fx = slim ? p[0] * 0.86 : 0; this.fz = slim ? mix(p[1], -0.6, 0.35) : -0.55; if (clock.manual === null) { this.sx = mix(this.sx ?? this.fx, this.fx, 0.08); this.sz = mix(this.sz ?? this.fz, this.fz, 0.08); } else { this.sx = this.fx; this.sz = this.fz; }
    const need = Math.max((slim ? 3.3 : 8.5) / (tan * asp), (slim ? 4.3 : 4.75) / tan), tilt = 0.6; this.cam.aspect = asp; this.cam.position.set(this.sx, Math.sin(tilt) * need, this.sz + Math.cos(tilt) * need); this.cam.lookAt(this.sx, 0.5, this.sz); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    shared.px.value.set(W / 2, H / 2); shared.sun.value.set(0.55, 0.8, 0.75).normalize(); r.setViewport(0, 0, W, H); r.setScissor(0, 0, W, H); r.setScissorTest(true); r.render(this.sc, this.cam); const c = this.g; c.drawImage(r.domElement, 0, sizes.h - H, W, H, 0, 0, W, H);
    // names on the map
    const s = dpr, z = Math.max(13, Math.min(20, cw / 62)) * s; c.textAlign = 'center'; c.textBaseline = 'middle';
    const put = [], plate = (x, y, zz, big, small, hot) => { const [ux, uy] = this.at(x, y, zz); let px = ux * W, py = uy * H; c.font = `800 ${z}px XOPlay`; const w1 = c.measureText(big).width; c.font = `500 ${z * 0.84}px XOMind`; const w2 = small ? c.measureText(small).width : 0, w = Math.max(w1, w2) + z * 1.3, h = small ? z * 2.75 : z * 1.8; if (px < -w * 0.1 || px > W + w * 0.1) return; px = cl(px, w / 2 + 4 * s, W - w / 2 - 4 * s); py = cl(py, h / 2 + 4 * s, H - h / 2 - 4 * s); if (put.some(q => Math.abs(q[0] - px) < (q[2] + w) / 2 && Math.abs(q[1] - py) < (q[3] + h) / 2)) return; put.push([px, py, w, h]); c.fillStyle = hot ? ROYAL : INK; c.beginPath(); c.roundRect(px - w / 2, py - h / 2, w, h, z * 0.5); c.fill(); c.fillStyle = '#fff'; c.font = `800 ${z}px XOPlay`; c.fillText(big, px, py - (small ? z * 0.52 : 0)); if (small) { c.fillStyle = hot ? '#fff' : LILAC; c.font = `500 ${z * 0.84}px XOMind`; c.fillText(small, px, py + z * 0.62); } };
    const on = q => kind !== 'go' && a === q, line = q => (on(q) ? { read: a === 'wall' ? 'knows him already, no login' : 'ID accepted', play: 'he plays for himself', save: 'result and memory saved', plug: 'every agent can already play', id: 'one login' }[kind] : null);
    plate(STOPS.scar[0], 3.9, STOPS.scar[1], 'Scarblade', line('scar') ?? 'game 1', on('scar')); plate(STOPS.wall[0], 3.9, STOPS.wall[1], 'Lofi of Wall Street', line('wall') ?? 'game 2', on('wall')); plate(STOPS.yours[0], 3.7, STOPS.yours[1], 'Your game', line('yours') ?? 'plug in here', on('yours'));
    plate(STOPS.walrus[0], -0.4, STOPS.walrus[1] + 1.25, 'Walrus', 'his memory', kind === 'save' && k > 0.55); plate(STOPS.sui[0], -0.4, STOPS.sui[1] + 1.25, 'Sui', 'every result, checkable', kind === 'save' && k > 0.55);
    if (this.o.id) { const [ux, uy] = [p[0], p[1]]; plate(ux, -0.1, uy + 0.95, this.o.id, null, false); }
  }
}

// ---- the banners, one still picture for each game (made with tools/banner.mjs) ----
export async function poster(kind, w, h, look = {}) {
  await fonts(); const d = new Display(document.createElement('canvas'), { mode: 'stage' }); d.on = false; const { sc, cam } = d, r = renderer(), asp = w / h, U = d.sky.material.uniforms; r.setSize(w, h, false); sizes.w = w; sizes.h = h; const set = (b, x, z, ry, s, pose) => { b.scene.position.set(x, look.y ?? 0, z); b.scene.rotation.y = ry; b.scene.scale.setScalar(s); sc.add(b.scene); posed(b, pose); b.scene.updateMatrixWorld(true); };
  const B = d.board, add = []; cam.aspect = asp; cam.fov = 30;
  if (kind === 'scarblade') {
    const a = await body('samurai'), b = await body('berserker'); a.eyes.iris.value = 1; a.eyes.lid.value = 1; b.eyes.lid.value = 1; b.eyes.iris.value = 0;
    set(a, ...(look.a ?? [-0.95, 0, Math.PI / 2 - 0.35, 1]), [[look.ac ?? 'slash', look.at ?? 0.3, 1]]); set(b, ...(look.b ?? [1.0, -0.1, -Math.PI / 2 + 0.4, 1.06]), [[look.bc ?? 'chop', look.bt ?? 0.42, 1]]); a.glow(0.9); b.glow(0.9);
    B.set(0, 0, (i, j, f) => (j === 0 && Math.abs(i) < 2 ? 1 : f > 0.9 ? 1 : 0)); B.u.him.value.set(0, 0, 0.0); cam.position.set(...(look.cam ?? [0.1, 0.55, 5.6])); cam.lookAt(...(look.to ?? [0.1, 1.02, 0])); U.eye.value.set(look.ex ?? 0, look.ey ?? 0.22); U.size.value = look.es ?? 0.78;
  } else {
    throw new Error('That game brings its own banner.');
  }
  U.open.value = 1; U.asp.value = asp; U.think.value = look.think ?? 0; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); shared.px.value.set(w / 2, h / 2); shared.sun.value.set(0.55, 0.8, 0.75).normalize(); r.setViewport(0, 0, w, h); r.setScissorTest(false); r.render(sc, cam); const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(r.domElement, 0, 0); return c.toDataURL('image/png');
}

// ---- the LOFI coin. Its face is one picture, art/lofi-face.webp (square). Give a new one a new name: phones keep pictures for a month ----
let coinage = null;
const mintCoin = () => (coinage ??= (async () => {
  const face = await new THREE.TextureLoader().loadAsync('art/lofi-face.webp'); face.colorSpace = THREE.SRGBColorSpace; face.anisotropy = 8;
  const sc = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer()); sc.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose(); if (sizes.w) renderer().setSize(sizes.w, sizes.h, false);
  const gold = new THREE.MeshStandardMaterial({ color: new THREE.Color('#cdc6ff').convertSRGBToLinear(), metalness: 1, roughness: 0.24, envMapIntensity: 1.5 }), enamel = new THREE.MeshStandardMaterial({ map: face, metalness: 0.25, roughness: 0.32, envMapIntensity: 1.1 });
  const g = new THREE.Group(), N = 88, sh = new THREE.Shape(); for (let i = 0; i <= N * 4; i++) { const a = i / (N * 4) * Math.PI * 2, r = 1 + [0.012, 0.012, -0.012, -0.012][i % 4]; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const edge = new THREE.ExtrudeGeometry(sh, { depth: 0.15, bevelEnabled: false }); edge.translate(0, 0, -0.075); g.add(new THREE.Mesh(edge, gold));
  const ring = new THREE.LatheGeometry([[0.8, 0.07], [0.815, 0.115], [0.835, 0.128], [0.935, 0.128], [0.965, 0.115], [0.99, 0.072]].map(p => new THREE.Vector2(...p)), 120); gold.side = THREE.DoubleSide;
  for (const s of [1, -1]) { const m = new THREE.Mesh(ring, gold); m.rotation.x = s * Math.PI / 2; g.add(m); const f = new THREE.Mesh(new THREE.CircleGeometry(0.82, 72), enamel); f.position.z = s * 0.082; if (s < 0) f.rotation.y = Math.PI; g.add(f); }
  sc.add(g); const k = new THREE.DirectionalLight('#ffffff', 2.4); k.position.set(-2, 3, 4); sc.add(k); const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 20); cam.position.set(0, 0, 4.9);
  return { sc, g, cam };
})());
const strike = (c, W, bg) => { const r = renderer(); if (sizes.w < W || sizes.h < W) { sizes.w = Math.max(sizes.w, W); sizes.h = Math.max(sizes.h, W); r.setSize(sizes.w, sizes.h, false); } r.setViewport(0, 0, W, W); r.setScissor(0, 0, W, W); r.setScissorTest(true); r.setClearColor(bg, 1); r.clear(); r.render(c.sc, c.cam); r.setScissorTest(false); return [r.domElement, 0, sizes.h - W, W, W]; };
export class CoinShow {
  constructor(canvas, bg = ROYAL) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d'); this.bg = bg; this.on = true; this.seen = true; this.t0 = performance.now(); new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; }, { rootMargin: '80px' }).observe(canvas); cells.add(this); if (!ticking) { ticking = true; requestAnimationFrame(tick); }
    this.ready = mintCoin().then(c => { this.b = c; canvas.classList.add('ready'); });
  }
  close() { this.on = false; cells.delete(this); }
  draw(t) {
    if (!this.b) return; const cw = this.canvas.clientWidth; if (!cw) return; const W = Math.round(cw * Math.min(devicePixelRatio || 1, 2)); if (this.canvas.width !== W) this.canvas.width = this.canvas.height = W;
    if (calm() && clock.manual === null) t = 0.35; this.b.g.rotation.set(0.16 * Math.sin(t * 0.8), t * 1.15, 0.05 * Math.sin(t * 0.6)); this.ctx.drawImage(...strike(this.b, W, this.bg), 0, 0, W, W);
  }
}
/** The same coin, small, for buttons and balances: 24 pictures of one half turn, cut out, in one strip. */
export async function coinStrip(px = 96, n = 24) {
  const c = await mintCoin(), cv = document.createElement('canvas'), one = document.createElement('canvas'); cv.width = px * n; cv.height = px; one.width = one.height = px; const g = cv.getContext('2d'), o = one.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < n; i++) { c.g.rotation.set(0.1, i / n * Math.PI, 0); const [b, w] = ['#000000', '#ffffff'].map(bg => { o.drawImage(...strike(c, px, bg), 0, 0, px, px); return o.getImageData(0, 0, px, px); }); for (let k = 0; k < b.data.length; k += 4) { const a = 255 - cl(w.data[k + 2] - b.data[k + 2], 0, 255); b.data[k + 3] = a; if (a) for (let j = 0; j < 3; j++) b.data[k + j] = Math.min(255, b.data[k + j] * 255 / a); } g.putImageData(b, i * px, 0); }
  return cv.toDataURL('image/png');
}
