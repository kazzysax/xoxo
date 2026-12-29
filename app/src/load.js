// Every file the 3D needs comes through here: packed small, fetched once, and unpacked in the browser.
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const have = new Map(), get = globalThis.fetch.bind(globalThis);
const unzip = async b => { if (typeof DecompressionStream !== 'undefined') return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); const { gunzipSync } = await import('three/addons/libs/fflate.module.js'); return gunzipSync(new Uint8Array(b)).buffer; };
export const bytes = url => { if (!have.has(url)) have.set(url, (async () => { for (let i = 0; ; i++) try { const r = await get(url); if (!r.ok) throw new Error(`${url} ${r.status}`); const b = await r.arrayBuffer(), h = new Uint8Array(b, 0, 2); return h[0] === 0x1f && h[1] === 0x8b ? await unzip(b) : b; } catch (e) { if (i) { have.delete(url); throw e; } await new Promise(r => setTimeout(r, 700)); } })()); return have.get(url); };
GLTFLoader.prototype.load = function (url, ok, _, no) { bytes(url).then(b => { this.meshoptDecoder ??= MeshoptDecoder; this.parse(b, url.slice(0, url.lastIndexOf('/') + 1), ok, no); }).catch(no ?? console.error); };
/** Fetches files ahead of time, one after another, so they're there when he scrolls to them. */
export const hold = { on: false }; // while somebody waits for a screen, nothing else is fetched
export async function warm(list) { for (const u of list) { while (hold.on) await new Promise(r => setTimeout(r, 300)); await (/\.glb$/.test(u) ? bytes(u).catch(() => {}) : new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = u; })); } }

/** The same file with nothing packed in it, for a loader that can't unpack: the highlight player brings its own. */
async function plain(url) {
  const src = await bytes(url), v = new DataView(src), n = v.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(src, 20, n))), bin = 28 + n, E = 'EXT_meshopt_compression'; await MeshoptDecoder.ready;
  const out = J.bufferViews.map(b => { const e = b.extensions?.[E]; if (!e) return new Uint8Array(src, bin + (b.byteOffset ?? 0), b.byteLength).slice(); const o = new Uint8Array(e.count * e.byteStride); MeshoptDecoder.decodeGltfBuffer(o, e.count, e.byteStride, new Uint8Array(src, bin + (e.byteOffset ?? 0), e.byteLength), e.mode, e.filter); return o; });
  let at = 0; J.bufferViews.forEach((b, i) => { b.buffer = 0; b.byteOffset = at; b.byteLength = out[i].length; at += (out[i].length + 3) & ~3; if (b.extensions) { delete b.extensions[E]; if (!Object.keys(b.extensions).length) delete b.extensions; } }); J.buffers = [{ byteLength: at }];
  for (const k of ['extensionsUsed', 'extensionsRequired']) if (J[k]) { J[k] = J[k].filter(x => x !== E); if (!J[k].length) delete J[k]; }
  const j = new TextEncoder().encode(JSON.stringify(J)), jl = (j.length + 3) & ~3, all = new Uint8Array(28 + jl + at), w = new DataView(all.buffer);
  [0x46546c67, 2, all.length, jl, 0x4e4f534a].forEach((x, i) => w.setUint32(i * 4, x, true)); all.fill(32, 20, 20 + jl); all.set(j, 20); w.setUint32(20 + jl, at, true); w.setUint32(24 + jl, 0x004e4942, true); out.forEach((o, i) => all.set(o, 28 + jl + J.bufferViews[i].byteOffset)); return all.buffer;
}
/** From here on, anybody on the page who asks for a fighter gets one he can read. */
export const helpOthers = () => { if (globalThis.fetch.xo) return; const f = (r, o) => { const u = typeof r === 'string' ? r : r?.url ?? String(r); return /\/fighters\/[a-z]+\.glb$/.test(u) ? plain(u).then(b => new Response(b, { status: 200, headers: { 'Content-Type': 'model/gltf-binary', 'Content-Length': String(b.byteLength) } })) : get(r, o); }; f.xo = true; globalThis.fetch = f; };
