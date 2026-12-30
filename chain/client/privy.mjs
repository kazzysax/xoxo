// The way in through Google, with a wallet on Sui made by Privy. The wallet belongs to the player: Privy signs only when his own login
// asks for it, from his own browser. Our server has no key to it and no say over it, and nothing here needs Privy's app secret.
// Another provider can take this file's place: whatever gives { address, sign(tx) -> digest, signBytes(bytes) -> signature } will do.
import Privy, { create, getWallet, rawSign } from '@privy-io/js-sdk-core';
import { messageWithIntent, toSerializedSignature } from '@mysten/sui/cryptography';
import { Ed25519PublicKey } from '@mysten/sui/keypairs/ed25519';
import { fromBase58, fromBase64, fromHex, toBase64, normalizeSuiAddress } from '@mysten/sui/utils';

const HOME = 'https://auth.privy.io';

/** Privy may write a public key in more than one way. Only the one that gives the wallet's own address is his. */
export function keyOf(text, address) {
  for (const read of [fromHex, fromBase58, fromBase64]) {
    let b;
    try {
      b = read(text);
    } catch {
      continue;
    }
    if (b.length === 33 && b[0] === 0) b = b.slice(1);
    if (b.length !== 32) continue;
    const key = new Ed25519PublicKey(b);
    if (key.toSuiAddress() === normalizeSuiAddress(address)) return key;
  }
  throw new Error('This wallet has a key that does not belong to its address');
}

export class PrivyWay {
  /** keep: like localStorage. home: only for tests against a stand-in. */
  static async open({ appId, clientId, client, keep, home = HOME }) {
    const me = new PrivyWay();
    me.client = client;
    me.home = home;
    me.keep = keep;
    me.privy = new Privy({
      appId,
      clientId: clientId || undefined,
      baseUrl: home,
      storage: {
        get: k => keep.get('privy.' + k) ?? undefined,
        put: (k, v) => void keep.set('privy.' + k, v),
        del: k => void keep.del('privy.' + k),
        getKeys: () =>
          keep
            .keys()
            .filter(k => k.startsWith('privy.'))
            .map(k => k.slice(6)),
      },
    });
    await me.privy.initialize();
    return me;
  }

  /** Where the browser goes when he presses Google. Google and Privy send him back to `back`. */
  async leave(back) {
    return (await this.privy.auth.oauth.generateURL('google', back)).url;
  }
  async finish({ code, state }) {
    // Privy says who he is right here, so there is no second trip before he sees his address.
    this.user = (await this.privy.auth.oauth.loginWithCode(code, state, 'google')).user;
  }

  /** The wallet of whoever is logged in, or null. The first time, it is made here. */
  async wallet() {
    if (!(await this.privy.getAccessToken().catch(() => null))) return null;
    const user = this.user ?? (await this.privy.user.get()).user;
    this.user = null;
    let w = user.linked_accounts.find(a => a.type === 'wallet' && a.chain_type === 'sui' && a.id);
    w = w
      ? w.public_key
        ? w
        : await getWallet(this.privy, { wallet_id: w.id })
      : // Asked for twice, from two tabs for example, it is still one wallet.
        await create(this.privy, { request: { chain_type: 'sui' }, headers: { 'privy-idempotency-key': 'xoxo-sui-' + user.id } });
    const key = keyOf(w.public_key, w.address);
    // Only signing needs the frame, so a slow one never holds up the login. It gets ready meanwhile.
    this.#signer().catch(() => {});
    const signBytes = bytes => this.#sign(w.id, key, bytes);
    return {
      address: normalizeSuiAddress(w.address),
      signBytes,
      sign: async tx => {
        tx.setSenderIfNotSet(w.address);
        const bytes = await tx.build({ client: this.client }),
          r = await this.client.core.executeTransaction({ transaction: bytes, signatures: [await signBytes(bytes)] });
        if (r.FailedTransaction) throw new Error(r.FailedTransaction.status.error?.message ?? 'Sui refused it');
        return r.Transaction.digest;
      },
    };
  }
  /** Privy's own hidden frame holds the part of the login that approves a signature. */
  #signer() {
    if (this.frame && !this.frame.isConnected) this.ready = null;
    return (this.ready ??= this.#open().catch(e => {
      this.ready = null;
      throw e;
    }));
  }
  async #open() {
    const f = document.createElement('iframe');
    f.src = await this.privy.embeddedWallet.getURLAsync();
    // Out of sight but still on the page: a phone slows down a frame that isn't shown at all, or puts it away.
    f.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none';
    f.tabIndex = -1;
    f.ariaHidden = 'true';
    f.title = 'Wallet';
    this.hear ??= e => {
      if (e.source !== this.frame?.contentWindow || e.origin !== new URL(this.home).origin) return;
      try {
        this.privy.embeddedWallet.onMessage(typeof e.data === 'string' ? JSON.parse(e.data) : e.data);
      } catch {}
    };
    addEventListener('message', this.hear);
    this.frame = f;
    await new Promise((ok, no) => {
      f.onload = ok;
      f.onerror = () => no(new Error("Privy's frame did not load"));
      setTimeout(() => no(new Error("Privy's frame timed out")), 30_000);
      document.body.append(f);
    });
    this.privy.setMessagePoster({
      postMessage: m => f.contentWindow.postMessage(m, new URL(this.home).origin),
      reload: () => (f.src = f.src),
    });
  }
  #shut() {
    this.frame?.remove();
    this.frame = this.ready = null;
  }
  /**
   * A phone can quietly stop the frame while he is in another app, for example to copy an address. It is still there, but it never answers
   * again. So it is asked first, and when it stays silent or fails, a new one takes its place and the same bytes are signed there, once more.
   */
  async #sign(id, key, bytes) {
    const ask = async () => {
      await this.#signer();
      return rawSign(this.privy, x => this.privy.embeddedWallet.signWithUserSigner(x), {
        wallet_id: id,
        params: { bytes: toBase64(messageWithIntent('TransactionData', bytes)), encoding: 'base64', hash_function: 'blake2b256' },
      });
    };
    if (this.ready) {
      await this.ready.catch(() => {});
      if (this.frame && !(await this.privy.embeddedWallet.ping(4000).catch(() => false))) this.#shut();
    }
    const r = await ask().catch(e => {
      if (/logged in|not.?authenticated|unauthorized|missing_or_invalid_token/i.test(`${e?.message} ${e?.code}`)) throw e; // his login ran out
      console.warn('The wallet did not sign the first time', e);
      this.#shut();
      return ask();
    });
    const signature = toSerializedSignature({ signature: fromHex(r.data.signature), signatureScheme: 'ED25519', publicKey: key });
    // A signature over anything else than these bytes never leaves this page.
    if (!(await key.verifyTransaction(bytes, signature))) throw new Error('The wallet signed something else, so it was not sent');
    return signature;
  }
  async out() {
    // Everything on this page goes first and at once, so the player never waits for Privy to forget him.
    if (this.hear) removeEventListener('message', this.hear);
    this.hear = null;
    this.frame?.remove();
    this.frame = this.ready = this.user = null;
    const { user } = await this.privy.user.get().catch(() => ({}));
    await this.privy.auth.logout({ userId: user?.id }).catch(() => {});
  }
}
