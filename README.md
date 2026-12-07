# clockwork-attic

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/GlaryMa/clockwork-attic/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/GlaryMa/clockwork-attic/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**THE CLOCKWORK ATTIC** — a tiny point-and-click mystery in a moonlit
attic. The clock stopped at midnight, the chest is locked, and only
Marmalade the cat knows what to do. Find the brass key, wind the clock,
and open the chest to hear the music box sing again.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8094 — or open `game/index.html` directly in a desktop browser. No build step, no network requests, no accounts. Sound is synthesised live with WebAudio (M mutes).

## How to play

| Input | Action |
|---|---|
| **Mouse click** | Examine a hotspot, talk to the cat, pick things up |
| **Enter** | Start / play again |
| **P** | Pause · **M** | Mute |

- **The mystery** — the desk drawer sticks, but something brass glints inside. The wall clock needs winding, and winding it slides out a brass plate with a code. The old chest only opens for the key *and* the clock's secret.
- **Marmalade** — click the cat to talk. He gives three hints, one at a time; the third spells out the order of the puzzle.
- **Inventory** — always at the bottom: your lantern, and the brass key once you find it. Hover a hotspot to see what it is.
- **Win** — open the chest and the Starlight Music Box plays again. The results screen shows your time and click count.

## What's inside

- `game/index.html` + `game/style.css` — the page and its frame.
- `game/src/config.js` — every tuning number (hotspot rects, dialogue lines, palette).
- `game/src/game.js` — the state machine: phases, the key → clock → chest puzzle chain, the one click path every input uses.
- `game/src/render.js` — the hand-drawn attic (moonlit window, desk, clock, chest, Marmalade), HUD, inventory, dialogue, title / win screens. Pure canvas vector art, no image files.
- `game/src/audio.js` — synthesised sound effects (clicks, pickup chime, clock chime, win arpeggio), no audio files.
- `game/src/input.js` — keyboard + mouse input (edge-triggered, so a tap fires once).
- `game/src/shots.js` — deterministic staged screenshots: the game plays itself through the real click path and freezes at the shot frame.
- `screenshots/` — four real frames from the running game: the cover (all four elements in one frame), title, dialogue, win.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
