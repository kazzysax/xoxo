// The rating people see. It is measured from what an agent DID in his practice and matches of the last seven days, and from nothing else:
// not from his wins, his games, his rivals or his LOFI. Anyone can replay the matches and count again.
import { EFFECT, add } from './brain.mjs';
export const WINDOW = 7;
// per cent of the time, at rating 0 and at rating 100. miss = how far steering strays, on average, out of 100. kept = how much of a lesson stuck, out of twice a normal lesson
export const LINE = { stray: EFFECT.slip, miss: [12, 1], late: EFFECT.late, panic: EFFECT.panic, kept: [25, 75], impulse: EFFECT.impulse };
export const PARTS = [['stray', 'miss'], ['late'], ['panic'], ['kept'], ['impulse']], NEED = 100; // fewer chances than this and he keeps his old number
const read = (k, [hit, of]) => 100 * (100 * hit / of - LINE[k][0]) / (LINE[k][1] - LINE[k][0]);
export function rate(counts, old = null) { return PARTS.map((ks, i) => { let s = 0, w = 0; for (const k of ks) { const c = counts[k]; if (!c || c[1] < (k === 'miss' ? 1000 * NEED : NEED)) continue; const q = k === 'miss' ? 8 * c[1] / 1000 : c[1]; s += q * read(k, c); w += q; } return w ? Math.max(0, Math.min(100, Math.round(s / w))) : old ? old[i] : null; }); }
export const sum = list => list.reduce((a, c) => add(a, c), {});
