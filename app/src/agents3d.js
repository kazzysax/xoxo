// XOXO's own agents: ten soft, furry AI agents with a screen for a face. They belong to no game; a game gives him his part when he walks in.
// Everything is made in code (no model files): shells of fur, a visor whose eyes are X's and O's, and small gear that tells them apart.
import * as THREE from 'three';
const P = (x, y, z) => new THREE.Vector3(x, y, z), TAU = Math.PI * 2;
const col = c => { const k = new THREE.Color().setStyle(c, THREE.LinearSRGBColorSpace); return P(k.r, k.g, k.b); };
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };

// root and tip of the fur, his plastic, the light in his eyes, his two eyes, his gear, how long his fur is
// eyes: 0 O, 1 X, 2 bar, 3 square, 4 smile, 5 dash, 6 dot, 7 plus, 8 arrow in, 9 diamond
export const LOOKS = [
  { root: '#2a5cf0', tip: '#9cc4ff', gear: '#ffffff', eye: '#ffd60a', L: 0, R: 0, wear: 'twin', len: 0.085 }, // Mirror
  { root: '#d89a00', tip: '#ffe14d', gear: '#1229c9', eye: '#ffffff', L: 1, R: 0, wear: 'bow', len: 0.1 }, // Showman
  { root: '#4a2fd0', tip: '#a792ff', gear: '#ffd60a', eye: '#ffd60a', L: 4, R: 6, wear: 'ears', len: 0.08 }, // Trickster
  { root: '#060a3a', tip: '#2c3fb8', gear: '#6fa4ff', eye: '#7fb2ff', L: 5, R: 5, wear: 'scarf', len: 0.08 }, // Shadow
  { root: '#8fa6e8', tip: '#ffffff', gear: '#1f3dff', eye: '#ffd60a', L: 3, R: 3, wear: 'phones', len: 0.08 }, // Scholar
  { root: '#5f8be8', tip: '#e8f3ff', gear: '#0d1a8c', eye: '#ffd60a', L: 2, R: 2, wear: 'horns', len: 0.13 }, // Avalanche
  { root: '#e05a00', tip: '#ffb53d', gear: '#060a3a', eye: '#ffffff', L: 8, R: 8, wear: 'bull', len: 0.09 }, // Charger
  { root: '#0b7fae', tip: '#7df0ee', gear: '#ffd60a', eye: '#ffd60a', L: 4, R: 4, wear: 'halo', len: 0.075 }, // Zen
  { root: '#1326c0', tip: '#4a63ff', gear: '#ffd60a', eye: '#ffd60a', L: 0, R: 1, wear: 'cape', len: 0.09 }, // Daredevil
  { root: '#6d7fb8', tip: '#d3def8', gear: '#8fe6ff', eye: '#8fe6ff', L: 9, R: 9, wear: 'ice', len: 0.095 }, // Glacier
];

// ---- fur: the same skin drawn many times, each a little further out, with fewer hairs left ----
const SHELLS = 22;
const FURV = `attribute float sh; uniform float len; varying vec3 vN,vP,vB; varying float vS;
void main(){ vS=sh; vB=position; vec3 n=normalize(normal); float w=sin(position.x*21.+position.y*9.)*cos(position.z*17.-position.y*13.); vec3 p=position+n*len*sh+vec3(w*.35,-.62,.10)*len*sh*sh;
 vec4 q=modelMatrix*vec4(p,1.); vP=q.xyz; vN=normalize(mat3(modelMatrix)*n); gl_Position=projectionMatrix*viewMatrix*q; }`;
const FURF = `uniform vec3 root,tip; uniform float dens; varying vec3 vN,vP,vB; varying float vS;
vec3 h3(vec3 p){ p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))); return fract(sin(p)*43758.5453); }
void main(){ vec3 g=vB*dens, id=floor(g); vec3 r=h3(id); vec3 f=fract(g)-.5-(r-.5)*.35; float tall=.45+.55*r.x; float t=vS/tall; if(vS>.015){ if(t>1.||length(f)>.70*(1.-t*t)+.05) discard; }
 vec3 n=normalize(vN), v=normalize(cameraPosition-vP); float l=dot(n,normalize(vec3(.5,.8,.7))); float k=smoothstep(-.55,.95,l); float rim=pow(1.-max(0.,dot(n,v)),2.4);
 vec3 c=mix(root*.62,root,smoothstep(0.,.3,vS)); c=mix(c,tip,smoothstep(.15,.95,vS)*(.66+.34*r.y)); c*=mix(vec3(.50,.52,.80),vec3(1.10,1.07,1.02),k); c+=tip*rim*.32*vS*(.35+.65*k); gl_FragColor=vec4(c,1.); }`;
