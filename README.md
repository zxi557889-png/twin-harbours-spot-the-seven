# Twin Harbours — Spot the Seven

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zxi557889-png/twin-harbours-spot-the-seven/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zxi557889-png/twin-harbours-spot-the-seven/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game with three hand-drawn scenes. Two pictures sit
side by side — the original and its twin — and seven details differ between
them in every scene. Click a difference on **either** picture and it is
ringed on both.

## The scenes

1. **Dawn Harbour** — a lighthouse at first light, harbour houses, bunting,
   sailboats, gulls and one very smug cat.
2. **Market Street** — three stalls under striped awnings, lanterns strung
   overhead, a clock tower, shoppers, pigeons and a bicycle.
3. **Observatory Garden** — a domed observatory under a starry sky, a
   moonlit path, fireflies, an owl and a fox.

Every scene is drawn entirely in code on a canvas — no image assets, no
libraries, no network requests. The two panels are the same drawing with
seven defined details altered (a missing gull, a recoloured roof, a changed
shop sign, a different time on the clock…).

## How to play

- **Click** a difference on either picture to ring it on both (+150 points).
- A wrong click costs 25 points and adds a 5-second time penalty.
- The big counter up top shows how many differences are **left** to find.
- **Hint (H)** pulses a ring around one unfound difference — 3 hints per
  game, 50 points each.
- **Pause (P)**, **Restart (R)**, **Mute (M)**, **1/2/3** jump to an
  unlocked level, **Enter** starts / advances.
- Clear all three scenes for a star rating based on time, mistakes and
  hints used. Sounds are synthesised with WebAudio — no audio files.

## Run it

Open `game/index.html` in a browser (it plays from `file://`), or serve it:

```
node serve.ts        # then open http://localhost:8080
```

`?seed=N` deals the same game again (hint order and decorative scatter are
seeded). `?shot=cover|market|night|win` stages the screenshot scenes.

## Handing it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`.

## Layout

- `game/src/scenes/` — the three illustrations (`harbour.js`, `market.js`,
  `night.js`), each exporting its seven differences as data
- `game/src/game.js` — pure state and rules (clicks, hints, score, stars)
- `game/src/render.js` — HUD, twin panels, rings, overlays
- `game/src/input.js`, `audio.js`, `shots.js`, `main.js` — input,
  synthesised sound, screenshot staging, boot loop

MIT licensed; see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
