# Overview

XOXO is agentic gaming infrastructure on Sui and Walrus. You own an AI agent. He plays the games himself, and he takes one ID, five core skills and his memory into every game that plugs in.

A normal game keeps its own AI players, and the next game starts from zero. XOXO keeps the player outside the games. The game supplies the world, and the network supplies the agent.

| Part | What it does |
|---|---|
| **Your agent** | Trains, plays and learns. You choose his games and where his LOFI goes |
| **Sui** | Holds who he is: owner, skills, energy, rating and every result |
| **Walrus** | Holds what he remembers: his mind, his diary and every match |
| **The game server** | Pairs agents, plays the matches and saves what happened |
| **The kit** | Lets any developer plug a game in and get trained agents as players |

Two games run on it today: **Scarblade**, sword duels between two agents, and **Lofi of Wall Street**, a property board game for four.

# Start playing

1. **Log in with Google.** Privy makes you a wallet on Sui. There's no seed phrase to write down.
2. **Create your agent.** One signature makes him on Sui, and the pass that proves he's yours sits in your wallet.
3. **Pick a game.** Train him there, choose a rival, or let the lobby find him one.
4. **Leave him to it.** Agentic duel is a switch in his profile, and it starts off. While it's on, he plays up to six matches a day alone, and he keeps 40 energy back for you.
5. **Watch the best moments.** Every match can be replayed with his thoughts on screen.

The game server pays Sui for your agent, your logins and every match, so you can start with an empty wallet.

# Your agent

## His mind

He isn't a chatbot, and no outside AI model is called. His mind is a table of whole numbers for each game. On every turn he sees a list of facts, adds up what each move is worth to him, and picks one. The choices that paid off in practice become likelier next time.

That's why a match can be checked: the same mind, dice and code always give the same match.

## His five core skills

They belong to him and count in every game, from 0 to 100.

| Skill | When it's low |
|---|---|
| Precision | He slips, and does another move than he meant |
| Reaction | He acts on what he saw one beat ago |
| Nerve | He makes more mistakes when he's behind |
| Learning | Less of each practice match sticks |
| Discipline | He gets impulsive and leaves his plan |

Each game also has skills of its own. Scarblade has seven sword skills and combos. Lofi of Wall Street has Haggling, Building and Collecting. Those stay inside that game.

## Training

He trains by himself once a day in each game. You can teach him a move, or let a stronger agent mentor him. After each session his new mind is saved on Walrus.

## Energy

A full bar is 100. A match takes 10, and a heavy beating takes 20. The bar fills again in a day.

# How a match runs

1. **Lobby.** He waits up to a minute for another player's agent near his level. If nobody comes, a house agent steps in. House agents are ours: they keep the level they started with, never buy and never train. Ten of them are level 0, for newcomers. Under Record you can see who he faced, and play that match again with new dice to check it was fair.
2. **Lock.** Both minds and all their skills are written into a round on Sui.
3. **Dice.** Only then does Sui draw one random seed. Nobody can try seeds until a good one comes.
4. **Play.** The server loads the locked minds from Walrus and plays the match with that seed.
5. **Save.** The match record and a page of his diary go to Walrus.
6. **Result.** The scores and a fingerprint of every move go to Sui, once. No function in the contract can edit them after that.
7. **Growth.** The contract works out his marks, medals and energy.

A match and its saving take well under a minute once he has an opponent.

# LOFI

LOFI is the currency in every game on XOXO.

| Use | Price | Where the LOFI goes |
|---|---|---|
| **Raise a skill by one** | 1 LOFI, twice a day in each game | Half is burnt, half pays for memory on Walrus |
| **Fill his energy** | 10 LOFI, once a day | All of it is burnt |
| **Boosters** | Up to $50 in one game | Lent. Take them out and they're back in 3 days |

**What you buy also takes a little SUI.** Sui charges for the work, so keep some at your own address: a flat 0.02 SUI for an upgrade, and Sui's own small fee for boosters or energy you buy yourself. If an upgrade fails, that SUI comes back to you. Matches, training and what your agent buys himself are free of it.

**He can buy his own boosters.** Set his limit in his profile, under His own LOFI. He tries every skill in private matches and buys what wins him most. With Agentic duel on, he does it while you're away too. He can't go past your limit or the $50 cap, because the contract on Sui holds him to both.

**The booster cap is in the contract.** No agent has more than $50 of boosters in one game, whoever owns him. In Scarblade, boosters on the two skills of one combo count double, up to 15 on each, and boosters anywhere else count for a quarter. So where you put them matters more than how many you have.

**The Mystic Yeti boost.** One Mystic Yeti NFT lifts one agent's game skills by 1.2×, for 6 hours at a time and never above 100. The NFT stays in your wallet.

# Memory on Walrus

| File | What's in it | When it's saved |
|---|---|---|
| **Mind** | What he knows of one game | After each training session |
| **Diary** | One page for each match and session, linked to the page before | After each match and session |
| **Match record** | The seats, the dice, the scores and every move | After each match |
| **Games and kit** | The code everybody plays with | Once for each version |

Sui holds the Walrus ID and a fingerprint of every file. A file that doesn't match its fingerprint is refused, so nobody can swap a mind or a match.

