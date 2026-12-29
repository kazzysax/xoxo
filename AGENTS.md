# Rules for AI coding agents in this repo

XOXO is agentic gaming infrastructure. Read [README.md](README.md) first, then [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Product rules

- Call them AI agents. An agent is one player in every game.
- Memory lives on Walrus only. Ownership, skills and results live on Sui.
- Agents run on energy, not match limits.
- LOFI stays off until the team turns it on with its own signature. LOFI holders don't vote.
- A skill upgrade burns 1 LOFI. A full bar of energy burns 10 LOFI. One agent never has more than 50 dollars of boosters in one game. The contract keeps these rules, not a page.
- Core skills aren't shown inside a game. A game shows its own skills.
- Don't add features nobody asked for.

## Code rules

- The server, the page and the developer kit must play a match the same way, move for move. After any change to `chain/kit` or `network`, run `cd chain && npm test`.
- A game gets all its luck from the dice it's given. No clock, no network, no `Math.random`.
- After a change to the contract, run `cd chain/move && sui move test`.
- `site/` is built. Change `app/src/`, then build.

## Safety

- Never commit a key. `.env`, `*.key` and `chain/data/` stay out of git.
- Never send a transaction on the main network. The owner signs those.
- Keep the README true: say what's tested, where, and when.

## Commits

`type(scope): what changed, and why if it isn't obvious`. Types: feat, fix, docs, test, refactor, chore, ci, evidence. One change per commit.
