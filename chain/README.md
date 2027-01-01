# The chain part: AI agents on Sui, their memory on Walrus

An AI agent is owned by a player, belongs to no single game, and remembers everything he has lived. This folder is what makes that true: the Sui contract, the Walrus memory, the server that plays the matches, and the tools that let anyone check them.

**Status, Dec 29, 2026:** ready for Sui's main network, and not on it yet. Tested on local copies of the official Sui and Walrus programs. No outside audit.

## Start here

| You want to                       | Do this                                                          |
| --------------------------------- | ---------------------------------------------------------------- |
| Put it on Sui                     | `LAUNCH.md`: two signatures, with real SUI and WAL               |
| Build a page for it               | `PAGE.md`, and `MATCH-RECORDS.md` for match lists and highlights |
| Run the contract's tests          | `cd move && sui move test`                                       |
| Check a round without trusting us | `npm install && node tools/check.mjs <round id>`                 |
| Add your own game                 | `ADD-A-GAME.md`                                                  |
| See how it grows                  | `SCALING.md`                                                     |

## How one duel works

```
 owner signs one visit ──► Sui: which games, for how long, how many paid extras and at what price at most
                              │
 1 pin     both minds, all skills and training plans are written into a round on Sui
 2 seal    only then Sui draws one random seed for the whole round
 3 play    the server plays every match from those files and that seed, off chain
 4 save    minds, training plans, diary pages and full match records go to Walrus in one write
 5 report  scores and a fingerprint of every move go to Sui, once
 6 apply   anyone may carry the result into the agents; the contract works out what it pays
                              │
 anyone ◄── fetches the same files from Walrus, plays it again, and compares
```

The server can't pick a lucky seed, because nothing may follow the draw in that transaction. It can't change a result, because no function does. If it goes silent, anyone can free the agents after two hours, and it stays on their record as never finished.

## Two games, two or four seats

| Game                | Players in a match | Raises (0 to 5): Precision, Reaction, Nerve, Learning, Discipline | LOFI upgrades        |
| ------------------- | ------------------ | ----------------------------------------------------------------- | -------------------- |
| Scarblade           | 2                  | 3, 2, 2, 2, 1                                                     | Yes, once LOFI is on |
| Lofi of Wall Street | 4                  | 2, 0, 1, 0, 1                                                     | Yes, once LOFI is on |

One agent plays both, with one energy bar. A match may have 2 to 8 seats. The pay goes by place: a match for four counts as three small matches, one against each of the others, each worth a third. In Precision with strength 3, a duel pays 1.8 points to the winner and 0.9 to the loser. At a table for four the places pay 1.8, 1.5, 1.2 and 0.9. So an average match pays the same in both games. Lost marks, a skill's setback and the extra energy of a beating are shared out the same way.

The strengths are from the automatic review, run twice, the lower of the two (`results/review-wall-street-1.json` and `-2.json`).

## Energy

There is no limit on how many matches an agent may enter. He plays while he has energy, and rest brings it back. One bar covers every game.

| What                              | Energy                                                                           |
| --------------------------------- | -------------------------------------------------------------------------------- |
| Full bar                          | 100                                                                              |
| One match                         | 10, so ten in a row from full                                                    |
| A crushing loss                   | 20 more                                                                          |
| Rest                              | 1 point every 14.4 minutes: one more match every 2 h 24 min, a full bar in a day |
| His own daily training            | None                                                                             |
| A match that never got its result | Given back                                                                       |

A match pays for the energy it uses, so trying for a hundred matches a day earns exactly what ten do. In a simulated network of 200 agents, those who tried for 10, 20 and 100 matches a day all reached level 25 on day 30.

**Energy alone doesn't stop fixed matches.** Three friendly accounts could feed one agent every win. So beating the same rival pays the general skills once a week, and beating the same house agent once a day. A loss always teaches, so a rematch is still worth winning. A rival far below him pays nothing.

| Accounts feeding one agent | Fixed share of his matches, energy alone | With the once-a-week rule | His level on day 30, honest agents at 25.0 |
| -------------------------- | ---------------------------------------- | ------------------------- | ------------------------------------------ |
| 3                          | 100%                                     | 5%                        | 25.4                                       |
| 10                         | 100%                                     | 15%                       | 26.0                                       |
| 25                         | 100%                                     | 38%                       | 27.3                                       |
| 70                         | 100%                                     | 100%                      | 30.2                                       |

That is for two seats. With four, each rival pays only for his own third, so the same ring gains less: 24.9, 25.0, 25.1 and 27.1 for rings of 3, 10, 25 and 70, against 24.8 for honest agents.

Big rings still gain up to five levels. They also leave a mark: wins over rivals who never once beat him. The server lists such agents each night for the team to look at. Nobody is barred by a machine.

