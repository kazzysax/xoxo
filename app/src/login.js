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
    const code = await import(new URL('chain/agents.js', document.baseURI).href), { Login, FIRST_SIGNATURE } = code;
    const login = await late(Login.open({ config: new URL('chain/login.json', document.baseURI).href }), 60_000, 'The login is taking too long to load. Check your connection.'); door.login = login; door.first = FIRST_SIGNATURE;
    const read = () => { const g = login.ways().find(w => w.id === 'google'); door.why = g?.ready ? '' : g?.why ?? ''; door.me = login.me; say(); };
    login.on(read);
    try { if (!(await late(login.resume(), 60_000, 'Making your wallet took too long. Tap the button to try again.')) && BACK) door.trouble = 'Google let you in, but your wallet didn’t open. Tap the button to try again.'; } catch (e) { console.error(e); door.trouble = e.message; }
    door.state = 'open'; door.back = false; read(); if (door.why) opening = null; // asks again the next time somebody comes to the login
  } catch (e) { console.error(e); door.state = 'open'; door.back = false; door.why = e.message || 'Google login isn\u2019t answering right now. Try again soon.'; say(); opening = null; }
})());
/** The page this one came back to from Google, or a reload that he asked for with a press. */
const BACK = /privy_oauth_/.test(location.search), AGAIN = 'xoxo.press', keep = f => { try { return f(sessionStorage); } catch { return null; } };
export const pressed = !REVIEWING && !!keep(s => s.getItem(AGAIN)); keep(s => s.removeItem(AGAIN));
door.back = !REVIEWING && BACK; door.going = false;
/** Somebody who comes back from Google, or is still logged in from last time, is let in without a press. */
export const expected = () => { try { return !REVIEWING && (BACK || !!localStorage.getItem('xoxo.way')); } catch { return false; } };
const late = (p, ms, words) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error(words)), ms); p.then(x => { clearTimeout(t); ok(x); }, e => { clearTimeout(t); no(e); }); });
/** The press on Google always answers. While the login is still loading it waits its turn, and after a failure it starts over with a fresh page. */
export async function press() {
  if (door.going) return; door.trouble = '';
  if (door.state === 'open' && door.why) { keep(s => s.setItem(AGAIN, '1')); return location.reload(); }
  door.going = true; say(); const slow = setTimeout(() => { door.slow = true; say(); }, 8000);
  try { await openDoor(); if (door.login && !door.why && !door.me) await late(door.login.connect('google'), 25_000, 'Google didn’t open. Tap the button again.'); }
  catch (e) { console.error(e); door.trouble = e.message || 'The login didn’t finish. Tap the button again.'; }
  finally { clearTimeout(slow); door.going = door.slow = false; say(); }
}
/** What the button and the line under it say right now. */
export const words = () => door.reading ? { label: 'Getting your agent', busy: true, note: 'You’re logged in. Reading him from Sui.' } : (door.state === 'open' && !door.going) || REVIEWING ? { label: door.why ? 'Try Google again' : 'Continue with Google', busy: false, note: door.trouble || door.why || (door.note ?? ''), bad: !!(door.trouble || door.why) }
  : door.back ? { label: 'Finishing your login', busy: true, note: 'You’re back from Google. Opening your wallet.' } : { label: door.going ? 'Opening Google' : 'Continue with Google', busy: door.going, note: door.slow ? 'Still loading. Your connection is slow, so stay on this page.' : '' };
// Back from Google with the phone’s own back button: the page is the old one, so its button must be let go.
addEventListener('pageshow', e => { if (e.persisted) { door.going = false; say(); } });
