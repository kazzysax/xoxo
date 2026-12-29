// Loads a game file with nothing but arithmetic in reach. Good enough to test the rules with.
// NOT a security wall: Node's own docs say its vm module is not one. The live network needs a real one (WebAssembly with no imports).
import vm from 'node:vm'; import { sha } from './brain.mjs';
const STRIP = `'use strict'; (() => { const keep = ['abs','trunc','floor','ceil','round','min','max','sign','imul','clz32','sqrt']; const M = {}; for (const k of keep) M[k] = Math[k]; Object.freeze(M); Object.defineProperty(globalThis, 'Math', { value: M });
for (const k of ['Date','Intl','WeakRef','FinalizationRegistry','SharedArrayBuffer','Atomics','WebAssembly','eval','Function','console','Iterator','performance','crypto','setTimeout']) { try { delete globalThis[k]; } catch {} }
for (const f of ['toLocaleString']) { delete Number.prototype[f]; delete Array.prototype[f]; } delete String.prototype.localeCompare; for (const p of [Object, Array, String, Number, BigInt, Map, Set]) Object.freeze(p.prototype); })();`;
const cache = new Map();
export function load(source) { let c = cache.get(source); if (!c) cache.set(source, c = { script: new vm.Script(source, { filename: 'game.js' }), hash: sha(source), bytes: Buffer.byteLength(source) });
  const ctx = vm.createContext(Object.create(null), { codeGeneration: { strings: false, wasm: false } }); vm.runInContext(STRIP, ctx); vm.runInContext('var game;', ctx); c.script.runInContext(ctx, { timeout: 2000 }); const g = ctx.game; if (!g) throw new Error('the file sets no game'); return { game: g, hash: c.hash, bytes: c.bytes }; }
