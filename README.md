# Momo's Lantern Tea House

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/TUHIN729/best-point-and-click-game-01/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/TUHIN729/best-point-and-click-game-01/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point-and-click game built for the [make.fun bounty "Make the best point and click game"](https://make.fun/bounty/best-point-and-click-game-20261206-2000).

## The game

A tiny tea shop in the rain at dusk. Momo the cat keeps the house; you are the
guest who wandered in out of the storm. The kettle is cold, the paper lantern
is dark, and the night will not save itself.

**Goal:** brew the moon tea, then light the lantern — before the rain lets up.

- **Painted scene:** a hand-drawn SVG tea house — rainy window with moon and
  rooftops, shelves of tea jars, string lights, a brass kettle on the stove,
  a paper lantern, and Momo behind the counter.
- **Three hotspots:** the Kettle, the Lantern, and Momo herself. Every one
  answers when clicked — a visible state change, a line of dialogue, or both.
  No dead buttons.
- **Inventory strip:** a Moon Tea Tin and a box of Matches. Click an item to
  hold it, then click where it belongs: tea on the kettle, matches on the
  lantern. Wrong pairings earn Momo's driest lines.
- **An NPC who remembers:** Momo's dialogue changes with what you have
  already done — she greets you, nudges you, and celebrates the finished
  night. Finish both steps and the lantern glows, the tea steams, and the
  end banner reads: *"The lantern glows — tea is served. Night, saved."*
- **Playable in under a minute,** with keyboard (Tab + Enter) and mouse.

## Play it

Open `game/index.html` in desktop Chrome — no server, no network, no build
step. Or serve it locally:

```sh
node serve.ts
# open http://localhost:8080
```

Screenshot presets (for the maker's own screenshots only; the game plays
normally without them): `?shot=start`, `?shot=brew`, `?shot=lit`, `?shot=end`.

## Layout

- `game/index.html` — the page: header, painted SVG scene, hotspots, dialogue bar, inventory strip
- `game/css/tea-house.css` — all styling and scene animation
- `game/src/state.js` — game state and the goal check
- `game/src/dialogue.js` — every line Momo and the scene can say
- `game/src/hotspots.js` — what each hotspot does when clicked
- `game/src/inventory.js` — the satchel: pick up, hold, use
- `game/src/render.js` — painting the state onto the scene and UI
- `game/src/shots.js` — deterministic screenshot presets
- `game/src/main.js` — bootstrap and wiring
- `main.ts` — the entry program: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json` with `buildDossier`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

## Verify the entry program

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
