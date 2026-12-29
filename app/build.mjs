// Builds the app preview into dist/:  node build.mjs   (needs esbuild; set TOOLS to a folder with node_modules)
// HOST=1 node build.mjs  ->  dist-host/: the same page for ordinary static hosting. three.js is inside it, so it asks no other site for anything. See hosting/README.md.
// It runs the real kit and the real Scarblade from ../chain, and draws with the 3D from ../game. Nothing is copied by hand.
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync, cpSync, existsSync, rmSync } from 'node:fs';
const at = f => fileURLToPath(new URL(f, import.meta.url));
const HOST = !!process.env.HOST, LAB = !HOST && !!process.env.LAB, out = (f = '') => at((HOST ? 'dist-host' : 'dist') + f);
// styles: app.css, then each part's own file
const CSS = ['app.css', 'land-away.css', 'away.css', 'land.css'];
const require = createRequire((process.env.TOOLS ?? at('.')) + '/x.js');
const { build, transform } = require('esbuild');
const { LISTING } = await import(at('../chain/games/listing.mjs'));
const g = LISTING[0];

mkdirSync(at('gen'), { recursive: true });
// The game file, wrapped as a module, so the page needs no eval.
writeFileSync(at('gen/scarblade.mjs'), `// Made by build.mjs from chain/games/scarblade.js. Do not edit.
const KEEP = ['abs','trunc','floor','ceil','round','min','max','sign','imul','clz32','sqrt'];
export const game = (function (Math) { 'use strict'; let game;
${g.source}
; return game; })(Object.freeze(Object.fromEntries(KEEP.map(k => [k, globalThis.Math[k]]))));
export const listing = ${JSON.stringify({ strengths: g.strengths, kinds: g.kinds, own: g.own })};
`);

const hud = {
  name: 'agent-names',
  setup(b) {
    b.onResolve({ filter: /^(node:)?crypto$/ }, () => ({ path: at('../chain/browser/crypto.mjs') }));
    b.onResolve({ filter: /^(node:)?vm$/ }, () => ({ path: at('../chain/browser/vm.mjs') }));
    // The fight captions show each agent's own name, not the fighter's.
    b.onLoad({ filter: /game[\\/]src[\\/]hud\.js$/ }, a => ({
      contents: readFileSync(a.path, 'utf8').replace(/NAME\[C\.rec\.who\[([^\]]+)\]\]/g, 'C.rec.names[$1]'),
      loader: 'js',
    }));
  },
};
rmSync(out(), { recursive: true, force: true });
mkdirSync(out('/fonts'), { recursive: true });
await build({
  entryPoints: LAB ? { app: at('src/main.js'), lab: at('src/lab.js') } : { app: at('src/main.js') },
  outdir: out(), splitting: false,
  define: { REVIEW: String(!HOST) }, bundle: true, format: 'esm', platform: 'browser', target: 'es2022', charset: 'utf8',
  ...(HOST ? { minify: true, legalComments: 'none', nodePaths: [(process.env.TOOLS ?? at('.')) + '/node_modules'] } : { external: ['three', 'three/addons/*'] }), loader: { '.json': 'json' },
  plugins: [hud], logLevel: 'warning',
});
// The fight's own captions and bars, without the page-wide rules of the old preview.
const ui = readFileSync(at('../game/src/ui.css'), 'utf8').split('\n')
  .filter(l => !/^(\*\{|#stage\{)/.test(l)).join('\n').replace(/@font-face\{[^}]*\}/g, '').replaceAll('Shippori,serif', 'XOPlay,sans-serif').replace(/\bZen\b/g, 'XOPlay').replaceAll('#ffd257', '#ffd60a').replaceAll('font:800 ', 'font:italic 900 ');
const kf = []; const flat = ui.replace(/@keyframes [\w-]+\{(?:[^{}]*\{[^{}]*\})+\}/g, k => (kf.push(k), '')); // the duel's own names (card, side, live...) stay inside the duel
writeFileSync(out('/hud.css'), (await transform(`.field{${flat}}\n${kf.join('\n')}`, { loader: 'css', target: 'chrome100' })).code);
const MARK = /d="([^"]+)"/.exec(readFileSync(at('src/art/mark.svg'), 'utf8'))[1];
mkdirSync(out('/art'), { recursive: true });
for (const f of ['banner-scarblade.jpg', 'banner-lofi.jpg', 'lofi-players.jpg', 'lofi-coin.jpg']) if (existsSync(at('src/art/' + f))) cpSync(at('src/art/' + f), out('/art/' + f));
const vars = { MARK };
let page = readFileSync(at('src/index.html'), 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k]);
if (HOST) page = page.replace(/<script type="importmap">.*?<\/script>\n?/s, '').replace('<meta name="claude:search"', '<meta name="description"'); // three.js is in app.js, so no import map
writeFileSync(out('/index.html'), page);
writeFileSync(out('/app.css'), CSS.filter(f => existsSync(at('src/' + f))).map(f => readFileSync(at('src/' + f), 'utf8')).join('\n')); cpSync(at('src/fonts.css'), out('/fonts.css')); if (LAB) cpSync(at('src/lab.html'), out('/lab.html'));
cpSync(at('src/fonts'), out('/fonts'), { recursive: true });
cpSync(at('../game/out/fighters'), out('/fighters'), { recursive: true });
cpSync(at('../game/out/faces'), out('/faces'), { recursive: true });
if (HOST) cpSync(at('src/chain'), out('/chain'), { recursive: true }); cpSync(at('src/hl'), out('/hl'), { recursive: true, filter: f => !f.endsWith('/lofi.js') }); cpSync(at('src/agent-faces'), out('/faces'), { recursive: true }); cpSync(at('../game/out/facts.json'), out('/facts.json'));
cpSync(at('../wall'), out('/wall'), { recursive: true }); // Lofi of Wall Street, exactly as its own build made it
if (HOST) {
  cpSync(at('hosting/vercel.json'), out('/vercel.json'));
  writeFileSync(out('/LICENSES.txt'), 'three.js\n\n' + readFileSync((process.env.TOOLS ?? at('.')) + '/node_modules/three/LICENSE', 'utf8'));
  const outside = [...page.matchAll(/(?:src|href)="(https?:[^"]+)"/g)].map(m => m[1]); if (outside.length) throw new Error('the page still asks other sites for: ' + outside.join(', '));
}
console.log(HOST ? 'built dist-host/' : 'built dist/');
