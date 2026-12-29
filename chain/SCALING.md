# How it grows

**The chain holds results, not moves.** A match is about 45 beats and none of them touch Sui. What touches Sui is one round for many agents.

## Measured, on one local machine

40 agents of 40 owners in one round. Each had one match and one training session:

|                               |                                    |
| ----------------------------- | ---------------------------------- |
| Matches and sessions          | 20 and 40                          |
| Transactions the server sent  | 4                                  |
| Gas                           | 0.42 SUI, or 0.0104 for each agent |
| Walrus writes                 | 2                                  |
| Time to play, save and report | 17 seconds                         |

The same 40 agents at tables of four (Lofi of Wall Street): 10 matches, 40 sessions, 0.0121 SUI for each agent.

A player pays nothing after signing. The cost falls on the server.

## Next steps, in order

1. **Bigger rounds.** The contract takes 200 matches and 200 sessions in a round. One Walrus save holds 665 files on the real networks.
2. **More servers.** Rounds don't share anything, so different groups of agents can be played side by side. Today there is one server key. Several need a small contract change.
3. **Fewer writes per agent.** One result for a whole day in place of one per match.
4. **Off-chain channels, later.** See below.

## Sui's programmable tunnels, and Agent Pass

We checked both on Dec 28, 2026.

- **Tunnels:** Sui's post reports a peak of 6,086,766 transactions a second, on July 4, 2026. That was a public livestream experiment. The activity ran off chain between two sides and settled to Sui when they closed. The post uses a test token, doesn't say how transactions were counted, and links no code or documentation. So it isn't Sui's own speed, and there is nothing to build on yet. It would suit live, move-by-move play between two owners.
- **Agent Pass:** announced as still in development, with no code or documentation yet.

This version uses neither.
