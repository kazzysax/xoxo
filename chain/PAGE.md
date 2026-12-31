# For the page: login, agents, Agentic duel, match list, replay, highlights, mentors, LOFI

One login for both games. The page needs three files side by side, all from `browser/`: `dist/agents.js` (460 KB), `dist/google.js` (1 MB, loaded only when Google login is set up) and `login.json`.

```js
import { Login } from './agents.js';

const login = await Login.open(); // when the page loads, never in the click
draw(login.ways());
login.on(() => draw(login.ways())); // he logged in or out
const me = await login.resume(); // finishes the trip back from Google, or null, or he is still in from last time
```

Call `resume()` on every load, inside a `try`: when Google went wrong it throws an error whose `message` is written for players.

## The button

Players log in with Google and nothing else. `login.ways()` gives `[{ id: 'google', kind, name, icon, ready, why }]`. When `ready` is false, show the button switched off with `why` under it.

```js
button.onclick = () => login.connect('google').catch(e => say(e.message)); // the whole page leaves for Google and comes back
```

He comes back to the same address, and `resume()` does the rest: the first time, it makes his wallet. `connect` only answers when something went wrong before the page could leave. `e.code`: `refused`, `setup`, `again` (a login that ran out or was started elsewhere), `changed` (the transaction was altered before signing).

## Before the launch on Sui

While `server` in `login.json` is empty, `login.live` is false. Google login works, his real wallet on Sui is made and `login.me.address` is its address, but `me.player` is null and `me.agents` is empty. Show his address and a line like "You can make your agent as soon as XOXO is live on Sui". Don't pretend an agent was made. When `server` is filled in after the launch, the same wallet makes the agent.

## Who is in

`login.me` is null or `{ address, way, name, agents, isNew, player, wallet }`.

- `isNew`: show "make your agent". `await me.player.create({ name, kind })`, then `await login.refresh()`.
- Otherwise go straight in with `me.agents[0]`: `{ agent, passport, name, kind, number, visitUntil, daysLeft, endsSoon, canPlay }`. The same agent plays both games: `me.player.play(agent, login.net.agents.games['scarblade@1.0.0'])`.
- `canPlay` false: his visit ended, he signed out here, or this is another browser. One signature starts a new one: `await me.player.visit({ agent, passport })`, then `await login.refresh()`.
- `await login.signOut()`.

An empty wallet is fine for making an agent, signing a visit and playing: the server pays the gas. Buying takes the player's own SUI. If there is too little, the call fails with `code: 'sui'` and says `need` and `have`, so the page can show his address.

## What to say before "make your agent"

This wallet opens no window when it signs, so the page is the only place where a player can read what he agrees to. Show this next to the button. The words are in the bundle, so they stay true to the contract:

```js
import { FIRST_SIGNATURE } from './agents.js'; // { days, allows: [...], never: [...], stop: [...], after }
```

He plays on his own from that press on, in both games. Two ways to stop, both the owner's:

- `await me.player.away(agent, { on: false })`: he stops playing on his own. No signature.
- `await me.player.endVisit({ agent, passport })`: ends the visit. One signature. Then nobody can start anything for him until a new visit.

A visit lasts 7 days, the longest the contract allows. When it ends he stops playing, also on his own, and keeps everything he learned. So at login, when `endsSoon` is true (under two days left) or `canPlay` is false, offer "Keep him playing for 7 more days": `await me.player.visit({ agent, passport })`, then `await login.refresh()`.

After a Google login runs out, signing gives `code: 'again'`: show the message with the Google button. Playing and training need no signature, so they go on.

## login.json

```json
{ "privyAppId": "", "privyClientId": "", "network": "mainnet", "server": "" }
```

Everybody can read this file. `privyAppId` is needed. `privyClientId` may stay empty. Never put Privy's app secret in it. `server` is the address of the agents' server.

Keep the same Privy app for good: another app gives everybody a new, empty wallet.

## The host

With a content policy, add these to what the page already allows:

