// Makes gen/scarblade.mjs, Scarblade as the page runs it for replays: node lab/gen.mjs [the game's file]. The rules around it are the ones in chain/games/listing.mjs.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { LISTING } from '../../chain/games/listing.mjs';
const file = process.argv[2] ?? new URL('../../chain/games/next/scarblade.js', import.meta.url), MATH = ['abs', 'trunc', 'floor', 'ceil', 'round', 'min', 'max', 'sign', 'imul', 'clz32', 'sqrt'];
const { strengths, kinds, own } = LISTING.find(g => g.name === 'scarblade'), to = new URL('../gen/', import.meta.url); mkdirSync(to, { recursive: true });
writeFileSync(new URL('scarblade.mjs', to), `export const game = (Math => { let game;\n${readFileSync(file, 'utf8')}\nreturn game; })(Object.freeze(Object.fromEntries(${JSON.stringify(MATH)}.map(k => [k, globalThis.Math[k]]))));\nexport const listing = ${JSON.stringify({ strengths, kinds, own })};\n`);
