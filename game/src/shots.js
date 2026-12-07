// Deterministic staged screenshots. Each shot plays the real game through
// the same clickAt() path a player's mouse uses, then freezes on the
// frame worth showing. Nothing here draws a fake scene: the key in the
// inventory, the open dialogue, the wound clock and the win screen are
// all states the game reached by playing itself.
import { PHASE, HOTSPOTS } from './config.js';

const centre = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });

export function stageShot(game, kind) {
  game.startRun();
  game.phase = PHASE.PLAY;

  if (kind === 'explore') {
    // The cover: pick up the brass key, then talk to the cat so the
    // dialogue is open — scene + cat + 3 pulsing hotspots + dialogue +
    // a two-item inventory, all in one frame.
    const d = centre(HOTSPOTS.drawer);
    game.clickAt(d.x, d.y);
    const cat = centre(HOTSPOTS.cat);
    game.clickAt(cat.x, cat.y);
  }

  if (kind === 'dialogue') {
    // Talk to the cat twice to reach the third hint (the chest rule).
    const cat = centre(HOTSPOTS.cat);
    game.clickAt(cat.x, cat.y);
    game.clickAt(cat.x, cat.y);
    game.clickAt(cat.x, cat.y);
  }

  if (kind === 'win') {
    // The full solve, for real: drawer -> key, clock -> wind, chest -> win.
    // A few seconds of real steps run between clicks, so the win screen's
    // "solved in" time is time the game actually spent playing.
    const stepFor = (seconds) => { for (let i = 0; i < seconds * 60; i++) game.step(); };
    const d = centre(HOTSPOTS.drawer);
    game.clickAt(d.x, d.y);
    stepFor(8);
    const cl = centre(HOTSPOTS.clock);
    game.clickAt(cl.x, cl.y);
    stepFor(9);
    const ch = centre(HOTSPOTS.chest);
    game.clickAt(ch.x, ch.y);
    stepFor(2);
  }

  // A staged frame is frozen, so a toast would never fade: clear it.
  // (The key in the inventory and the open dialogue already tell the story.)
  game.toast = '';
  game.toastT = 0;
  game.frozen = true;
}
