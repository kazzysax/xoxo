// The automatic review, and the builder's own self-check. node review.mjs games/x.js
// Seeds are drawn after the file is handed in, so a game can't prepare for them.
import { readFileSync } from 'node:fs'; import { randomBytes } from 'node:crypto'; import { load } from './sandbox.mjs'; import { run, seedFrom, GENERAL } from './brain.mjs'; import { shapeProblems, LIMITS } from './plug.mjs'; import { probe, MOST } from './probe.mjs'; import { ten, school, ahead, withGen, put, mean, r1 } from './lab.mjs';
// Win points that a skill of 100 has over a skill of 0, and the strength that earns. The ceiling is how far this game can raise that skill.
export const CUTS = [1.5, 3, 5, 8, 12], strengthOf = g => CUTS.filter(c => g >= c).length, ceiling = s => 20 * s;
export function review(source, { secret = randomBytes(8).toString('hex'), n = 600, gatesOnly = false } = {}) {
  const out = { gates: {}, pass: false }, stop = (g, why) => { out.gates[g] = 'FAIL: ' + why; return out; }, sd = (...x) => seedFrom(secret, ...x);
  let A; try { A = load(source); } catch (e) { return stop('runs in the closed box', e.message); } out.gates['runs in the closed box'] = 'ok'; const G = A.game, bad = shapeProblems(G, A.bytes); if (bad.length) return stop('has every part of the plug', bad.join(', ')); out.gates['has every part of the plug'] = 'ok';
  const N = G.manifest.seats, same = (x, y) => x.winner === y.winner && x.score.join() === y.score.join() && x.moves.equals(y.moves);
  try {
    const New = ten(G), T = k => Array.from({ length: N }, (_, j) => New[(k * 3 + j) % 10]), go = (g, k) => { const t = T(k); return run(g, t.map(x => x.mind), t.map(x => x.seat), sd('replay', k)); }, m = 1000, t0 = performance.now(), first = Array.from({ length: m }, (_, k) => go(G, k)), ms = (performance.now() - t0) / m; let ok = 0, B = null;
    for (let k = m - 1; k >= 0; k--) { if (!B || k % 20 === 0) B = load(source); ok += same(first[k], go(B.game, k)); } // a fresh box and the opposite order, so a game that remembers earlier fights is caught
    if (ok < m) return stop('replays exactly', `${m - ok} of ${m} came out different the second time`); out.gates['replays exactly'] = `${ok} of ${m}`; if (ms > LIMITS.msPerFight) return stop('quick enough to check', ms.toFixed(1) + ' ms'); out.gates['quick enough to check'] = ms.toFixed(2) + ' ms a match';
    const s = new Array(N).fill(0), q = 4000; for (let k = 0; k < q; k++) { const x = New[k % 10], r = run(G, new Array(N).fill(x.mind), new Array(N).fill(x.seat), sd('seat', k)); if (r.winner >= 0) s[r.winner]++; else for (let j = 0; j < N; j++) s[j] += 1 / N; } const seats = s.map(v => r1(100 * v / q)); if (Math.max(...seats.map(v => Math.abs(v - 100 / N))) > 3.5) return stop('no lucky seat', seats.join(' / ')); out.gates['no lucky seat'] = seats.join(' / ');
    const Tr = school(G, New, New, 6, secret + 'school'); out.trainingBeatsNone = r1(mean(ahead(G, Tr, New, 200, secret + 'a'))); if (out.trainingBeatsNone < 58) return stop('skill beats luck', `a trained agent wins only ${out.trainingBeatsNone}% against a new one`); out.gates['skill beats luck'] = `a trained agent wins ${out.trainingBeatsNone}%`;
    const pr = probe(G, secret); if (!pr.ok) return stop('no hidden winning trick', `whoever plays ${pr.moves.join(', ')} wins ${pr.share}% of the time`); out.gates['no hidden winning trick'] = `the strongest run of moves wins ${pr.share}%, the limit is ${MOST}%`;
    out.pass = true; if (gatesOnly) return out;
    out.gain = {}; out.strength = {}; GENERAL.forEach((name, k) => { const hi = put(k, 100), lo = put(k, 0), study = k === 3, v = study ? mean([1, 2, 3, 4].map(z => mean(ahead(G, withGen(school(G, withGen(New, hi), New, 4, secret + z), New[0].seat.gen), withGen(school(G, withGen(New, lo), New, 4, secret + z), New[0].seat.gen), n >> 2, secret + 'L' + z)))) : mean(ahead(G, withGen(Tr, hi), withGen(Tr, lo), n, secret + k)); out.gain[name] = r1(v - 50); out.strength[name] = strengthOf(v - 50); });
    out.allFive = r1(mean(ahead(G, withGen(Tr, [100, 100, 100, 100, 100]), withGen(Tr, [0, 0, 0, 0, 0]), n, secret + 'all')));
  } catch (e) { return stop('runs to the end', e.message); }
  return out; }
if (import.meta.url === `file://${process.argv[1]}`) { const [f, secret] = process.argv.slice(2); console.log(JSON.stringify({ game: f, ...review(readFileSync(f, 'utf8'), secret ? { secret } : {}) }, null, 1)); }
