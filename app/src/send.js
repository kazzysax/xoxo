// Sending LOFI out of the player's own wallet. The wallet is his: his browser makes the transaction, Sui tries it out before he is asked, and
// only his own login can sign it. No server of ours is in between, and nothing is signed before he presses the last button.
import { LOFI } from './live.js';
const wait = ms => new Promise(r => setTimeout(r, ms)), say = m => Object.assign(new Error(m), { plain: true });
export const SMALL_FEE = '0.01';

/** The address he typed or pasted, or plain words on what is wrong with it. Only a whole address counts: a missing zero could be somebody else's. */
export function addressOf(text, own) {
  const t = String(text ?? '').trim().toLowerCase();
  if (!t) throw say('Paste the address it should go to.');
  if (!/^0x[0-9a-f]{64}$/.test(t)) throw say(/^0x[0-9a-f]{40}$/.test(t) ? 'That’s an Ethereum style address. LOFI is on Sui, and it would be lost there.' : 'That isn’t a whole Sui address. It’s 0x and then 64 letters and numbers.');
  if (t === own.toLowerCase()) throw say('That’s your own address here.');
  if (BigInt(t) < 1n << 64n || t === LOFI.split('::')[0]) throw say('Nobody holds that address, so LOFI sent there would be lost.');
  return t;
}
/** The sum he typed, in the coin's smallest parts. Never rounded: what he reads is what is sent. */
export function amountOf(text, have, places) {
  const t = String(text ?? '').trim();
  if (!t) throw say('Type how much LOFI to send.');
  if (t.includes(',')) throw say('Leave commas out. Use a dot for parts of a LOFI, like 2.5.');
  const m = /^(\d{1,15})(?:\.(\d+))?$/.exec(t) ?? /^()\.(\d+)$/.exec(t);
  if (!m) throw say('Type the amount as a number, like 2.5.');
  if ((m[2] ?? '').length > places) throw say(`LOFI goes down to ${places} places after the dot.`);
  const n = BigInt((m[1] || '0') + (m[2] ?? '').padEnd(places, '0'));
  if (n <= 0n) throw say('The amount has to be more than 0.');
  if (n > have) throw say(`You have ${show(have, places)} LOFI.`);
  return n;
}
/** Every place that counts, with commas for reading or without them for the box. */
export function show(n, places, commas = true) {
  const s = n.toString().padStart(places + 1, '0'), whole = s.slice(0, s.length - places), rest = places ? s.slice(-places).replace(/0+$/, '') : '';
  return (commas ? whole.replace(/\B(?=(\d{3})+$)/g, ',') : whole) + (rest ? '.' + rest : '');
}
const hex = b64 => '0x' + Array.from(atob(b64), c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');

/** What he holds right now, exactly. */
export async function held(login) {
  const core = login.client.core, [b, m] = await Promise.all([core.getBalance({ owner: login.me.address, coinType: LOFI }), core.getCoinMetadata({ coinType: LOFI })]);
  return { have: BigInt(b.balance.balance), places: m.coinMetadata.decimals };
}
/** Makes the transaction and has Sui try it out. Nothing is signed or sent. Gives back what the last button needs, with the most the fee can be. */
export async function prepare(login, to, text) {
  const client = login.client, core = client.core, me = login.me.address, there = addressOf(to, me);
  if (!login.me.player) throw say('Sending isn’t open yet.');
  const [{ have, places }, sui, seen] = await Promise.all([held(login), core.getBalance({ owner: me }), core.getObjects({ objectIds: [there] })]), n = amountOf(text, have, places), thing = seen.objects[0];
  if (!(thing instanceof Error)) throw say('That address is a coin or an app on Sui, not somebody’s wallet. LOFI sent there would be lost.');
  if (thing.reason !== 'notFound') throw thing;
  const gas = `Sui takes a small fee in SUI, and there isn’t enough at your address. Send about ${SMALL_FEE} SUI there first.`;
  if (BigInt(sui.balance.balance) <= 0n) throw say(gas);
  const tx = login.me.player.agents.tx(); tx.setSender(me); tx.transferObjects([tx.coin({ type: LOFI, balance: n })], there);
  let bytes; try { bytes = await tx.build({ client }); } catch (e) { throw /gas|insufficient|no valid/i.test(e.message ?? '') ? Object.assign(say(gas), { cause: e }) : e; }
  // What came back is what he will sign, so it is read once more: from him, to that address, and one parcel only.
  const d = tx.getData(), out = d.commands.filter(c => c.TransferObjects), at = out[0]?.TransferObjects.address.Input;
  if (d.sender !== me || out.length !== 1 || hex(d.inputs[at]?.Pure?.bytes ?? '') !== there) throw say('Sui answered with something else, so nothing was sent. Try again.');
  return { to: there, n, places, amount: show(n, places), fee: show(BigInt(d.gasData.budget), 9), bytes, digest: await tx.getDigest({ client }), signature: null, state: 'ready' };
}

/** Did it reach Sui? Its digest is known before it leaves, so this can always be asked. true, false when Sui refused it, or null when it isn't there. */
async function landed(core, digest) {
  try { const t = await core.getTransaction({ digest }); return t.$kind !== 'FailedTransaction'; } catch (e) { if (e?.reason === 'notFound' || /not.?found/i.test(`${e?.message} ${e?.code}`)) return null; throw e; }
}
/**
 * Signs once and sends. If the answer gets lost on the way, the same signed transaction is asked after and sent again, never a new one,
 * so it can only ever happen once. p.state afterwards: sent, refused, failed (it never went in), or unsure (then call it again to look once more).
 */
export async function send(login, p, pause = 2500) {
  if (!['ready', 'unsure'].includes(p.state)) return p.state; const core = login.client.core, again = p.state === 'unsure'; p.state = 'sending'; let last = null;
  try { p.signature ??= await login.me.wallet.signBytes(p.bytes); } catch (e) { p.state = 'ready'; throw e; } // nothing has left this page
  for (let i = 0; i < 3; i++) {
    try {
      if (i || again) { const was = await landed(core, p.digest); if (was !== null) return (p.state = was ? 'sent' : 'refused'); }
      const r = await core.executeTransaction({ transaction: p.bytes, signatures: [p.signature] });
      return (p.state = r.$kind === 'FailedTransaction' || r.FailedTransaction ? 'refused' : 'sent');
    } catch (e) { console.error(e); last = e; if (i < 2) await wait(pause); }
  }
  // Sui says for certain that this one can never go in, and it isn't there: then it's over, and he may start afresh.
  if (/^(INVALID_ARGUMENT|FAILED_PRECONDITION)$/.test(last?.code) && (await landed(core, p.digest).catch(() => 'who knows')) === null) return (p.state = 'failed');
  return (p.state = 'unsure');
}
