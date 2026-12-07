// THE CLOCKWORK ATTIC — entry point. Fixed-step loop, input mapping,
// phase transitions and the debug handle the automated tests drive.
import { Game } from './game.js';
import { Input, GAME_KEYS } from './input.js';
import { KEYS, PHASE, START_BUTTON, AGAIN_BUTTON, STEP } from './config.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const game = new Game(canvas);
const input = new Input();

// Exposed for the automated play test (CDP): live state, nothing secret.
window.ATTIC = { game, version: '1.0.0' };
window.__gameReady = true;

function inButton(mx, my, b) {
  return mx >= b.x - b.w / 2 && mx <= b.x + b.w / 2 && my >= b.y - b.h / 2 && my <= b.y + b.h / 2;
}

function handleMetaKeys() {
  if (input.hit(KEYS.mute)) game.sfx.toggleMute();
  if (input.hit(KEYS.pause) && game.phase === PHASE.PLAY) game.paused = !game.paused;
  if (input.hit(KEYS.back)) game.toTitle();
  const startPressed = input.hit(KEYS.start) ||
    (input.mouse.clicked && game.phase === PHASE.TITLE && inButton(input.mouse.x, input.mouse.y, START_BUTTON)) ||
    (input.mouse.clicked && game.phase === PHASE.WIN && inButton(input.mouse.x, input.mouse.y, AGAIN_BUTTON));
  if (startPressed && (game.phase === PHASE.TITLE || game.phase === PHASE.WIN)) {
    game.sfx.ensure();
    game.sfx.click();
    game.startRun();
  }
}

// Staged screenshot mode: ?shot=start|explore|dialogue|win
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot && shot !== 'start') {
  stageShot(game, shot);
} else {
  game.toTitle(); // title screen, ambient animation only
  if (shot === 'start') game.frozen = true;
}

let acc = 0;
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  handleMetaKeys();
  if (input.mouse.clicked) {
    game.clickAt(input.mouse.x, input.mouse.y);
  }
  game.hoverAt(input.mouse.x, input.mouse.y);
  if (game.frozen) {
    game.t += STEP;
    game.draw();
    input.endFrame();
    return;
  }
  if (!game.paused) {
    acc += dt;
    let n = 0;
    while (acc >= STEP && n < 5) {
      game.step();
      acc -= STEP;
      n++;
    }
    if (n === 5) acc = 0;
  }
  game.draw();
  input.endFrame();
}
requestAnimationFrame(frame);

window.addEventListener('resize', () => { /* CSS handles scaling */ });
void GAME_KEYS;
