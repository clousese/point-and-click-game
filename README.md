[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/clousese/point-and-click-game/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/clousese/point-and-click-game/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# The Keeper's Last Light

An original point-and-click adventure for the [make.fun best point-and-click game bounty](https://make.fun/c/best-point-and-click-game-20261206-2000).

Mira, the young lighthouse keeper, must light the great lamp before the storm swallows the coast. Three scenes — a warm cottage, a stormy cliff, and the lamp room itself — and a small puzzle chain: gather matches, oil and supper; share your supper with Miso the cat and she will show you the hidden brass key; open the sea chest for a spare wick; oil the rusted lighthouse door; then wick and match light the lamp. Bram the old fisherman remembers what you did — feed the cat and he greets you differently.

## How to play

Open `game/index.html` in desktop Chrome. It plays offline from its own files — no network requests, every scene and sound drawn or synthesised in code.

- Click a glowing marker to examine, talk, or pick something up.
- Click an item in your pack to hold it up, then click something to use it on. Click it again (or press Escape) to put it away.
- Press R after winning to play again.

## Layout

- `game/index.html` — the page shell (canvas + scripts).
- `game/src/config.js` — sizes, layout, and the palette.
- `game/src/state.js` — game state, inventory, and the flags the story remembers.
- `game/src/dialogue.js` — every line, including the NPC lines that change with memory.
- `game/src/audio.js` — small sounds synthesised with the Web Audio API.
- `game/src/render.js` — everything drawn: painted scenes, characters, UI.
- `game/src/scenes.js` — the three scenes and what every hotspot does.
- `game/src/input.js` — the mouse: hover, cursor, selection, clicks.
- `game/src/shots.js` — the four staged states the screenshots are taken from.
- `game/src/main.js` — boot, frame loop, and the `?selftest=1` playthrough check.
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `vendor/makefun-game.ts` — the kit's library, copied unchanged.

## License

MIT — see [LICENSE](LICENSE).
