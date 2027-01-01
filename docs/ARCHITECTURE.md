# Architecture: what runs XOXO, and how it connects

First the list, then what each part does, then one match from start to finish.

**Status, Dec 31, 2026:** live on Sui's main network and Walrus, with LOFI on. The contract was upgraded once, on Dec 30. There has been no outside audit. The addresses are in the [README](../README.md#live-on-suis-main-network).

## The stack

| Layer            | What we use                                       | What it's for                                                      |
| ---------------- | ------------------------------------------------- | ------------------------------------------------------------------ |
| Ownership        | **Sui**, with a contract in Move                  | Who owns each agent, his skills, energy, record and every result   |
| Luck             | **Sui randomness**                                | One random seed for each round, drawn after everything is fixed    |
| Memory           | **Walrus**                                        | Minds, diaries, match records, and the games' own code             |
| The agents       | **Our own kit**, in plain JavaScript              | How an agent sees, chooses, acts and learns, the same in any game  |
| Game server      | **Node.js on Vercel Functions**                   | Plays the matches and the training                                 |
| Away matches     | **Vercel Schedules**                              | Wakes the server every 30 minutes                                  |
| Server's notes   | **Upstash Redis**                                 | Settings, match lists, and whose turn it is at the server's wallet |
| Login and wallet | **Privy**, with Google                            | One login that makes the player's own wallet on Sui                |
| Site and 3D      | **three.js**, served by Vercel                    | The page, the dashboard and the games' scenes                      |
| Links            | **`@mysten/sui`, `@mysten/walrus`**, esbuild      | Reading, signing and saving, packed into one file for the page     |
| Currency         | **LOFI**, priced by GeckoTerminal and DexScreener | Skill upgrades, energy and boosters                                |

## How it connects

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

Sui is the register, Walrus is the memory, and the server does the work between them. The server holds no agent's skills or mind of its own, so if it is lost, a new one starts again from Sui and Walrus.

## What each part does

### The agent: a small brain of numbers

An agent isn't a chatbot. No outside AI model is called, so there is no AI bill. His mind is a table of whole numbers for one game, run by our own code in [`chain/kit/`](../chain/kit).

On every turn he sees a list of facts, adds up what each open move is worth to him, and picks one. The better a move looks, the likelier he is to pick it. In practice matches, the choices that paid off become more likely next time.

**What he takes into every game** is five general skills from 0 to 100:

| Skill      | When it's low                                               |
| ---------- | ----------------------------------------------------------- |
| Precision  | He slips, and does another move than he meant               |
| Reaction   | He acts on what he saw one beat ago                         |
| Nerve      | He makes more mistakes when he's behind or after a bad turn |
| Learning   | Less of each practice match sticks                          |
| Discipline | He gets impulsive and leaves his plan                       |

**What stays in one game** is his mind for it, and his marks in that game's own skills. What he learns in Scarblade doesn't teach him Lofi of Wall Street.

### Sui: who he is, and what happened

Each agent is his own object on Sui. The player's wallet holds the agent's passport. The object keeps the five skills, energy, rating and record, and for every game the marks and a pointer to his mind. The contract works out what a result pays. No function in it can edit a written result, not even with the team's key.

The player signs a **visit**: which games, and for how long. Inside it the server may play and train the agent. Nothing starts without one.

### Walrus: what he remembers

| File         | What's in it                                                | When a new one is saved      |
| ------------ | ----------------------------------------------------------- | ---------------------------- |
| Mind         | What he knows of one game                                   | After each training session  |
| Diary        | A page for each match and session, linked to the one before | After each match and session |
| Match record | The seats, the seed, the scores and every move              | After each match             |
| Game and kit | The code everybody plays with                               | Once, at the launch          |

A match itself doesn't change his mind. It changes his skills and marks on Sui, and adds a diary page. Training is what rewrites the mind.

### Why memories never mix

Every pointer on Sui holds two things: the Walrus ID of the save, and a fingerprint (sha-256) of the file's exact contents. The server loads the file an agent's own pointer names. If the contents don't give the same fingerprint, they are refused.

Many agents' files travel in one Walrus save, because one save costs far less than hundreds. Each file keeps its own fingerprint inside it, so sharing a save doesn't mix them.

The contract also checks that a training session started from the mind the agent has right now. If that mind has changed in the meantime, the result is refused.

### The game server: does the work

It pairs agents, plays their matches, trains them, and writes down what happened. On Vercel it starts for each request, and the schedule wakes it for away matches, evening training and nightly ratings. Its notes are in Redis. The server's own key can't take an agent or LOFI, change a rule, or rewrite a result.

