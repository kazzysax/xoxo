// The LOFI switch page: shows what Sui says it will cost and the price state, and hands the signature back to tools/switch-on.mjs.
import { getWallets, StandardConnect } from '@mysten/wallet-standard';
const $ = id => document.getElementById(id),
  SIGN = 'sui:signTransaction',
  chain = 'sui:mainnet';
let account, wallet, state;
const ask = async (path, body) => {
  const r = await fetch(
      path,
      body ? { method: 'POST', headers: { 'content-type': 'application/json', 'x-pass': window.PASS }, body: JSON.stringify(body) } : undefined,
    ),
    j = await r.json();
  if (j.no) throw new Error(j.no);
  return j;
};
const say = (id, text, good = true) => {
  $(id).textContent = text;
  $(id).className = good ? 'done' : 'no';
};
const list = () =>
  getWallets()
    .get()
    .filter(w => w.features[SIGN] && w.features[StandardConnect]);
const names = () => {
  $('wallets').replaceChildren(...list().map((w, i) => new Option(w.name, i)));
  if (!list().length) $('wallets').append(new Option('No Sui wallet found in this browser'));
};
getWallets().on('register', names);
names();
function show() {
  const p = state.pending,
    word = state.on ? 'ON' : 'OFF';
  $('title').textContent = `Switch LOFI ${word}`;
  $('go').textContent = `Sign to switch LOFI ${word}`;
  $('go').disabled = !account || !!p || !!state.done;
  if (state.done) say('say', `Done. LOFI is ${state.done.toUpperCase()}.`);
  $('after').hidden = !state.launched;
  $('launched').value = state.launched ?? '';
  $('flag').textContent = state.on ? 'false (or left out)' : 'true';
  $('pending').hidden = !p;
  if (p) {
    say('say', 'Waiting for Sui. Do not sign again.', false);
    $('note').textContent = p.note;
    $('digest').textContent = p.digest;
  }
}
$('go').onclick = async () => {
  $('go').disabled = true;
  say('say', 'Asking Sui what it would cost…');
  let failed;
  try {
    const b = await ask('/build', { sender: account.address }),
      v = b.look;
    $('look').textContent =
      `LOFI now: ${v.on ? 'ON' : 'OFF'}\nPosted price: ${v.price} (millionths of a dollar), ${v.ageHours} hours ago\nFloor: ${v.floor}\nMarket now: ${v.market ?? 'unavailable'}\n` +
      (b.setPrice != null ? `This signature also sets the price to ${b.setPrice}, because the posted one is old.\n` : '') +
      `Half of each skill upgrade goes to ${v.recipient}`;
    say('say', `About ${b.cost.total.toFixed(4)} SUI. Check the numbers below, then approve it in your wallet.`);
    const { bytes, signature } = await wallet.features[SIGN].signTransaction({ transaction: { toJSON: async () => b.json }, account, chain });
    state = await ask('/signed', { bytes, signature });
  } catch (e) {
    failed = e.message;
    state = await ask('/state').catch(() => state);
  }
  show();
  if (failed && !state.pending) say('say', failed, false);
};
$('connect').onclick = async () => {
  try {
    wallet = list()[$('wallets').value];
    account = (await wallet.features[StandardConnect].connect()).accounts[0];
    say('who', account.address.slice(0, 10) + '…');
  } catch (e) {
    say('who', e.message, false);
  }
  show();
};
const resume = again => async () => {
  let failed;
  try {
    state = await ask('/resume', { again });
  } catch (e) {
    failed = e.message;
    state = await ask('/state').catch(() => state);
  }
  show();
  if (failed) say('say', failed, false);
};
$('check').onclick = resume(false);
$('resend').onclick = resume(true);
state = await ask('/state');
show();
