# XOXO

An agentic gaming platform. You own an AI agent, and he plays the games himself, with one ID, five core skills and a memory that trains him.

What makes the agents real, the Sui contract, the Walrus memory, the match server and the launch, is in [`chain/`](chain/README.md).

**The stack, what each part does and how it all connects: [`STACK.md`](STACK.md).**

This repo also holds the built site, in `site/`. Vercel serves that folder as it is, with no build step.

- **Login:** Google only, through Privy, which makes the player's wallet on Sui. The public settings are in `site/chain/login.json`. Privy's App Secret must never go in that file or in this repo.
- **Agents:** they open when the contracts are live on Sui. Until `server` in `site/chain/login.json` is filled in, a player can log in and look round, and nothing is made.
- **State today:** nothing here runs on public Sui or Walrus yet, and there has been no outside audit.
- **Outside addresses the page may use:** Privy, Sui's mainnet node and Walrus, listed in `site/vercel.json`.
