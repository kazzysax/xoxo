// In-game skills (with boosters and the Yeti boost), where the agent is, and the Yeti bind.
// Self-contained on purpose: the page's own bundle only has to expose `window.app` (N and live). Loaded as <script type="module" src="extras.js">.
// It reads only. The one thing it can send is yeti::bind / unbind, and only when the upgraded contract is live (see yetiLive()).
const GAMES = { scar: 'Scarblade', wall: 'Lofi of Wall Street' }, WALL = ['Haggling', 'Building', 'Collecting'];
const $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const N = () => window.app?.N, live = () => window.app?.live, me = () => N()?.current?.();
const DAY = 86_400_000, TIMES = 12, OF = 10, TOP = 100, WINDOW = 21_600_000;
const names = g => (g === 'wall' ? WALL : N().SKILLS);
const player = () => live()?.login?.me?.player;

/** The same sums as the contract's yeti::lifted: marks + boosters, times 1.2 rounded down, never over 100. Gives [base, booster, yeti, total]. */
export function sums(marks, boost, yeti) {
  return marks.map((m, k) => {
    const b = boost?.[k] ?? 0, t = Math.min(TOP, Math.floor(((m + b) * TIMES) / OF)), y = yeti && t > m + b ? t - m - b : 0;
    return [m, b, y, m + b + y];
  });
}
const chips = ([m, b, y]) => `${m}${b ? ` <i class="b">+${b}</i>` : ''}${y ? ` <i class="y">+${y}</i>` : ''}`;
/** One game's skills: the compact bars (always there) and, when opened, a line for each skill. */
export function skillsHtml(g, marks, boost, yeti, who = '') {
  const rows = sums(marks, boost, yeti), nm = names(g);
  if (!rows.length) return '<p class="sk-none">No skills yet in this game.</p>';
  return `<div class="sk-game" data-g="${g}"><h4>${GAMES[g]}${yeti ? ' <em class="yb">Yeti 1.2×</em>' : ''}</h4><ul>${rows.map((r, k) => `<li title="${esc(nm[k] ?? 'Skill ' + (k + 1))} ${r[0]}${r[1] ? ' + ' + r[1] + ' booster' : ''}${r[2] ? ' + ' + r[2] + ' Yeti' : ''} = ${r[3]}"><span class="n">${esc(nm[k] ?? 'Skill ' + (k + 1))}</span><span class="v">${chips(r)}${r[1] || r[2] ? ` <small>= ${r[3]}</small>` : ''}</span><u style="--w:${r[3]}%;--b:${Math.min(100, r[0])}%"></u></li>`).join('')}</ul></div>`;
}
const miniBars = (sets, who) => `<span class="sk-mini" aria-hidden="true">${sets.map(s => sums(s.marks, s.boost, s.yeti).map(r => `<u style="--h:${Math.max(6, r[3])}%" class="${r[2] ? 'y' : r[1] ? 'b' : ''}"></u>`).join('')).join('<s></s>')}</span>`;
const box = (label, sets, tail = '') => `<details class="sk"><summary><span class="sk-t">${label}</span>${miniBars(sets)}</summary><div class="sk-body">${sets.map(s => skillsHtml(s.g, s.marks, s.boost, s.yeti)).join('')}${tail}<p class="sk-fine">Only this game's own skills. The five core skills are not shown here.</p></div></details>`;