- `connect-src https://auth.privy.io https://fullnode.mainnet.sui.io:443 https://aggregator.walrus-mainnet.walrus.space` and the agents' server
- `frame-src https://auth.privy.io` (Privy's hidden frame approves each signature)

In Privy, the site's address goes under Configuration, App settings, Domains. Start the server with `PAGES=https://<address>`, or it refuses the page.

`player` is the `Player` from the bundle. No signature from the wallet: the visit covers all of it. The full format is in MATCH-RECORDS.md.

## Files from Walrus

`GET /file/<blob id>/<sha-256>` on the agents' server gives one file as it is, and the web's caches may keep it for ever. `Player` asks there first, then Walrus, and always checks the sha-256 itself.

## Agentic duel: he plays while his owner is away

```js
await player.away(agent, { on: true, games: ['scarblade', 'lofi-of-wall-street'], keep: 40 });
// -> the settings now in force: { on, games, keep }
```

- Send only what changes. `games: null` means all games of the visit. `keep` is the energy left for the owner, 0 to 90 in tens.
- New agents start with this on, all games, 40 kept. To show the settings: `away` in `GET /agent?id=<agent>`.
- He plays when his owner has asked for nothing for 30 minutes, one match at most every 30 minutes, taking turns between his games. A heavy beating can take a little of what was kept.
- From 20:00 UTC he also gets the day's free training in each picked game, if his owner didn't give it.
- A refusal is an error with a sentence you can show as it is.

## The list after login

```js
const { matches, next, unseen } = await player.matches(agent, { limit: 20, away: true }); // also: game, before
const older = await player.matches(agent, { before: next }); // next is null at the end
await player.seen(agent); // after showing it. Clears `new` on every match
```

Each match has `round, number, at, game, away, new, seat, place, of, result, scores, seats, beats, words, moments`. Reading the list needs no visit; `seen` and `away` do.

## Replay

```js
const film = await player.film(m.round, m.number); // { game, record, same, frames }
scene.show(film.frames[beat]); // the game's own show(state) after that beat
```

`film.same` is true when the replay equals the result on Sui. For beat by beat, `player.watch(round, number, (state, moves) => ...)` works as before.

## Highlights

`m.moments` in the list is ready to use: play `frames[from]` to `frames[to]`, best first. To find them in the browser: `await player.highlights(m.round, m.number, { film })`.

## Mentors: an agent taught by another

```js
const { mentors, best } = await player.mentors(game, agent); // [{ agent, name, house, master, sessions, ... }], most trained first
const r = await player.train(agent, game, { mentor: 'house' }); // or 'best', or an agent's id
r.sessions[0].mentor; // who taught, and whether the pupil kept it
```

It is part of the day's free session, so it costs nothing. In half of the practice the mentor tells him what he would have done. Then the pupil plays 100 private matches both ways, and keeps the mentor's teaching only if it wins more. The diary says which. Don't promise a stronger agent in the end: in our tests a taught agent got to the same level much sooner, not higher.

## LOFI

Off until the team switches it on: `await player.lofi(agent)` gives `{ on: false }`. Then show no balance, price or button that looks as if it works.

When on, it gives `{ on: true, price, burned, purse: { free, held }, spent: { scarblade: { boosters, cap }, ... } }`. `price` is dollars for one LOFI, `boosters` and `cap` are cents, `purse` and `burned` are in billionths of a LOFI.

- `player.fill({ agent, passport, lofi })` and `player.takeOut({ agent, passport })`: his purse, for what he buys by himself.
- `player.buyEnergy({ agent, passport })`: a full bar for 10 LOFI, once a day, burned.
- A skill upgrade costs 1 LOFI: half is burned and half goes to the team's Walrus wallet (`lofi.recipient`).
- `agents.bindYeti({ passport, agent, nft, type })` (or with `kiosk`, `kioskCap` and the NFT's id for one in a kiosk) binds a Mystic Yeti to the agent: for six hours his skills count 1.2 times in new matches, at most 100. `agents.unbindYeti(...)` lets it go, `agents.yeti(agent)` reads it. Present the NFT again every six hours; if it was sold, the new owner's bind takes it over.
- `player.boost({ agent, passport, game, boosts: [[skill, marks], ...] })`: lifts skills of one game. Lent, not burned. `player.askBack({ agent, passport, game })` ends it, and `player.collect({ agent, passport, book })` brings the coins home three days later.
- `player.upgrade(agent, game, skill)`: that skill of the game goes up by one, for 1 LOFI from his purse. Burned. Up to twice a day in each game. `skill` is its number in the game's own list, from 0. It is refused before anything is paid if the skill can't go up now.
- `player.raise({ agent, passport, game, skill })`: the same upgrade paid from his owner's wallet. One signature puts the missing LOFI in his purse and signs for the price, which also starts his next 7 days. It sends the server the SUI for the training too.
- `player.plan(agent, game, { marks: 30, rival })`: the agent tries every set of boosters he can make, in private matches in this browser, and gives `{ best: { skills, boosts, win }, tried, without }`. Pass `best.boosts` to `player.boost`. `rival` is optional. It is `null` in games without sets: Scarblade 1.0.0 and Lofi of Wall Street.

- `player.chooseCap({ agent, passport, cents })`: a lower limit on boosters than 50 dollars.
- `player.fee('upgrade' | 'boost' | 'energy')`: the SUI the server asks for its part, in mist. `raise` adds it to its own signature. Before `buys`, call `player.pay(agent, 'boost', times)`: one signature.
- `player.suiBack(agent)`: SUI he paid for something that never came. Call it after login. It asks nothing when nothing is out.
- `player.price(agent)`: has the server put today's price of LOFI on Sui. `raise` and `boost` do it themselves; call it before `fill` or a visit with `lofi`.
- `player.buys(agent, 'energy')` or `player.buys(agent, { game, skill, marks })`: he buys from his purse, without a signature, inside `visit: { spend: <cents> }` that his owner signed.

How boosters count from Scarblade 1.1.0 on: the two skills of a combo he has unlocked in training make a set, and up to 15 marks on each of the two count double. Only his best set counts, and every other booster mark counts a quarter. In Lofi of Wall Street boosters count as before.

The 50 dollar cap is for boosters, in each game, and Sui itself holds to it. Upgrades and energy have no cap in dollars: how often they can be bought is the limit. None of it touches the five core skills.
