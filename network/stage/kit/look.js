// THE DRAWN LOOK. Two flat tones and a hard edge between them, painted grain, a dark ink line, planar shadows.
// Everything in a scene, places and moving things alike, uses these materials, so that it looks like one drawing.
import * as THREE from 'three';

// One set of light and mist values that every material shares. Change them once per place, in world().
export const light = {
  sun: { value: new THREE.Vector3(-.5, .6, -.4) },      // direction towards the light
  shade: { value: new THREE.Color(.42, .44, .72) },     // what the light tone is multiplied by in shadow: never grey, always a colour
  rim: { value: new THREE.Color(.5, .6, 1) }, rimK: { value: .5 },
  fog: { value: new THREE.Color(.2, .22, .42) }, near: { value: 15 }, far: { value: 62 },
  dim: { value: 0 }, dimC: { value: new THREE.Color(.03, .03, .09) },  // darkens the whole place behind a big moment
  time: { value: 0 }, px: { value: new THREE.Vector2(640, 360) },      // half the picture's size in pixels, for line widths
  floorTint: { value: new THREE.Color(.55, .56, .78) },                 // colour of shadows on the floor
};
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export const NOISE = `
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`;
export const FOG = `uniform vec3 fog, dimC; uniform float near, far, dim;
vec3 mist(vec3 c, vec3 p, float keep){ c = mix(c, fog, smoothstep(near, far, length(p - cameraPosition)) * (1. - keep)); return mix(c, dimC, dim * .82 * (1. - keep)); }`;

