// Logging in, once for every game, with Google. Each Google account gets its own wallet on Sui, made by Privy (client/privy.mjs).
// It gives back a wallet of the shape client/player.mjs asks for, and the player's agents.
// Sui wallets from the browser are here for our own tests only: a page has to ask for them in code, and login.json can't.
// Nothing here holds a secret. The two values from Privy are public, and every visitor's browser gets them.
import { getWallets } from '@mysten/wallet-standard';
import { SuiGrpcClient } from '@mysten/sui/grpc';
import { Transaction } from '@mysten/sui/transactions';
import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519';
import { fromBase64, toBase64, normalizeSuiAddress } from '@mysten/sui/utils';
import { Player } from './player.mjs';

const CONNECT = 'standard:connect',
  DISCONNECT = 'standard:disconnect',
  EVENTS = 'standard:events',
  SIGN = 'sui:signTransaction',
  WAY = 'xoxo.way';
const NODES = {
  mainnet: 'https://fullnode.mainnet.sui.io:443',
};

const DAY = 86_400_000;
/**
 * What the one signature behind "make your agent" allows, for the page to show next to that button. This wallet opens no window
 * when it signs, so this is the only place where a player can read it before he presses.
 */
export const FIRST_SIGNATURE = {
  days: 7,
  allows: [
    'It makes your agent, and he belongs to your wallet.',
    'For 7 days he may play and train in Scarblade and Lofi of Wall Street, also on his own while you are away. He can lose matches and marks too.',
  ],
  never: ['It can never spend your coins or give your agent to somebody else.'],
  stop: [
    'Switch away play off at any time. That needs no signature.',
    'Or end his visit with one signature. Then nobody can start anything for him, not even you, until you sign a new visit.',
  ],
  after: 'After 7 days he stops playing. One press starts the next 7 days. Nothing he learned is lost.',
};

/** An error whose message can be shown to a player as it is. `code` lets the page react: closed, blocked, network, refused, again, setup, changed. */
export class LoginError extends Error {
  constructor(code, message, cause) {
    super(message, cause ? { cause } : undefined);
    this.code = code;
  }
}

/** Looks at the public file for anything that must never be in it, and for values that can't be right. Returns plain words, or null. */
export function configProblem(config) {
  for (const v of Object.values(config ?? {}))
    if (typeof v === 'string') {
      if (/suiprivkey1/.test(v))
        return 'login.json holds a secret wallet key, and everybody can read that file. Move everything out of that wallet and take the key out.';
      if (/GOCSPX-/.test(v))
        return 'login.json holds a Google client secret, and everybody can read that file. Take it out and replace it in Google Cloud.';
      if (/^(privy_app_secret_|wallet-auth:)/i.test(v) || (/^[A-Za-z0-9+/=_-]{60,}$/.test(v) && !v.startsWith('client-')))
        return "login.json holds something that looks like Privy's app secret, and everybody can read that file. Take it out and make a new secret in Privy. This page only needs the App ID and the Client ID.";
    }
  const { privyAppId: a, privyClientId: c } = config ?? {};
  if (c && !a) return 'The Privy App ID is missing in login.json.';
  if (a && !/^[a-z0-9]{20,40}$/.test(a))
    return 'The Privy App ID in login.json is not right. It is one word of small letters and numbers.';
  if (c && !/^client-[A-Za-z0-9]+$/.test(c)) return 'The Privy Client ID in login.json is not right. It begins with client-.';
  return null;
}