// ---- what the page has about an agent ----
const cache = new Map();
/** The server's own /agent answer (read-only): wall marks and boosters, the visit, barred, energy, and the lobby if the server says. */
async function raw(a) {
  const hit = cache.get(a.id); if (hit && Date.now() - hit.at < 15_000) return hit.v;
  const v = await player().ask('/agent?id=0x' + a.id).catch(() => null); cache.set(a.id, { at: Date.now(), v }); return v;
}
const yetiOf = new Map();
async function yeti(a) {
  const h = yetiOf.get(a.id); if (h && Date.now() - h.at < 15_000) return h.v;
  let v = null; try { const y = await player().agents.yeti?.('0x' + a.id); if (y && Number(y.until_ms) > Date.now()) v = { nft: y.nft, owner: y.owner, until: Number(y.until_ms) }; } catch { /* the old contract has no yeti */ }
  yetiOf.set(a.id, { at: Date.now(), v }); return v;
}
export async function setsOf(a) {
  const r = await raw(a), y = await yeti(a), n = N().SKILLS.length;
  const sc = r?.games?.scarblade ?? { marks: a.p.marks, boost: a.p.boost }, wl = r?.games?.['lofi-of-wall-street'];
  const out = [{ g: 'scar', marks: sc.marks.map(Number), boost: sc.boost.map(Number), yeti: !!y }];
  if (wl) out.push({ g: 'wall', marks: wl.marks.map(Number), boost: wl.boost.map(Number), yeti: !!y });
  return { sets: out, y, r, n };
}

