# Match records: what a page gets to list, replay and highlight a match

Version 2, Dec 29, 2026. One format for both games and any number of seats. Seats count from 0, beats from 0.

## 1. The list, after login

`GET /matches?agent=<id>&limit=20&before=<at>&game=<id>&away=1` (all but `agent` optional), newest first:

```json
{
  "matches": [
    {
      "round": "0x…",
      "number": 0,
      "at": 1798527600000,
      "game": "scarblade",
      "gameId": "0x…",
      "away": true,
      "new": true,
      "seat": 0,
      "place": 1,
      "of": 2,
      "result": "won",
      "scores": [62, 14],
      "seats": [
        { "agent": "0x…", "name": "Kaze", "kind": 0, "house": false },
        { "agent": "0x…", "name": "House Ronin", "kind": 1, "house": true }
      ],
      "beats": 41,
      "words": "He beat House Ronin, 62 to 14.",
      "moments": [{ "kind": "turn", "from": 21, "to": 24, "beat": 23, "seat": 0, "score": 88, "words": "…" }]
    }
  ],
  "next": 1798520000000,
  "unseen": 4
}
```

- `away`: he played it on his own, while his owner was gone. `new`: the owner hasn't opened the list since.
- `result`: `won`, `lost` or `drew`. `place` and `of` say more in a game for four.
- Matches of the same moment are never split over two pages, so a page can hold a few more than `limit` (50 at most).
- `game`: the id (`scarblade`) or the address on Sui, both work.
- `reading: true`: the server lost its list and is still reading it back from Sui and Walrus. Ask again in a moment. After that, old matches come back with `away` false and `new` false, and their `moments` are found without `frames`.
- `next`: pass it as `before` for the next page, or null at the end.
- `POST /seen` (through `player.seen(agent)`) clears `new`.

## 2. The replay

`player.watch(round, number, beat)` plays it again in the browser from Sui and Walrus and calls `beat(state, moves)` once a beat. `player.film(round, number)` does the same and returns everything at once, ready for a scene and for the highlight finder:

```js
{
  (game, // the game's id, "scarblade" or "lofi-of-wall-street"
    record, // section 3
    same, // true if this replay equals the result on Sui
    frames); // frames[b] = the game's own show(state) after beat b, a copy
}
```

## 3. The record on Walrus

Everything version 1 had (`round, number, game, code, kit, day, seed, seats, lessons, scores, winner, beats, counts, blame, moves, log`), and:

| Field               | What it is                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| `v`                 | 2                                                                                                 |
| `at`                | when the seed was drawn, in milliseconds                                                          |
| `places`            | for each seat, 1 is first. Equal scores share a place                                             |
| `seats[i].house`    | a house agent                                                                                     |
| `story.move[i][b]`  | the move seat i made on beat b, by number in the game's list, or -1 when he had nothing to choose |
| `story.lead[i][b]`  | how far ahead he was after beat b, -100 to 100, from the game's own `lead`                        |
| `story.value[i][b]` | what that beat was worth to him: 4 × (gained − lost) + edge, from the game's own `signal`         |

Diary pages: `at` is now the time in milliseconds, and the match's number in its round moved to `item`.

`away` is not in the record, because it is the owner's business and records are public.

## 4. The highlight finder

One plain JavaScript file, owned by the stage kit: `network/stage/kit/highlights.js`.

```js
export function highlights({ game, record, frames }, { most = 3 } = {}) // -> moments, best first
// moment = { kind, from, to, beat, seat, score, words }
```

- `from`, `to`: first and last beat to show. `beat`: the one that matters. `seat`: whose moment it is. `score`: 0 to 100. `words`: one plain sentence. `kind`: a short word of the finder's choice.
- The same input must always give the same output: no clock, no `Math.random()`, no DOM, no imports outside the kit. It runs in Node on the server and in the browser.
- It should still work without `frames`, from `record.story` alone. The server then fills `moments` in the list. Until the file is there, `highlights/fallback.mjs` stands in: the beat that decided the match (`decided`) and the biggest swing (`swing`), from `record.story` alone. To put the real one in, copy it to `highlights/highlights.js`, restart the server and run `npm run bundle`.
