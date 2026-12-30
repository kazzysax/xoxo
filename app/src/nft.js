// The wallet that holds a player's LOFI NFTs. It is only looked at: the wallet is asked for its address and for nothing else, so nothing here can
// sign or move anything. Google stays the way in. Wallets in the browser announce themselves; on a phone Slush opens in a window of its own.
import { getWallets } from '@mysten/wallet-standard';
import { SlushWallet, SLUSH_WALLET_ICON } from '@mysten/slush-wallet';
/** The Mystic Yetis' own type on Sui (5,555 of them). */
export const YETI = '0xb07b09b016d28f989b6adda8069096da0c0a0ff6490f6e0866858c023b061bee::mystic_yeti::MysticYeti';
const CAP = '0x2::kiosk::KioskOwnerCap', PERSONAL = '0x0cb4bcc0560340eb1a1b929cabe56b33fc6449820ec8c1980d69bb98b649b802::personal_kiosk::PersonalKioskCap';
const KEY = 'xoxo-nfts', plainType = t => String(t).toLowerCase().replace(/0x0*/g, '0x'), hex = b => '0x' + Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
let slush = null;
export const wallets = () => {
  const list = getWallets().get().filter(w => w.features['standard:connect'] && w.chains.some(c => c.startsWith('sui:')));
  if (!list.some(w => /slush/i.test(w.name))) list.push(slush ??= new SlushWallet({ name: 'XOXO', metadata: { id: 'com.mystenlabs.suiwallet.web', walletName: 'Slush', icon: SLUSH_WALLET_ICON, enabled: true } }));
  return list;
};
export const kept = owner => { try { const x = JSON.parse(localStorage.getItem(KEY)); return x?.owner === owner ? x : null; } catch { return null; } };
const keep = x => { try { x ? localStorage.setItem(KEY, JSON.stringify(x)) : localStorage.removeItem(KEY); } catch {} };
/** Must run right in the press: a phone only opens Slush's window then. */
export async function connect(owner, name) {
  const w = wallets().find(x => x.name === name); if (!w) throw new Error('That wallet isn’t in this browser any more.');
  const { accounts } = await w.features['standard:connect'].connect(), a = accounts.find(x => x.chains.some(c => c.startsWith('sui:'))); if (!a) throw new Error(`${w.name} shared no address.`);
  const x = { owner, name: w.name, address: a.address }; keep(x); return x;
}
export async function forget(owner) { const x = kept(owner); keep(null); if (x) await wallets().find(w => w.name === x.name)?.features['standard:disconnect']?.disconnect().catch(() => {}); }

const all = async (ask, pick) => { const out = []; let cursor = null; for (let n = 0; n < 40; n++) { const r = await ask(cursor); out.push(...r[pick]); if (!r.hasNextPage) return out; cursor = r.cursor; } return out; };
/** How many Mystic Yetis an address holds, in the wallet itself and in its kiosks, where Sui's markets keep them. */
export async function count(core, address) {
  const own = (type, include) => all(cursor => core.listOwnedObjects({ owner: address, type, cursor, limit: 50, include }), 'objects'), [mine, caps, personal] = await Promise.all([own(YETI), own(CAP, { content: true }), own(PERSONAL, { content: true })]);
  // A cap names its kiosk after its own id. A personal cap wraps such a cap: its id, one byte that says there is one inside, then the same.
  const kiosks = new Set([...caps.map(c => hex(c.content.slice(32, 64))), ...personal.filter(c => c.content[32] === 1).map(c => hex(c.content.slice(65, 97)))]);
  const held = await Promise.all([...kiosks].map(id => all(cursor => core.listDynamicFields({ parentId: id, cursor, limit: 100 }), 'dynamicFields')));
  return mine.length + held.flat().filter(f => plainType(f.valueType) === plainType(YETI)).length;
}
