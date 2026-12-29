// Logging in with Google. In the hosted page the real thing does it: chain/agents.js from the network's own code, which makes the player's
// wallet on Sui through Privy. It's fetched when somebody heads for the login, or comes back from Google, so the first page stays light.
// The private review copy has no Google behind it: its button goes straight on, so that the screens after it can be looked at.
const REVIEWING = typeof REVIEW !== 'undefined' && REVIEW, told = new Set(), say = () => told.forEach(f => f());
export const door = { review: REVIEWING, login: null, first: null, state: 'closed', why: '', me: null, trouble: '' }; // state: closed, opening, open
export const onDoor = f => told.add(f);
let opening = null;
/** Gets everything ready, and finishes the trip back from Google if there is one. */
export const openDoor = () => (opening ??= (async () => {
  if (REVIEWING) { door.state = 'open'; door.note = 'Your private copy: this button skips Google, and nothing here is saved on Sui.'; return say(); }
  door.state = 'opening'; say();
  try {
    const { Login, FIRST_SIGNATURE } = await import(new URL('chain/agents.js', document.baseURI).href);
    const login = await Login.open({ config: new URL('chain/login.json', document.baseURI).href }); door.login = login; door.first = FIRST_SIGNATURE;
    const read = () => { const g = login.ways().find(w => w.id === 'google'); door.why = g?.ready ? '' : g?.why ?? ''; door.me = login.me; say(); };
    login.on(read);
    try { await login.resume(); } catch (e) { console.error(e); door.trouble = e.message; }
    door.state = 'open'; read(); if (door.why) opening = null; // asks again the next time somebody comes to the login
  } catch (e) { console.error(e); door.state = 'open'; door.why = e.message || 'Google login isn\u2019t answering right now. Try again soon.'; say(); opening = null; }
})());
/** Somebody who comes back from Google, or is still logged in from last time, is let in without a press. */
export const expected = () => { try { return !REVIEWING && (/privy_oauth_/.test(location.search) || !!localStorage.getItem('xoxo.way')); } catch { return false; } };
export const toGoogle = () => door.login.connect('google');
