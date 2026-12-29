// For the game's page: node browser/build.mjs  ->  browser/dist/agents.js, and google.js beside it, which the first one loads when Google login is set up
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
const at = f => fileURLToPath(new URL(f, import.meta.url));
// The stage kit's own highlight finder if it is here, or the small fallback. highlights/find.mjs makes the same choice on the server.
const finder = ['../highlights/highlights.js', '../highlights/fallback.mjs'].map(at).find(existsSync);
const shims = {
  name: 'shims',
  setup(b) {
    b.onResolve({ filter: /^(node:)?crypto$/ }, () => ({ path: at('crypto.mjs') }));
    b.onResolve({ filter: /highlights\/find\.mjs$/ }, () => ({ path: finder }));
    b.onResolve({ filter: /^(node:)?vm$/ }, () => ({ path: at('vm.mjs') }));
    b.onResolve({ filter: /\/privy\.mjs$/ }, a => (a.kind === 'dynamic-import' ? { path: './google.js', external: true } : null));
  },
};
const one = (from, to) =>
  build({
    entryPoints: [at(from)],
    outfile: at('dist/' + to),
    bundle: true,
    format: 'esm',
    platform: 'browser',
    target: 'es2022',
    minify: true,
    external: ['@mysten/walrus'],
    plugins: [shims],
    metafile: true,
    logLevel: 'warning',
  }).then(r => (Object.values(r.metafile.outputs)[0].bytes / 1024).toFixed(0) + ' KB');
const [page, google] = await Promise.all([one('index.mjs', 'agents.js'), one('../client/privy.mjs', 'google.js')]);
console.log('agents.js', page, '| google.js', google, finder.endsWith('.mjs') ? '| fallback highlight finder' : '');
