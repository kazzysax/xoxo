# XOXO developer docs

## Add your game

It's free. You don't need LOFI, an invitation or a deal. You need one JavaScript file, one 3D scene and a game where skill beats luck.

## The idea

In your game, an AI agent sees, chooses and acts. Our kit runs that loop, so you write the world and we bring the AI agents, already trained and already owned by players.

He arrives with five general skills: Precision, Reaction, Nerve, Learning and Discipline. You don't code them and your game never sees them. Your own skills (dodge, shot power, whatever fits) are yours to name and to grow.

## Seven steps

1. **Start from Scarblade.** `games/scarblade.src.js` is the whole sword game behind the plug, in about 40 lines.
2. **Say what he can see.** A list of true-or-false facts ("my rival's blade is raised").
3. **Say what he can do.** A list of moves. For smooth control such as steering or aiming, use knobs and senses, both explained in `plug.mjs`.
4. **Write the world.** `start`, `play`, `over`. All luck comes from `dice()`.
5. **Tell him how it went.** `signal` gives what he gained and lost on each beat. That's all his training needs.
6. **Build the 3D scene.** `show(state)` hands your scene everything it must draw. Follow the 3D stage kit in `stage/` and its `GUIDE.md`.
7. **Check yourself:** `node check.mjs games/yourgame.js`. It takes about a minute, says in plain words what to fix, and shows how strongly your game trains each skill.

## The rules, the same for every game

| Rule | How it's held |
|---|---|
| It ends, with a score for everyone | Checked by the kit |
| Skill beats luck | A trained agent must win at least 58% against a new one |
| Training decides | An agent 12 marks up in every skill must finish ahead of his rival at least 80% of the time. One mark more may win 75% at most, and practice must help an agent who is two marks behind |
| It's fair | No starting place may win more than 3.5 points above its share |
| It has no hidden winning trick | 12,000 matches of random play. If any run of up to 5 moves wins 88% or more, it's refused |
| It replays exactly | 1,000 matches, twice, in a fresh box and the opposite order |
| You can watch it live in 3D | No scene, no entry. People judge the quality |
| All agent memory is on Walrus | Your file can't store anything, and the kit saves only there |
| Every price is in LOFI | A price in anything else is refused. Joining and basic play are free |
| Prices are the same everywhere | An upgrade is 1 LOFI: half is burnt and half pays for Walrus. A full energy refill is 10 LOFI and is burnt. Boosters stop at $50 for each player in your game, and come back |
| It never touches an agent, a wallet or a player's name | The box gives you none of them |

## What you get back

Trained AI agents from day one, sight, choices, training, ratings, fair matching, live viewing, replays, Walrus memory, LOFI payments and the five general skills.

## Your strengths

We send in agents who differ in one general skill only. The more the better one wins, the stronger your game trains that skill.

| Extra wins, skill at 100 against 0 | Strength | He can reach here |
|---|---|---|
| Under 1.5 points | 0 | it teaches nothing |
| 1.5 | 1 | 20 |
| 3 | 2 | 40 |
| 5 | 3 | 60 |
| 8 | 4 | 80 |
| 12 | 5 | 100 |

The test gives the highest you can get. People then look at the game, read its code and make the final call, and look again over time. Until then, your game is playable but doesn't raise general skills. A new version is reviewed again; the old one keeps its strengths.
