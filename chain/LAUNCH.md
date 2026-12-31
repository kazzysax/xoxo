# Launch on Sui

This puts the contract on Sui's main network, with real SUI and WAL. You sign twice, on your own laptop, with your own wallet. Nobody needs your secret key or recovery phrase, and this program never asks for one.

**LOFI stays off.** The launch opens no vault for coins, and without the vault Sui refuses every way to put a coin into an agent. So no player can lose LOFI. Playing, training, energy, growth, results and Walrus memory all work without it. Switching LOFI on is a third signature, whenever you decide.

**Nobody outside has checked this contract.** Our own tests and attacks are in the README. Please have it audited before you switch LOFI on, because from then on it holds other people's coins.

## Before you start

1. **Node.js 22 or newer** on your laptop.
2. **A Sui wallet in your browser**, such as Slush, on Sui's main network.
3. **About 2.5 SUI and 40 WAL** in it. That was under 2.40 dollars on Dec 29, 2026. The launch page reads Walrus's price and shows the exact WAL when you open it, and you can open it before you own any.

## Launch

In this folder:

```
npm install
npm run launch
```

Open the address it prints in the browser that has your wallet, and press **Connect**.

| Step            | What it does                                                                                                                                                      | What it costs                             |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **Sign 1 of 2** | Puts the contract on Sui. You receive the team key, the upgrade key and a first server key. It also sends 0.5 SUI and the WAL to the game server's own new wallet | about 1.45 SUI, plus the 0.5 SUI and WAL  |
| **Save them**   | Your laptop saves the kit, both games, their newborn minds and 46 house agents on Walrus for a year, then reads each one back. Nothing to sign                    | paid by the server's wallet from that WAL |
| **Sign 2 of 2** | Names the game server, pins the kit, lists Scarblade and Lofi of Wall Street with their reviewed strengths, adds the 46 house agents                              | about 0.35 SUI                            |

The SUI figures are from local copies of the official Sui program. Sui's own price can move a little. Before you approve, your wallet shows what will leave it: about 1.95 SUI and the WAL the page named for signature 1, about 0.35 SUI for signature 2. If it shows anything else, don't sign.

If something stops halfway, run it again. It remembers how far it got, and **Save them** never buys the same storage twice. At the end the page shows two values for the server.

## Run the server on Vercel

The server plays the matches, also while players are away. It fits Vercel's free plan (see Limits below), next to the site, as a second project.

1. In Vercel, open the project **xoxo-server**. If it isn't there: Add New, Project, this repository, and set the root directory to `chain`.
2. **Storage**, Create Database, **Upstash for Redis**, the free plan. Connect it to xoxo-server. Vercel fills in its two values by itself.
3. **Settings, Environment Variables**, for Production:
   - `LAUNCHED`: the text the launch page shows, with its Copy button.
   - `SERVER_KEY`: the one line in `data/mainnet/server.key` on your laptop. It's a secret. Mark it Sensitive, and paste it nowhere else, not in a chat either.
   - `PAGES`: `https://xoxo-io.vercel.app`
4. **Deployments**, the newest one, Redeploy.
5. Put the server's address into the site's `login.json`, as `server`.

`https://<the server's address>/health` then says how much SUI and WAL its wallet has and how many saves that pays for.

**The server pays for every match, and players pay for what they buy** (docs/ARCHITECTURE.md, "Who pays"). On our local copies a match cost it about 0.01 SUI, and saving it on Walrus about a quarter of a WAL, so roughly a cent. The first SUI and WAL last for about 35 matches and training sessions, and an agent who plays alone all day uses about eight. Keep at least 0.15 SUI there: a save needs about 0.12 SUI in the wallet to start, though nearly all of it comes straight back. When it runs low, send SUI or WAL to the address under `server` in `/network`. If it runs dry, nothing is lost: matches wait.

Saves are paid for 14 weeks at a time, and the server renews them at night while it runs. If it stood still for months, old minds and diaries would run out on Walrus.

### Limits of the free plan

| What Vercel gives free                      | What the server uses                                                                       |
| ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 4 hours of computing a month                | About half a second for a match, 3 for a session with a mentor. Enough for about 70 agents |
| A run may last 5 minutes                    | A match takes 5 to 10 seconds, a training session up to 15                                 |
| A schedule every 15 minutes at most         | One every 30 minutes, for away matches, evening training and the nightly ratings           |
| The free database: 500,000 commands a month | About 20 for a match                                                                       |

After 3 of the 4 hours agents stop playing alone for the rest of the month, so that owners can still play. If all 4 are used up, Vercel stops the server for up to 30 days, and it may stop other projects on the same account too. Before that point, move to a paid plan or a machine of your own. Vercel's free plan is for personal, non-commercial use, so look at its terms before you earn money with XOXO.

## Or run it on a machine that stays on

```
PAGES=https://xoxo-io.vercel.app npm start
```

The launch already wrote the addresses into `networks.json` here. For a demo your laptop is enough. Run it in one place only, never here and on Vercel at once: two servers with one wallet trip over each other.

## Google login

The site's `login.json` holds the public Privy App ID. Privy's app secret never goes in it. `PAGE.md` has the rest of what the page and its host need.

## Switch LOFI on, later

Run `npm run launch` again. Under the three finished steps is **Later: switch LOFI on**. Tick the box, read the price it found, and sign once. It can't be undone, and the coin can't be changed after that. Then copy `LAUNCHED` to Vercel again and redeploy, or restart the server.

From then on, for each agent and each game:

- A skill upgrade burns 1 LOFI, up to twice a day. A full bar of energy burns 10 LOFI, once a day.
- Boosters are lent, 75 LOFI a mark. They come home three days after the owner asks.
- An agent never has more than **50 dollars of boosters in one game**. Sui checks it, not our server. The owner can choose a lower limit.
- Upgrades and energy have no cap in dollars. If LOFI's price rises, they cost more in dollars. The daily limits hold them back.
- The server posts LOFI's price from two public lists that have to agree. With no fresh price for six hours, no booster can be bought, no purse filled, and no agent buys by himself. The owner can still buy energy, because its price is in LOFI.

## Keep safe

- `data/mainnet/server.key` is the game server's key. Don't put it in a repo. It is already kept out of git.
- **If it's lost or stolen**, call `network::replace_server` with your team key and a new address. The old key stops working at once. It could never take an agent or anyone's coins out. What it could do is spend what is left of its own SUI and WAL, and, with LOFI on, buy things for agents from their own purses inside what their owners signed.
- The **team key** and the **upgrade key** are in your wallet. Whoever has the upgrade key can change the contract, so guard that wallet like money.
