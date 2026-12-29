// Scarblade's own duel ground: the stone ring in front of the mountain shrine, where every match is fought (game/src/arena.js),
// under a big red sun. One ground serves every picture on the page.
import { arena } from '../../game/src/arena.js';
import * as THREE from 'three';
import { sky, Kit } from '../../game/src/build.js';
const TONE = `vec3 tone(vec3 c){ float l=dot(c,vec3(.30,.42,.28)); float cool=smoothstep(-.32,-.10,c.b-c.r); vec3 r=l<.34?mix(vec3(.035,.006,.012),vec3(.46,.035,.06),l/.34):l<.62?mix(vec3(.46,.035,.06),vec3(.86,.16,.15),(l-.34)/.28):mix(vec3(.86,.16,.15),vec3(1.,.80,.72),min(1.,(l-.62)/.36)); return mix(c,r,cool); }\n`;
let G = null; const OPEN = !/hall/.test(location.hash);
/** Makes an arena with the hall behind the gate moved aside, so that the sun stands in it. */
export const cleared = make => { const push = Kit.prototype.push; if (OPEN) Kit.prototype.push = function (x, y, z, ...r) { return push.call(this, x, z === -25 ? -200 : y, z, ...r); }; try { return make(); } finally { Kit.prototype.push = push; } };
/** Puts the red sun and the red light on it. */
export function redden(group) {
  const done = new Set();
  group.traverse(o => { const m = o.material; if (!m?.fragmentShader || done.has(m)) return; done.add(m); let f = m.fragmentShader;
    if (/vec3 md=normalize/.test(f)) f = f.replace('vec3(-.27,.285,-1.)', 'vec3(-.03,' + (OPEN ? '.118' : '.20')+',-1.)').replace('float R=.155', 'float R=.128').replace(/vec3 mc=mix\([^;]+;/, 'vec3 mc=vec3(1.,.115,.15);').replace('vec3(.42,.46,.80)*exp', 'vec3(.34,.02,.05)*exp').replace('m1=.055+.20*pow(ridge(a,1.5,4.),1.4),m2=.02+.15*ridge(a,2.6,9.)', 'm1=.012+.085*pow(ridge(a,1.5,4.),1.4),m2=.004+.055*ridge(a,2.6,9.)').replace('vec3(.245,.265,.50),vec3(.055,.060,.150)', 'vec3(.115,.12,.24),vec3(.04,.042,.10)').replace('c=mix(c,cc,cm*.85)', 'c=mix(c,cc,cm*.55*(1.-disc*.9))');
    if (o.isMesh && m.uniforms?.b && m.uniforms.w) { m.uniforms.c.value.set(1, .56, .5); }
    if (/gl_FragColor=vec4\((c|o),1\.\)/.test(f)) f = TONE + f.replace(/gl_FragColor=vec4\((c|o),1\.\)/, 'gl_FragColor=vec4(tone($1),1.)'); else if (/fog\*\.7/.test(f)) f = f.replace('fog*.7', 'vec3(.20,.02,.03)').replace('vec3(.03,.03,.07)', 'vec3(.05,.01,.015)');
    m.fragmentShader = f; m.needsUpdate = true; });
}
export function ground() {
  if (G) return G; const sc = new THREE.Scene(), w = cleared(() => arena(sc)); redden(w.group);
  return (G = { scene(sc) { if (w.group.parent !== sc) sc.add(w.group); }, set(t, cam) { w.look(); sky.dim.value = 0; w.set(t, cam.position); } });
}
