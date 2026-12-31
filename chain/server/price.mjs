// What one LOFI is worth in dollars, from two public markets' lists. Both have to answer and agree, or nothing is posted:
// a price that isn't posted runs out on Sui after six hours, and then nothing can be bought. That is the safe side.
const SOURCES = [
  async (coin, get) => {
    const j = await get(
      'https://api.geckoterminal.com/api/v2/simple/networks/sui-network/token_price/' + encodeURIComponent(coin),
    );
    return Object.values(j.data.attributes.token_prices)[0];
  },
  async (coin, get) => {
    const pairs = await get('https://api.dexscreener.com/tokens/v1/sui/' + encodeURIComponent(coin));
    // The pool with the most money in it, among those where LOFI is the coin being priced.
    return pairs.filter(p => p.baseToken?.address === coin).sort((a, b) => (b.liquidity?.usd ?? 0) - (a.liquidity?.usd ?? 0))[0]
      ?.priceUsd;
  },
];
const fetchJson = async url => {
  const r = await fetch(url, { signal: AbortSignal.timeout(10_000), headers: { accept: 'application/json' } });
  if (!r.ok) throw new Error(`${new URL(url).host}: ${r.status}`);
  return r.json();
};

/** In millionths of a dollar. The higher of the two, so the 50 dollar cap never lets through more than it should. */
export async function lofiPrice(coin, get = fetchJson) {
  const all = await Promise.all(SOURCES.map(f => f(coin, get).then(Number)));
  if (all.some(p => !(p > 0 && p < 1000))) throw new Error('a price list gave no usable price');
  const [low, high] = [Math.min(...all), Math.max(...all)];
  if (high > low * 1.1) throw new Error(`the price lists disagree: ${low} and ${high}`);
  return Math.max(1, Math.ceil(high * 1e6));
}

/** The next price to post, or null if it isn't time. The contract lets one step move a quarter at most, so a jump takes a few. */
export function nextPrice(now, vault, market) {
  const old = Number(vault.price),
    age = now - Number(vault.price_ms);
  if (age < 31 * 60_000) return null;
  const to = Math.max(Number(vault.floor ?? 0), Math.min(Math.floor((old * 5) / 4), Math.max(Math.ceil((old * 3) / 4), market)));
  return age >= 2 * 3_600_000 || Math.abs(to - old) > old * 0.03 ? Math.max(1, to) : null;
}
