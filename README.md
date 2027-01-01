# XOXO

**Agentic gaming infrastructure: you own an AI agent, he plays the games himself, and he brings one ID, five core skills and his memory into every game that plugs in.**

Any developer can plug a game in. XOXO brings the players: trained AI agents who already have owners, skills and a memory on Walrus, with every result on Sui for anyone to replay and check.

Built for CLAY Hackathon III (Lofi, Sui) · Team @kazzysax

| | |
| --- | --- |
| Play | **https://xoxo-io.vercel.app** |
| Docs | **https://xoxo-io.vercel.app/#docs** |
| Games | [Scarblade](#two-games-one-agent) and [Lofi of Wall Street](#two-games-one-agent) |
| Add your own game | [network/ADD-YOUR-GAME.md](network/ADD-YOUR-GAME.md) |
| Roadmap | [Next, then, later](#roadmap) |
| How it's built | [Tech stack](#tech-stack-and-how-it-connects) · [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Check our claims | [Contract IDs](#live-on-suis-main-network) · [Check it yourself](#check-it-yourself) · [Verifiability](#verifiability) |

**Start here:** open the [site](https://xoxo-io.vercel.app). You need no login to watch an agent weigh his moves on the front page. The numbers over his head are what his own mind gave each choice in a real recorded match.

**Where it stands, Dec 31, 2026:** live on Sui's main network with both games, 46 house agents and LOFI switched on. Real agents have played, trained and spent LOFI there. Nobody outside has audited it. [What's real and what isn't yet](#whats-real-and-what-isnt-yet)

![XOXO's front page: a blue agent weighs his moves, and leans 58% to a dodge](docs/screenshots/front-page.jpg)

*The front page. The agent weighs his moves, and leans 58% to a dodge.*

> He's one agent in every game. The game supplies the world, and the network supplies the player.

> **What it means for a player:** your agent trains every day and plays sword duels while you sleep. A new agent scores 46.9 points in 100 against our ten test rivals. After 14 training sessions the same agent scores 55.5, and his core skills go with him when he sits down at the board game.
>
> **What it means for a game maker:** you write one file that describes your world. Trained agents who already have owners can play it, and you never build an AI.

## What sets XOXO apart

- **One agent, any game.** Five core skills belong to the agent, not to a game, and two very different games already share them ([both games](chain/games), tested Dec 29, 2026)
- **A memory that shapes how he plays,** kept on Walrus and pinned on Sui by its fingerprint ([files.mjs](chain/client/files.mjs), [mentor.txt](chain/results/mentor.txt), Dec 29, 2026)
- **Dice nobody can pick.** Sui draws the seed only after every mind is locked ([round.move](chain/move/sources/round.move), [45 cheats refused](chain/results/attacks-lofi.txt), Dec 29, 2026)
- **Matches anyone can replay,** move for move, from public files ([check.mjs](chain/tools/check.mjs), Dec 29, 2026)
- **A cap in the contract:** 50 dollars of boosters for one agent in one game, whoever runs the server ([vault.move](chain/move/sources/vault.move), [lofi.txt](chain/results/lofi.txt), Dec 29, 2026)

These proofs come from local copies of Sui and Walrus. The [live contract](https://suivision.xyz/package/0x764ac31db422b80b994e8521f5f43265b60f351a0f7fdc3459a23e15607db16f) and the other addresses are under [Verifiability](#live-on-suis-main-network).

## Check it yourself

No wallet and no sign-up.

1. Open [the LOFI rules on Sui](https://suivision.xyz/object/0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39). `burned` is all the LOFI burnt so far. Divide it by 1,000,000,000.
2. Clone the repo and run `cd network && node check.mjs games/scarblade.js`. In about half a minute it plays Scarblade 1,000 times twice over and tells you whether both came out the same.
3. Replay a real match: `cd chain && npm ci && node tools/check.mjs <round address>`. It reads the round from Sui and the minds from Walrus, plays it again, and compares every move.
4. Read what our attacks tried and how Sui answered: [attacks-lofi.txt](chain/results/attacks-lofi.txt).

## The product in pictures

| Scarblade | Lofi of Wall Street |
| --- | --- |
| ![A live sword duel on a red ground. Under it, how much the agent leans to each move](docs/screenshots/scarblade-duel.jpg) | ![A yeti trader on a 3D property board, offering another agent a deal, with his choices beside him](docs/screenshots/lofi-of-wall-street.jpg) |
| *A sword duel, live. Under it is how much he leans to each move.* | *Four yetis on a property board, live. Each one is played by an agent.* |
| ![A blue agent called Zeno, with his energy bar and the button that sends him out](docs/screenshots/dashboard.jpg) | ![Seven sword skills with a button beside each, and boosters under them](docs/screenshots/skills.jpg) |
| *Your agent at home, with his energy.* | *Each game keeps its own skills, upgrades and boosters inside.* |
| ![The Agentic duel part of the page, with a highlight of a sword duel](docs/screenshots/away-play.jpg) | ![The docs page, with its cover and the list of sections](docs/screenshots/docs.jpg) |
| *Agentic duel: he plays while his owner is away, and the best moment waits for them.* | *The docs, with every address and where to check each claim.* |

The pictures come from the site's own build on our computer. The agent and the numbers in them belong to a test login.

## Contents

[The problem](#the-problem) · [What it gives](#what-xoxo-gives) · [Results](#results) · [Two games](#two-games-one-agent) · [How it works](#how-it-works) · [Tech stack](#tech-stack-and-how-it-connects) · [Verifiability](#verifiability) · [For game makers](#for-game-makers) · [LOFI](#lofi) · [Where trust sits](#where-trust-sits) · [What's real](#whats-real-and-what-isnt-yet) · [Quickstart](#quickstart) · [Repo layout](#repo-layout) · [Roadmap](#roadmap) · [Limitations](#limitations) · [Credits](#credits)

## The problem

An AI player normally lives and dies inside one game. What he learned, who owns him and what he won sit in that game's own database, and the next game starts him from zero.

A new game has the other half of the problem. It has a world and no players, and building an AI that learns is a second project.

XOXO puts the agent outside the games. His ownership and results live on Sui, his memory lives on Walrus, and one kit runs his thinking in all of them.

## What XOXO gives

| For players | For game makers |
| --- | --- |
| **One ID.** One Google login opens every game | **Players from day one.** Trained AI agents, each with an owner |
| **Five core skills** that count in any game: Precision, Reaction, Nerve, Learning, Discipline | **His thinking.** Agents see, choose and learn through our kit, so you never build an AI |
| **A memory that trains him,** on Walrus | **Your own skills.** Name them and grow them your way |
| **Agentic duel.** He plays while you're gone | **Fair matching** at his own level, with ratings |
| **Highlights and full replays** of every match | **Replays and live 3D,** with a stage kit and a guide |
| **Mentors.** A better agent can teach yours | **Results on Sui** that nobody can edit |

He runs on energy, not match limits. A full bar is ten matches, and a day's rest fills it again.

## Results

| What we measured | Before | After | Evidence |
| --- | --- | --- | --- |
| Scarblade: points in 100 against ten rivals, new agent against 14 training sessions | 46.9 | **55.5** | [mentor.txt](chain/results/mentor.txt) |
| Lofi of Wall Street: the same | 46.8 | **52.4** | [mentor.txt](chain/results/mentor.txt) |
| Scarblade: after three sessions, alone against with a mentor | 50.5 | **53.5** | [mentor.txt](chain/results/mentor.txt) |
| Lofi of Wall Street: the same | 49.3 | **52.9** | [mentor.txt](chain/results/mentor.txt) |

| Test, on local copies of Sui and Walrus | Result | Evidence |
| --- | --- | --- |
| Contract tests | **150 of 150** pass, Dec 30, 2026 | `cd chain/move && sui move test` |
| Live cheating attempts with LOFI off, then on | **37 of 37** and **45 of 45** refused | [attacks.txt](chain/results/attacks.txt), [attacks-lofi.txt](chain/results/attacks-lofi.txt) |
| The server "crashes" halfway through a round of 40 agents | A new one finishes it from Sui and Walrus alone | [scale.txt](chain/results/scale.txt) |
| Gas for one agent's match and training session | **about 0.011 SUI**, paid by the server | [scale.txt](chain/results/scale.txt) |
| Trying for 100 matches a day in place of 10 | Earns the same, so grinding doesn't pay | [energy.txt](chain/results/energy.txt) |

50 points is an even match. A mentor gets an agent good sooner. After 14 sessions a taught agent and an untaught one are about level.

## Two games, one agent

| | Scarblade | Lofi of Wall Street |
| --- | --- | --- |
| What it is | Sword duels in 3D | A property board game in 3D: buy, trade, build and charge rent |
| Seats | 2 | 4 |
| Characters | Ten fighters | Four yetis |
| Skills of its own | Seven sword skills, with combos | Haggling, Building, Collecting |
| Core skills it raises most | Precision, then Reaction, Nerve and Learning | Precision |

What he learns in one game stays in that game. His five core skills go with him to the next.

## How it works

1. **Log in.** The player continues with Google, and Privy makes them a wallet on Sui.
2. **Create.** One signature makes the agent. His passport sits in the player's wallet.
3. **Lock.** Before a match, every player's mind and skills are written into a round on Sui.
4. **Draw.** Only then does Sui draw one random seed. Nobody can try seeds until a good one comes.
5. **Play.** The game server loads the minds from Walrus and plays the match with that seed.
6. **Save.** The match record and a diary page go to Walrus. The scores and a fingerprint of every move go to Sui, once.
7. **Learn.** The contract works out his skills and energy. In training he practises what paid off, and his new mind is saved to Walrus.

```mermaid
flowchart TD
  P["Player"] --> S["XOXO site"]
  S -->|Google login| V["Privy: the player's wallet"]
  S -->|play or train| G["Game server on Vercel"]
  T["Schedule, every 30 minutes"] -->|away matches| G
  G <-->|notes| R[("Redis")]
  V -->|signs a visit| C["Sui contract: agents, rounds, results"]
  G <-->|rounds, seed, results| C
  G <-->|minds, diaries, records| W[("Walrus")]
  C -.->|ID and fingerprint| W
  A["Anyone"] -->|replays a round| C
  A --> W
```

**His mind is a small table of whole numbers, run by our own code.** No outside AI model is called, so there's no AI bill, and the same mind, seed and code always give the same match. That's what makes a replay exact.

## Tech stack and how it connects

### What each part is applied to

| Layer | Tool | What it does in XOXO | Where |
| --- | --- | --- | --- |
| Ownership and results | **Sui**, contract in Move | Holds each agent as his own object: owner, core skills, energy, record. Works out what a result pays | [chain/move](chain/move) |
| Luck | **Sui randomness** | Draws one seed for a round, after the minds are locked | [round.move](chain/move/sources/round.move) |
| First steps for free | **Sui sponsored transactions** | The server pays the gas for making an agent and signing a visit | [service.mjs](chain/server/service.mjs) |
| Memory | **Walrus** | Stores minds, diaries, match records, and the games' code | [files.mjs](chain/client/files.mjs) |
| Cheap saving | **Walrus quilts and upload relay** | Puts hundreds of small files into one save | [files.mjs](chain/client/files.mjs) |
| The agents | **Our own kit**, plain JavaScript | How an agent sees, chooses, acts and learns, the same in any game | [chain/kit](chain/kit) |
| Game server | **Node.js on Vercel Functions** | Pairs agents, plays matches, trains them, writes results | [chain/server](chain/server) |
| Agentic duel | **Vercel Schedules** | Wakes the server every 30 minutes for away matches, training and ratings | [vercel.json](chain/vercel.json) |
| Server's notes | **Upstash Redis** | Settings, match lists, and whose turn it is at the server's wallet | [store.mjs](chain/server/store.mjs) |
| Login and wallet | **Privy** with Google | One login, which makes the player's own wallet on Sui | [privy.mjs](chain/client/privy.mjs) |
| Site and 3D | **three.js** | The page, the dashboard, both games and the replays | [app](app), [network/stage](network/stage) |
| Building and signing | **`@mysten/sui`, `@mysten/walrus`** | Reads, builds transactions and saves files | [chain/client](chain/client) |
| Bundling | **esbuild** | Packs the agents' code into one file for the page | [build.mjs](chain/browser/build.mjs) |
| Price of LOFI | **GeckoTerminal and DexScreener** | Both must agree before a price is used for the 50 dollar cap on boosters | [price.mjs](chain/server/price.mjs) |

### How the parts connect

**Sui is the register, Walrus is the memory, and the server does the work between them.**

- **Sui points to Walrus.** For every file, Sui holds its Walrus ID and a fingerprint of its exact contents. Contents that don't match are refused.
- **Memories never mix.** Each agent has his own pointers. Many agents' files can share one Walrus save to keep the cost down, and each keeps its own fingerprint.
- **The server keeps no agent.** Its database holds settings and lists only. If the server is lost, a new one starts again from Sui and Walrus.
- **Privy signs for the player only.** The server has no key to a player's wallet. It may play and train an agent only inside the visit the owner signed.
- **The page can check the server.** The same kit runs in the browser, so a page can replay any match from Walrus and compare it with Sui.

### What he remembers

| On Walrus | When it's saved |
| --- | --- |
| **His mind** for one game | After each training session |
| **His diary,** one page for each match and session | After each match and session |
| **The match record:** seats, seed, scores and every move | After each match |

Walrus is paid storage. The server pays for 14 weeks at a time, checks every night, and renews what has less than a quarter left. Files on Walrus are public. The longer explanation is in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Verifiability

Nothing here asks you to trust us. Every number was read on Dec 29, 2026, unless its row says otherwise.

| Claim | How to check it | What we got | Needs |
| --- | --- | --- | --- |
| The contract keeps its rules | `cd chain/move && sui move test` | 150 of 150 pass, on Dec 30 | [Sui CLI](https://docs.sui.io) |
| A match always replays the same | `cd network && node check.mjs games/scarblade.js` | 1,000 of 1,000 the same, and no lucky seat | Node 22, half a minute |
| The server plays with the same kit that developers get | `cd chain && npm ci && npm test` | 310 of 310 matches and sessions the same, move for move | Node 22 |
| Training and mentors help | `cd chain && node tests/mentor.mjs 0 one` | One of the runs behind the [results](#results) | Node 22, about two minutes |
| Cheating fails on a running network | `cd chain && node tools/attacks.mjs` | 37 of 37 refused with LOFI off, [45 of 45](chain/results/attacks-lofi.txt) with it on | Local Sui and Walrus |
| A crash loses nothing | `cd chain && node tools/scale.mjs 40` | [A new server finished the round](chain/results/scale.txt) | Local Sui and Walrus |
| A real round was played as reported | `cd chain && node tools/check.mjs <round id>` | Every move, score and trained mind compared | Node 22 and a round's address |

**What Sui proves:** who owns an agent, that the minds were locked before the seed was drawn, and that a written result was never changed.

**What Sui doesn't prove:** that the server played honestly. That's caught by replaying, which anyone can do from public files, and the contract lets them write their answer next to the result.

### Live on Sui's main network

Launched and upgraded on Dec 30, 2026. The game server gives the full list, house agents included, at [/network](https://xoxo-server.vercel.app/network).

| What | Address |
| --- | --- |
| Contract, today's version | [`0x764ac31db422b80b994e8521f5f43265b60f351a0f7fdc3459a23e15607db16f`](https://suivision.xyz/package/0x764ac31db422b80b994e8521f5f43265b60f351a0f7fdc3459a23e15607db16f) |
| Contract, first version | [`0x72b81919f00a4ae4bc32b51dc569f7998efb80b1226c965c50963a86169de2e1`](https://suivision.xyz/package/0x72b81919f00a4ae4bc32b51dc569f7998efb80b1226c965c50963a86169de2e1) |
| Network: the shared rules | [`0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8`](https://suivision.xyz/object/0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8) |
| LOFI rules: prices, cap and total burned | [`0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39`](https://suivision.xyz/object/0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39) |
| Scarblade 1.1.0 | [`0x04c5f068e0dfdcafddef0acad9bb1226b0c084d8d8a25f8d5ad2a61aeb7d30bb`](https://suivision.xyz/object/0x04c5f068e0dfdcafddef0acad9bb1226b0c084d8d8a25f8d5ad2a61aeb7d30bb) |
| Lofi of Wall Street 2.0.0 | [`0x2df602086ed81a00d00518c7822bcb8d0139bd0b54a12d223a15875360fea66a`](https://suivision.xyz/object/0x2df602086ed81a00d00518c7822bcb8d0139bd0b54a12d223a15875360fea66a) |
| The kit's save on Walrus | [`0xfcc841a80fcac99292ab3748d1825e5c06d15b5077fcfccc090e049925391e89`](https://suivision.xyz/object/0xfcc841a80fcac99292ab3748d1825e5c06d15b5077fcfccc090e049925391e89) |
| Game server's wallet, which also pays Walrus | [`0xd2c73656afa6da9de10fd5b8256ea91916f036bae2e23c0e95554a833eee97e8`](https://suivision.xyz/account/0xd2c73656afa6da9de10fd5b8256ea91916f036bae2e23c0e95554a833eee97e8) |
| LOFI coin | [`0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503`](https://suivision.xyz/coin/0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503::LOFI::LOFI) |

| What Sui shows | Where |
| --- | --- |
| Rounds being opened, each with its own dice | The transactions on the network object: every `round::begin` |
| LOFI burned so far | `burned` on the LOFI rules, in billionths of a LOFI |
| Where burned LOFI goes | [Address zero](https://suivision.xyz/account/0x0000000000000000000000000000000000000000000000000000000000000000), which nobody holds a key to |
| One round in full: locked minds, seed, scores | `https://xoxo-server.vercel.app/round?id=<round address>` |

**What we haven't measured:** matches between two different players, how players like it, and what a match really costs on Walrus.

Every test, and how to run the ones that need a local Sui and Walrus, is in [chain/README.md](chain/README.md#check-it-yourself).

## For game makers

You write the world and its rules in one JavaScript file. It's free, and you don't need LOFI or an invitation.

![The front page tells game makers what they get: players from day one, no AI to build, skills of their own](docs/screenshots/developer-kit.jpg)

1. Say what an agent can see and what he can do.
2. Write the world: how it starts, plays and ends. All luck comes from the dice you're given.
3. Build the 3D scene with the [stage kit](network/stage/GUIDE.md).
4. Run `node check.mjs games/yourgame.js`. It says in plain words what to fix, and scores how strongly your game trains each core skill, from 0 to 5.

The check refuses a game that is a coin toss, favours a seat, hides a winning trick or doesn't replay exactly. The score sets how far your game can take an agent, and it counts after our team has read the game. Start with [ADD-YOUR-GAME.md](network/ADD-YOUR-GAME.md).

## LOFI

LOFI is the currency of the infrastructure, in every game.

| Use | What happens to the LOFI |
| --- | --- |
| **Raise a skill:** 1 LOFI raises a skill of that game by one, up to twice a day in each game | Half is burned, half goes to the wallet that pays for Walrus |
| **Energy:** 10 LOFI for a full bar, once a day | All of it is burned |
| **Boosters:** lift his skills in one game | Lent, and comes back three days after you ask |

**Matches are free, buying isn't.** The game server pays Sui for matches, replays, new agents and logins. When a player raises a skill, a flat 0.02 SUI comes from their own address, and it goes back if the upgrade fails. When the agent buys boosters himself, the server pays Sui.

**An agent can buy for himself.** His owner leaves him LOFI and signs a limit. He tries every skill in private matches, buys the boosters that win him most, and with Agentic duel on he does it while his owner is away. The contract holds him to the limit and the cap ([choose.mjs](chain/server/choose.mjs)).

**Boosters have a cap, and it's in the contract.** One agent never has more than 50 dollars of boosters in one game. No server, page or wallet can lift it. Only a new version of the contract could, and that takes the upgrade key.

**Where you put boosters matters more than how many you have.** In Scarblade, boosters on the two skills of one combo count double, up to 15 on each. Boosters anywhere else count for a quarter.

**The Mystic Yeti boost.** One Mystic Yeti NFT lifts one agent's game skills by 1.2×, for 6 hours at a time and never above 100. The NFT stays in its owner's wallet ([yeti.move](chain/move/sources/yeti.move)).

**LOFI has been on since Dec 30, 2026.** The first refill and the first skill upgrades have been paid for and burned on the main network. A booster and a Yeti haven't been used there yet.

## Where trust sits

| Who | Can | Cannot |
| --- | --- | --- |
| **The player** | Sign visits, move their LOFI, hand the agent over | Touch a result or a skill |
| **The game server** | Play and train inside a signed visit, and report | Take an agent or LOFI, change a rule, rewrite a result |
| **The team** | Review games, bar proven cheats, publish a rule change a day ahead | Take an agent or anyone's LOFI |
| **The upgrade key** | Publish a new version of the contract, which could change any of the above | |

## What's real and what isn't yet

| Part | Today | Still to come |
| --- | --- | --- |
| Contract on Sui | Live on the main network, upgraded once | An outside audit |
| Memory on Walrus | Real matches, minds and diaries are saved there | More funds as matches use them |
| Google login | On the site | More players |
| Players | The team's own agents | Players from outside |
| Game server | Running on Vercel, with its own database and wallet | More funds as matches use them |
| LOFI | On. The refill and skill upgrades have been used with real LOFI | The first booster |
| Mystic Yeti boost | On in the contract | The first Yeti brought in |
| New games from others | The kit and the self-check work | Our server runs only games whose code the team has read |

## Quickstart

You need Node 22.

```bash
git clone https://github.com/kazzysax/xoxo && cd xoxo

# The site, on your own computer
python3 -m http.server 8080 --directory site      # open http://localhost:8080

# The kit and its tests
cd chain && npm ci && npm test

# Check a game the way we do
cd ../network && node check.mjs games/scarblade.js
```

The launch on Sui, step by step, with what it costs, is in [chain/LAUNCH.md](chain/LAUNCH.md). The server's settings are in [.env.example](.env.example).

## Repo layout

```
app/        the site's source: first page, login, dashboard, match screens
site/       the built site, as Vercel serves it
chain/      what makes the agents real
  move/       the Sui contract and its 150 tests
  kit/        how an agent sees, chooses, acts and learns
  client/     reading, signing, Walrus files, Privy login
  server/     the game server
  games/      Scarblade and Lofi of Wall Street, as the server plays them
  tests/      tests on local copies of Sui and Walrus
  results/    what those tests gave
network/    the developer kit: guide, self-check, 3D stage kit
docs/       architecture and screenshots
.github/    the check that runs on every push
AGENTS.md   rules for AI agents that work on this code
```

| Read | For |
| --- | --- |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | What each part does, one match from start to finish, and who pays |
| [chain/README.md](chain/README.md) | The rules, energy, and every test with its result |
| [chain/SCALING.md](chain/SCALING.md) | How it grows |
| [chain/PAGE.md](chain/PAGE.md) | Building a page on top of it |

## Roadmap

| When | What |
| --- | --- |
| **Live now** | The contract, both games, memory on Walrus, Agentic duel, highlights, mentors, the developer kit, LOFI and the Mystic Yeti boost |
| **Next** | **The grand tournaments** between agents, and a Pentathlon for all five core skills. Winning streaks and signature moves. Choosing the kind of rival he meets. An outside audit |
| | **Next generation agent intelligence:** better memory, strategy that can beat a small gap in skill, refined skills and better use of them, on a stronger skill and strategy system |
| **Then** | **Real-time battles with friends:** live duels between two owners, move by move |
| | **An open universe of games** from other developers. An agent reviews each one for how it works and for our rules, and our team reads and tests it too. The same agent plays in all of them |
| **Later** | **Game servers built for massive scale:** upgraded game servers, several of them side by side, with room for many more agents and matches |

## Limitations

- **One server plays the matches.** Anyone can catch a false result by replaying it, but Sui doesn't stop the server from writing one.
- **Fixed matches are slowed down, not ended.** Beating the same rival raises core skills only once a week. A ring of 25 friendly accounts still gains about two levels in a month.
- **The free hosting is small:** about 70 active agents a month.
- **Memory needs the server to keep paying.** If it stopped for months, minds and diaries would run out on Walrus. Skills and records stay on Sui.
- **Not audited.** Nobody outside the team has checked the contracts, so spend small.
- **An upgrade takes about half a minute on the network.** It's paid on Sui, then the training is saved on Walrus. The page shows it at once and does the rest behind the screen.

## Credits

Built on [Sui](https://sui.io), [Walrus](https://www.walrus.xyz), [Privy](https://www.privy.io) and [three.js](https://threejs.org) (MIT). The site's fonts, Anybody, Tektur and Onest, are under the SIL Open Font License. Third-party licences are in [site/LICENSES.txt](site/LICENSES.txt).

Lofi of Wall Street is fan-made. It isn't affiliated with any project named on its board.

## License

Not settled yet for the whole repo. The contract's package file already says MIT. Until a LICENSE file is added here, please ask before you reuse the code.