const PLASV = 'varying vec3 vN,vP; void main(){ vec4 q=modelMatrix*vec4(position,1.); vP=q.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*q; }';
const PLASF = `uniform vec3 c; uniform float glow; varying vec3 vN,vP; void main(){ vec3 n=normalize(vN), v=normalize(cameraPosition-vP), s=normalize(vec3(.5,.8,.7)); float l=smoothstep(-.6,.9,dot(n,s)); float h=pow(max(0.,dot(n,normalize(s+v))),46.); float rim=pow(1.-max(0.,dot(n,v)),3.);
 vec3 k=c*mix(vec3(.42,.45,.72),vec3(1.08),l)+h*.55+rim*.22*mix(c,vec3(1.),.5); gl_FragColor=vec4(mix(k,c*1.15,glow),1.); }`;
const FACEV = 'varying vec2 q; varying vec3 vN,vP; void main(){ q=uv*2.-1.; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*p; }';
const FACEF = `varying vec2 q; varying vec3 vN,vP; uniform vec3 eye; uniform float lid,iris,L,R,time; uniform vec2 look;
float box(vec2 p,vec2 b,float r){ vec2 d=abs(p)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
float seg(vec2 p,vec2 a,vec2 b){ vec2 u=p-a,w=b-a; return length(u-w*clamp(dot(u,w)/dot(w,w),0.,1.)); }
float shape(vec2 p,float k,float side){ float w=.062;
 if(k<.5) return abs(length(p)-.150)-w; if(k<1.5) return min(seg(p,vec2(-.14),vec2(.14)),seg(p,vec2(-.14,.14),vec2(.14,-.14)))-w; if(k<2.5) return box(p,vec2(.075,.20),.075); if(k<3.5) return abs(box(p,vec2(.145),.05))-.05;
 if(k<4.5){ vec2 e=p+vec2(0.,.07); return e.y>-.01?abs(length(e)-.150)-w:length(vec2(abs(e.x)-.150,e.y))-w; } if(k<5.5) return box(p-vec2(0.,.0),vec2(.19,.058),.05); if(k<6.5) return length(p)-.115; if(k<7.5) return min(box(p,vec2(.19,.06),.05),box(p,vec2(.06,.19),.05));
 if(k<8.5){ vec2 e=vec2(p.x*side,p.y); return min(seg(e,vec2(-.11,.14),vec2(.11,0.)),seg(e,vec2(-.11,-.14),vec2(.11,0.)))-w; } vec2 e=abs(p); return abs(e.x+e.y-.17)*.707-.05; }
void main(){ vec2 a=abs(q); float se=pow(pow(a.x,3.6)+pow(a.y,3.2),1./3.4); if(se>1.) discard; vec3 n=normalize(vN), v=normalize(cameraPosition-vP);
 vec3 c=mix(vec3(.018,.028,.15),vec3(.035,.06,.30),smoothstep(-1.,1.,q.y)); vec2 p=vec2(q.x*1.42,q.y)*1.0; float z=mix(1.22,1.42,iris); float open=max(lid,.0); 
 float d=1e3; for(int i=0;i<2;i++){ float s=i==0?-1.:1.; vec2 e=(p-vec2(s*.54,.02)-look*vec2(.16,.10))/z; float k=i==0?L:R; float o=shape(vec2(e.x,e.y/max(open,.12)),k,-s)*mix(.35,1.,open); float shut=box(e,vec2(.19,.035),.03); d=min(d,mix(shut,o,smoothstep(.12,.4,open))); }
 float on=1.-smoothstep(-.012,.014,d); float gl=exp(-max(d,0.)*9.)*.50*(.55+.45*open)+exp(-max(d,0.)*3.)*.14; c+=eye*gl*(.7+.5*iris); c=mix(c,mix(eye,vec3(1.),.10+.25*iris),on); c*=.94+.06*step(.35,fract(q.y*26.));
 float sh=smoothstep(.0,.03,.17-abs(q.x*.8+q.y*.55+.62))*smoothstep(1.,.75,se); c+=vec3(.55,.7,1.)*.075*sh; float f=pow(1.-max(0.,dot(n,v)),3.); c+=vec3(.3,.5,1.)*f*.6; c=mix(c,vec3(.01,.015,.09),smoothstep(.93,.97,se)); gl_FragColor=vec4(c,1.); }`;

