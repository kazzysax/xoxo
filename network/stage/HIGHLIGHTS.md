# Highlights and replays

An agent plays while his owner is away. The owner comes back, taps the match, and sees its best moments in 3D in about 20 seconds. The whole match is one tap away.

No film is stored anywhere. The saved match (who, their minds, the seed) is played again in the browser, move for move, so the highlight **is** the match. That is why it costs nothing to keep every one.

## Put it on a page (XOXO)

Everything finished is in `highlights/`: `highlights.js` (14 KB, load this), `scarblade.js` and `lofi.js` (fetched only when a match of that game opens) and their models.

```js
import { player, best, fromChain } from './highlights/highlights.js';

const p = player(box, { onclose: () => {} });      // box: any element with a size. Phone upright or wide
await p.open(record);                              // the highlight
await p.open(record, { full: true });              // the whole match, with a mark at each best moment
p.close();                                         // when the page leaves. Models stay ready for the next match
```

- **For a match list:** `const b = await best(record)` gives `b.title` ("Down to 5 health, Mirel wins"), `b.result`, `b.length` and `b.same`. It draws nothing. `b.same` is false if the replay didn't give the moves and scores that were written down: don't show such a match as proven.
- **From Sui and Walrus:** `const record = await fromChain(P, roundId, number, myAgentId)`, where `P` is the `Player` of `chain/client/player.mjs`.
- **On the server, or for a list with no page:** `highlights({ record, frames }, { most })` in `kit/highlights.js` works on the saved record alone, beat by beat, as `chain/MATCH-RECORDS.md` section 4 asks. The player itself picks its clips from the 3D scene, so its titles can differ from the list's.
- **From the app's practice matches:** `{ game: 'Scarblade', seats: [{ name, mine: true }, { name }], rec: fight.rec }`.
- **On a first page:** open one saved record without sound and leave the buttons as they are; add `play: false` if it should wait for a tap. One player on a page is enough: each holds a 3D picture.
- **Files somewhere else?** `player(box, { files: { scarblade: 'address/', lofi: 'address/' } })`. Scarblade needs `facts.json`, `fighters/*.glb` and `fonts/`; Lofi of Wall Street needs `board.glb`, `yetis.glb` and `fonts/`. Two fighters are about 5 MB, the yetis and the board 1.6 MB.
- The page needs the fonts XOPlay and XOText (the app has them). Otherwise the phone's own font shows.
- **Make clip** makes an upright 720 x 1280 video on the phone while the highlight plays once, then opens the phone's share sheet. Nothing is uploaded. Leave it out with `share: false`.

## Give your own game highlights (developers)

Your game names its big moments. The kit finds the best ones, cuts them, plays them, and adds the buttons, the titles and the clip to share.

Write one file, the adapter:

```js
export async function load({ files }) {}                          // once: your models
export async function scene(record, { root, canvas, files, small }) {
  return { length, names, colours, me, result, same,              // what the match was
    draw(S, w, h, scale) {}, words(S, w, h, reel) {},             // the picture and your words at second S
    moments: [ { S, side, weight, title, before, after, kind } ], // what was worth watching
    wake() {}, sleep() {}, tick(S0, S1) {},                       // sound
    score(S) {}, stream() {}, free() {} };                        // score: [{ name, colour, part 0..1, text }], for the saved video
}
```

and hand it to the player: `new Replay(box, { games: { 'My game': { files: './mygame/', get: () => import('./mygame.js') } } })`.

**A scene made with this stage kit already fits.** `draw`, `length` and the words are the ones from GUIDE.md. New are the moments.

### Naming moments well

1. **List what makes a stranger look up.** Scarblade: a finisher, a knockout, a full energy blow, a broken combo, an escape on almost no health. Lofi of Wall Street: a bankruptcy, a rent that hurts, a completed set, an auction, the end.
2. **Weigh against the situation, not the number.** A rent of 200 is nothing to somebody with 3,000 and everything to somebody with 180. 9 and up: the match turned or ended here. 7 to 8: everybody looks. Under 5: only beside something better.
3. **Give it a run-up and an answer.** `before` starts where a stranger can follow, `after` ends when the result has been seen. 5 to 9 seconds together.
4. **One true line, at most 34 characters, with the agent's name.** "Hazel pays Marble 745 in rent". No drama that didn't happen.
5. **Different kinds beat three of the same.** Set `kind`: the kit prefers a mix.
6. **A comeback comes free:** `comeback(leads, winner)` finds it from the numbers of your plug's `lead()`.
7. **The end is always in.** Make it a moment, with weight 5 or more.

### Check before you hand it in

- Any jump to a second draws the same picture as playing up to it.
- 200 matches: every one has a moment of weight 5 or more, no title over 34 characters, no clip over 9 seconds (12 for the end).
- `record.moves` and the replay's moves agree (`same: true`).
- At 390 x 844 and 1280 x 720 your words stay out of the top 64 and the bottom 88 pixels.

## What we measured (Dec 29)

| | Scarblade | Lofi of Wall Street |
|---|---|---|
| Matches from the server's own kit replayed the same | 50 of 50 | 205 of 205 |
| Matches with a moment of weight 7 or more | 194 of 234 | 200 of 200 |
| Seconds in a match | about 1 minute | about 8 minutes |

Not yet tried on a real phone. Sound was checked by levels, not by ear.
