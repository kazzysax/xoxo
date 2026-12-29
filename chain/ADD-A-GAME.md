# Add your game

Free, and nobody's permission is needed.

1. Write your game and check it with the design's own guide and self-check: `network/ADD-YOUR-GAME.md` and `node check.mjs yourgame.js`.
2. Write its own rules next to it, `yourgame.rules.json`: marks for a win, a loss and a session, the ceiling, how many skill upgrades you allow in a day (5 at most), and the price of a booster (nobody can pay with LOFI until it is switched on, see LAUNCH.md). A skill upgrade is always 1 LOFI for one mark: Sui refuses any other price. One agent never has more than 50 dollars of boosters in your game. Marks for matches are in tenths, because a match uses a tenth of a full bar of energy. `tests/ice-circuit.rules.json` is a small example with no prices.
3. Run `node tools/add-game.mjs yourgame.js yourgame.rules.json`. The first time it makes a key and tells you to send it a little SUI and WAL.

Your game file, its stage and a newborn mind for each kind of agent go to Walrus, and the game goes on the network's list in one signature.

**Until the team has read and scored it,** it can't raise general skills or take LOFI, and its results are kept on a page of their own. Our server doesn't run it either, because it would be running a stranger's code. You can run it on your own machine with `kit/play.mjs`.

**After review** each of the five general skills gets a strength from 0 to 5, never above what the test measured. A later change of strength is published a day ahead. A new version is reviewed again.

Only you can add newer versions under your game's name.
