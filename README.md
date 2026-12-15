# Twin Lanterns Deluxe — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bento14/twin-lanterns-spot-the-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bento14/twin-lanterns-spot-the-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun "best spot the difference game" competition](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
(bounty page: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Two near-identical, code-painted pictures sit side by side — **Original** vs
**The Twin** — and every difference you click gets a numbered red ring on
both panels while the FOUND / REMAIN counters tick down. Deluxe expands the
hunt to **six twin worlds and 72 differences**, with difficulty that climbs
from Warm-up to the Grand Finale.

## Scenes

| Scene | Level | Differences | Watch out for |
|---|---|---|---|
| ⚓ Harbor Dawn | Warm-up | 10 | an orange sun, a teal sail, a runaway gull |
| 🏮 Night Market | Tricky | 11 | a crescent moon, a purple fan, a missing balloon |
| 🏔️ Alpine Cabin | Sneaky | 12 | a baubled pine, a flipped signpost, a lost butterfly |
| 🐠 Coral Reef | Expert | 12 | purple clownfish stripes, an opened treasure chest |
| 🐪 Desert Oasis | Master | 13 | a shrinking palm, a blue pyramid cap, a blooming cactus |
| 📚 Grand Library | Grand Finale | 14 | a rolled ladder, moved clock hands, a snuffed candle |

## How to play

- Click either picture where the twins differ. A wrong click costs **−5 seconds**
  and flashes a red ✗.
- Fast finds build a **combo multiplier** (up to ×5); the clock, time bar and
  last-10-seconds ticks keep the pressure on.
- **Hint** (`H`, −50) makes a golden ring pulse around one hiding difference.
- The **magnifier lens** follows your mouse with a real zoomed crop of the
  picture; the mouse wheel zooms it from 1.3× to 3.2×.
- Keys `1`–`6` switch scenes, `P` pauses, `R` restarts, `M` mutes.
- Keyboard-only play: `Tab` switches panel, arrow keys move the magnifier,
  `Enter` marks the spot.
- Finish a scene for a star rating and a time bonus; run out of time and the
  still-hidden differences are revealed with blue dashed rings.
- A campaign counter tracks your progress across all 72 differences.

The first scene opens mid-hunt with four differences already circled, so the
board is alive from the first second.

## Run it

Static files, no build step, no network:

```sh
node serve.ts        # then open http://localhost:8080
```

or serve `game/` with any static HTTP server. Add `?demo=reef&found=6&hint=1`
to the URL to jump into a mid-game moment of any scene.

## Layout

- `game/index.html` + `game/style.css` — page, HUD, panels, win overlay
- `game/src/paint-kit.js` — shared drawing primitives and the seeded RNG that
  keeps both panels identical except for the deliberate differences
- `game/src/paint-harbor.js`, `paint-market.js`, `paint-alpine.js`,
  `paint-reef.js`, `paint-oasis.js`, `paint-library.js` — one code-painted
  scene per file, original + twin variants
- `game/src/scenes.js` — scene catalogue and every difference's position
- `game/src/main.js` — state machine, input actions, timer/score/combo,
  markers, hint ring, magnifier lens
- `game/src/sound.js` — WebAudio synth sound effects (no audio files)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via the kit's `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the game, mid-hunt

MIT licensed. All art is drawn in code; all sounds are synthesized.