// ---- where he is ----
const dateOf = ms => new Date(ms).toLocaleString('en', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
export function where(a, r, busy) {
  const now = Date.now(), day = Math.floor(now / DAY), v = r?.visit && Number(r.visit.until_ms) > now ? Number(r.visit.until_ms) : (a.chain?.visitUntil > now ? a.chain.visitUntil : 0);
  const barred = Number(r?.barred_until ?? 0) > day, noEnergy = r ? (r.energy?.matches ?? 1) < 1 : a.energy.left < 10, away = r?.away?.on ?? a.away?.on, lobby = r?.lobby;
  if (barred) return ['barred', `Barred until ${dateOf(Number(r.barred_until) * DAY)}`];
  if (busy === 'lobby' || lobby) return ['lobby', 'In the lobby, looking for an opponent'];
  if (busy === 'match') return ['match', 'Playing a match'];
  if (noEnergy) return ['tired', 'No energy. He rests'];
  if (v && away) return ['away', `Away, play on. Out on a visit until ${dateOf(v)}`];
  if (v) return ['out', `Out on a visit until ${dateOf(v)}`];
  return ['home', 'Home'];
}
const busy = () => (document.querySelector('#toast.on')?.textContent.includes('Looking for an opponent') ? 'lobby' : /^(scar|wall)$/.test(document.body.dataset.view) && window.app?.watch ? 'match' : null);

async function fill(host, a) {
  const { sets, y, r } = await setsOf(a), w = where(a, r, busy());
  host.innerHTML = `<p class="where ${w[0]}" role="status"><i></i>${esc(w[1])}</p>${box('Skills', sets)}${y ? `<p class="sk-fine">A Yeti is bound until ${dateOf(y.until)}.</p>` : ''}`;
}
/** A past match: his seat and the rivals', as the round record on Sui has them. */
async function fillMatch(host, m) {
  const p = player(), rd = await p.agents.round(m.chain.round), x = rd.matches[m.chain.number], g = m.game;
  const seatOf = s => ({ g, marks: (s.marks ?? []).map(Number), boost: (s.boost ?? []).map(Number), yeti: false });
  const rivals = x.seats.map((s, i) => [s, i]).filter(([, i]) => i !== m.chain.seat);
  const part = (label, s) => (s.marks?.length ? `<div class="sk-seat"><h5>${esc(label)}</h5>${skillsHtml(g, seatOf(s).marks, seatOf(s).boost, false)}</div>` : `<div class="sk-seat"><h5>${esc(label)}</h5><p class="sk-none">The match record doesn't carry this seat's skills.</p></div>`);
  host.querySelector('.sk-body').innerHTML = part(me().name, x.seats[m.chain.seat]) + rivals.map(([s, i]) => part(m.rivals[rivals.findIndex(q => q[1] === i)]?.name ?? 'Rival', s)).join('') + '<p class="sk-fine">Skills as they were pinned for this match (boosters, and the Yeti boost, are in the total).</p>';
}
function pastRows() {
  $$('ul.past > li').forEach(li => {
    if (li.querySelector('details.sk')) return;
    const id = li.querySelector('[data-hl]')?.dataset.hl, m = me()?.log.find(x => x.id === id); if (!m) return;
    const d = document.createElement('details'); d.className = 'sk past'; d.innerHTML = `<summary><span class="sk-t">Skills in this match</span></summary><div class="sk-body"><p class="sk-none">Reading the match record…</p></div>`;
    d.addEventListener('toggle', () => { if (d.open && !d.dataset.done && m.chain) { d.dataset.done = 1; fillMatch(d, m).catch(e => { d.dataset.done = ''; d.querySelector('.sk-body').innerHTML = `<p class="sk-none">Couldn't read the match record (${esc(e.message ?? e)}).</p>`; }); } });
    li.append(d);
  });
}
async function agentHosts() {
  const a = me(); if (!a || !live()?.login) return;
  for (const [sel, where_] of [['#app section.mine .under h1', 'after'], ['#sheet-body .holder', 'after']]) {
    const t = document.querySelector(sel); if (!t || t.nextElementSibling?.classList.contains('sk-host') || t.parentElement.querySelector('.sk-host')) continue;
    const h = document.createElement('div'); h.className = 'sk-host'; h.dataset.a = a.id; t.after(h); fill(h, a).catch(e => console.error(e));
  }
}

// ---- the Yeti ----
export const YETI_TYPE = '0xb07b09b016d28f989b6adda8069096da0c0a0ff6490f6e0866858c023b061bee::mystic_yeti::MysticYeti';
const CAP = '0x2::kiosk::KioskOwnerCap';
const hex = b => '0x' + Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
const same = t => String(t).toLowerCase().replace(/0x0*/g, '0x');
/** The upgrade is live when the network's current package is no longer the original one and it really has the yeti module. Nothing is sent otherwise. */
export async function yetiLive() {
  const ag = live()?.login?.net?.agents; if (!ag || !ag.package || ag.package === ag.original) return false;
  try { await live().login.client.core.getMoveFunction({ packageId: ag.package, moduleName: 'yeti', name: 'bind' }); return true; } catch { return false; }
}
/** Every Yeti the signing address holds: in the wallet, or in a kiosk it owns (then with the kiosk and its cap, for bind_from_kiosk). */
export async function yetisHeld(core, owner) {
  const all = async (ask, pick) => { const out = []; let cursor = null; for (let i = 0; i < 20; i++) { const r = await ask(cursor); out.push(...r[pick]); if (!r.hasNextPage) return out; cursor = r.cursor; } return out; };
  const [mine, caps] = await Promise.all([all(c => core.listOwnedObjects({ owner, type: YETI_TYPE, cursor: c, limit: 50 }), 'objects'), all(c => core.listOwnedObjects({ owner, type: CAP, cursor: c, limit: 50, include: { content: true } }), 'objects')]);
  const list = mine.map(o => ({ nft: o.objectId ?? o.id })), kiosks = caps.map(c => ({ cap: c.objectId ?? c.id, kiosk: hex(c.content.slice(32, 64)) }));
  for (const k of kiosks) (await all(c => core.listDynamicFields({ parentId: k.kiosk, cursor: c, limit: 100 }), 'dynamicFields')).filter(f => same(f.valueType) === same(YETI_TYPE)).forEach(f => list.push({ nft: f.name?.bcs ? null : f.fieldId, kiosk: k.kiosk, kioskCap: k.cap, id: f.name?.value }));
  return list;
}
/** The calling convention is the client's agents.bindYeti (chain/client/agents.mjs, feat/upgrade-v2): bind for an NFT in the wallet, bind_from_kiosk for one in a kiosk. */
export function bindTx(ag, { passport, agent, nft, kiosk, kioskCap }) {
  const tx = ag.tx(); if (kiosk) ag.call(tx, 'yeti::bind_from_kiosk', [tx.object(passport), tx.object(agent), ag.net(tx), tx.object(kiosk), tx.object(kioskCap), tx.pure.id(nft), tx.object.clock()], [YETI_TYPE]);
  else ag.call(tx, 'yeti::bind', [tx.object(passport), tx.object(agent), ag.net(tx), tx.object(nft), tx.object.clock()], [YETI_TYPE]);
  return tx;
}
async function sendTx(tx) {
  const p = player(), w = p.wallet, core = p.client.core; tx.setSenderIfNotSet(w.address); const digest = await w.sign(tx); await p.client.waitForTransaction({ digest }); return digest;
}
let held = null, busyY = null, said = '';
async function yetiBox(a) {
  const on = await yetiLive(), y = await yeti(a), u = live().login.me.address;
  if (!on) return `<div class="yeti-box off"><h3>Mystic Yeti boost</h3><button type="button" class="btn" disabled>Yeti boost goes live with the next upgrade</button><p class="sk-fine">Hold a Mystic Yeti and his in-game skills count 1.2× for 6 hours at a time.</p></div>`;
  const left = y ? Math.max(0, y.until - Date.now()) : 0;
  const state = y ? `<p class="where out"><i></i>Yeti bound. 1.2× on his skills for ${Math.ceil(left / 3_600_000)} more h (until ${dateOf(y.until)}).</p><button type="button" class="btn" data-yeti="renew">Renew for 6 hours</button> <button type="button" class="link" data-yeti="off">Take it off</button>` : `<button type="button" class="btn" data-yeti="bind">Verify and bind my Yeti</button>`;
  return `<div class="yeti-box"><h3>Mystic Yeti boost</h3>${state}<p class="sk-fine" id="yeti-say">${esc(said)}</p></div>`;
}
async function yetiAct(kind) {
  const a = me(), p = player(), say = t => { said = t; const e = $$('#yeti-say'); e.forEach(x => (x.textContent = t)); };
  if (busyY) return; busyY = 1;
  try {
    if (!(await yetiLive())) return say('Yeti boost goes live with the next upgrade.');
    if (kind === 'off') { await sendTx(p.agents.unbindYeti({ passport: a.chain.passport, agent: a.chain.agent })); say('Yeti taken off.'); }
    else {
      say('Looking for your Yeti…'); held ??= await yetisHeld(p.client.core, live().login.me.address);
      const was = await yeti(a), pick = (was && held.find(h => (h.id ?? h.nft) === was.nft)) ?? held[0];
      if (!pick) return say('The XOXO address holds no Mystic Yeti. Move one here (the contract needs it in the address that signs), then try again.');
      say('Sign to bind it…'); await sendTx(bindTx(p.agents, { passport: a.chain.passport, agent: a.chain.agent, nft: pick.id ?? pick.nft, kiosk: pick.kiosk, kioskCap: pick.kioskCap })); say('Bound for 6 hours.');
    }
    yetiOf.delete(a.id); cache.delete(a.id); $$('.sk-host').forEach(h => h.remove()); agentHosts(); const b = document.querySelector('#sheet-body .yeti-box'); if (b) b.outerHTML = await yetiBox(a);
  } catch (e) { say(e.said ?? e.message ?? 'That did not go through.'); } finally { busyY = null; }
}
async function yetiHost() {
  const a = me(), sb = document.querySelector('#sheet-body'); if (!a || !sb || !sb.querySelector('.holder') || sb.querySelector('.yeti-box')) return;
  const t = sb.querySelector('.sk-host') ?? sb.querySelector('.holder'), tmp = document.createElement('div'); tmp.className = 'yeti-slot'; t.after(tmp); tmp.innerHTML = await yetiBox(a);
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-yeti]'); if (b) { e.preventDefault(); yetiAct(b.dataset.yeti); } });

let tick = null;
new MutationObserver(() => { clearTimeout(tick); tick = setTimeout(() => { if (!N() || !me()) return; pastRows(); agentHosts().then(yetiHost).catch(e => console.error(e)); }, 150); }).observe(document.documentElement, { childList: true, subtree: true });
window.xoxoExtras = { sums, where, bindTx, yetiLive, setsOf };
