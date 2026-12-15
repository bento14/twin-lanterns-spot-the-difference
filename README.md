# Twin Lanterns — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bento14/twin-lanterns-spot-the-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bento14/twin-lanterns-spot-the-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun "best spot the difference game" competition](https://make.fun/c/best-spot-the-difference-game-20261215-0400).
Two near-identical, code-painted pictures sit side by side — **Original** vs
**The Twin** — and every difference you click gets a numbered red ring on
both panels while the FOUND / REMAIN counters tick down.

## Scenes

| Scene | Differences | Watch out for |
|---|---|---|
| ⚓ Harbor Dawn | 8 | a shrinking sun, a missing gull, a green buoy |
| 🏮 Night Market | 9 | a wandering cat, a bitten moon, one dead bulb |
| 🏔 Alpine Cabin | 9 | backwards chimney smoke, a vanished pine star |
| 🐠 Coral Reef | 10 | a spotless turtle, a pearl-less clam, a shut chest |

## How to play

- Click either picture where the twins differ. A wrong click costs **−5 seconds**.
- Fast finds build a **combo multiplier**; the clock and time bar keep the pressure on.
- **Hint** (`H`, −50) makes a lantern glow around one hiding difference.
- Keys `1`–`4` switch scenes, `R` restarts, `M` mutes.
- Keyboard-only play: `Tab` switches panel, arrow keys move the magnifier
  crosshair, `Enter` marks the spot.
- Finish a scene for a star rating and a time bonus; run out of time and the
  still-hidden differences are revealed with blue dashed rings.

The first scene opens mid-hunt with three differences already circled, so the
board is alive from the first second.

## Run it

Static files, no build step, no network:

```sh
node serve.ts        # then open http://localhost:8080
```

or serve `game/` with any static HTTP server.

## Layout

- `game/index.html` + `game/style.css` — page, HUD, panels, overlay
- `game/src/scenes.js` — scene catalogue and every difference's position
- `game/src/paint.js` — the four code-painted scenes (original + twin variants)
- `game/src/main.js` — state machine, input, timer/score/combo, markers
- `game/src/sound.js` — WebAudio synth sound effects (no audio files)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via the kit's `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the game, one per scene

MIT licensed. All art is drawn in code; all sounds are synthesized.
