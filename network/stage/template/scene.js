// THE SMALLEST COMPLETE SCENE: two pushed snowballs in a race. Copy this folder, then change one thing at a time.
import * as THREE from 'three';
import { Builder, Curve, Director, Hud, Mark, Puffs, Warp, clamp, chance, ease, fit, flecks, light, readable, sky } from '../kit/index.js';
const BEAT = .9, INTRO = 1.6, LANE = [1.6, -1.6], hex = c => '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');

export function makeScene(match, root) {
  // 1. THE ENGINE'S NUMBERS become smooth lines that are exact on every beat
  const last = match.beats.length - 1, at = [0, 1].map(i => new Curve(match.beats.map(b => b.at[i]))), effort = [0, 1].map(i => new Curve(match.beats.map(b => b.effort[i])));

  // 2. TWO CLOCKS: slow motion where the lead changes and at the end
  const change = match.beats.findIndex((b, k) => k && (b.at[0] - b.at[1]) * (match.beats[k - 1].at[0] - match.beats[k - 1].at[1]) < 0);
  const warp = new Warp(last * BEAT + 2.5, [{ at: (change - .5) * BEAT, before: .3, after: .4, rate: .45 }]), length = INTRO + warp.length;
  const beatAt = S => clamp(warp.toU(Math.max(0, S - INTRO)) / BEAT, 0, last), secondOf = b => INTRO + warp.toS(b * BEAT);
  const where = (i, b, up = 0) => new THREE.Vector3(LANE[i], up, at[i].at(b));

  // 3. THE PLACE: light first, then the ground, then things to look at
  const world = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, .1, 600);
  light.sun.value.set(-.6, .55, -.35); light.shade.value.setRGB(.56, .57, .86); light.fog.value.setRGB(.86, .74, .82); light.near.value = 40; light.far.value = 160; light.floorTint.value.setRGB(.66, .69, .93);
  world.add(sky({ top: [.27, .45, .82], middle: [.72, .72, .92], low: [1, .8, .66], disc: [-.6, .2, -.35] }), flecks({ n: 200, box: [40, 16, 40] }));
  const floor = new Builder(); floor.box(0, -.5, 10, 400, 1, 400, '#f2efff'); world.add(floor.mesh({ line: 0 }));
  const things = new Builder(); for (let k = 0; k < 40; k++) { const s = k % 2 ? 1 : -1; things.push(s * (12 + chance(k) * 16), 0, -6 + k * 1.3, k); things.tube(0, .5, 0, .16, .2, 1, '#8a4a34', [1, 0, 0, 0]); things.tube(0, 2.2, 0, .05, 1.3, 2.8, '#2f5d63', [0, 0, 1, 0], undefined, 7); things.pop(); } world.add(things.mesh({ shadow: 0 }));

  // 4. THE ACTORS: only simple shapes here. Use Model.load() for a rigged .glb
  const actors = [0, 1].map(i => { const b = new Builder(); b.ball(0, 0, 0, .8, '#f7f5ff', [2, 0, 0, 0], 1, 14); b.ring(0, 0, 0, .8, .07, hex(match.colours[i]), [0, 0, 0, 0], [0, Math.PI / 2, 0]); const g = b.mesh({ shadow: 0 }); world.add(g); return g; });
  const marks = [0, 1].map(i => { const L = []; for (let b = 0; b <= last; b += .1) { const p = where(i, b, .02); L.push({ l: p.clone().add(new THREE.Vector3(.4, 0, 0)), r: p.clone().add(new THREE.Vector3(-.4, 0, 0)), t: secondOf(b), force: .7 }); } const m = new Mark(L, match.colours[i], { alpha: .5 }); world.add(m.mesh); return m; }), puffs = new Puffs(40); world.add(puffs.mesh);

  // 5. THE CAMERA MAN: every shot is planned before the match is shown
  const both = b => [where(0, b, .8), where(1, b, .8)], shot = (S, name, x, y, z, more = {}) => ({ S, name, ...more, view: (t, e, aspect) => fit(both(beatAt(S + t)), { from: new THREE.Vector3(x + .3 * e, y, z), aspect, fov: aspect < .8 ? 48 : 36, margin: 1.4, near: 6, pad: [.18, .05, .14, .05] }) });
  const film = new Director(length, [shot(0, 'open', .5, .5, 1), shot(INTRO, 'behind', -.4, .45, -1), shot(secondOf(change) - 1.2, 'side', 1, .22, .25, { first: 2 }), shot(secondOf(last) - .8, 'end', -.5, .3, 1, { first: 3 })]);

  // 6. THE WORDS: names, bars, and reasons that came out of the engine
  const hud = new Hud(root).start(match.names.map((name, i) => ({ name, sub: 'Template', colour: hex(match.colours[i]), bars: ['Effort'] })), { live: 'Replay' });
  const lines = readable(match.why.map(w => ({ S: secondOf(w.beat), side: w.side, text: w.text, weight: 2 }))), calls = [{ S: INTRO - .1, end: INTRO + .8, text: 'Go' }, { S: secondOf(last) + .2, end: 1e9, text: match.names[match.winner] + ' wins', small: true }];

  return {
    length, world, camera, beats: last,
    draw(S, w, h) {
      const b = beatAt(S); light.time.value = S; actors.forEach((a, i) => { a.position.copy(where(i, b, .8)); a.rotation.x = at[i].at(b) / .8; });
      marks.forEach(m => m.set(S)); const L = []; for (const i of [0, 1]) for (let k = 0; k < 8; k++) { const n = Math.floor(b / .15) - k, born = n * .15, age = secondOf(b) - secondOf(born); if (n > 0 && age < .8 && b < last) { const p = where(i, born, .15 + age * .5); L.push({ x: p.x + (chance(n, i) - .5), y: p.y, z: p.z - .6, size: .15 + age * .5, k: age / .8, seed: n }); } } puffs.set(L);
      film.aim(S, camera, w / h, [{ S: secondOf(change), force: .4 }]);
    },
    hud(S, w, h) { const b = beatAt(S); hud.show(ease(INTRO - .4, INTRO, S)); hud.text(hud.clock, `${Math.round(Math.max(at[0].at(b), at[1].at(b)))} m`); for (const i of [0, 1]) hud.bar(i, 0, effort[i].at(b) / 100); hud.thoughts(lines, S); hud.calls(calls, S); },
    sounds: [[INTRO - .1, s => s.thud(.6)], [secondOf(change), s => s.chime()], [secondOf(last), s => s.chime(587, 880)]],
    hum: (S, s) => s.loop('snow', { pitch: 500, volume: .05 }),
    // 7. FOR THE CHECK: what is on the screen beside what the engine said, and who must be in the picture
    proof(t) { this.draw(secondOf(t), 640, 360); return [0, 1].map(i => ['at', actors[i].position.z, match.beats[t].at[i], .01]); },
    mustSee: S => both(beatAt(S)),
  };
}