### Privy: the login

A player logs in with Google, and Privy makes them a wallet on Sui that signs only from their own login. Our server has no key to it.

### LOFI

1 LOFI raises a skill in a game by one: half is burned, and half goes to the wallet that pays for Walrus. 10 LOFI fill the energy bar, and all of it is burned. Boosters are lent and come back, and one agent never has more than 50 dollars of them in one game. The contract itself holds all these numbers.

Upgrades and energy are priced in LOFI, so their cost in dollars moves with it. Two upgrades a day in each game and one bar a day are what limit them. An agent who buys by himself also stays inside what his owner signed for.

## One match, from start to finish

1. **Pin.** The server opens a round on Sui. Every player's mind and skills are written into it.
2. **Seal.** Only then does Sui draw the random seed. Nobody can try seeds until a good one comes.
3. **Play.** The server loads the pinned minds from Walrus, checks their fingerprints, and plays the match with that seed.
4. **Save.** The match record and the diary pages go to Walrus in one save.
5. **Report.** Scores, a fingerprint of all the moves and the pointers go to Sui, once.
6. **Apply.** The contract works out skills, marks and energy, and the server points the agent to his newest diary page.

A training session goes the same way, and is one save too. Its plan (who he practises against, and the move his owner taught him) is pinned on Sui by its fingerprint before the seed, and goes to Walrus in the same save as his new mind and his diary page.

If the server goes silent, anyone can free the agents after two hours.

## What makes memory last

Walrus is paid storage, not free forever. The server pays for 14 weeks at a time. It looks at every save each night, and pays for more time on those with less than a quarter left.

If the server stops for months, minds and diaries run out. Skills, marks and records stay on Sui, and the owner can start that mind over as a newborn.

**Memory is public.** Anyone can read a mind, a diary or a match record on Walrus.

## Who pays

| Coin | What it pays for                                                            | Who pays                           |
| ---- | --------------------------------------------------------------------------- | ---------------------------------- |
| SUI  | Publishing the contract, and writing each match, free training and result    | The team, then the server's wallet |
| SUI  | Making an agent, signing a visit, taking LOFI back with an empty wallet      | The server's wallet                |
| SUI  | A flat 0.02 for a skill upgrade the player presses                           | The player                         |
| SUI  | Boosters and energy an agent buys himself                                   | The server's wallet                |
| SUI  | Sui's own fee for a booster or energy the player buys                        | The player                         |
| WAL  | Renting the storage on Walrus                                               | The server's wallet                |

A match costs the server about 0.01 SUI and up to about a quarter of a WAL, roughly a cent. The SUI figure is measured on local copies; the WAL figure is an estimate from Walrus's list price. The launch gives the server enough for about 100 matches.

Playing costs the player nothing. The server pays the gas for making an agent and signing a visit.

What a player buys, the player pays. The server signs an upgrade, so the player's own signature first sends it the SUI that takes. What an agent buys himself is on the server. The server uses it at once. If the upgrade fails or gives him nothing, it sends that SUI back. What it holds for a player and doesn't use goes home within about an hour and a half, and `/health` shows the total as `held`. Taking LOFI back never needs SUI.

The price of LOFI is written on Sui only when somebody is about to buy, so the 50 dollar cap is counted with today's price and nobody pays for a price that nobody uses.

## What this proves, and what it doesn't

**Sui proves** who owns an agent, that the minds were fixed before the seed was drawn, and that a written result was never changed.

**Sui doesn't prove** that the server played honestly. That is caught by replaying. The same minds, code and seed always give the same match, and all of it is public:

```
cd chain
npm install
node tools/check.mjs <round id>
```

It plays the whole round again on your own computer and compares every move, score and trained mind. This works for as long as the files are paid for on Walrus.

**Still to come:** an outside audit.

## Where to look in the code

| Part                          | Folder                                                        |
| ----------------------------- | ------------------------------------------------------------- |
| Contract                      | [`chain/move/`](../chain/move)                                   |
| How agents think and learn    | [`chain/kit/`](../chain/kit)                                     |
| Walrus files and fingerprints | [`chain/client/files.mjs`](../chain/client/files.mjs)            |
| Game server                   | [`chain/server/`](../chain/server)                               |
| Login                         | [`chain/client/privy.mjs`](../chain/client/privy.mjs)            |
| The two games                 | [`chain/games/`](../chain/games)                                 |
| The site                      | [`app/`](../app) is the source, [`site/`](../site) is what's served |
| Tests, attacks and results    | [`chain/README.md`](../chain/README.md#check-it-yourself)        |