/** Turns what a wallet, Google or Privy says into words a player understands. */
function plain(e, google) {
  if (e instanceof LoginError) return e;
  const m = `${e?.message ?? e} ${e?.error ?? ''} ${e?.code ?? ''}`;
  if (google && /access_denied|cancel/i.test(m))
    return new LoginError('refused', 'You said no to Google, so nothing happened.', e);
  if (/reject|denied|declin|cancel/i.test(m) || e?.code === 4001)
    return new LoginError('refused', 'You said no in your wallet, so nothing happened.', e);
  if (google && /pkce_state|phishing/i.test(m))
    return new LoginError('again', 'That login was started somewhere else, or long ago. Press Google again.', e);
  if (google && /before_logged_in|not.?authenticated|unauthorized|missing_or_invalid_token|expired|logged in/i.test(m))
    return new LoginError('again', 'Your Google login has run out. Press Google once more, then do that again.', e);
  if (google && /origin|domain|redirect|app.?id|client.?id/i.test(m))
    return new LoginError('setup', "Privy doesn't know this site yet. Add its address in Privy under Domains.", e);
  if (google && /failed to fetch|networkerror|couldn't connect|timed? ?out|webview|iframe/i.test(m))
    return new LoginError('setup', "Google login isn't answering right now. Try again soon.", e);
  return e instanceof Error ? e : new Error(m);
}

/** Google and Privy put their answer into the page's address. null: nothing came back. */
function answer(url) {
  const q = new URL(url).searchParams;
  if (![...q.keys()].some(k => k.startsWith('privy_oauth_'))) return null;
  return { code: q.get('privy_oauth_code'), state: q.get('privy_oauth_state'), error: q.get('privy_oauth_error') };
}
function clean(url) {
  const u = new URL(url);
  for (const k of [...u.searchParams.keys()]) if (k.startsWith('privy_oauth_')) u.searchParams.delete(k);
  return u.href;
}

const wrap = keep => ({
  get: k => (keep.getItem ? keep.getItem(k) : (keep.get(k) ?? null)),
  set: (k, v) => (keep.setItem ? keep.setItem(k, v) : keep.set(k, v)),
  del: k => (keep.removeItem ? keep.removeItem(k) : keep.delete(k)),
  keys: () => (keep.getItem ? Array.from({ length: keep.length }, (_, i) => keep.key(i)) : [...keep.keys()]),
});

export class Login {
  #on = new Set();
  #keep;
  #found = () => []; // Sui wallets in this browser, for tests only
  #google = null;
  #stop = []; // what to call to stop listening to the wallet in use
  /** Don't call this yourself: Login.open() reads the file and gets everything ready first. */
  constructor({ config, client, net, server, keep, testWallets = false }) {
    Object.assign(this, { config, client, net, server, testWallets: testWallets === true });
    this.#keep = wrap(keep);
    this.keep = keep;
    this.chain = 'sui:' + config.network;
    this.problem = configProblem(config);
    /** Whether agents can be made and played yet. Before the launch on Sui it is false, and `me.player` is null. */
    this.live = !!net?.agents?.package;
    /** Who is logged in: { address, way, wallet, player, agents, isNew } or null. */
    this.me = null;
    if (testWallets === true) {
      const wallets = getWallets();
      this.#found = () => wallets.get();
      // Some wallets arrive a moment after the page.
      wallets.on('register', () => this.#say());
      wallets.on('unregister', () => this.#say());
    }
  }

  /**
   * config: the address of login.json, or its contents. keep: something like localStorage.
   * Call it when the page loads, not in the click: by then everything the Google window needs must be ready.
   * testWallets is for our own tests, never for a page that players use.
   */
  static async open({ config = 'login.json', keep = globalThis.localStorage, testWallets = false } = {}) {
    if (typeof config === 'string') {
      const r = await fetch(config, { cache: 'no-cache' }).catch(() => null);
      if (!r?.ok) throw new LoginError('setup', 'login.json is missing from this site.');
      config = await r.json().catch(() => {
        throw new LoginError('setup', 'login.json is not readable. Check its commas and quotes.');
      });
    }
    config = { privyAppId: '', privyClientId: '', network: 'mainnet', server: '', ...config };
    for (const k of ['privyAppId', 'privyClientId', 'server']) config[k] = String(config[k] ?? '').trim();
    const baseUrl = config.sui ?? NODES[config.network];
    if (!baseUrl) throw new LoginError('setup', `login.json names a network this game doesn't know: ${config.network}`);
    const client = new SuiGrpcClient({ network: config.network, baseUrl }),
      server = config.server.replace(/\/$/, ''),
      problem = configProblem(config),
      // Privy's code and its first call, and the server's list of the network, don't depend on each other: they go together.
      // With no server named yet, Google login and the wallet work, and agents wait: `live` is false.
      [net, google] = await Promise.all([
        server
          ? fetch(server + '/network')
              .then(r => r.json())
              .catch(() => {
                throw new LoginError(
                  'setup',
                  "The agents' server is not answering. Your agent is safe on Sui and Walrus. Try again soon.",
                );
              })
          : null,
        Login.#privy(config, problem, keep, client),
      ]);
    const login = new Login({ config, server, net, keep, client, testWallets });
    login.#google = google.way;
    login.problem = google.problem ?? login.problem;
    return login;
  }

  static async #privy(config, problem, keep, client) {
    const { privyAppId: appId, privyClientId: clientId, privy: home } = config;
    if (problem || !appId) return { way: null };
    try {
      // Privy's code is large, so it is a file of its own and only comes when the site has its two values. See browser/build.mjs.
      const { PrivyWay } = await import('./privy.mjs');
      return { way: await PrivyWay.open({ appId, clientId, client, keep: wrap(keep), ...(home ? { home } : {}) }) };
    } catch (e) {
      return { way: null, problem: plain(e, true).message };
    }
  }

  /** Every way in: [{ id, kind, name, icon, ready, why }]. For players that is Google and nothing else. */
  ways() {
    const google = {
        id: 'google',
        kind: 'google',
        name: 'Google',
        icon: null,
        ready: !!this.#google,
        why: this.#google ? null : (this.problem ?? "Google login isn't switched on yet."),
      },
      wallets = this.#wallets().map(w => ({
        id: 'wallet:' + w.name,
        kind: 'wallet',
        name: w.name,
        icon: w.icon,
        ready: true,
        why: null,
      }));
    return [google, ...wallets];
  }
  #wallets() {
    return this.#found().filter(w => w.features[SIGN] && w.features[CONNECT] && w.chains.includes(this.chain));
  }
  #wallet(id) {
    return this.#wallets().find(w => 'wallet:' + w.name === id);
  }

  /** fn is called with this login when the list of ways in changes, when somebody logs in or out. */
  on(fn) {
    this.#on.add(fn);
    return () => this.#on.delete(fn);
  }
  #say() {
    for (const f of this.#on) f(this);
  }

  /**
   * Press Google: the page leaves for Google and comes back to the same address, and then `resume()` finishes the login.
   * So for Google this never answers, unless something went wrong before the page could leave.
   */
  async connect(id = 'google') {
    if (id === 'google') {
      if (!this.#google) throw new LoginError('setup', this.ways()[0].why);
      const url = await this.#google.leave(location.origin + location.pathname).catch(e => {
        throw plain(e, true);
      });
      location.assign(url);
      return new Promise(() => {});
    }
    const w = this.#wallet(id);
    if (!w) throw new LoginError('setup', 'That wallet is not in this browser. Install it, then reload the page.');
    const { accounts } = await w.features[CONNECT].connect().catch(e => {
      throw plain(e);
    });
    return this.#enterWallet(id, w, this.#pick(accounts, w));
  }
  #pick(accounts, w, address) {
    const mine = accounts.filter(a => a.chains.includes(this.chain));
    if (!accounts.length) throw new LoginError('refused', `${w.name} shared no account with this page. Open it and allow one.`);
    if (!mine.length)
      throw new LoginError('network', `${w.name} is on another network. Switch it to Sui's main network, then try again.`);
    return address ? mine.find(a => a.address === address) : mine[0];
  }

  /**
   * Call it once when the page loads. Coming back from Google, it finishes the login. After a reload, it logs him in again without asking.
   * Otherwise it returns null. A login that went wrong throws, with words for the player.
   */
  async resume({ wait = 3000 } = {}) {
    const back = answer(location.href);
    if (back) {
      history.replaceState(history.state, '', clean(location.href));
      if (!this.#google) throw new LoginError('setup', this.ways()[0].why);
      if (back.error || !back.code)
        throw new LoginError('refused', 'Google did not finish the login. Press Google to try again.');
      await this.#google.finish(back).catch(e => {
        throw plain(e, true);
      });
      return this.#enterGoogle();
    }
    let was;
    try {
      was = JSON.parse(this.#keep.get(WAY));
    } catch {
      was = null;
    }
    if (!was) return null;
    if (was.id === 'google') return this.#google ? this.#enterGoogle() : null;
    // Somebody who came in another way than this page offers just sees the login again.
    const w = this.#wallet(was.id) ?? (this.testWallets ? await this.#late(was.id, wait) : null);
    if (!w) return null;
    const { accounts } = await w.features[CONNECT].connect({ silent: true }).catch(() => ({ accounts: [] }));
    const a = accounts.find(a => a.address === was.address && a.chains.includes(this.chain));
    return a ? this.#enterWallet(was.id, w, a) : null;
  }
  #late(id, wait) {
    return new Promise(done => {
      const stop = this.on(() => this.#wallet(id) && end()),
        t = setTimeout(end, wait),
        me = this;
      function end() {
        stop();
        clearTimeout(t);
        done(me.#wallet(id));
      }
    });
  }

  async #enterGoogle() {
    const wallet = await this.#google.wallet().catch(e => {
      throw plain(e, true);
    });
    if (!wallet) return null; // his login ran out
    const say = f => x =>
      f(x).catch(e => {
        throw plain(e, true);
      });
    return this.#enter('google', 'Google', { address: wallet.address, sign: say(wallet.sign), signBytes: say(wallet.signBytes) });
  }
  async #enterWallet(id, w, account) {
    const me = await this.#enter(id, w.name, this.#shape(w, account));
    const events = w.features[EVENTS];
    if (events) this.#stop.push(events.on('change', ({ accounts }) => accounts && this.#switched(id, w, accounts)));
    return me;
  }
  async #enter(id, name, wallet) {
    this.#leave();
    const address = normalizeSuiAddress(wallet.address),
      player = this.live
        ? new Player({ client: this.client, net: this.net, server: this.server, wallet, keep: this.#own(address) })
        : null,
      me = { address, way: id, name, wallet, player, agents: [], isNew: true };
    await this.#lookUp(me);
    this.me = me;
    this.#keep.set(WAY, JSON.stringify({ id, address: wallet.address }));
    this.#say();
    return me;
  }
  /** He chose another account in his wallet, or took this page's permission away. */
  async #switched(id, w, accounts) {
    if (!this.me || accounts.some(a => normalizeSuiAddress(a.address) === this.me.address)) return;
    const a = accounts.find(a => a.chains.includes(this.chain));
    if (a) await this.#enterWallet(id, w, a).catch(() => this.#out());
    else this.#out();
  }
  #leave() {
    this.#stop.splice(0).forEach(f => f());
  }

  /** Reads his agents from Sui again, for example after making one. The same agent plays every game. */
  async refresh() {
    if (this.me) await this.#lookUp(this.me);
    this.#say();
    return this.me;
  }
  async #lookUp(me) {
    if (!me.player) return;
    const helper = this.#own(me.address).getItem('helper'),
      his = helper && Ed25519Keypair.fromSecretKey(helper).toSuiAddress();
    me.agents = await Promise.all(
      (await me.player.mine()).map(async p => {
        const { visit: v } = await me.player.agents.agent(p.agent),
          until = v ? Number(v.until_ms) : 0;
        // daysLeft: whole days until his visit ends, and he stops playing on his own. endsSoon: a good moment to offer the next one.
        const left = Math.max(0, until - Date.now());
        // canPlay: this browser may ask for matches without another signature. If not, player.visit() starts a new visit.
        return {
          ...p,
          visitUntil: until,
          daysLeft: Math.floor(left / DAY),
          endsSoon: left < 2 * DAY,
          canPlay: left > 0 && !!his && normalizeSuiAddress(v.helper) === his,
        };
      }),
    );
    me.isNew = !me.agents.length;
  }

  /** Each account keeps its own things in this browser, so two people can share one. */
  #own(address) {
    const k = this.#keep,
      of = x => `xoxo.${address}.${x}`;
    return { getItem: x => k.get(of(x)), setItem: (x, v) => k.set(of(x), v), removeItem: x => k.del(of(x)) };
  }

  async signOut() {
    const { way, address } = this.me ?? {},
      w = way && way !== 'google' && this.#wallet(way);
    // The visit's helper key goes too, so nobody at this computer can play his agent after him.
    if (address) this.#own(address).removeItem('helper');
    this.#out();
    if (way === 'google') await this.#google?.out();
    else await w?.features[DISCONNECT]?.disconnect().catch(() => {});
  }
  #out() {
    this.#leave();
    this.me = null;
    this.#keep.del(WAY);
    this.#say();
  }

  /** The shape Player asks for. The wallet only signs: this page builds and sends. */
  #shape(w, account) {
    const ask = async bytes => {
      // The wallet reads the finished transaction from these exact bytes, so it has nothing left to fill in or change.
      const tx = Transaction.from(bytes);
      return w.features[SIGN].signTransaction({ transaction: { toJSON: () => tx.toJSON() }, account, chain: this.chain }).catch(
        e => {
          throw plain(e);
        },
      );
    };
    return {
      address: account.address,
      /** For a transaction somebody else pays for: their signature is on these bytes, so a changed one is useless. */
      signBytes: async bytes => {
        const r = await ask(bytes);
        if (r.bytes !== toBase64(bytes))
          throw new LoginError(
            'changed',
            `${w.name} changed the transaction before signing, so it was not sent. Try another wallet.`,
          );
        return r.signature;
      },
      sign: async tx => {
        tx.setSenderIfNotSet(account.address);
        const { bytes, signature } = await ask(await tx.build({ client: this.client })),
          r = await this.client.core.executeTransaction({ transaction: fromBase64(bytes), signatures: [signature] });
        if (r.FailedTransaction) throw new Error(r.FailedTransaction.status.error?.message ?? 'Sui refused it');
        return r.Transaction.digest;
      },
    };
  }
}
