import { duel } from './mind.mjs'; import { seedFrom, NM, OPEN } from './engine.mjs';
export function wr(a, b, n, tag, opts) { let w = 0; for (let g = 0; g < n; g++) { const sw = g & 1; const r = duel(sw ? b : a, sw ? a : b, seedFrom(tag, g), opts); w += r.win < 0 ? 0.5 : r.win === sw ? 1 : 0; } return w / n; }
export const mean = x => x.reduce((a, b) => a + b, 0) / x.length;
export const sd = x => { const m = mean(x); return Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, x.length - 1)); };
const TT = [0, 12.71, 4.30, 3.18, 2.78, 2.57, 2.45, 2.36, 2.31, 2.26, 2.23, 2.2, 2.18, 2.16, 2.14, 2.13, 2.12, 2.11, 2.10, 2.09, 2.09];
export const ci = x => { const h = (TT[x.length - 1] ?? 1.98) * sd(x) / Math.sqrt(x.length); return { mean: +mean(x).toFixed(4), lo: +(mean(x) - h).toFixed(4), hi: +(mean(x) + h).toFixed(4), n: x.length }; };
export const bin = (w, n) => { const z = 1.96, p = w, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return { mean: +p.toFixed(4), lo: +((c - h) / d).toFixed(4), hi: +((c + h) / d).toFixed(4), n }; };
export function js(p, q) { let d = 0; const H = (a, m) => a > 0 ? a * Math.log2(a / m) : 0; for (let i = 0; i < p.length; i++) { const m = (p[i] + q[i]) / 2; d += (H(p[i], m) + H(q[i], m)) / 2; } return Math.sqrt(Math.max(0, d)); }
// move counts per simple situation
export const NS = 5; export const sit = (s, i) => s.raised[i] ? 4 : s.raised[1 - i] ? 3 : s.open[1 - i] ? 2 : s.near;
export function counts(m, foes, n, tag) { const c = new Float64Array(NS * NM); for (let g = 0; g < n; g++) { const seat = g & 1, foe = foes[g % foes.length]; duel(seat ? foe : m, seat ? m : foe, seedFrom(tag, g), { mix: (i, s, mv) => { if (i === seat && mv !== OPEN) c[sit(s, i) * NM + mv]++; } }); } return c; }
export const mixOf = c => { const p = new Array(NM).fill(0); let t = 0; c.forEach((v, k) => { p[k % NM] += v; t += v; }); return p.map(v => v / t); };
