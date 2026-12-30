// The upgrade page: shows what Sui says each step will cost, and hands each signature back to tools/upgrade.mjs.
import { getWallets, StandardConnect } from '@mysten/wallet-standard';
const $ = id => document.getElementById(id),
  SIGN = 'sui:signTransaction',
  chain = 'sui:mainnet';
let account, wallet, state;
const ask = async (path, body) => {
  const r = await fetch(
      path,
      body
        ? { method: 'POST', headers: { 'content-type': 'application/json', 'x-pass': window.PASS }, body: JSON.stringify(body) }
        : undefined,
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
  const p = state.pending;
  $('one').disabled = !account || !!p || state.stage !== 0;
  $('two').disabled = !account || !!p || state.stage < 1 || (state.did ?? []).includes(2);
  $('three').disabled = !account || !!p || state.stage < 1 || (state.did ?? []).includes(3);
  if ((state.did ?? []).includes(3)) say('say3', 'Done. LOFI is set up and OFF.');
  if (state.stage > 0) say('say1', `Done. New package ${state.package}`);
  if ((state.did ?? []).includes(2)) say('say2', 'Done.');
  $('after').hidden = !state.launched;
  $('launched').value = state.launched ?? '';
  $('pending').hidden = !p;
  if (p) {
    say('say' + p.n, 'Waiting for Sui. Do not sign again.', false);
    $('note').textContent = p.note;
    $('digest').textContent = p.digest;
  }
}
const step = (button, n) =>
  ($(button).onclick = async () => {
    $(button).disabled = true;
    say('say' + n, 'Asking Sui what it would cost…');
    let failed, nothing;
    try {
      const b = await ask('/build', { n, sender: account.address });
      if (b.nothing) nothing = true;
      else {
        say('say' + n, `About ${b.cost.total.toFixed(4)} SUI${b.agents ? `, for ${b.agents} agent(s)` : ''}${b.recipient ? `. Half of each skill upgrade will go to ${b.recipient}: check it is the wallet that pays for Walrus` : ''}. Approve it in your wallet.`);
        const { bytes, signature } = await wallet.features[SIGN].signTransaction({
          transaction: { toJSON: async () => b.json },
          account,
          chain,
        });
        state = await ask('/signed', { n, bytes, signature });
      }
    } catch (e) {
      failed = e.message;
      state = await ask('/state').catch(() => state);
    }
    show();
    if (nothing) say('say' + n, 'Nothing to move. Done.');
    if (failed && !state.pending) say('say' + n, failed, false);
  });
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
step('one', 1);
step('two', 2);
step('three', 3);
const resume = again => async () => {
  const n = state.pending.n;
  let failed;
  try {
    state = await ask('/resume', { again });
  } catch (e) {
    failed = e.message;
    state = await ask('/state').catch(() => state);
  }
  show();
  if (failed) say('say' + n, failed, false);
};
$('check').onclick = resume(false);
$('resend').onclick = resume(true);
state = await ask('/state');
show();
