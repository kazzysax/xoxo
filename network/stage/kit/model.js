// MODELS. Loads a rigged .glb and gives it the same drawn look as the place it stands in.
// The file needs one skeleton, a plain colour texture and named clips. Optional second UV set: x = painted shadow (.5 = none), y = line width (.5 = normal).
import * as THREE from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'; import { light, FOG, shadowMaterial } from './look.js';
const VERT = `#include <common>
#include <skinning_pars_vertex>
attribute vec2 uv1; varying vec2 vUv; varying vec3 vN, vP; varying float vShade; uniform float line; uniform vec2 px;
void main(){ vUv = uv; vShade = uv1.x*2. - 1.; float w = min(uv1.y*2., 1.);
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 p = modelMatrix * vec4(transformed, 1.); vN = normalize(mat3(modelMatrix) * objectNormal); vP = p.xyz; vec4 e = viewMatrix * p; if(line > 0.) e.xyz *= 1. + .012/length(e.xyz); gl_Position = projectionMatrix * e;
  if(line > 0.){ vec4 q = projectionMatrix * viewMatrix * vec4(p.xyz + vN*.01, 1.); vec2 d = q.xy/q.w - gl_Position.xy/gl_Position.w; float L = length(d*px); vec2 dir = L > 1e-5 ? d*px/L : vec2(0.); gl_Position.xy += dir/px * min(.0052*w*line*projectionMatrix[1][1]/gl_Position.w*px.y, 3.2*line*w) * gl_Position.w; } }`;
const FRAG = `uniform sampler2D map; uniform vec3 sun, shadeDark, shadeLight, edge; uniform float edgeK, flash; varying vec2 vUv; varying vec3 vN, vP; varying float vShade; ${FOG}
void main(){ vec3 c = texture2D(map, vUv).rgb, n = normalize(vN), v = normalize(cameraPosition - vP); float l = dot(n, normalize(sun))*.5 + .5 + vShade*.6, lit = smoothstep(.56, .585, l), deep = smoothstep(.27, .30, l), lum = dot(c, vec3(.3, .6, .1)), sat = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));
  float skin = step(c.b, c.g)*step(c.g, c.r)*smoothstep(.45, .6, lum); vec3 s = c * mix(shadeDark, shadeLight, smoothstep(.45, .80, lum)), o = mix(mix(s*.62, s, deep), c, lit);
  float f = 1. - max(dot(n, v), 0.), side = smoothstep(-.35, .25, dot(n, normalize(vec3(-sun.x*1.4, .55, -sun.z))) + .15), r = smoothstep(.70, .77, f)*side*step(-.45, vShade)*(.30 + .70*smoothstep(.05, .16, sat))*(1.-skin); o = mix(o, edge, r*edgeK*(1. - smoothstep(.45, .8, lum)));
  gl_FragColor = vec4(mix(mist(o, vP, .5), vec3(1.), flash), 1.); }`;
const INK = 'void main(){ gl_FragColor = vec4(.02, .02, .05, 1.); }';
const rgb = v => ({ value: new THREE.Color().setRGB(...v, THREE.LinearSRGBColorSpace) });
export class Model {
  // look: { edge, edgeK, shadeDark, shadeLight } colours; hide: a pattern for mesh names to leave out; shadow: a floor height or 'own'
  static async load(url, { look = {}, hide = null, shadow = 0 } = {}) {
    const m = new Model(), g = await new GLTFLoader().loadAsync(url), list = []; m.root = g.scene; m.root.traverse(o => { if (o.isSkinnedMesh) list.push(o); }); m.mats = []; m.triangles = 0;
    for (const o of list) { if (hide?.test(o.name)) { o.visible = false; continue; } const map = o.material.map; map.colorSpace = THREE.NoColorSpace; map.anisotropy = 8; map.needsUpdate = true; o.frustumCulled = false; if (!o.geometry.attributes.uv1) o.geometry.setAttribute('uv1', new THREE.Float32BufferAttribute(new Float32Array(o.geometry.attributes.position.count * 2).fill(.5), 2)); m.triangles += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
      o.material = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { ...light, map: { value: map }, line: { value: 0 }, flash: { value: 0 }, edgeK: { value: look.edgeK ?? .62 }, edge: rgb(look.edge || [.32, .42, .92]), shadeDark: rgb(look.shadeDark || [.50, .47, .66]), shadeLight: rgb(look.shadeLight || look.shadeDark || [.66, .60, .74]) } }); m.mats.push(o.material);
      const twin = (mat, order = 0) => { const q = new THREE.SkinnedMesh(o.geometry, mat); q.frustumCulled = false; q.renderOrder = order; q.bind(o.skeleton, o.bindMatrix); o.parent.add(q); return q; };
      twin(new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: INK, side: THREE.BackSide, uniforms: { ...light, line: { value: 1 } } })); if (shadow !== null) twin(shadowMaterial(shadow, true), -4); }
    m.mixer = new THREE.AnimationMixer(m.root); m.clips = Object.fromEntries(g.animations.map(a => [a.name, a])); m.acts = {}; m.bones = Object.fromEntries(list[0].skeleton.bones.map(b => [b.name.replace(/[.]/g, ''), b])); return m;
  }
  // The pose at one moment: [{ clip, time, weight }]. No playing, no waiting: the same call always gives the same pose.
  pose(list) { const used = new Set(); for (const c of list) { let a = this.acts[c.clip]; if (!a) { if (!this.clips[c.clip]) throw Error('no clip ' + c.clip); a = this.acts[c.clip] = this.mixer.clipAction(this.clips[c.clip]); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; } used.add(a); if (!a.on) { a.reset(); a.play(); a.on = true; } a.paused = true; a.setEffectiveWeight(Math.max(1e-4, c.weight ?? 1)); a.time = c.time; } for (const a of Object.values(this.acts)) if (a.on && !used.has(a)) { a.stop(); a.on = false; } this.mixer.update(0); }
  // Turn one bone on top of the pose, around axes of the model itself: x to his left, y up, z forward.
  turn(bone, x = 0, y = 0, z = 0) { const b = this.bones[bone], q = new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)), root = this.root.getWorldQuaternion(new THREE.Quaternion()), w = b.getWorldQuaternion(new THREE.Quaternion()), p = b.parent.getWorldQuaternion(new THREE.Quaternion()); q.premultiply(root).multiply(root.invert()); b.quaternion.copy(p.invert().multiply(q).multiply(w)); b.updateWorldMatrix(false, true); }
  set flash(v) { for (const m of this.mats) m.uniforms.flash.value = v; }
}
