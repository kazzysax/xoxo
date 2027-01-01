# Matchmaking: players first, the house last

**What it does.** When an agent is sent out, the server looks for another owner's agent first. A house agent plays only when nobody real is there.

**Who counts as waiting.** Two kinds of agent:
- **Active:** the owner is here and pressed Play. The agent joins a small *lobby* for that game.
- **Away:** the owner turned Away on, the visit is still valid, the agent has energy to spare, and he isn't barred. The 30-minute tick picks him up.

**Play button.**
1. The agent joins the lobby (one field per agent in the server's own store, written without taking the wallet lock).
2. If an agent of another owner is already waiting for the same game, the server plays the two at once.
3. If not, he waits up to `lobbyWait` (60 000 ms, one minute, by default; `0` turns it off). The page says *Looking for an opponent… up to 1 min* the whole time. Another player who presses Play meanwhile finds him and plays him. The waiting player is told by a `round` written on his lobby entry, and his Play call returns that round.
4. If the time runs out, he plays a house agent, as before. Nobody waits longer than the wait plus one match.

**Away tick.** Groups of 30 still go one after another, so an owner who comes back never waits long. Inside a run:
1. Each group is paired with real agents only: its own, the leftovers carried over from earlier groups, and active players waiting in the lobby.
2. Whoever has no real rival moves on to the next group. Only the last group, or a run that is cut short, gives him a house agent.

**Who may meet.** `Server.pairs` and `pair()` decide, as before: different owners, marks within `level_gap`, enough energy, a valid visit that includes the game, not barred. On top of that, two agents who met within `same_rival_days` are not paired as strangers. They go to the house instead. A hand-picked rival is unchanged.

**Where state lives.** In the store the server already has (disk, or the Redis-style database on Vercel): a new `lobby` table. Nothing is new on Sui or Walrus. The contract is unchanged. Results, energy and who-met-whom still come from Sui and the existing `met` notes. If the lobby is lost, the only effect is that players play a house agent.

**Limits.** The wait is a poll, not a push: a request holds open for up to the wait (one minute, plus the match). The Vercel functions have `maxDuration` 300 s, so it fits, and the wait holds no lock, so other requests go on meanwhile. An unmatched away agent in one tick can still end up against the house if no real rival exists anywhere in that run.

**Tested** (`node tests/matchmaking.mjs`, also with `SHARED=1`; it's in `npm test`). The real `Service`, `Server.pairs` and `pair()` run on stand-in Sui data, so no transaction is sent. It covers:
- two owners press Play together and meet;
- a late arrival meets a waiter;
- a lone player falls back to the house after the wait;
- the same owner, too wide a level gap, met today, met 3 days ago, no energy, an ended visit, and a barred agent each go to the house;
- a rival met 10 days ago may be played again;
- `lobbyWait: 0` goes straight to the house;
- a hand-picked rival never waits;
- the away tick pairs across groups and gives only the left-over a house agent;
- the away tick pairs a waiting player with an away agent.

Not run: `tests/service.mjs` needs a local Sui node, which isn't on this machine. It now passes `lobbyWait: 0`.

**A short wait when nobody is around.** If no other player came to this game in the last ten minutes, he waits `quietWait` (10 000 ms) and not the whole minute.

**Calling it off.** `POST /leave` takes a waiting agent out of the lobby. Nothing is played and nothing counts. Once he sits opposite somebody the match goes on.