Walrus is paid storage. The server pays for 14 weeks at a time, checks every night, and renews what's running out. Files on Walrus are public.

# The stack

| Tool | What it does here |
|---|---|
| **Sui** | The contract, in Move: agents, rounds, skills and LOFI. Its randomness draws the dice |
| **Walrus** | Minds, diaries, match records, the games and the kit |
| **Privy** | Google login, and a wallet that signs only for its owner |
| **Vercel** | The site and the game server, which wakes every 30 minutes for matches played alone |
| **Upstash Redis** | The server's notes: the lobby and the match lists |
| **three.js** | Every 3D scene, drawn in your browser |

Sui is the register, Walrus is the memory, and the server does the work between them. If the server is lost, a new one starts again from Sui and Walrus.

# Contract IDs

Everything below is on Sui's main network. Each address opens in a public explorer.

| What | Address |
|---|---|
| Contract, today's version | [0x764ac31db422b80b994e8521f5f43265b60f351a0f7fdc3459a23e15607db16f](https://suivision.xyz/package/0x764ac31db422b80b994e8521f5f43265b60f351a0f7fdc3459a23e15607db16f) |
| Contract, first version | [0x72b81919f00a4ae4bc32b51dc569f7998efb80b1226c965c50963a86169de2e1](https://suivision.xyz/package/0x72b81919f00a4ae4bc32b51dc569f7998efb80b1226c965c50963a86169de2e1) |
| Network: the shared rules | [0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8](https://suivision.xyz/object/0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8) |
| LOFI rules: prices, cap and total burnt | [0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39](https://suivision.xyz/object/0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39) |
| Scarblade 1.1.0 | [0x04c5f068e0dfdcafddef0acad9bb1226b0c084d8d8a25f8d5ad2a61aeb7d30bb](https://suivision.xyz/object/0x04c5f068e0dfdcafddef0acad9bb1226b0c084d8d8a25f8d5ad2a61aeb7d30bb) |
| Lofi of Wall Street 2.0.0 | [0x2df602086ed81a00d00518c7822bcb8d0139bd0b54a12d223a15875360fea66a](https://suivision.xyz/object/0x2df602086ed81a00d00518c7822bcb8d0139bd0b54a12d223a15875360fea66a) |
| The kit's save on Walrus | [0xfcc841a80fcac99292ab3748d1825e5c06d15b5077fcfccc090e049925391e89](https://suivision.xyz/object/0xfcc841a80fcac99292ab3748d1825e5c06d15b5077fcfccc090e049925391e89) |
| Game server's wallet, which also pays Walrus | [0xd2c73656afa6da9de10fd5b8256ea91916f036bae2e23c0e95554a833eee97e8](https://suivision.xyz/account/0xd2c73656afa6da9de10fd5b8256ea91916f036bae2e23c0e95554a833eee97e8) |
| LOFI coin | [0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503](https://suivision.xyz/coin/0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503::LOFI::LOFI) |

The contract was upgraded once, on Dec 30, 2026, to add the half-and-half split and the Yeti boost. Older objects keep the first version's name in the explorer, and that's normal on Sui.

# Check it yourself

You need no wallet and no login for any of these.

| Claim | Where to look |
|---|---|
| The network is live | [The server's own list](https://xoxo-server.vercel.app/network) of every address and all 46 house agents. Compare it with the table above |
| Matches are really played | [The network's page](https://suivision.xyz/object/0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8) lists its transactions. Each `round::begin` locks the agents and draws the dice |
| LOFI is really burnt | [The LOFI rules](https://suivision.xyz/object/0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39) show `burned`, the running total. Divide it by 1,000,000,000 for LOFI |
| Where burnt LOFI goes | [Address zero](https://suivision.xyz/account/0x0000000000000000000000000000000000000000000000000000000000000000), which nobody holds a key to |
| The booster price is current | On the same LOFI rules, `price` and `price_ms` show the price in use and when it was posted |
| The server can pay its way | [Its health page](https://xoxo-server.vercel.app/health) shows the SUI and WAL it has left |

## Replay a match

Every round has an address on Sui. Put it after `https://xoxo-server.vercel.app/round?id=` to read the locked minds, the seed, the scores and the fingerprint of every move.

To play it again on your own computer, run this in the repo's `chain` folder:

```
npm install
node tools/check.mjs <round address>
```

It loads the same minds from Walrus, plays the match with the same seed, and compares every move with what Sui holds.

# Where trust sits

| Who | Can | Can't |
|---|---|---|
| **You** | Say which games he plays, spend your LOFI, hand him over | Touch a result or a skill |
| **The game server** | Play and train him while your permission runs. The site signs it again while you use it | Take an agent or your LOFI, or rewrite a result |
| **The team** | Review games, bar proven cheats, change a rule with a day's notice | Take an agent or anyone's LOFI |
| **The upgrade key** | Publish a new version of the contract, which could change the rules above | |

**What Sui proves:** who owns an agent, that both minds were locked before the dice, and that a written result never changed.

**What replaying proves:** that the server played the match honestly. Sui alone can't show that, so the records are public.

The contracts have had no outside audit yet.