const lathe = pts => { const c = new THREE.SplineCurve(pts.map(p => new THREE.Vector2(...p))); const g = new THREE.LatheGeometry(c.getPoints(30), 44); g.computeVertexNormals(); return g; };
const ball = (x, y, z, n = 44, m = 30) => { const g = new THREE.SphereGeometry(1, n, m); g.scale(x, y, z); g.computeVertexNormals(); return g; };
/** Many copies of one skin, each knowing how far out it is. */
function shells(g0, n = SHELLS) {
  const g = g0.index ? g0.toNonIndexed() : g0, p = g0.attributes.position, nn = g0.attributes.normal, V = p.count, I = g0.index.array, o = new THREE.BufferGeometry();
  const pos = new Float32Array(V * n * 3), nor = new Float32Array(V * n * 3), sh = new Float32Array(V * n), ix = new Uint32Array(I.length * n);
  for (let k = 0; k < n; k++) { pos.set(p.array, k * V * 3); nor.set(nn.array, k * V * 3); sh.fill(k / (n - 1), k * V, (k + 1) * V); for (let i = 0; i < I.length; i++) ix[k * I.length + i] = I[i] + k * V; }
  o.setAttribute('position', new THREE.BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); o.setAttribute('sh', new THREE.BufferAttribute(sh, 1)); o.setIndex(new THREE.BufferAttribute(ix, 1)); return o;
}
const HEAD = [0.45, 0.385, 0.40];
let G = null;
function shapes() {
  if (G) return G; const skin = {
    head: ball(...HEAD), body: lathe([[0.001, -0.30], [0.17, -0.285], [0.285, -0.18], [0.30, -0.02], [0.245, 0.15], [0.15, 0.27], [0.001, 0.31]].map(([x, y]) => [x, y])),
    arm: (() => { const g = new THREE.CapsuleGeometry(0.078, 0.17, 8, 20); g.translate(0, -0.11, 0); return g; })(), leg: (() => { const g = new THREE.CapsuleGeometry(0.095, 0.05, 8, 20); g.translate(0, -0.05, 0); return g; })(),
    tuft: ball(0.13, 0.15, 0.13, 20, 14),
  };
  G = { skin, fur: Object.fromEntries(Object.entries(skin).map(([k, g]) => [k, shells(g, k === 'head' ? SHELLS : 16)])) };
  // the visor: a rounded patch wrapped round the front of his head, its edge tucked into the fur
  const patch = (U, V, out, tuck) => { const g = new THREE.PlaneGeometry(2, 2, 40, 26), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i), se = Math.pow(Math.pow(Math.abs(u), 3.6) + Math.pow(Math.abs(v), 3.2), 1 / 3.4), a = u * U, b = v * V, k = out - tuck * sm(0.78, 1.04, se); p.setXYZ(i, Math.sin(a) * Math.cos(b) * HEAD[0] * k, Math.sin(b) * HEAD[1] * k, Math.cos(a) * Math.cos(b) * HEAD[2] * k); } g.computeVertexNormals(); return g; };
  G.visor = patch(0.86, 0.60, 1.235, 0.09); G.rim = patch(0.95, 0.70, 1.215, 0.24);
  G.foot = ball(0.15, 0.09, 0.20, 26, 16); G.hand = ball(0.105, 0.105, 0.105, 22, 16);
  return G;
}

