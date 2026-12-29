# From your game's results to a 3D scene worth watching

You already have an engine that decides a match beat by beat. This kit turns that list of beats into a live 3D scene: the same one for every viewer, on a phone, with no server. Scarblade's duels are drawn this way. Start by copying `template/`; it is one small file with the first seven steps in it.

**The one rule.** The scene shows what the engine decided and never decides anything itself. Everything on the screen is worked out from one number, `S`, the seconds since the match began. Ask for second 31.4 and you get second 31.4, whatever was drawn before. This gives you live viewing, late arrivals, replays, films and testing for free.

## What is in the kit

| File | What it does |
|---|---|
| `timeline.js` | `Curve` (smooth, but exact on every beat), `Warp` (slow motion), `Slots` (who is live now, from the clock alone), `trueNow` (corrects a phone with the wrong time) |
| `look.js` | The drawn look: `light`, `Builder` (places and things out of simple shapes), ink lines, flat shadows, `sky`, `flecks`, `glow` |
| `model.js` | A rigged `.glb` in the same look: `Model.load`, `pose`, `turn` |
| `camera.js` | `Director` (planned shots, push and shake on a hit), `fit` (keeps everybody in the picture on any screen) |
| `effects.js` | `Trail`, `Mark`, `Puffs`, `Sparks`, `Flash`, `SpeedLines`, `chance` |
| `hud.js`, `hud.css` | Names, bars, clock, big calls, the agent's own thoughts |
| `sound.js` | Sounds made on the spot, no files |
| `stage.js` | The canvas, joining at the right moment, a softer picture on a slow phone |
| `tools/` | `check.mjs` (automatic check), `sheet.mjs` (a contact sheet), `peek.mjs` (single pictures), `film.mjs` (a video) |

## Seven steps

1. **Write down every beat.** Run your game once and save, for each beat, where everybody is, what they chose, and why. Take the reasons from the agent's own mind: the sense that weighed most in his choice. Copy the state at each beat, or every beat will point at the last one.
2. **Stage it in grey first.** Put a box where each actor is and play the whole match. Settle the size of a step, the length of a beat and the distances now. A beat of 0.35 to 0.9 seconds reads well. Aim for 40 to 75 seconds in all.
3. **Choose the light, then the place.** Set `light` before you build anything: one low sun, a coloured shade (never grey), and mist in the colour of the sky. Keep the ground pale and calm, and the actors dark or strong in colour. Build close things in detail and far things as shapes.
4. **Make the actors.** Give each one a colour of his own and use it everywhere: on him, his trail, his bar, his name. Feet and wheels must not slide: turn a wheel by the distance covered, and plant a foot until the next step.
5. **Plan the camera from the finished match.** You know what will happen, so be there first. Open wide, show each face, then change the shot every 2 to 5 seconds. Always leave room in `pad` for your words and panels. Give the one moment that decides the match its own low, close shot.
6. **Give the hits weight.** On a hit, in this order: the thing stops, a flash for a quarter of a second, the picture pushes in, the ground shakes, dust. Slow motion for one or two moments in a match, not more.
7. **Say why.** One thought at a time, on screen for at least 2.5 seconds. Show the thing your game is really about as a picture. In Scarblade that is one line from the fighter's own mind: "He is wide open, so I strike." In Lofi of Wall Street it is what each yeti weighs before he buys.

8. **Name your big moments.** List what a stranger would look up for, with a weight and one true line each. The kit then makes a highlight of every match by itself: see [HIGHLIGHTS.md](HIGHLIGHTS.md).

Then run `node tools/check.mjs your-page.html`, make a contact sheet, and look at every picture in it.

## Mistakes we made, so you don't have to

| What we saw | Why | What to do |
|---|---|---|
| Two viewers saw different fights | Something used the last frame, or `Math.random()` | Work it out from `S`; scatter things with `chance()` |
| A health bar showed a value the engine never had | A smooth curve overshot | Use `Curve`, which can't |
| The fight looked weightless | Blows passed through and nobody stopped | Stop at the point of contact, then push the picture in |
| Heavy blows landed at the wrong height | The move was made for a rival of another size | Aim each blow at the rival's body, not at a fixed height |
| The same three moves again and again | One picture for each kind of move | Several versions of each, picked by a second seed, so the results don't change |
| A winner stood half behind a panel | The camera didn't know about the words | `pad` in `fit`, and a side shift on tall phones |
| A road sign filled the picture | A planned camera stood behind it | The check finds these; raise the camera or move the sign |
| A line down the middle of the sky | An angle jumps from +180 to -180 degrees | Blend two views, as `sky` does |
| Text over the fighter on a phone held sideways | Built for one shape of screen | Test 390 by 780, 780 by 390 and 1280 by 720 |
| A practice counter stood at zero while blows landed | The words were written by hand, not read from the results | Take every number on the screen from the engine |
| Film frames came out late and jerky | We recorded a live page | Ask for one second at a time with `still()` |

## Limits for a phone

- At most **450,000 triangles** and **160 draw calls** in any picture, ink lines and shadows included. An ink line draws the thing again, and so does a shadow. Turn both off for far things.
- An actor: up to **20,000 triangles**, one texture of 1024, and a file under **3 MB**. At most four loaded at once; let the oldest go.
- The first picture within **8 MB** of downloads.
- `Stage` lowers the sharpness by itself when a phone is slow. Don't add blur, reflections or real shadow maps; the look doesn't need them.
- Sound starts only after a tap. The page must make sense without it.
- Words at least **12 px** on a phone, and nothing important in the lowest 5% of the screen.

## How we review a scene

**The machine checks** (`check.mjs`, all must say yes): a late visitor sees the same picture; the numbers on the screen are the engine's, on every beat; everybody who matters is in the picture and not hidden, on a wide screen and an upright phone; triangles and draw calls are inside the limits.

**A person checks**, by watching two matches to the end without sound, then one with it. Each line gets 0, 1 or 2. A scene needs 16 of 20 and no 0.

1. After ten seconds I can say who is who and what they are trying to do.
2. I can tell who is ahead without reading a number.
3. I can see why the winner won.
4. A better agent looks better, not only luckier.
5. Hits, turns and landings have weight.
6. Nothing slides, sinks or passes through something else in a way that I notice.
7. The camera is in the right place before things happen, and I never lose anybody.
8. Two matches in a row look different.
9. The place, the actors and the words look like one drawing.
10. It holds up on my own phone, upright and sideways.

Only your own characters, vehicles, signs and names. No real brands, no famous characters, no pictures or sounds that you don't have the right to use.

## The contract between your scene and the page

`makeScene(match, root)` returns an object with `length`, `world`, `camera`, `draw(S, w, h)` and, if you want them, `hud(S, w, h)`, `sounds`, `hum`. For the check it also needs `beats`, `proof(t)` (what is on the screen at beat t beside what the engine said, and how far off it may be) and `mustSee(S)` (the points that must be in the picture).
