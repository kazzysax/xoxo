// Makes gen/scarblade.mjs and gen/wall.mjs, the two games as the page runs them for replays and private matches: node lab/gen.mjs [Scarblade's file]. hash is the game file's own fingerprint, the one Sui has. The rules around it are the ones in chain/games/listing.mjs.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { LISTING } from '../../chain/games/listing.mjs';
const file = process.argv[2] ?? new URL('../../chain/games/next/scarblade.js', import.meta.url), MATH = ['abs', 'trunc', 'floor', 'ceil', 'round', 'min', 'max', 'sign', 'imul', 'clz32', 'sqrt'];
const { strengths, kinds, own } = LISTING.find(g => g.name === 'scarblade'), to = new URL('../gen/', import.meta.url); mkdirSync(to, { recursive: true });
writeFileSync(new URL('scarblade.mjs', to), `export const game = (Math => { let game;\n${readFileSync(file, 'utf8')}\nreturn game; })(Object.freeze(Object.fromEntries(${JSON.stringify(MATH)}.map(k => [k, globalThis.Math[k]]))));\nexport const listing = ${JSON.stringify({ strengths, kinds, own })};\n`);
const wall = new URL('../../chain/games/wall-street.js', import.meta.url), print = f => createHash('sha256').update(readFileSync(f)).digest('hex');
writeFileSync(new URL('wall.mjs', to), `export const game = (Math => { let game;\n${readFileSync(wall, 'utf8')}\nreturn game; })(Object.freeze(Object.fromEntries(${JSON.stringify(MATH)}.map(k => [k, globalThis.Math[k]]))));\nexport const hashes = ${JSON.stringify({ scar: print(file), wall: print(wall) })};\n`);
// The next versions, already here, so that the page plays them the moment they are on Sui, and the ones before them in replays.
const fair = f => new URL('../../chain/games/fair/' + f, import.meta.url), box = f => `(Math => { let game;\n${readFileSync(fair(f), 'utf8')}\nreturn game; })(Object.freeze(Object.fromEntries(${JSON.stringify(MATH)}.map(k => [k, globalThis.Math[k]]))))`;
writeFileSync(new URL('fair.mjs', to), `export const fair = { ${['scarblade.js', 'wall-street.js'].map(f => `'${print(fair(f))}': () => ${box(f)}`).join(',\n')} };\n`);