// ---- how he moves: poses in words, turned into clips ----
const E = new THREE.Euler(), Q = new THREE.Quaternion();
const REST = { hips: [0, 0, 0], turn: [0, 0, 0], body: [0, 0, 0], head: [0, 0, 0], armL: [0, 0, 0.42], armR: [0, 0, -0.42], legL: [0, 0, 0], legR: [0, 0, 0] };
const s = Math.sin, c = Math.cos, bump = (a, b, d, x) => sm(a, b, x) * (1 - sm(d, 1, x));
const MOVES = {
  idle: [2.6, x => ({ hips: [0, 0.012 * s(x * TAU), 0], body: [0.02 * s(x * TAU), 0, 0], head: [0.04 * s(x * TAU + 0.8), 0.13 * s(x * TAU), 0.05 * c(x * TAU)], armL: [0, 0, 0.42 + 0.06 * s(x * TAU)], armR: [0, 0, -0.42 - 0.06 * s(x * TAU)] })],
  run: [0.62, x => ({ hips: [0, 0.05 * Math.abs(s(x * TAU)), 0], body: [0.16, 0, 0.06 * s(x * TAU)], head: [-0.08, 0, -0.06 * s(x * TAU)], armL: [-0.9 * s(x * TAU), 0, 0.3], armR: [0.9 * s(x * TAU), 0, -0.3], legL: [0.85 * s(x * TAU), 0, 0], legR: [-0.85 * s(x * TAU), 0, 0] })],
  jump: [1.2, x => { const u = bump(0.12, 0.4, 0.75, x); return { hips: [0, -0.06 * (bump(0, 0.12, 0.25, x)), 0], body: [0.12 * (1 - u), 0, 0], armL: [0, 0, 0.42 + 1.9 * u], armR: [0, 0, -0.42 - 1.9 * u], legL: [-0.4 * u, 0, 0.12 * u], legR: [0.4 * u, 0, -0.12 * u], head: [-0.12 * u, 0, 0] }; }],
  point: [1.5, x => { const u = bump(0.05, 0.22, 0.75, x); return { hips: [0, 0, 0.05 * u], turn: [0, -0.25 * u, 0], body: [0.12 * u, 0, 0], armR: [-1.62 * u, 0.1, -0.42 * (1 - u)], armL: [0.5 * u, 0, 0.42], head: [0.05 * u, 0.2 * u, 0], legR: [-0.3 * u, 0, 0] }; }],
  guard: [1.5, x => { const u = bump(0.05, 0.2, 0.8, x); return { hips: [0, -0.04 * u, -0.05 * u], body: [-0.08 * u, 0, 0], armL: [-1.35 * u, 0, 0.42 - 0.95 * u], armR: [-1.35 * u, 0, -0.42 + 0.95 * u], head: [0.18 * u, 0, 0] }; }],
  slam: [1.5, x => { const u = bump(0.05, 0.3, 0.42, x), d = bump(0.42, 0.52, 0.8, x); return { hips: [0, 0.06 * u - 0.07 * d, 0], body: [-0.18 * u + 0.35 * d, 0, 0], armL: [-2.7 * u - 1.0 * d, 0, 0.2], armR: [-2.7 * u - 1.0 * d, 0, -0.2], head: [-0.2 * u + 0.1 * d, 0, 0] }; }],
  spin: [1.3, x => ({ hips: [0, 0.08 * s(x * Math.PI), 0], turn: [0, TAU * sm(0.1, 0.8, x), 0], armL: [0, 0, 0.42 + 0.9 * s(x * Math.PI)], armR: [0, 0, -0.42 - 0.9 * s(x * Math.PI)] })],
  dodge: [1.2, x => { const u = bump(0.05, 0.3, 0.65, x); return { hips: [-0.16 * u, 0.05 * s(u * 3), 0], body: [0, 0, 0.32 * u], head: [0, 0, -0.2 * u], armL: [0, 0, 0.42 + 0.8 * u], legR: [0, 0, -0.35 * u] }; }],
  kick: [1.2, x => { const u = bump(0.1, 0.32, 0.6, x); return { hips: [0, 0.03 * u, 0], body: [-0.2 * u, 0, 0], legR: [-1.5 * u, 0, 0], armL: [-0.6 * u, 0, 0.7], armR: [0.6 * u, 0, -0.7] }; }],
  nod: [1.6, x => ({ head: [0.24 * Math.max(0, s(x * TAU * 2)), 0, 0], armR: [-1.7 * bump(0.05, 0.25, 0.8, x), 0, -0.42 + 0.75 * bump(0.05, 0.25, 0.8, x)], hips: [0, 0.01 * s(x * TAU), 0] })],
  offer: [1.5, x => { const u = bump(0.05, 0.25, 0.8, x); return { body: [0.14 * u, 0, 0], armL: [-1.25 * u, 0, 0.42 - 0.3 * u], armR: [-1.25 * u, 0, -0.42 + 0.3 * u], head: [0.08 * u, 0, 0.1 * u] }; }],
  win: [1.5, x => { const u = bump(0.02, 0.15, 0.9, x); return { hips: [0, 0.09 * Math.abs(s(x * TAU * 1.5)) * u, 0], armL: [0, 0, 0.42 + 2.2 * u], armR: [0, 0, -0.42 - 2.2 * u], head: [-0.12 * u, 0, 0.08 * s(x * TAU * 1.5)] }; }],
  wave: [1.8, x => { const u = bump(0.05, 0.18, 0.85, x); return { armR: [0, 0, -0.42 - (2.0 + 0.35 * s(x * TAU * 3)) * u], head: [0, 0, 0.12 * u], hips: [0, 0.012 * s(x * TAU), 0] }; }],
  hit: [0.8, x => { const u = bump(0, 0.15, 0.5, x); return { hips: [0, 0, -0.12 * u], body: [-0.3 * u, 0, 0], head: [-0.25 * u, 0, 0], armL: [-0.7 * u, 0, 0.6], armR: [-0.7 * u, 0, -0.6] }; }],
};
const ALSO = { slash: 'point', thrust: 'point', raise: 'slam', block: 'guard', parry: 'guard', hop: 'dodge', breathe: 'nod', skill: 'win', deal: 'offer', pay: 'offer', walk: 'nod' };
let CLIPS = null;
function clips() {
  if (CLIPS) return CLIPS; CLIPS = {};
  for (const [name, [d, f]] of Object.entries(MOVES)) {
    const n = Math.round(d * 20), T = Array.from({ length: n + 1 }, (_, i) => (i / n) * d), K = T.map(t => ({ ...REST, ...f(t / d) })), tr = [];
    for (const k in REST) tr.push(k === 'hips' ? new THREE.VectorKeyframeTrack('hips.position', T, K.flatMap(p => [p.hips[0], 0.42 + p.hips[1], p.hips[2]])) : new THREE.QuaternionKeyframeTrack(k + '.quaternion', T, K.flatMap(p => { E.set(...p[k]); Q.setFromEuler(E); return Q.toArray(); })));
    CLIPS[name] = new THREE.AnimationClip(name, d, tr);
  }
  for (const k in ALSO) CLIPS[k] = CLIPS[ALSO[k]]; return CLIPS;
}