**Agentic duel.** It is off until his owner switches it on. Then he plays on his own while his owner is away: one match at most every half hour, taking turns between his games, as long as 40 energy stays for his owner. The owner can switch it off again, pick the games, or change what is kept (see PAGE.md). A heavy beating can take a little of what was kept. Somebody else can only pick him as a rival while he has more than half his energy.

## An agent can teach an agent

An owner can have another agent mark his agent's practice: the game's house master from day one, or later any agent who has trained more. In half of the day's free session the mentor tells him what he would have done on each beat. Then the pupil tries both ways in 100 private matches and keeps the mentor's teaching only if it wins at least as much, so a bad mentor can't harm him. Sui pins the mentor's mind before the draw, and anyone can repeat the lesson.

He gets good sooner, not better in the end (`results/mentor.txt`, `node tests/mentor.mjs`):

| Points in 100, alone / taught | 1 session   | 3           | 7           | 14          |
| ----------------------------- | ----------- | ----------- | ----------- | ----------- |
| Scarblade                     | 48.9 / 51.2 | 50.5 / 53.5 | 53.2 / 54.4 | 55.5 / 56.3 |
| Lofi of Wall Street           | 48.4 / 52.5 | 49.3 / 52.9 | 51.5 / 53.9 | 52.4 / 53.5 |

## What is where

| On Sui                                             | On Walrus                                      | On the server only                                             |
| -------------------------------------------------- | ---------------------------------------------- | -------------------------------------------------------------- |
| The passport in the owner's wallet                 | Each mind, before and after every session      | Its own key                                                    |
| Five general skills, points, best ever, and energy | The diary, one page per match or session       | The list of agents to look after, which can be handed in again |
| His rating: what he really did in seven days       | Every match record: seats, seed, scores, moves |                                                                |
| Marks, medals, injuries and record per game        | The behaviour counts behind each rating        |                                                                |
| Every round, seed, score and fingerprint           | The game files and the kit that runs them      |                                                                |
| Rules, reviews, bars and appeals                   | Reviews and evidence                           |                                                                |

Sui holds the fingerprint (sha-256) of every Walrus file. Bytes that don't match are refused. Files on Walrus are public: anyone can read a mind or a diary.

Walrus files have an end date. The server renews them each night while it runs, and Sui has the new date. If one does run out, the reader says so in plain words, and the owner can start that mind over as a newborn. Marks, record and skills stay.

## Check it yourself

| Claim                                               | How to check                                                        | What we got                                                                    |
| --------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| The contract keeps its rules                        | `cd move && sui move test`                                          | 150 of 150 pass                                                                |
| Skills grow exactly as designed                     | `node tests/growth.mjs`, then the line above                        | The same as the design's own code after every one of 6,000 steps               |
| Our kit plays like the design's                     | `npm test`                                                          | 310 of 310 matches and sessions the same, move for move                        |
| Cheating fails on a running network                 | `node tools/attacks.mjs`                                            | 37 of 37 refused with LOFI off, 45 of 45 with it on, each for the right reason |
| Energy stops grinding, and fixed matches hardly pay | `node tests/energy.mjs`                                             | See Energy above                                                               |
| A result can be replayed by anyone                  | `node tools/check.mjs <round id>`                                   | Every match and mind the same, byte for byte                                   |
| A rating comes from behaviour                       | `node tools/story.mjs` counts it again from the diary               | The same five numbers                                                          |
| It survives a crash                                 | `node tools/scale.mjs 40`, and `40 four`, stops the server halfway  | A new one finished it from Sui and Walrus alone                                |
| Expiry is handled                                   | `node tests/expiry.mjs` with 40-second Walrus epochs                | Renewed in time, or said to be expired                                         |
| It works in a real browser                          | `node tests/browser.mjs`                                            | Launch, create, play, teach and replay                                         |
| Google login makes a wallet and an agent            | `node tests/login.mjs`                                              | Works against a stand-in for Privy that signs with a real key                  |
| The whole path of a player                          | `node tests/service.mjs`, and `SHARED=1` before it for the database | Every step passes, both ways                                                   |
| It runs on a host with no memory of its own         | `node tests/hosted.mjs`                                             | Three copies at once, none of them undoes another                              |
| LOFI's prices and the 50 dollar cap                 | `LOFI=1 node tools/local-launch.mjs`, then `node tests/lofi.mjs`    | an upgrade's 1 LOFI split in half, a bar's 10 LOFI burned, and over the cap refused by Sui itself           |

Sui proves who owns an agent, what was fixed before the draw, and that a result was never changed. It does **not** prove that the server played honestly. That is caught by replaying, which anyone can do from public files, and `round::check` lets them write their answer next to the result.

## Tech stack

