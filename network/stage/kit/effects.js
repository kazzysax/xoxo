// EFFECTS. Each one is told how long ago it began, and draws itself from that. None is painted on the things in the scene.
import * as THREE from 'three'; import { NOISE, FOG, light } from './look.js'; import { ease } from './timeline.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), OVER = { transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const noise = NOISE;

// THE LIGHT TRAIL of anything fast: a blade, a wing tip, a tail light. points: [{ a, b, age }], newest first, a and b the two edges, age 0 to 1.
export class Trail {
  constructor(colour = [.18, .42, 1], max = 160) { this.max = max; const g = this.g = new THREE.BufferGeometry(), ix = []; g.setAttribute('position', new THREE.BufferAttribute(this.p = new Float32Array(max * 6), 3)); g.setAttribute('uv', new THREE.BufferAttribute(this.a = new Float32Array(max * 4), 2)); for (let i = 0; i < max - 1; i++) ix.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); g.setIndex(ix);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...OVER, uniforms: { tint: { value: V(...colour) }, gain: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec2 v; uniform vec3 tint; uniform float gain; ${noise}
      void main(){ float age = v.x, x = v.y/.84, s1 = ns(vec2(x*13., age*4.5 + x*1.5)), s2 = ns(vec2(x*38., age*7.)), streak = s1*.62 + s2*.38;
        float edge = mix(.02, .94, pow(age, .85)) + (streak-.5)*.75*(.35 + age*.65), body = smoothstep(edge, edge+.10, x), rag = .985 - (ns(vec2(age*22., 3.))-.35)*.10*(.3+age), top = 1. - smoothstep(rag-.02, rag+.012, x);
        float hot = smoothstep(.50 + age*.32, .80 + age*.12, x + (streak-.5)*.45); vec3 c = mix(tint*.55, tint*1.25 + vec3(.10,.22,.08), smoothstep(.1, .75, x + (s2-.5)*.4)); c = mix(c, vec3(.93,.98,1.), hot);
        float end = 1. - smoothstep(.80, 1., age), al = body*top*mix(.45 + .55*smoothstep(.30, .55, streak), 1., hot)*end; float halo = (1.-top)*exp(-(x-rag)*16.)*.5*end*(1.-age*.6) + (1.-body)*top*exp(-max(edge-x, 0.)*9.)*.22*end;
        gl_FragColor = vec4((c*al + tint*halo)*gain, (al*.93 + halo*.25)*gain); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; }
  set(points) { const n = Math.min(points.length, this.max); this.mesh.visible = n > 1; if (n < 2) return; for (let i = 0; i < this.max; i++) { const q = points[Math.min(i, n - 1)]; this.p.set([q.a.x, q.a.y, q.a.z, q.b.x, q.b.y, q.b.z], i * 6); this.a.set([q.age, 0, q.age, 1], i * 4); } this.g.attributes.position.needsUpdate = this.g.attributes.uv.needsUpdate = true; }
}

// A LINE LEFT ON THE GROUND: tyre marks, footprints, a drawn route. Built once for the whole match and shown up to the present moment,
// so it costs almost nothing and is right for somebody who joins late. points: [{ l, r, t, force }] with t the second it was made.
export class Mark {
  constructor(points, colour, { life = 1e6, alpha = .8, order = -6 } = {}) { const P = [], T = [], ix = []; points.forEach((q, i) => { P.push(q.l.x, q.l.y, q.l.z, q.r.x, q.r.y, q.r.z); T.push(q.t, 0, q.force ?? 1, q.t, 1, q.force ?? 1); if (i && !q.gap) ix.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('made', new THREE.Float32BufferAttribute(T, 3)); g.setIndex(ix);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, uniforms: { ...light, now: { value: 0 }, c: { value: V(...colour) }, life: { value: life }, al: { value: alpha } },
      vertexShader: 'attribute vec3 made; varying vec3 m, vP; void main(){ m = made; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 m, vP; uniform float now, life, al; uniform vec3 c; ${NOISE} ${FOG} void main(){ float age = now - m.x; if(age < 0. || age > life) discard; float side = smoothstep(0., .12, m.y) * smoothstep(1., .88, m.y), rough = step(.30 - m.z*.3, ns(vP.xz*9.)); gl_FragColor = vec4(mist(c, vP, .3), al * m.z * side * rough * (1. - smoothstep(life*.6, life, age))); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = order; }
  set(S) { this.mesh.material.uniforms.now.value = S; }
}

// SPARKS, chips of ice, drops: short bright lines. each frame: begin(camera), add(...) for every one alive, end().
export class Sparks {
  constructor(max = 200) { this.max = max; const g = this.g = new THREE.BufferGeometry(), u = []; for (let i = 0; i < max; i++) u.push(0, -1, 0, 1, 1, 1, 0, -1, 1, 1, 1, -1); g.setAttribute('position', new THREE.BufferAttribute(this.p = new Float32Array(max * 18), 3)); g.setAttribute('col', new THREE.BufferAttribute(this.c = new Float32Array(max * 24), 4)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...OVER, vertexShader: 'attribute vec4 col; varying vec4 c; varying vec2 v; void main(){ c = col; v = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec4 c; varying vec2 v; void main(){ float w = 1.-abs(v.y), a = smoothstep(0., .35, w); vec3 k = mix(c.rgb, vec3(1.), smoothstep(.35, .9, w)); gl_FragColor = vec4(k*a*c.a, a*c.a); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; }
  begin(camera) { this.n = 0; this.eye = camera.position; }
  add(a, b, width, [r, g, bl], alpha = 1) { if (this.n >= this.max) return; const s = V().subVectors(this.eye, a).cross(V().subVectors(b, a)).normalize().multiplyScalar(width), q = [a.x - s.x, a.y - s.y, a.z - s.z, a.x + s.x, a.y + s.y, a.z + s.z, b.x + s.x * .2, b.y + s.y * .2, b.z + s.z * .2]; this.p.set([...q, q[0], q[1], q[2], q[6], q[7], q[8], b.x - s.x * .2, b.y - s.y * .2, b.z - s.z * .2], this.n * 18); for (let k = 0; k < 6; k++) this.c.set([r, g, bl, alpha], this.n * 24 + k * 4); this.n++; }
  end() { this.g.setDrawRange(0, this.n * 6); this.g.attributes.position.needsUpdate = this.g.attributes.col.needsUpdate = true; }
}

// DRAWN PUFFS: dust, snow, smoke. One mesh for all of them. list: [{ x, y, z, size, k, seed }], k = 0 fresh to 1 gone.
export class Puffs {
  constructor(max = 120, light_ = [.98, .97, 1], dark = [.66, .70, .90]) { this.max = max; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = new Float32Array(max * 4); this.b = new Float32Array(max * 2); g.setAttribute('at', new THREE.InstancedBufferAttribute(this.a, 4)); g.setAttribute('ks', new THREE.InstancedBufferAttribute(this.b, 2));
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...light, cL: { value: V(...light_) }, cD: { value: V(...dark) } }, vertexShader: 'attribute vec4 at; attribute vec2 ks; varying vec2 v, q; varying vec3 vP; void main(){ v = position.xy; q = ks; vP = at.xyz; vec4 c = viewMatrix * vec4(at.xyz, 1.); c.xy += position.xy * at.w; gl_Position = projectionMatrix * c; }',
      fragmentShader: `varying vec2 v, q; varying vec3 vP; uniform vec3 cL, cD; ${NOISE} ${FOG} void main(){ float k = q.x, s = q.y, an = atan(v.y, v.x); float r = length(v) + (ns(vec2(an*2.2 + s, s))-.5)*.55 + (ns(v*3. + s)-.5)*.35; float a = step(r, .72) * step(k*1.02 - .06, ns(v*2.6 + s*3.) + (1.-k)*.35); if(a < .5) discard; vec3 c = mix(cD, cL, step(-.05, v.y - v.x*.4 + (ns(v*4. + s)-.5)*.6)); gl_FragColor = vec4(mist(c, vP, 0.), .92 * (1. - k*.45)); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; }
  set(list) { const n = Math.min(list.length, this.max); for (let i = 0; i < n; i++) { const q = list[i]; this.a.set([q.x, q.y, q.z, q.size], i * 4); this.b.set([q.k, q.seed], i * 2); } this.g.instanceCount = n; this.mesh.visible = n > 0; this.g.attributes.at.needsUpdate = this.g.attributes.ks.needsUpdate = true; }
}

// THE FLASH OF A HIT. star = a burst of points, otherwise one long bright cut. Lasts about a quarter of a second.
export class Flash {
  constructor() { this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ ...OVER, depthTest: false, uniforms: { c: { value: V() }, k: { value: 0 }, turn: { value: 0 }, size: { value: 1 }, seed: { value: 0 }, star: { value: 0 } }, vertexShader: 'varying vec2 v; uniform float turn, size; void main(){ v = position.xy; vec4 c = modelViewMatrix * vec4(0.,0.,0.,1.); c.xy += mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * position.xy * size; c.z += .35; gl_Position = projectionMatrix * c; }',
      fragmentShader: `varying vec2 v; uniform vec3 c; uniform float k, seed, star; float h(float n){ return fract(sin(n*91.7 + seed)*4375.5); }
      void main(){ if(star < .5){ float w = .040*(1.-k)*(1.-k), x = abs(v.x)/(.35 + .65*sqrt(k)), d = abs(v.y)/max(w*(1.-x*x), 1e-4), a = step(x, 1.)*smoothstep(1., .75, d), g = exp(-abs(v.y)*16.)*(1.-x)*step(x, 1.)*.5*(1.-k); gl_FragColor = vec4(mix(c, vec3(1.), smoothstep(.95, .5, d))*a + c*g, max(a, g*.3)); return; }
        float r = length(v), an = atan(v.y, v.x)/6.28318 + .5, id = floor(an*13.), f = abs(fract(an*13.)-.5)*2., L = (.45 + .55*h(id))*(.55 + .6*k), hole = k*k*.9*L, w = (1.-f)*(1. - smoothstep(hole, L, r)), a = step(.52 + .32*k, w)*step(hole, r), cr = .13*(1.-k*2.2), core = k < .45 ? smoothstep(cr, cr*.7, r) : 0.; a = max(a, core); a *= 1. - smoothstep(.75, 1., k); gl_FragColor = vec4(mix(c, vec3(1.), max(core, step(.55, w)))*a, a); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9; }
  // age in seconds since the hit; hidden when it is over
  set(age, at, { size = 1, turn = 0, colour = [1, 1, 1], seed = 0, star = false, life = .26 } = {}) { const u = this.mesh.material.uniforms, on = age >= 0 && age < life; this.mesh.visible = on; if (!on) return; this.mesh.position.copy(at); u.k.value = age / life; u.turn.value = turn; u.size.value = size; u.c.value.set(...colour); u.seed.value = seed; u.star.value = star ? 1 : 0; }
}

// SPEED LINES at the edge of the picture. Use them for a second at most, or they stop meaning anything.
export class SpeedLines {
  constructor() { this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 }, c: { value: V(1, 1, 1) }, s: { value: 0 }, as: { value: 1 } }, vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: 'varying vec2 v; uniform float a, s, as; uniform vec3 c; float h(float n){ return fract(sin(n*127.1)*43758.5); } void main(){ vec2 p = v*vec2(as, 1.); float r = length(p), t = atan(p.y, p.x)/6.28318 + .5, id = floor(t*120.), f = abs(fract(t*120.)-.5)*2., L = max(as, 1.)*.62 + .55*h(id + s), w = step(.45, h(id*3.1 + s))*smoothstep(1., .55, f + (1. - smoothstep(L, L+.6, r))); gl_FragColor = vec4(c, w*a*smoothstep(L, L+.25, r)); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; }
  set(strength, S, aspect, colour = [1, 1, 1]) { const u = this.mesh.material.uniforms; this.mesh.visible = strength > .01; u.a.value = strength; u.s.value = Math.floor(S * 18); u.as.value = aspect; u.c.value.set(...colour); }
}
// a repeatable random number, for anything scattered: never Math.random()
export const chance = (...n) => { let x = 0; n.forEach((v, i) => x += v * [127.1, 311.7, 74.7, 269.5][i % 4]); x = Math.sin(x) * 43758.5453; return x - Math.floor(x); };