/** One agent, in the shape every display expects of a body. */
export function agentBody(kind) {
  const k = LOOKS[kind] ?? LOOKS[0], S = shapes(), root = new THREE.Group(), node = (name, p, x, y, z) => { const o = new THREE.Group(); o.name = name; o.position.set(x, y, z); p.add(o); return o; };
  const fur = { root: { value: col(k.root) }, tip: { value: col(k.tip) }, dens: { value: 44 } }, furM = {}, plas = (c, glow = 0) => new THREE.ShaderMaterial({ uniforms: { c: { value: col(c) }, glow: { value: glow } }, vertexShader: PLASV, fragmentShader: PLASF, side: THREE.DoubleSide });
  const gear = plas(k.gear), dark = plas('#0a1060'), lit = plas(k.eye, 1);
  const coat = (g, p, len = k.len, at = [0, 0, 0]) => { const m = (furM[len] ??= new THREE.ShaderMaterial({ uniforms: { ...fur, len: { value: len } }, vertexShader: FURV, fragmentShader: FURF })); const f = new THREE.Mesh(S.fur[g], m); f.position.set(...at); f.userData.fur = true; const b = new THREE.Mesh(S.skin[g], gear); b.position.set(...at); b.scale.setScalar(1.12); b.visible = false; b.userData.ghost = true; p.add(f, b); return f; };
  const put = (g, m, p, at = [0, 0, 0], rot = [0, 0, 0], sc = 1) => { const o = new THREE.Mesh(g, m); o.position.set(...at); o.rotation.set(...rot); Array.isArray(sc) ? o.scale.set(...sc) : o.scale.setScalar(sc); p.add(o); return o; };
  const hips = node('hips', root, 0, 0.42, 0), turn = node('turn', hips, 0, 0, 0), body = node('body', turn, 0, 0, 0), head = node('head', body, 0, 0.60, 0.01);
  const armL = node('armL', body, 0.255, 0.17, 0), armR = node('armR', body, -0.255, 0.17, 0), legL = node('legL', turn, 0.13, -0.21, 0), legR = node('legR', turn, -0.13, -0.21, 0);
  coat('body', body); coat('head', head); for (const a of [armL, armR]) { coat('arm', a, k.len * 0.7); put(S.hand, gear, a, [0, -0.31, 0]); } for (const l of [legL, legR]) { coat('leg', l, k.len * 0.6); put(S.foot, gear, l, [0, -0.13, 0.06]); }
  const up = 1 + Math.max(0, k.len - 0.07) * 1.5; put(S.rim, gear, head, [0, 0, 0], [0, 0, 0], up); const eyes = { lid: { value: 1 }, iris: { value: 0 }, look: { value: new THREE.Vector2(0, 0) }, time: { value: 0 } };
  put(S.visor, new THREE.ShaderMaterial({ uniforms: { ...eyes, eye: { value: col(k.eye) }, L: { value: k.L }, R: { value: k.R } }, vertexShader: FACEV, fragmentShader: FACEF }), head, [0, 0, 0], [0, 0, 0], up);
  // the light on his chest: his X and O
  put(new THREE.CylinderGeometry(0.085, 0.095, 0.05, 28), dark, body, [0, 0.0, 0.375], [Math.PI / 2 - 0.05, 0, 0]); for (const r of [1, -1]) put(new THREE.CapsuleGeometry(0.013, 0.062, 4, 10), lit, body, [0, 0.0, 0.405], [0, 0, (r * Math.PI) / 4]);
  // ---- gear
  const tor = (r, t, a = TAU, n = 40) => new THREE.TorusGeometry(r, t, 12, n, a), cone = (r, h, n = 18) => new THREE.ConeGeometry(r, h, n), cyl = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n), sph = r => ball(r, r, r, 20, 14);
  const antenna = (x, tilt, h = 0.24) => { const g = node('ant' + x, head, x, 0.40, 0); g.rotation.z = tilt; put(cyl(0.012, 0.016, h), dark, g, [0, h / 2, 0]); put(sph(0.048), lit, g, [0, h + 0.02, 0]); };
  const horn = (x, dir, sc = 1, up = 0) => { const g = node('horn' + x, head, x, 0.33, 0), n = 22, m = 12;
    const curve = new THREE.CatmullRomCurve3([0, 0.25, 0.5, 0.75, 1].map(t => new THREE.Vector3(dir * (0.03 + 0.17 * Math.sin(t * 1.25)) * sc, (-0.04 + 0.28 * t + up * t * 0.1) * sc, 0)));
    const geo = new THREE.TubeGeometry(curve, n, 1, m, false), P = geo.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { const t = i / n, r = 0.072 * sc * Math.pow(1 - t, 0.72) + 0.001; curve.getPointAt(t, c); for (let k = 0; k <= m; k++) { const q = i * (m + 1) + k; v.fromBufferAttribute(P, q).sub(c).multiplyScalar(r).add(c); P.setXYZ(q, v.x, v.y, v.z); } }
    geo.computeVertexNormals(); put(geo, gear, g, [0, 0, 0]); };
  ({
    twin: () => { antenna(0.17, -0.28); antenna(-0.17, 0.28); },
    bow: () => { for (const d of [1, -1]) put(cone(0.095, 0.17), gear, body, [d * 0.085, 0.235, 0.27], [0.1, 0, (d * Math.PI) / 2]); put(sph(0.045), lit, body, [0, 0.235, 0.29]); for (const [x, y, z, r] of [[0, 0.45, 0.06, 0.9], [0.03, 0.47, -0.06, 1], [-0.01, 0.42, -0.17, 0.85]]) coat('tuft', head, k.len * 1.25, [x, y, z]).scale.setScalar(r); },
    ears: () => { for (const d of [1, -1]) { put(cone(0.15, d > 0 ? 0.36 : 0.26, 24), gear, head, [d * 0.30, 0.44, -0.02], [0, 0, -d * 0.42], [1, 1, 0.45]); put(cone(0.085, d > 0 ? 0.24 : 0.17, 20), lit, head, [d * 0.302, 0.425, 0.045], [0, 0, -d * 0.42], [1, 1, 0.35]); } },
    scarf: () => { put(tor(0.225, 0.062), gear, body, [0, 0.29, 0], [Math.PI / 2 + 0.1, 0, 0], [1, 1, 1.15]); for (const [x, r] of [[0.09, 0.5], [0.16, 0.75]]) put(new THREE.CapsuleGeometry(0.045, 0.24, 6, 14), gear, body, [x + 0.07, 0.17, -0.31], [0.75, 0, r], [1, 1, 0.5]); for (const d of [1, -1]) coat('tuft', head, k.len, [d * 0.31, 0.34, 0]).scale.setScalar(0.8); },
    phones: () => { put(tor(0.50, 0.032, Math.PI), gear, head, [0, 0.02, 0], [0, 0, 0], [1, 1.02, 1]); for (const d of [1, -1]) { put(cyl(0.145, 0.145, 0.10, 32), gear, head, [d * 0.50, 0, 0], [0, 0, Math.PI / 2]); put(cyl(0.085, 0.085, 0.03, 28), lit, head, [d * 0.565, 0, 0], [0, 0, Math.PI / 2]); } },
    horns: () => { horn(0.27, 1, 1.15); horn(-0.27, -1, 1.15); },
    bull: () => { for (const d of [1, -1]) { put(cone(0.075, 0.30, 20), gear, head, [d * 0.33, 0.40, 0.12], [0.75, 0, -d * 0.35]); } coat('tuft', head, k.len * 1.5, [0, 0.42, 0.02]).scale.setScalar(0.9); },
    halo: () => { put(tor(0.23, 0.026), lit, node('halo', head, 0, 0.60, 0), [0, 0, 0], [Math.PI / 2 - 0.18, 0, 0]); for (const d of [1, -1]) put(sph(0.07), gear, head, [d * 0.485, 0.0, 0.02]); },
    cape: () => { put(tor(0.215, 0.05), gear, body, [0, 0.29, 0], [Math.PI / 2 + 0.1, 0, 0]); const g = new THREE.PlaneGeometry(0.62, 0.62, 14, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), v = (0.31 - y) / 0.62; p.setXYZ(i, x * (0.55 + 0.6 * v), y - 0.02, -0.30 - 0.20 * v + 0.05 * Math.sin(x * 16) * v + x * x * 0.35); } g.computeVertexNormals(); put(g, gear, body, [0, -0.02, 0]); antenna(0, 0, 0.17); },
    ice: () => { for (const [x, z, h, r, t] of [[0, 0, 0.36, 0.085, 0], [0.15, 0.03, 0.25, 0.07, -0.38], [-0.15, 0.02, 0.27, 0.07, 0.38], [0.05, -0.14, 0.24, 0.065, -0.1]]) put(cone(r, h, 6), gear, head, [x, 0.40 + h / 2 - Math.abs(x) * 0.35, z], [0, 0, t]); },
  })[k.wear]();
  root.traverse(o => { o.frustumCulled = false; });
  const mix = new THREE.AnimationMixer(root);
  return { scene: root, clips: clips(), mix, mixer: mix, act: {}, bones: { head }, head, eyes, tall: 1.5, eyeY: 1.02, agent: true, kind };
}
