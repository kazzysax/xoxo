// After a loss: which general skill let him down? Copied word for word from network/passport.mjs, so the server and anyone who checks use the same line.
import { LINE } from './rating.mjs';
export function letDown(counts, general) { const by = { stray: 0, late: 1, panic: 2, impulse: 4 }; let top = 0, who = null; for (const k in by) { const c = counts?.[k]; if (!c || c[1] < 5) continue; const g = general[by[k]], e = (LINE[k][0] * (100 - g) + LINE[k][1] * g) / 10000, z = (c[0] - c[1] * e) / Math.sqrt(c[1] * e * (1 - e) + .01); if (z > top) { top = z; who = by[k]; } } return who; }
