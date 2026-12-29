// The highlight finder this machine has: the stage kit's own file if it is here, or the small fallback.
// browser/build.mjs makes the same choice when it builds the page's bundle.
import { existsSync } from 'node:fs';
const real = new URL('highlights.js', import.meta.url),
  m = existsSync(real) ? await import(real) : await import('./fallback.mjs');
export const highlights = m.highlights;
export const fallback = !!m.fallback;
