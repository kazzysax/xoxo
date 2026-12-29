// The sword game behind the plug. Everything above this line is sim/v4, untouched; this part only translates.
const E = M.engine, MI = M.mind, FI = M.fighters, CO = M.combos, W = E.NM; const hc = (s, j) => s.raised[j] ? 5 : s.next[j] ? 6 : s.st[j] < 30 ? 4 : s.raised[1 - j] ? 3 : s.near ? (s.hurt[j] ? 2 : 1) : 0;
const buf = new Int32Array(32);
game = {
  manifest: { plug: 1, stage: 'stages/scarblade', prices: [{ id: 'signature', what: 'name and colour your energy move', lofi: 50 }], id: 'scarblade', name: 'Scarblade', version: '1.0.0', facts: MI.FEATURES, moves: E.MOVES, forced: E.OPEN, seats: 2, skills: E.SKILLS, maxBeats: 49, contexts: 7, tags: ['bold', 'bold', 'heavy', 'heavy', 'trick', 'guard', 'guard', 'slip', 'trick', 'move', 'rest', 'heavy', ''] },
  start(seats) { const s = E.newState(); s.out = E.newOut(); s.skills = seats.map(x => x.marks.map((v, k) => v + x.boost[k])); s.load = seats.map((x, i) => { const l = FI.loadout(x.kind, s.skills[i]); l.combos = CO.combosFor(x.kind, x.unlocks); return l; }); return s; },
  see(s, i) { const n = MI.linFeatures(s, i, buf); return Array.from(buf.subarray(0, n)); },
  seeMove: (s, i) => [[MI.NF - 1, s.last[i] < W ? 1 << s.last[i] : 0], [MI.NF - 2, s.next[i]]],
  open: (s, i) => E.legalMask(s, i),
  lean: (s, i) => s.load[i].lean,
  read: (s, i) => [hc(s, 1 - i), s.open[1 - i]],
  worth: (s, i, a, b) => E.PAY[s.near * 169 + a * 13 + b],
  play(s, m, dice) { E.step(s, m[0], m[1], { u32: dice }, s.out); return s; },
  over: s => E.finished(s) ? { score: [s.hp[0], s.hp[1]] } : null,
  signal(s, i) { const o = s.out, f = o.mv[1 - i]; return [o.dmg[i], o.dmg[1 - i], o.pos[i] - o.pos[1 - i] - o.self[i], o.dmg[1 - i] <= 1 && (o.dmg[i] >= 3 || E.isAttack(f) || f === E.KICK)]; },
  credit(s, i) { const o = s.out, k = E.SKILL_OF[o.mv[i]]; return o.mv[i] === E.OPEN ? null : [k, 4 * (o.dmg[i] - o.dmg[1 - i]) + o.pos[i] - o.pos[1 - i] - o.self[i] - [1, 5, -14, -5, 0, 4, -4][k]]; },
  lead: (s, i) => s.hp[i] - s.hp[1 - i],
  newborn(kind, nature) { const m = FI.make(kind); return { weights: Array.from(m.anchor), loves: [m.temper.love1, m.temper.love2] }; },
  show: s => ({ hp: s.hp, near: s.near, moves: s.out.mv, combo: s.out.done }),
};