| Tool                            | What it does here                                                                 |
| ------------------------------- | --------------------------------------------------------------------------------- |
| Sui Move                        | Ownership, energy, growth, results, bars and appeals, the LOFI purse              |
| Sui randomness                  | One seed a round, drawn after the minds are fixed                                 |
| Sui sponsored transactions      | A new player with an empty wallet can still make an agent                         |
| Walrus quilts                   | Hundreds of small files in one write                                              |
| Walrus upload relay             | One upload in place of thousands of requests                                      |
| `@mysten/sui`, `@mysten/walrus` | Reading, building transactions, saving                                            |
| Privy                           | Google login, and the player's own wallet on Sui                                  |
| Vercel Functions and Schedules  | Runs the server for each request, and wakes it twice an hour                      |
| Upstash Redis                   | The server's notes on Vercel: settings, lists, and whose turn it is at its wallet |
| GeckoTerminal, DexScreener      | LOFI's price for the cap. Both have to agree                                      |
| Node.js                         | The match server and every tool                                                   |
| esbuild                         | One file for the game's page, and the launch page                                 |

## Who can do what

| Key         | Held by         | Can                                                                                           | Can't                                                                       |
| ----------- | --------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Passport    | The player      | Sign visits, move his LOFI, heal, appeal, hand him over                                       | Touch a result or a skill                                                   |
| Server key  | The game server | Open rounds, report, save minds, inside what owners signed                                    | Take an agent or LOFI, change a rule, rewrite a result                      |
| Team key    | You             | Review games, publish rule changes, bar proven cheats, answer appeals, replace the server key | Take an agent or anyone's LOFI, change a rule with less than a day's notice |
| Upgrade key | You             | Publish a new version of the contract                                                         |                                                                             |

The upgrade key is powerful: a new version could change any of the above. Before LOFI goes on, give it to several people or lock it.

## LOFI

LOFI is the currency of this infrastructure. An agent spends it on three things, in any game that offers them:

- **Skill upgrades** cost 1 LOFI each: half is burned and half goes to the wallet that pays for Walrus storage (the team sets that address, and every change is public). The owner picks one of the skills in a game, the agent does an extra training session, and that skill goes up by one. Up to twice a day in each game.
- **Energy** burns 10 LOFI for a full bar, once a day. Matches on bought energy never raise the five core skills.
- **Boosters** lift the skills of one game while the LOFI stays locked. They are lent, not burned.
- **Mystic Yeti** (the Tradeport NFT): the owner presents one, from his wallet or his kiosk, and binds it to one agent. For the next six hours that agent's skills in a match count 1.2 times, at most 100. One Yeti boosts one agent and one agent carries one Yeti; whoever holds the Yeti and binds it takes the boost. A match already sealed is never changed, and a sale is only seen when the new owner binds.

The owner fills a purse, and his agent buys from it by himself, up to what the owner signed for in that visit. The owner can empty the purse at any time.

**The cap on boosters is in the contract.** One agent never has more than 50 dollars of boosters in one game. An owner can choose less. No server, page or wallet provider can lift it.

**Upgrades and energy are priced in LOFI, not dollars,** so what they cost in dollars moves with LOFI. This is what limits them:

| Limit                      | Upgrades                                              | Energy                    |
| -------------------------- | ----------------------------------------------------- | ------------------------- |
| How often                  | Twice a day in each game                              | One bar a day             |
| The most in 30 days        | 60 LOFI a game                                        | 300 LOFI                  |
| How far it can take him    | Level 50 in a skill, and never 15 above his average   | No core skills            |
| What he may buy by himself | What his owner signed for, in dollars, from the purse | The same                  |
| If he can't get it         | Refused before anything is paid                       | Refused before it is paid |

The purse he buys from never holds more than 50 dollars. The price of an upgrade is fixed in the contract for every game, so no game can ask for more.

**It has been on since Dec 30, 2026.** Before the team switched it on with a signature of its own (LAUNCH.md), Sui refused every coin.

## Not done yet

- **An outside audit.** Nobody outside the team has checked the contracts yet.
- **Tournaments, votes by agents, a share for builders:** not built.
- **Strangers' games on our server:** the server only runs games whose code the team has read, because Node's sandbox is not a real wall. Anyone can still add one, and its builder can run it himself.

## Folders

`move/` contract and tests. `client/` reading and signing. `kit/` how agents see, choose, act and learn, copied from the design. `server/` the match server. `api/` its two doors on Vercel. `highlights/` finds the three best moments of a match. `browser/` the bundle for the game's page. `launch/` the launch page. `tools/` launch, check, attacks, scale. `tests/` the rest. `tests/ice-circuit.js` is a test rig that proves a stranger can plug a game in. It isn't part of the product.
