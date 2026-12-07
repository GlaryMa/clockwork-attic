// THE CLOCKWORK ATTIC — every tuning number in one place.
// Canvas is 1280x800. Hotspot rectangles are canvas coordinates.
export const W = 1280;
export const H = 800;
export const STEP = 1 / 60;

export const PHASE = { TITLE: 'title', PLAY: 'play', WIN: 'win' };

export const KEYS = {
  start: 'Enter',
  mute: 'KeyM',
  pause: 'KeyP',
  back: 'Escape',
};

// Clickable things in the attic. Rects are {x, y, w, h}.
export const HOTSPOTS = {
  drawer: { x: 140, y: 540, w: 200, h: 84, label: 'Desk drawer' },
  clock: { x: 566, y: 216, w: 148, h: 148, label: 'Wall clock' },
  chest: { x: 908, y: 518, w: 262, h: 162, label: 'Old wooden chest' },
  cat: { x: 688, y: 536, w: 168, h: 164, label: 'Marmalade the cat' },
};

export const START_BUTTON = { x: 640, y: 622, w: 380, h: 58 };
export const AGAIN_BUTTON = { x: 640, y: 636, w: 380, h: 58 };
export const DIALOG = { x: 240, y: 66, w: 800, h: 118 };
export const DIALOG_NEXT = { x: 990, y: 150, w: 34, h: 34 };
export const DIALOG_CLOSE = { x: 990, y: 92, w: 34, h: 34 };

// What Marmalade says. Line 0 greets, line 1 hints the drawer,
// line 2 spells out the order of the puzzle.
export const CAT_LINES = [
  'Mrrp! You woke me. The clock stopped at midnight — wind it, and the house will remember its secret.',
  'The desk drawer sticks something awful. Tug it hard — I saw something brass glinting in there.',
  'The chest only opens for the key AND the clock\u2019s secret. Wind the clock first, then try the chest.',
];

export const OBJECTIVES = {
  key: 'Find the brass key',
  clock: 'Wind the wall clock',
  chest: 'Open the old chest',
  done: 'The music box sings!',
};

export const PALETTE = {
  wall: '#3a2c22',
  wallDark: '#2c211a',
  floor: '#4a3524',
  floorDark: '#3c2a1c',
  beam: '#241812',
  wood: '#6b4a2f',
  woodDark: '#54371f',
  woodLight: '#8a6238',
  brass: '#d9a441',
  brassLight: '#f2c96b',
  cream: '#f4ead2',
  ink: '#2a1f16',
  rug: '#7a2e2e',
  rugEdge: '#a8442f',
  cat: '#e08a3c',
  catDark: '#b96a28',
  clockFace: '#f6efdc',
  glow: '#ffd97a',
  panel: 'rgba(20, 14, 10, 0.88)',
  panelEdge: '#d9a441',
  hud: '#1d130c',
};
