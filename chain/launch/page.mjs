// The launch page: finds the wallets in this browser, shows what will be signed, and hands each signature back to tools/launch.mjs.
import { getWallets, StandardConnect } from '@mysten/wallet-standard';
const $ = id => document.getElementById(id),
  SIGN = 'sui:signTransaction',
  chain = 'sui:mainnet';
let account, wallet, state, price;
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
  $('cost1').textContent =
    `It costs about ${state.cost} SUI, and sends ${state.gift} SUI${state.wal ? ` and ${state.wal.toFixed(2)} WAL` : ''} to your game server's own new wallet. The WAL pays Walrus for a year of the launch files and for about ${state.saves} saves.`;
  $('one').disabled = !account || state.stage !== 0;
  $('files').disabled = state.stage !== 1;
  $('two').disabled = !account || state.stage !== 2;
  if (state.stage > 0) say('say1', 'Done.');
  if (state.stage > 1) say('say2', `Done. ${state.files} files.`);
  if (state.stage > 2) {
    say('say3', 'Done.');
    $('end').textContent =
      `It's live on ${state.network}. Next, the game server: LAUNCH.md says how to put it on Vercel, or run npm start here.`;
    $('launched').value = state.launched;
    $('key').textContent = state.key;
    $('server').hidden = false;
    $('later').hidden = false;
  }
  $('lofi').disabled = !account || state.stage !== 3 || state.lofi || !$('sure').checked;
  if (state.lofi)
    say('say4', 'LOFI is on. The addresses above have changed: copy them to Vercel again, or restart the server here.');
  const p = state.pending;
  $('pending').hidden = !p;
  if (p) {
    for (const id of ['one', 'files', 'two', 'lofi']) $(id).disabled = true;
    say(['say1', 'say3', 'say4'][p.n - 1], 'Waiting for Sui. Do not sign again.', false);
    $('note').textContent = p.note;
    $('digest').textContent = p.digest;
  }
}
const step = (button, line, job) =>
  ($(button).onclick = async () => {
    $(button).disabled = true;
    say(line, 'Working…');
    let failed;
    try {
      state = await job();
    } catch (e) {
      failed = e.message;
      state = await ask('/state').catch(() => state);
    }
    show();
    if (failed && !state.pending) say(line, failed, false);
  });
const sign = async (n, more) => {
  const { json } = await ask('/build', { n, sender: account.address, ...more }),
    { bytes, signature } = await wallet.features[SIGN].signTransaction({
      transaction: { toJSON: async () => json },
      account,
      chain,
    });
  return ask('/signed', { n, sender: account.address, bytes, signature });
};
$('connect').onclick = async () => {
  try {
    wallet = list()[$('wallets').value];
    const { accounts } = await wallet.features[StandardConnect].connect();
    account = accounts[0];
    const { sui, wal } = await ask('/balance?of=' + account.address),
      enough = sui >= state.need && wal >= state.wal;
    say(
      'who',
      `${account.address.slice(0, 8)}… has ${sui.toFixed(2)} SUI${state.wal ? ` and ${wal.toFixed(2)} WAL` : ''}${enough ? '' : `. You need about ${state.need} SUI${state.wal ? ` and ${state.wal.toFixed(2)} WAL` : ''}`}`,
      enough,
    );
  } catch (e) {
    say('who', e.message, false);
  }
  show();
};
$('copy').onclick = async () => {
  await navigator.clipboard.writeText($('launched').value);
  say('copied', 'Copied.');
};
step('one', 'say1', () => sign(1));
step('files', 'say2', () => ask('/files', {}));
step('two', 'say3', () => sign(2));
$('sure').onchange = async () => {
  show();
  if (!$('sure').checked) return;
  try {
    price = (await ask('/lofi')).price;
    say('say4', `One LOFI is $${price} right now. That is what the 50 dollar limit on boosters starts from.`);
  } catch (e) {
    say('say4', e.message, false);
  }
};
step('lofi', 'say4', () => sign(3, { price }));
const resume = again => async () => {
  $('check').disabled = $('resend').disabled = true;
  const line = ['say1', 'say3', 'say4'][state.pending.n - 1];
  let failed;
  try {
    state = await ask('/resume', { again });
  } catch (e) {
    failed = e.message;
    state = await ask('/state').catch(() => state);
  }
  $('check').disabled = $('resend').disabled = false;
  show();
  if (failed) say(line, failed, false);
};
$('check').onclick = resume(false);
$('resend').onclick = resume(true);
state = await ask('/state');
show();
