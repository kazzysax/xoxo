// THE CAMERA MAN. Shots are planned from the finished match, so that he is always in the right place before something happens.
import * as THREE from 'three'; import { ease, clamp } from './timeline.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

// Stands where every point is in the picture, on a tall phone and on a wide screen alike.
// from: the direction from the things towards the camera. margin: room left around them, in metres. near: never closer than this.
// pad: [top, right, bottom, left], the parts of the picture (0 to 1) that your words and panels cover. Nothing important goes behind them.
export function fit(points, { from, aspect, fov = 32, margin = 1, near = 2, shift = [0, 0], pad = [0, 0, 0, 0] }) {
  const back = from.clone().normalize(), side = V().crossVectors(UP, back).normalize(), up = V().crossVectors(back, side), TV = Math.tan(fov * Math.PI / 360), TH = TV * aspect, tv = TV * (1 - (pad[0] + pad[2])), th = TH * (1 - (pad[1] + pad[3]));
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of points) { const x = p.dot(side), y = p.dot(up); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; let zc = -1e9; for (const p of points) zc = Math.max(zc, p.dot(back) + Math.max((Math.abs(p.dot(side) - cx) + margin) / th, (Math.abs(p.dot(up) - cy) + margin) / tv));
  const zf = Math.max(...points.map(p => p.dot(back))), d = Math.max(near, zc - zf); const look = side.clone().multiplyScalar(cx + (shift[0] + pad[1] - pad[3]) * d * TH).addScaledVector(up, cy + (shift[1] + pad[0] - pad[2]) * d * TV).addScaledVector(back, zf);
  return { pos: look.clone().addScaledVector(back, d), look, fov };
}

// A shot is { S, name, view(t, e, aspect) -> { pos, look, fov, roll } }. t = seconds into the shot, e = 0 to 1 over its length.
// first = more important. When two shots start too close together, the less important one is left out.
export class Director {
  constructor(length, shots, shortest = 1.4) { const L = []; for (const s of [...shots].sort((a, b) => (b.first || 0) - (a.first || 0) || a.S - b.S)) if (!L.some(o => Math.abs(o.S - s.S) < Math.min(shortest, s.hold ?? shortest, o.hold ?? shortest) || s.S > o.S && s.S < o.S + (o.keep || 0) || o.S > s.S && o.S < s.S + (s.keep || 0))) L.push(s);
    this.shots = L.sort((a, b) => a.S - b.S); this.length = length; }
  shot(S) { const L = this.shots; let i = L.length - 1; while (i > 0 && L[i].S > S) i--; return { shot: L[i], t: S - L[i].S, end: L[i + 1] ? L[i + 1].S : this.length }; }
  // hits: [{ S, force }] push the picture in for a moment and shake it. force 0 to 1
  aim(S, camera, aspect, hits = []) {
    const { shot, t, end } = this.shot(S), v = shot.view(t, clamp(t / Math.max(.3, end - shot.S)), aspect); let push = 0, shake = 0;
    for (const h of hits) { const w = S - h.S; if (w > -.02 && w < .8) push = Math.max(push, h.force * ease(-.02, .05, w) * (1 - ease(.12, .75, w))); if (w >= 0 && w < .7) shake = Math.max(shake, h.force * Math.exp(-w * 8)); }
    const d = v.pos.distanceTo(v.look); v.pos.lerp(v.look, .10 * push); const k = shake * d * .010; v.pos.x += Math.sin(S * 91) * k; v.pos.y += Math.cos(S * 77) * k; v.look.x += Math.sin(S * 83 + 1) * k * .6; v.look.y += Math.cos(S * 97) * k * .6;
    camera.position.copy(v.pos); camera.up.set(0, 1, 0); camera.fov = v.fov ?? 32; camera.aspect = aspect; camera.updateProjectionMatrix(); camera.lookAt(v.look); if (v.roll) camera.rotateZ(v.roll); return shot;
  }
}
