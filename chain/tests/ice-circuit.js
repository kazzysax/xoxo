// Ice Circuit. The second game: two cars, one frozen track. He drives with two knobs, steering and gas, and one button, the boost.
// Its own skills are Handling and Speed. It knows nothing about the agent's five general skills.
const LAP = 600, TICKS = 110, HANDLING = 0, SPEED = 1;
// How hard the track bends at each place, -100 (left) to 100 (right). It closes into a figure of eight with one bridge: right, right, left, left, left.
const BENDS = [[0, 0], [35, 0], [85, 90], [155, 0], [190, 70], [255, 0], [305, -40], [355, 0], [420, -90], [455, 0], [500, -60], [535, 0], [600, 0]];
const bend = d => { d %= LAP; let k = 0; while (BENDS[k + 1][0] <= d) k++; const [a, x] = BENDS[k], [b, y] = BENDS[k + 1]; return Math.trunc(x + (y - x) * (d - a) / (b - a)); };
const clamp = (v, c) => v > c ? c : v < -c ? -c : v, abs = Math.abs;
game = {
  manifest: { plug: 1, stage: 'stages/ice-circuit', prices: [{ id: 'paint', what: 'a new paint job', lofi: 20 }], id: 'ice-circuit', name: 'Ice Circuit', version: '1.0.0', seats: 2, facts: ['always', 'fast', 'bendHere', 'bendComing', 'nearEdge', 'behind', 'boostLeft'], moves: ['DRIVE', 'BOOST'], forced: -1, tags: ['move', 'heavy'], skills: ['Handling', 'Speed'], knobs: ['steer', 'gas'], senses: ['one', 'offCentre', 'drift', 'bendNow', 'bendSoon', 'sharpness', 'speed', 'ice'], maxBeats: TICKS + 1, contexts: 0, patience: 225 },
  start: seats => ({ d: seats.map(() => 0), v: seats.map(() => 30), y: seats.map(() => 0), dy: seats.map(() => 0), boost: seats.map(() => 3), fire: seats.map(() => 0), was: seats.map(() => 0), got: seats.map(() => 0), out: seats.map(() => 0), miss: seats.map(() => 0), bends: seats.map(() => 0), ice: seats.map(() => 0), left: seats.map(() => 0), tick: 0, m: seats.map(x => x.marks.map((v, k) => v + x.boost[k])) }),
  see(s, i) { const a = [0], on = (c, f) => { if (c) a.push(f); }, b = abs(bend(s.d[i])); on(s.v[i] > 60, 1); on(b > 30, 2); on(abs(bend(s.d[i] + 35)) > 30, 3); on(abs(s.y[i]) > 60, 4); on(s.d[i] < s.d[1 - i], 5); on(s.boost[i] > 0, 6); return a; },
  sense(s, i) { return [100, s.y[i], s.dy[i] * 4, bend(s.d[i]), bend(s.d[i] + Math.trunc(s.v[i] / 3)), Math.max(abs(bend(s.d[i] + 15)), abs(bend(s.d[i] + 35))), s.v[i] - 50, s.ice[i] * 4]; },
  open: (s, i) => 1 | (s.boost[i] > 0 && !s.fire[i] ? 2 : 0),
  play(s, m, dice, k) { for (let i = 0; i < m.length; i++) { const [steer, gas] = k[i], h = s.m[i][HANDLING], top = 90 + Math.trunc(s.m[i][SPEED] / 5), b = bend(s.d[i]); if (m[i] === 1 && s.boost[i] > 0) { s.boost[i]--; s.fire[i] = 4; }
      let v = s.v[i] + Math.trunc(gas / 12) + (s.fire[i] ? 6 : 0) - Math.trunc(s.v[i] / 25); if (s.fire[i]) s.fire[i]--;
      const pull = Math.trunc(b * s.v[i] / 100), hold = 60 + Math.trunc(h / 3), turn = clamp(steer, hold), side = pull + s.ice[i] * 4 - turn; // the bend throws him out, steering holds him in, up to what his tyres can take. A patch of black ice shoves him sideways for three ticks, and nothing warns him
      s.dy[i] = clamp(Math.trunc(s.dy[i] / 2) + Math.trunc(side / 3) + dice() % 5 - 2, 40); s.y[i] = clamp(s.y[i] + s.dy[i], 130); if (abs(b) > 30) { s.bends[i]++; s.miss[i] += abs(s.y[i]); }
      const off = abs(s.y[i]) > 100; if (off) { v = Math.min(v, Math.trunc(v * 7 / 10) + 4); s.out[i]++; } if (s.left[i] > 0) { if (--s.left[i] === 0) s.ice[i] = 0; } else { const r = dice() % 1000; if (r < 90) { s.ice[i] = r % 2 ? 11 : -11; s.left[i] = 3; } } s.v[i] = Math.max(8, Math.min(top, v)); s.got[i] = Math.trunc(s.v[i] / 8); s.d[i] += s.got[i]; }
    s.tick++; return s; },
  over: s => s.tick >= TICKS ? { score: s.d.map((d, i) => d * 10 + Math.trunc(s.v[i] / 10)) } : null,
  signal: (s, i) => [s.got[i] * 2, abs(s.y[i]) > 100 ? 40 : abs(s.y[i]) > 75 ? 24 : 0, -Math.trunc(abs(s.y[i]) / 8), s.got[i] > 9],
  lead: (s, i) => clamp(Math.trunc((s.d[i] - s.d[1 - i]) * 3), 100),
  credit: (s, i) => abs(bend(s.d[i])) > 30 ? [HANDLING, 60 - abs(s.y[i])] : [SPEED, s.v[i] - 45],
  // A learner driver: he knows which way to turn and to lift off for a bend, and has the feel for neither.
  newborn() { const w = new Array(7 * 2 + 16).fill(0), z = (k, i, v) => { w[14 + k * 8 + i] = v; }; w[7 + 0] = -300; w[7 + 5] = 100; w[7 + 3] = -300; z(0, 1, 60); z(0, 3, 110); z(1, 0, 130); z(1, 5, -100); return { weights: w, loves: [0, 1] }; },
  show: s => ({ at: [...s.d], speed: [...s.v], offCentre: [...s.y], drift: [...s.dy], boosting: s.fire.map(f => f > 0), boostsLeft: [...s.boost], ice: [...s.ice], bend: s.d.map(bend), offTrack: s.y.map(y => abs(y) > 100) }),
  track: () => ({ lap: LAP, ticks: TICKS, bends: BENDS }),
};
