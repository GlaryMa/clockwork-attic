// THE CLOCKWORK ATTIC — game state and the one real click path.
// Every click in the game, whether from a player's mouse, a keyboard
// shortcut or the staged screenshots, goes through clickAt(x, y).
// The puzzle is a short chain:
//   desk drawer -> brass key -> wind the clock -> chest opens -> win.
import { PHASE, HOTSPOTS, START_BUTTON, AGAIN_BUTTON, DIALOG, DIALOG_NEXT, DIALOG_CLOSE, CAT_LINES, OBJECTIVES, STEP } from './config.js';
import { Sfx } from './audio.js';
import { drawScene } from './render.js';

function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.sfx = new Sfx();
    this.phase = PHASE.TITLE;
    this.paused = false;
    this.frozen = false; // staged screenshots: draw, don't advance
    this.t = 0;
    this.mouse = { x: -1, y: -1 };
    this.resetPuzzle();
  }

  resetPuzzle() {
    this.hasKey = false;
    this.drawerOpen = false;
    this.clockWound = false;
    this.chestOpen = false;
    this.won = false;
    this.dialogOpen = false;
    this.dialogLine = 0;
    this.clicks = 0;
    this.playTime = 0;
    this.winTime = 0;
    this.toast = '';
    this.toastT = 0;
    this.hover = null;
    this.clockSpin = 0; // seconds of hand-spinning after winding
  }

  toTitle() {
    this.phase = PHASE.TITLE;
    this.paused = false;
    this.frozen = false;
    this.resetPuzzle();
  }

  startRun() {
    this.resetPuzzle();
    this.phase = PHASE.PLAY;
    this.paused = false;
    this.sfx.ensure();
  }

  get objective() {
    if (this.won) return OBJECTIVES.done;
    if (!this.hasKey) return OBJECTIVES.key;
    if (!this.clockWound) return OBJECTIVES.clock;
    return OBJECTIVES.chest;
  }

  get inventory() {
    const items = [{ id: 'lantern', name: 'Lantern', have: true }];
    items.push({ id: 'key', name: 'Brass Key', have: this.hasKey });
    return items;
  }

  say(text, seconds = 3) {
    this.toast = text;
    this.toastT = seconds;
  }

  openDialog(line = 0) {
    this.dialogOpen = true;
    this.dialogLine = line % CAT_LINES.length;
    this.sfx.meow();
  }

  advanceDialog() {
    this.dialogLine = (this.dialogLine + 1) % CAT_LINES.length;
    this.sfx.click();
  }

  closeDialog() {
    this.dialogOpen = false;
    this.sfx.click();
  }

  // --- the puzzle actions -------------------------------------------------
  _openDrawer() {
    if (!this.drawerOpen) {
      this.drawerOpen = true;
      this.hasKey = true;
      this.sfx.pickup();
      this.say('The drawer gives way — inside, a brass key!');
    } else {
      this.sfx.click();
      this.say('The drawer is empty now. Just dust and old letters.');
    }
  }

  _windClock() {
    if (!this.hasKey) {
      this.sfx.denied();
      this.say('The winding hole is empty. It needs a brass key.');
      return;
    }
    if (!this.clockWound) {
      this.clockWound = true;
      this.clockSpin = 2.0;
      this.sfx.chime();
      this.say('The clock wakes! Its hands spin to midnight — a brass plate slides out: the code is 3 · 1 · 4.');
    } else {
      this.sfx.click();
      this.say('The clock ticks happily. The brass plate reads: 3 · 1 · 4.');
    }
  }

  _openChest() {
    if (!this.hasKey) {
      this.sfx.denied();
      this.say('Locked. It needs a brass key.');
      return;
    }
    if (!this.clockWound) {
      this.sfx.denied();
      this.say('Locked tight. The brass plate reads: “Only the clock’s secret opens me.”');
      return;
    }
    if (!this.chestOpen) {
      this.chestOpen = true;
      this.won = true;
      this.winTime = this.playTime;
      this.phase = PHASE.WIN;
      this.sfx.unlock();
      this.sfx.win();
    }
  }

  // --- the one click path --------------------------------------------------
  clickAt(x, y) {
    this.clicks++;
    this.sfx.ensure();
    if (this.phase === PHASE.TITLE) {
      if (inRect(x, y, START_BUTTON)) this.startRun();
      return;
    }
    if (this.phase === PHASE.WIN) {
      if (inRect(x, y, AGAIN_BUTTON)) this.startRun();
      return;
    }
    if (this.phase !== PHASE.PLAY || this.paused) return;

    // A dialogue is open: the panel owns the click.
    if (this.dialogOpen) {
      if (inRect(x, y, DIALOG_NEXT)) { this.advanceDialog(); return; }
      if (inRect(x, y, DIALOG_CLOSE)) { this.closeDialog(); return; }
      if (inRect(x, y, HOTSPOTS.cat)) { this.advanceDialog(); return; }
      if (inRect(x, y, DIALOG)) return; // reading the panel: ignore
      this.closeDialog();
      return;
    }

    if (inRect(x, y, HOTSPOTS.cat)) { this.openDialog(0); return; }
    if (inRect(x, y, HOTSPOTS.drawer)) { this._openDrawer(); return; }
    if (inRect(x, y, HOTSPOTS.clock)) { this._windClock(); return; }
    if (inRect(x, y, HOTSPOTS.chest)) { this._openChest(); return; }
    this.sfx.click();
  }

  hoverAt(x, y) {
    this.mouse = { x, y };
    if (this.phase !== PHASE.PLAY || this.paused || this.dialogOpen) {
      this.hover = null;
      return;
    }
    this.hover = null;
    for (const [id, r] of Object.entries(HOTSPOTS)) {
      if (inRect(x, y, r)) { this.hover = id; break; }
    }
  }

  step() {
    this.t += STEP;
    if (this.phase === PHASE.PLAY && !this.paused) {
      this.playTime += STEP;
      if (this.toastT > 0) this.toastT -= STEP;
      if (this.clockSpin > 0) this.clockSpin -= STEP;
    }
  }

  draw() {
    drawScene(this);
  }
}
