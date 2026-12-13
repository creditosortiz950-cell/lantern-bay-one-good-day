# Lantern Bay — One Good Day

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/creditosortiz950-cell/lantern-bay-one-good-day/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/creditosortiz950-cell/lantern-bay-one-good-day/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A complete fishing game in one static page: cast at dawn, sell by
lantern-light. Every day is worth exactly what you catch — and the bay
keeps a few secrets for whoever fishes it at dusk.

![Lantern Bay at dawn](screenshots/1-start.jpg)

## How to play

- **A / D** (or ← / →) — walk the dock.
- **Hold SPACE** (or the mouse) to charge the cast, **release** to throw.
  Farther casts land in deeper water, and deeper water holds rarer fish.
- Fish shadows cruise the bay and gather at your bobber. Wait for the
  bobber to dip and the **!** to flash, then **press SPACE to strike**.
  Strike too early and the fish scatter.
- **Hold SPACE to reel, release to cool the tension.** Keep the needle
  out of the red: too much tension snaps the line, a slack line lets the
  fish shake free. Big fish surge — ease off when they run.
- **S** opens the harbour shop & catch log: sell your basket with **V**,
  then upgrade your rod, line, bait and lantern with keys **1–4**.
- A day runs **06:00–19:00**. The sky, sun and water change colour as it
  passes; dusk brings bigger fish, and the lantern makes evening catches
  worth more. At day's end the remaining basket is sold, the log shows
  what the day was worth, and the next day keeps your coins and upgrades.
- **M** mutes the little WebAudio blips.

Eight original species — from the Pebble Sprat in the shallows to the
Moonpearl Sturgeon that only stirs in deep water at dusk — each with its
own art, weight range, fight strength and price.

| Species | Water | Weight | Temperament |
| --- | --- | --- | --- |
| Pebble Sprat | shallows | 0.1–0.5 kg | barely a tug |
| Copper Perch | shallows | 0.3–1.4 kg | plucky |
| Meadow Carp | mid-water | 0.8–3.2 kg | steady pull |
| Lantern Tetra | mid-water | 0.2–0.9 kg | quick and bright |
| Velvet Catfish | deep | 1.5–5.5 kg | heavy, stubborn |
| Glass Pike | deep | 1.2–4.6 kg | fast surges |
| Ember Koi | very deep | 2.0–7.0 kg | a real fight |
| Moonpearl Sturgeon | deepest, at dusk | 4.0–12.0 kg | legendary |

A few ways to make a day pay:

- Release the cast inside the **gold band** on the power bar for a
  *perfect cast*: fish bite sooner and are worth 25% more.
- Landing fish back to back builds a **streak** (+5% value each, up to
  +40%); losing one resets it.
- A specimen near the top of its weight range is a **trophy**, worth
  half again as much.
- Evening catches earn a lantern premium that grows with your lantern.

Coins, upgrades, the catch log and the day count persist between visits
(localStorage); each new day still starts with an empty basket.

![Reeling in a Glass Pike](screenshots/2-play.jpg)

![An Ember Koi at dusk](screenshots/3-catch.jpg)

## Run it

Static files, no build step, no network requests:

```sh
node serve.ts        # then open http://localhost:8080
```

or simply open `game/index.html` in desktop Chrome. Screenshot scenes are
staged deterministically with `?shot=start|play|catch|shop&seed=7`.

## Entry program

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
`/output/dossier.json` with `buildDossier` from the vendored
`vendor/makefun-game.ts`, under the competition caps:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