const WAVE = `if(k.w > 0.){ p.z += sin(time*2.1 + p.y*1.7 + p.x*2.) * .16 * k.w; p.x += sin(time*1.6 + p.y*2.3) * .07 * k.w; }`;
const PAINT_V = `attribute vec3 color; attribute vec4 k; uniform float time; varying vec3 vC, vN, vP, vO; varying vec4 vK;
void main(){ vC = color; vK = k; vec3 p = position; ${WAVE} vO = p; vec4 w = modelMatrix * vec4(p, 1.); vN = normalize(mat3(modelMatrix) * normal); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const PAINT_F = `varying vec3 vC, vN, vP, vO; varying vec4 vK; uniform vec3 sun, shade, rim; uniform float rimK, flash; ${NOISE} ${FOG}
void main(){
  vec3 n = normalize(vN), v = normalize(cameraPosition - vP); if(!gl_FrontFacing) n = -n;
  // grain moves the edge between light and shadow, so that wood, stone and cloth look painted and not printed
  float g = 0.; vec2 q = abs(n.y) > .6 ? vO.xz : abs(n.x) > .6 ? vO.zy : vO.xy;
  if(vK.x > .5 && vK.x < 1.5) g = ns(vec2(q.x*9., q.y*1.1))*.6 + ns(vec2(q.x*26., q.y*2.))*.4 - .5;
  else if(vK.x > 1.5 && vK.x < 2.5) g = ns(q*2.6)*.6 + ns(q*8.)*.4 - .5;
  else if(vK.x > 2.5) g = ns(vec2(q.x*30., q.y*3.)) - .5;
  float l = dot(n, normalize(sun))*.5 + .5 + g*.16, lit = smoothstep(.53, .56, l), deep = smoothstep(.27, .30, l);
  vec3 c = vC * (1. + floor(g*5. + .5)*.075);
  c = mix(c, vec3(.94, .95, 1.), vK.z * smoothstep(.42, .5, n.y + (ns(vO.xz*2.) - .5)*.3));       // snow on top
  vec3 s = c * shade, o = mix(mix(s*.66, s, deep), c, lit);
  float f = 1. - max(dot(n, v), 0.); o += rim * rimK * smoothstep(.74, .80, f) * step(.1, n.y + .6) * .5 * (1. - vK.y);
  o = mix(o, vC*1.15, vK.y);                                                                       // its own light
  gl_FragColor = vec4(mix(mist(o, vP, vK.y*.5), vec3(1.), flash), 1.);
}`;
const INK_V = `attribute vec3 aN; attribute vec4 k; uniform vec2 px; uniform float width, time; varying vec3 vP;
void main(){ vec3 p = position; ${WAVE} vec4 e = modelViewMatrix * vec4(p, 1.); vP = (modelMatrix * vec4(p, 1.)).xyz; vec4 c = projectionMatrix * e;
  vec2 d = normalize(normalize(normalMatrix * aN).xy + 1e-5);
  float s = min(.011 * projectionMatrix[1][1] / c.w * px.y, 2.6) * width;     // a line has a size in the world, but never more than 2.6 pixels
  c.xy += d / px * s * c.w; gl_Position = c; }`;
const INK_F = `varying vec3 vP; ${FOG} void main(){ gl_FragColor = vec4(mix(mix(vec3(.03,.03,.07), fog*.7, smoothstep(near, far, length(vP - cameraPosition))), vec3(.02,.02,.05), dim*.8), 1.); }`;
export const paint = () => new THREE.ShaderMaterial({ vertexShader: PAINT_V, fragmentShader: PAINT_F, side: THREE.DoubleSide, uniforms: { ...light, flash: { value: 0 } } });
export const ink = (width = 1) => new THREE.ShaderMaterial({ vertexShader: INK_V, fragmentShader: INK_F, side: THREE.BackSide, uniforms: { ...light, width: { value: width } } });

// BUILDER: draw a place or a thing out of simple shapes. Everything you add becomes one mesh and one ink line, so it stays fast.
// k = [grain, glow, snow, wave]. grain: 0 none, 1 wood, 2 stone, 3 cloth or straw. The other three go from 0 to 1.
export class Builder {
  constructor() { this.P = []; this.N = []; this.C = []; this.K = []; this.A = []; this.m = new THREE.Matrix4(); this.stack = []; }
  add(g, colour, k = [0, 0, 0, 0], at) {
    g = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(at ? this.m.clone().multiply(at) : this.m);
    const p = g.attributes.position, n = g.attributes.normal, c = new THREE.Color(colour).convertLinearToSRGB(), S = new Map();
    const key = i => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    // the ink line needs one shared normal at each corner, or it breaks open there
    for (let i = 0; i < p.count; i++) { const q = key(i), a = S.get(q) || [0, 0, 0, new Set()], v = [n.getX(i), n.getY(i), n.getZ(i)], t = v.map(x => x.toFixed(1)).join(); if (!a[3].has(t)) { a[3].add(t); a[0] += v[0]; a[1] += v[1]; a[2] += v[2]; } S.set(q, a); }
    for (let i = 0; i < p.count; i++) {
      this.P.push(p.getX(i), p.getY(i), p.getZ(i)); this.N.push(n.getX(i), n.getY(i), n.getZ(i)); this.C.push(c.r, c.g, c.b); this.K.push(...k);
      const a = S.get(key(i)), L = Math.hypot(a[0], a[1], a[2]) || 1; this.A.push(a[0] / L, a[1] / L, a[2] / L);
    }
    return this;
  }
  // push() moves the pen, pop() puts it back
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1) { this.stack.push(this.m.clone()); this.m.multiply(this.at(x, y, z, [rx, ry, rz], s)); return this; }
  pop() { this.m = this.stack.pop(); return this; }
  at(x, y, z, [rx, ry, rz] = [0, 0, 0], s = 1) { return new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(s, s, s)); }
  box(x, y, z, w, h, d, c, k, r) { return this.add(new THREE.BoxGeometry(w, h, d), c, k, this.at(x, y, z, r)); }
  tube(x, y, z, top, bottom, h, c, k, r, sides = 12) { return this.add(new THREE.CylinderGeometry(top, bottom, h, sides), c, k, this.at(x, y, z, r)); }
  ball(x, y, z, r, c, k, squash = 1, n = 10) { const g = new THREE.SphereGeometry(r, n, Math.ceil(n * .7)); g.scale(1, squash, 1); g.computeVertexNormals(); return this.add(g, c, k, this.at(x, y, z)); }
  ring(x, y, z, R, r, c, k, rot, n = 20) { return this.add(new THREE.TorusGeometry(R, r, 6, n), c, k, this.at(x, y, z, rot)); }
  sheet(f, nu, nv, c, k) { // a surface given by a function (u, v) -> [x, y, z]
    const P = [], q = (i, j) => f(i / nu, j / nv);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = q(i, j), b = q(i + 1, j), e = q(i + 1, j + 1), d = q(i, j + 1); P.push(...a, ...b, ...e, ...a, ...e, ...d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return this.add(g, c, k);
  }
  // shadow: a height puts flat shadows on a level floor there. 'own' = on the thing's own floor, for things that move or tilt
  mesh({ line = 1, shadow = null, cull = false } = {}) {
    const g = new THREE.BufferGeometry(), set = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); set('position', this.P, 3); set('normal', this.N, 3); set('color', this.C, 3); set('k', this.K, 4); set('aN', this.A, 3); g.computeBoundingSphere();
    const o = new THREE.Group(); o.body = new THREE.Mesh(g, paint()); o.body.frustumCulled = cull; o.add(o.body); o.triangles = this.P.length / 9;
    if (line) { o.ink = new THREE.Mesh(g, ink(line)); o.ink.frustumCulled = cull; o.add(o.ink); }
    if (shadow !== null) { o.shadow = shadowOf(g, shadow); o.shadow.frustumCulled = cull && shadow !== 'own'; o.add(o.shadow); }
    return o;
  }
}

// PLANAR SHADOWS: the thing drawn once more, pressed flat onto the floor along the light. The stencil stops two shadows adding up.
const SHADOW = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
export const shadowMaterial = (height = 0, skinned = false) => {
  const own = height === 'own';
  return new THREE.ShaderMaterial({ ...SHADOW, uniforms: { ...light, height: { value: own ? 0 : height } }, vertexShader: `#include <common>
    #include <skinning_pars_vertex>
    uniform vec3 sun; uniform float height; varying vec3 vP;
    void main(){
      #include <begin_vertex>
      ${skinned ? '#include <skinbase_vertex>\n#include <skinning_vertex>' : ''}
      ${own ? `vec3 s = normalize(sun * mat3(modelMatrix)); vec3 p = transformed; p.xz -= s.xz / max(s.y, .30) * max(p.y, 0.); p.y = .02; vec4 w = modelMatrix * vec4(p, 1.);`
            : `vec4 w = modelMatrix * vec4(transformed, 1.); vec3 s = normalize(sun); w.xz -= s.xz / max(s.y, .30) * max(w.y - height, 0.); w.y = height + .02;`}
      vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 floorTint; varying vec3 vP; ${FOG} void main(){ gl_FragColor = vec4(mix(floorTint, vec3(1.), smoothstep(near, far, length(vP - cameraPosition))), 1.); }` });
};
export function shadowOf(geometry, height) { const m = new THREE.Mesh(geometry, shadowMaterial(height)); m.renderOrder = -4; return m; }

// A soft light that always faces the camera: lamps, engines, the sun.
export function glow(colour, size, soft = 2.2) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: V(...colour) }, a: { value: 1 }, f: { value: soft } },
    vertexShader: 'varying vec2 v; void main(){ v = uv*2.-1.; vec4 c = modelViewMatrix * vec4(0.,0.,0.,1.); c.xy += position.xy * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * c; }',
    fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float a, f; void main(){ gl_FragColor = vec4(c * pow(max(0., 1.-length(v)), f) * a, 1.); }' }));
  m.scale.setScalar(size); m.renderOrder = 4; return m;
}

// Snow, petals, sparks in the air. Where each fleck is follows from the time alone. It is wrapped in a box around the camera.
export function flecks({ n = 260, box = [26, 11, 26], size = .05, colour = [.9, .94, 1], fall = .8, wind = [.5, .2], sway = .5, alpha = .85 } = {}) {
  const P = [], S = [], U = [], r = x => { x = Math.sin(x * 12.9898) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < n; i++) for (const c of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { P.push(r(i * 3 + 1), r(i * 3 + 2), r(i * 3 + 3)); U.push(...c); S.push(.5 + (Math.sin(i * 7.31) * .5 + .5), i * 1.7); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('corner', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('s', new THREE.Float32BufferAttribute(S, 2));
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: light.time, b: { value: V(...box) }, w: { value: V(wind[0], -fall, wind[1]) }, size: { value: size }, c: { value: V(...colour) }, sw: { value: sway }, al: { value: alpha } },
    vertexShader: `attribute vec2 corner, s; varying vec2 v; uniform float time, size, sw; uniform vec3 b, w;
      void main(){ v = corner; vec3 p = position*b + w*time*(.6 + s.x*.5); p.x += sin(time*1.3 + s.y)*sw; p.z += cos(time*1.1 + s.y*1.3)*sw; p = mod(p - cameraPosition, b) - b*.5 + cameraPosition;
      vec4 e = viewMatrix * vec4(p, 1.); e.xy += corner * size * s.x * smoothstep(1., 3.2, -e.z); gl_Position = projectionMatrix * e; }`,
    fragmentShader: 'varying vec2 v; uniform vec3 c; uniform float al; void main(){ float r = length(v); if(r > 1.) discard; gl_FragColor = vec4(c, al * smoothstep(1., .45, r)); }' }));
  m.frustumCulled = false; m.renderOrder = 7; return m;
}

// A painted sky: three bands, a sun or moon, drawn clouds and two rows of mountains. Colours are [r, g, b], 0 to 1.
export function sky({ top, middle, low, disc = [-.4, .16, -1], discSize = .06, discColour = [1, .96, .86], halo = [.9, .5, .3], cloudLight = [1, .86, .8], cloudDark = [.62, .55, .74], clouds = .56, ridgeFar = [.55, .52, .76], ridgeNear = [.36, .37, .62], ridgeSnow = [.96, .82, .84], stars = 0 }) {
  const c = v => ({ value: V(...v) });
  const m = new THREE.Mesh(new THREE.SphereGeometry(40, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...light, top: c(top), middle: c(middle), low: c(low), disc: c(disc), dC: c(discColour), halo: c(halo), cL: c(cloudLight), cD: c(cloudDark), cl: { value: clouds }, rF: c(ridgeFar), rN: c(ridgeNear), rS: c(ridgeSnow), R: { value: discSize }, stars: { value: stars } },
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 d; uniform vec3 top, middle, low, disc, dC, halo, cL, cD, rF, rN, rS, dimC, fog; uniform float time, dim, R, cl, stars; ${NOISE}
    float ridge(float a, float f, float s){ return ns(vec2(a*f+s, s))*.58 + ns(vec2(a*f*2.7+s, s*2.))*.28 + ns(vec2(a*f*7.+s, s*3.))*.10 + ns(vec2(a*f*21.+s, s))*.04; }
    float cloud(float a, float h){ return ns(vec2(a*2.6 + time*.006, h*13.))*.58 + ns(vec2(a*7. + time*.01, h*34.))*.30 + ns(vec2(a*19., h*80.))*.12; }
    vec3 far_(vec3 c, float a, float h, float r, float sunA){       // clouds, then two rows of mountains, seen in direction a
      float band = smoothstep(.06, .15, h)*smoothstep(.62, .24, h), n = cloud(a, h), cm = smoothstep(cl, cl+.02, n)*band;
      c = mix(c, mix(cD, cL, clamp(step(cloud(a, h+.018), cl+.03)*.75 + exp(-r*1.5)*.5, 0., 1.)), cm*.92);
      float m1 = .045 + .21*pow(ridge(a, 1.6, 4.), 1.5), m2 = .012 + .13*ridge(a, 2.9, 9.), t = (m1-h)/m1;
      float slope = ns(vec2(a*24. + h*30., h*5.))*.6 + ns(vec2(a*60. - h*46., h*12.))*.4, face = step(.5, ns(vec2(a*17. - h*34., 3.)) + sin(sunA - a)*.14);
      vec3 k1 = mix(rF, mix(rF*1.12, rS, .35 + .65*face), step(t*1.15 + .10, slope)); c = mix(c, k1, smoothstep(.0013, -.0013, h-m1));
      vec3 k2 = mix(rN, mix(rN, rS, .45), step((m2-h)/m2*1.2 + .28, ns(vec2(a*52. + h*60., h*14.)))); return mix(c, k2, smoothstep(.0013, -.0013, h-m2)); }
    void main(){ vec3 v = normalize(d); float a = atan(v.x, -v.z), h = v.y; vec3 c = mix(low, middle, smoothstep(.0, .20, h)); c = mix(c, top, smoothstep(.14, .62, h));
      if(stars > 0.){ vec2 g = vec2(a*42., h*42.), id = floor(g); c += step(.955, h1(id)) * smoothstep(.36, .1, length(fract(g)-.5)) * smoothstep(.12, .4, h) * stars; }
      vec3 m = normalize(disc); float r = acos(clamp(dot(v, m), -1., 1.)), sunA = atan(m.x, -m.z); c += halo * exp(-max(r-R, 0.)*4.2) * .75; c = mix(c, dC, smoothstep(R, R-.003, r));
      float w = smoothstep(2.1, 2.6, abs(a)); vec3 o = w < 1. ? far_(c, a, h, r, sunA) : c; if(w > 0.) o = mix(o, far_(c, atan(-v.x, v.z) + 9., h, r, sunA + 3.14159 + 9.), w);   // an angle jumps from +pi to -pi: two views are blended, so that no seam shows
      o = mix(o, fog, smoothstep(.05, -.012, h)); gl_FragColor = vec4(mix(o, dimC, dim*.8), 1.); }` }));
  m.renderOrder = -20; m.frustumCulled = false; return m;
}
