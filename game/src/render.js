// THE CLOCKWORK ATTIC — every pixel is drawn here, no image files.
// The attic: slanted beams, a moonlit window, a desk with a sticky
// drawer, a stopped wall clock, an old chest, and Marmalade the cat
// sitting on the rug. HUD, inventory, dialogue and title/win screens
// are drawn on top of the same scene.
import { W, H, PHASE, HOTSPOTS, START_BUTTON, AGAIN_BUTTON, DIALOG, DIALOG_NEXT, DIALOG_CLOSE, CAT_LINES, PALETTE as P } from './config.js';

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function wrap(c, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (c.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function fmtTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

// --- the room --------------------------------------------------------------
function drawRoom(c, g) {
  // Walls.
  c.fillStyle = P.wall;
  c.fillRect(0, 0, W, H);
  const grad = c.createLinearGradient(0, 0, 0, 640);
  grad.addColorStop(0, 'rgba(0,0,0,0.25)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = grad;
  c.fillRect(0, 0, W, 640);
  // Floorboards.
  c.fillStyle = P.floor;
  c.fillRect(0, 640, W, 160);
  c.strokeStyle = P.floorDark;
  c.lineWidth = 2;
  for (let y = 664; y < 800; y += 24) {
    c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
  }
  for (let x = 0; x < W; x += 160) {
    c.beginPath(); c.moveTo(x, 640); c.lineTo(x + 40, 800); c.stroke();
  }
  // Slanted attic beams.
  c.fillStyle = P.beam;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(430, 0); c.lineTo(180, 210); c.lineTo(0, 210); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(W, 0); c.lineTo(W - 430, 0); c.lineTo(W - 180, 210); c.lineTo(W, 210); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.04)';
  c.beginPath(); c.moveTo(0, 0); c.lineTo(430, 0); c.lineTo(180, 210); c.lineTo(0, 210); c.closePath(); c.fill();

  drawWindow(c, g);
  drawLantern(c, g);
  drawShelf(c);
  drawRug(c);
}

function drawWindow(c, g) {
  const x = 70, y = 100, w = 180, h = 190;
  // Moonbeam spilling onto the floor.
  c.fillStyle = 'rgba(180, 200, 255, 0.07)';
  c.beginPath();
  c.moveTo(x + 20, y + h); c.lineTo(x + w - 20, y + h);
  c.lineTo(x + w + 90, 640); c.lineTo(x - 40, 640);
  c.closePath(); c.fill();
  // Frame.
  c.fillStyle = '#1c130c';
  c.fillRect(x - 8, y - 8, w + 16, h + 16);
  const sky = c.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#0e1a3a');
  sky.addColorStop(1, '#27407a');
  c.fillStyle = sky;
  c.fillRect(x, y, w, h);
  // Stars.
  c.fillStyle = '#fff';
  const stars = [[30, 30], [70, 60], [120, 25], [150, 80], [55, 110], [135, 130], [95, 45]];
  for (const [sx, sy] of stars) {
    c.globalAlpha = 0.5 + 0.5 * Math.sin(g.t * 1.3 + sx);
    c.fillRect(x + sx, y + sy, 3, 3);
  }
  c.globalAlpha = 1;
  // Moon.
  c.fillStyle = '#f2ead0';
  c.beginPath(); c.arc(x + 125, y + 55, 26, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#ddd2ae';
  c.beginPath(); c.arc(x + 117, y + 48, 6, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(x + 132, y + 63, 4, 0, Math.PI * 2); c.fill();
  // Mullions.
  c.fillStyle = '#1c130c';
  c.fillRect(x + w / 2 - 4, y, 8, h);
  c.fillRect(x, y + h / 2 - 4, w, 8);
}

function drawLantern(c, g) {
  const x = 430, top = 56;
  const sway = Math.sin(g.t * 0.7) * 4;
  const lx = x + sway;
  // Chain.
  c.strokeStyle = '#191008';
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(x, top); c.lineTo(lx, 128); c.stroke();
  // Warm glow.
  const glow = c.createRadialGradient(lx, 168, 6, lx, 168, 130);
  glow.addColorStop(0, 'rgba(255, 205, 110, 0.20)');
  glow.addColorStop(1, 'rgba(255, 205, 110, 0)');
  c.fillStyle = glow;
  c.beginPath(); c.arc(lx, 168, 130, 0, Math.PI * 2); c.fill();
  // Body.
  c.fillStyle = '#2a1c10';
  c.fillRect(lx - 22, 140, 44, 8);
  c.fillStyle = P.brass;
  c.fillRect(lx - 20, 148, 40, 44);
  c.fillStyle = '#ffe9a8';
  c.fillRect(lx - 14, 152, 28, 36);
  c.fillStyle = '#2a1c10';
  c.fillRect(lx - 22, 192, 44, 8);
  c.strokeStyle = '#2a1c10';
  c.lineWidth = 3;
  c.beginPath(); c.arc(lx, 140, 12, Math.PI, 0); c.stroke();
}

function drawShelf(c) {
  const x = 960, y = 250;
  c.fillStyle = P.woodDark;
  c.fillRect(x, y, 220, 14);
  const cols = ['#7a2e2e', '#2e5a7a', '#5a7a2e', '#7a5a2e', '#4a2e6a', '#2e7a6a', '#8a2e4a'];
  let bx = x + 8;
  for (let i = 0; i < 7; i++) {
    const bh = 52 + ((i * 37) % 22);
    c.fillStyle = cols[i];
    c.fillRect(bx, y - bh, 24, bh);
    c.fillStyle = 'rgba(255,255,255,0.15)';
    c.fillRect(bx, y - bh, 24, 4);
    bx += 27;
  }
  // Little vase.
  c.fillStyle = '#5a7a8a';
  c.beginPath(); c.moveTo(x + 196, y); c.lineTo(x + 200, y - 26); c.lineTo(x + 210, y - 26); c.lineTo(x + 214, y); c.closePath(); c.fill();
}

function drawRug(c) {
  c.fillStyle = P.rug;
  c.beginPath(); c.ellipse(640, 700, 400, 52, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = P.rugEdge;
  c.lineWidth = 5;
  c.beginPath(); c.ellipse(640, 700, 368, 40, 0, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = 'rgba(244, 234, 210, 0.35)';
  c.lineWidth = 2;
  c.beginPath(); c.ellipse(640, 700, 300, 28, 0, 0, Math.PI * 2); c.stroke();
}

// --- furniture ---------------------------------------------------------------
function drawDesk(c, g) {
  // Top slab and legs.
  c.fillStyle = P.woodLight;
  c.fillRect(110, 500, 260, 18);
  c.fillStyle = P.woodDark;
  c.fillRect(118, 518, 16, 152);
  c.fillRect(346, 518, 16, 152);
  // Body.
  c.fillStyle = P.wood;
  c.fillRect(134, 518, 212, 152);
  c.strokeStyle = P.woodDark;
  c.lineWidth = 2;
  c.strokeRect(134, 518, 212, 152);
  // Drawer: slides down a little when opened, dark hole behind it.
  const d = HOTSPOTS.drawer;
  if (g.drawerOpen) {
    c.fillStyle = '#170f08';
    c.fillRect(d.x, d.y, d.w, d.h);
    c.fillStyle = P.woodLight;
    rr(c, d.x, d.y + 16, d.w, d.h - 6, 6); c.fill();
    c.strokeStyle = P.woodDark; c.stroke();
  } else {
    c.fillStyle = P.woodLight;
    rr(c, d.x, d.y, d.w, d.h, 6); c.fill();
    c.strokeStyle = P.woodDark; c.stroke();
  }
  // Knob.
  c.fillStyle = P.brass;
  c.beginPath(); c.arc(d.x + d.w / 2, d.y + (g.drawerOpen ? 16 : 0) + d.h / 2, 9, 0, Math.PI * 2); c.fill();
  c.fillStyle = P.brassLight;
  c.beginPath(); c.arc(d.x + d.w / 2 - 2, d.y + (g.drawerOpen ? 16 : 0) + d.h / 2 - 2, 3, 0, Math.PI * 2); c.fill();
  // Books and a candle on the desk.
  c.fillStyle = '#7a2e2e'; c.fillRect(150, 470, 70, 12);
  c.fillStyle = '#2e5a7a'; c.fillRect(156, 458, 62, 12);
  c.fillStyle = '#5a7a2e'; c.fillRect(162, 446, 54, 12);
  c.fillStyle = P.cream; c.fillRect(300, 462, 10, 38);
  const flick = Math.sin(g.t * 9) * 2;
  c.fillStyle = '#ffb347';
  c.beginPath(); c.ellipse(305, 452 + flick, 5, 9, 0, 0, Math.PI * 2); c.fill();
  const cg = c.createRadialGradient(305, 452, 2, 305, 452, 40);
  cg.addColorStop(0, 'rgba(255, 180, 80, 0.25)');
  cg.addColorStop(1, 'rgba(255, 180, 80, 0)');
  c.fillStyle = cg;
  c.beginPath(); c.arc(305, 452, 40, 0, Math.PI * 2); c.fill();
}

function drawClock(c, g) {
  const cx = 640, cy = 290, r = 72;
  // Pendulum case below the face.
  c.fillStyle = P.woodDark;
  rr(c, cx - 26, cy + r - 6, 52, 66, 6); c.fill();
  c.strokeStyle = P.brass; c.lineWidth = 2; c.stroke();
  // Pendulum swings only once the clock is wound.
  const swing = g.clockWound ? Math.sin(g.t * 2.2) * 0.35 : 0;
  c.strokeStyle = P.brass;
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(cx, cy + r + 4);
  c.lineTo(cx + Math.sin(swing) * 34, cy + r + 38); c.stroke();
  c.fillStyle = P.brass;
  c.beginPath(); c.arc(cx + Math.sin(swing) * 34, cy + r + 44, 10, 0, Math.PI * 2); c.fill();
  // Face.
  c.fillStyle = P.brass;
  c.beginPath(); c.arc(cx, cy, r + 6, 0, Math.PI * 2); c.fill();
  c.fillStyle = P.clockFace;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = P.ink;
  c.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? r - 16 : r - 10;
    c.beginPath();
    c.moveTo(cx + Math.sin(a) * inner, cy - Math.cos(a) * inner);
    c.lineTo(cx + Math.sin(a) * (r - 4), cy - Math.cos(a) * (r - 4));
    c.stroke();
  }
  // Hands: stopped at 11:47 until wound; spin briefly, then rest at 12:00.
  let hourA, minA;
  if (g.clockSpin > 0) {
    const spin = g.t * 14;
    hourA = spin; minA = spin * 1.6;
  } else if (g.clockWound) {
    hourA = 0; minA = 0;
  } else {
    hourA = -0.42; minA = 1.68; // 11:47, stopped
  }
  const hand = (a, len, w) => {
    c.strokeStyle = P.ink;
    c.lineWidth = w;
    c.beginPath(); c.moveTo(cx, cy);
    c.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len); c.stroke();
  };
  hand(hourA, 38, 6);
  hand(minA, 56, 4);
  c.fillStyle = P.brass;
  c.beginPath(); c.arc(cx, cy, 6, 0, Math.PI * 2); c.fill();
  // Brass code plate slides out once wound.
  if (g.clockWound) {
    c.fillStyle = P.brass;
    rr(c, cx - 46, cy + r + 62, 92, 26, 5); c.fill();
    c.fillStyle = P.ink;
    c.font = 'bold 17px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('3 · 1 · 4', cx, cy + r + 76);
  }
}

function drawChest(c, g) {
  const x = 908, y = 518, w = 262, h = 162;
  if (g.chestOpen) {
    // Golden light pouring out of the open chest.
    const glow = c.createRadialGradient(1039, 560, 10, 1039, 560, 220);
    glow.addColorStop(0, 'rgba(255, 215, 120, 0.55)');
    glow.addColorStop(1, 'rgba(255, 215, 120, 0)');
    c.fillStyle = glow;
    c.beginPath(); c.arc(1039, 560, 220, 0, Math.PI * 2); c.fill();
  }
  // Body.
  c.fillStyle = P.wood;
  c.fillRect(x, y + 42, w, h - 42);
  c.strokeStyle = P.woodDark; c.lineWidth = 3;
  c.strokeRect(x, y + 42, w, h - 42);
  // Brass bands.
  c.fillStyle = P.brass;
  c.fillRect(x + 30, y + 42, 14, h - 42);
  c.fillRect(x + w - 44, y + 42, 14, h - 42);
  // Lid: closed dome, or flung open against the wall.
  if (g.chestOpen) {
    c.save();
    c.translate(x + 6, y + 46);
    c.rotate(-1.15);
    c.fillStyle = P.woodLight;
    c.fillRect(-14, -46, w + 10, 46);
    c.fillStyle = P.brass;
    c.fillRect(16, -46, 14, 46);
    c.fillRect(w - 58, -46, 14, 46);
    c.restore();
    // The Starlight Music Box inside.
    c.fillStyle = '#3a2c6a';
    rr(c, 990, 520, 98, 52, 6); c.fill();
    c.strokeStyle = P.brassLight; c.lineWidth = 2; c.stroke();
    c.fillStyle = P.brassLight;
    c.beginPath(); c.arc(1039, 546, 12, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3a2c6a';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      c.beginPath();
      c.moveTo(1039 + Math.cos(a) * 4, 546 + Math.sin(a) * 4);
      c.lineTo(1039 + Math.cos(a) * 11, 546 + Math.sin(a) * 11);
      c.lineTo(1039 + Math.cos(a + 0.5) * 4, 546 + Math.sin(a + 0.5) * 4);
      c.closePath(); c.fill();
    }
  } else {
    c.fillStyle = P.woodLight;
    c.beginPath();
    c.moveTo(x, y + 42);
    c.lineTo(x, y + 18);
    c.quadraticCurveTo(x + w / 2, y - 16, x + w, y + 18);
    c.lineTo(x + w, y + 42);
    c.closePath(); c.fill();
    c.strokeStyle = P.woodDark; c.lineWidth = 3; c.stroke();
    c.fillStyle = P.brass;
    c.fillRect(x + 30, y + 6, 14, 40);
    c.fillRect(x + w - 44, y + 6, 14, 40);
    // Lock plate.
    c.fillStyle = P.brass;
    rr(c, 1019, y + 26, 40, 44, 5); c.fill();
    c.fillStyle = P.ink;
    c.beginPath(); c.arc(1039, y + 44, 6, 0, Math.PI * 2); c.fill();
    c.fillRect(1036, y + 44, 6, 14);
  }
}

function drawCat(c, g) {
  const bx = 772, by = 700; // base of the sitting cat
  const blink = (Math.sin(g.t * 0.9) > 0.985) ? 0.15 : 1; // occasional blink
  // Tail curling around the body.
  c.strokeStyle = P.catDark;
  c.lineWidth = 15;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(bx + 48, by - 18);
  c.quadraticCurveTo(bx + 92, by - 6, bx + 78, by - 52);
  c.stroke();
  c.strokeStyle = P.cat;
  c.lineWidth = 11;
  c.beginPath();
  c.moveTo(bx + 48, by - 18);
  c.quadraticCurveTo(bx + 92, by - 6, bx + 78, by - 52);
  c.stroke();
  // Body.
  c.fillStyle = P.cat;
  c.beginPath(); c.ellipse(bx, by - 62, 54, 68, 0, 0, Math.PI * 2); c.fill();
  // Belly.
  c.fillStyle = '#f2c184';
  c.beginPath(); c.ellipse(bx - 6, by - 52, 32, 48, 0, 0, Math.PI * 2); c.fill();
  // Stripes on the body.
  c.strokeStyle = P.catDark;
  c.lineWidth = 5;
  for (const [sy, len] of [[-108, 26], [-88, 34], [-66, 38]]) {
    c.beginPath();
    c.moveTo(bx - 52, by + sy);
    c.quadraticCurveTo(bx - 20, by + sy + 6, bx - 52 + len, by + sy);
    c.stroke();
  }
  // Front paws.
  c.fillStyle = P.cat;
  c.beginPath(); c.ellipse(bx - 26, by - 6, 16, 10, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(bx + 12, by - 6, 16, 10, 0, 0, Math.PI * 2); c.fill();
  // Head.
  const hx = bx - 14, hy = by - 128;
  // Ears.
  c.fillStyle = P.cat;
  c.beginPath(); c.moveTo(hx - 34, hy - 22); c.lineTo(hx - 26, hy - 56); c.lineTo(hx - 6, hy - 30); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(hx + 6, hy - 30); c.lineTo(hx + 26, hy - 56); c.lineTo(hx + 34, hy - 22); c.closePath(); c.fill();
  c.fillStyle = '#e8a0a8';
  c.beginPath(); c.moveTo(hx - 27, hy - 28); c.lineTo(hx - 24, hy - 46); c.lineTo(hx - 12, hy - 31); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(hx + 12, hy - 31); c.lineTo(hx + 24, hy - 46); c.lineTo(hx + 27, hy - 28); c.closePath(); c.fill();
  // Head ball.
  c.fillStyle = P.cat;
  c.beginPath(); c.arc(hx, hy, 42, 0, Math.PI * 2); c.fill();
  // Forehead stripes.
  c.strokeStyle = P.catDark; c.lineWidth = 4;
  c.beginPath(); c.moveTo(hx - 14, hy - 40); c.lineTo(hx - 12, hy - 26); c.stroke();
  c.beginPath(); c.moveTo(hx, hy - 42); c.lineTo(hx, hy - 27); c.stroke();
  c.beginPath(); c.moveTo(hx + 14, hy - 40); c.lineTo(hx + 12, hy - 26); c.stroke();
  // Eyes (green, blink).
  for (const ex of [hx - 17, hx + 17]) {
    c.fillStyle = '#7fae4c';
    c.beginPath(); c.ellipse(ex, hy - 6, 8, 9 * blink, 0, 0, Math.PI * 2); c.fill();
    if (blink > 0.5) {
      c.fillStyle = P.ink;
      c.beginPath(); c.ellipse(ex, hy - 6, 2.5, 6, 0, 0, Math.PI * 2); c.fill();
    }
  }
  // Nose, mouth, whiskers.
  c.fillStyle = '#d97a7a';
  c.beginPath(); c.moveTo(hx - 6, hy + 10); c.lineTo(hx + 6, hy + 10); c.lineTo(hx, hy + 17); c.closePath(); c.fill();
  c.strokeStyle = P.ink; c.lineWidth = 2;
  c.beginPath(); c.moveTo(hx, hy + 17); c.lineTo(hx, hy + 24); c.stroke();
  c.beginPath(); c.moveTo(hx, hy + 24); c.quadraticCurveTo(hx - 9, hy + 29, hx - 14, hy + 24); c.stroke();
  c.beginPath(); c.moveTo(hx, hy + 24); c.quadraticCurveTo(hx + 9, hy + 29, hx + 14, hy + 24); c.stroke();
  c.strokeStyle = 'rgba(244, 234, 210, 0.75)';
  c.lineWidth = 1.5;
  for (const s of [-1, 1]) {
    c.beginPath(); c.moveTo(hx + s * 26, hy + 8); c.lineTo(hx + s * 52, hy + 2); c.stroke();
    c.beginPath(); c.moveTo(hx + s * 26, hy + 14); c.lineTo(hx + s * 52, hy + 14); c.stroke();
  }
}

function drawDust(c, g) {
  c.fillStyle = '#ffe9a8';
  for (let i = 0; i < 26; i++) {
    const x = ((i * 173) % 1200) + 40 + Math.sin(g.t * 0.3 + i) * 8;
    const y = 120 + ((i * 97) % 520) + Math.cos(g.t * 0.22 + i * 2) * 6;
    c.globalAlpha = 0.12 + 0.14 * Math.abs(Math.sin(g.t * 0.5 + i));
    c.beginPath(); c.arc(x, y, 2.2, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
}

// --- hotspots, HUD, inventory, dialogue --------------------------------------
function drawHotspots(c, g) {
  if (g.phase !== PHASE.PLAY) return;
  const pulse = 0.35 + 0.3 * Math.sin(g.t * 3);
  for (const [id, r] of Object.entries(HOTSPOTS)) {
    const active = g.hover === id;
    c.save();
    c.strokeStyle = active ? '#ffe9a8' : P.brass;
    c.globalAlpha = active ? 0.95 : pulse;
    c.lineWidth = active ? 4 : 2.5;
    c.setLineDash([10, 7]);
    rr(c, r.x - 6, r.y - 6, r.w + 12, r.h + 12, 12);
    c.stroke();
    c.restore();
  }
  // Hover tooltip near the cursor.
  if (g.hover && g.mouse.x >= 0) {
    const label = HOTSPOTS[g.hover].label;
    c.font = 'bold 17px "Trebuchet MS", sans-serif';
    const w = c.measureText(label).width + 24;
    let tx = Math.min(Math.max(g.mouse.x + 16, 8), W - w - 8);
    let ty = Math.max(g.mouse.y - 34, 64);
    c.fillStyle = P.panel;
    rr(c, tx, ty, w, 30, 8); c.fill();
    c.strokeStyle = P.brass; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = P.cream;
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText(label, tx + 12, ty + 16);
  }
}

function drawHUD(c, g) {
  c.fillStyle = P.hud;
  c.fillRect(0, 0, W, 56);
  c.fillStyle = P.brass;
  c.fillRect(0, 56, W, 3);
  c.fillStyle = P.brassLight;
  c.font = 'bold 24px Georgia, serif';
  c.textAlign = 'left'; c.textBaseline = 'middle';
  c.fillText('THE CLOCKWORK ATTIC', 20, 30);
  c.fillStyle = P.cream;
  c.font = '19px "Trebuchet MS", sans-serif';
  c.textAlign = 'center';
  c.fillText('◆  ' + g.objective, 640, 30);
  c.textAlign = 'right';
  c.font = '16px "Trebuchet MS", sans-serif';
  c.fillStyle = g.sfx.muted ? '#c98a5a' : P.cream;
  c.fillText(g.sfx.muted ? 'SOUND OFF (M)' : 'SOUND ON (M)', 1260, 30);
}

function drawItemIcon(c, id, x, y) {
  if (id === 'lantern') {
    c.fillStyle = '#2a1c10';
    c.fillRect(x - 14, y - 20, 28, 5);
    c.fillStyle = P.brass;
    c.fillRect(x - 12, y - 15, 24, 28);
    c.fillStyle = '#ffe9a8';
    c.fillRect(x - 8, y - 12, 16, 22);
    c.fillStyle = '#2a1c10';
    c.fillRect(x - 14, y + 13, 28, 5);
  } else {
    // Brass key: bow + shaft + teeth.
    c.strokeStyle = P.brassLight;
    c.lineWidth = 5;
    c.beginPath(); c.arc(x - 12, y, 8, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x + 16, y); c.stroke();
    c.beginPath(); c.moveTo(x + 10, y); c.lineTo(x + 10, y + 8); c.stroke();
    c.beginPath(); c.moveTo(x + 16, y); c.lineTo(x + 16, y + 8); c.stroke();
  }
}

function drawInventory(c, g) {
  const y = 724;
  c.fillStyle = P.hud;
  c.fillRect(0, y, W, H - y);
  c.fillStyle = P.brass;
  c.fillRect(0, y, W, 3);
  c.fillStyle = P.brassLight;
  c.font = 'bold 15px "Trebuchet MS", sans-serif';
  c.textAlign = 'left'; c.textBaseline = 'middle';
  c.fillText('INVENTORY', 20, y + 38);
  let sx = 150;
  for (const item of g.inventory) {
    c.fillStyle = item.have ? 'rgba(217, 164, 65, 0.18)' : 'rgba(255,255,255,0.05)';
    rr(c, sx, y + 12, 150, 52, 8); c.fill();
    if (item.have) {
      c.strokeStyle = P.brass; c.lineWidth = 1.5;
      rr(c, sx, y + 12, 150, 52, 8); c.stroke();
      drawItemIcon(c, item.id, sx + 30, y + 38);
    } else {
      c.strokeStyle = 'rgba(244, 234, 210, 0.35)';
      c.setLineDash([5, 5]);
      c.lineWidth = 1.5;
      rr(c, sx, y + 12, 150, 52, 8); c.stroke();
      c.setLineDash([]);
    }
    c.fillStyle = item.have ? P.cream : 'rgba(244, 234, 210, 0.45)';
    c.font = 'bold 16px "Trebuchet MS", sans-serif';
    c.textAlign = 'left';
    c.fillText(item.have ? item.name : '???', sx + 52, y + 39);
    sx += 164;
  }
  c.fillStyle = 'rgba(244, 234, 210, 0.6)';
  c.font = '15px "Trebuchet MS", sans-serif';
  c.textAlign = 'right';
  c.fillText('Click the cat to talk  ·  M mute  ·  P pause', 1260, y + 38);
}

function drawDialog(c, g) {
  if (!g.dialogOpen) return;
  const d = DIALOG;
  c.fillStyle = P.panel;
  rr(c, d.x, d.y, d.w, d.h, 12); c.fill();
  c.strokeStyle = P.panelEdge; c.lineWidth = 2; c.stroke();
  // Speaker.
  c.fillStyle = P.brassLight;
  c.font = 'bold 17px Georgia, serif';
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.fillText('MARMALADE THE CAT', d.x + 20, d.y + 30);
  c.fillStyle = 'rgba(244, 234, 210, 0.6)';
  c.font = '14px "Trebuchet MS", sans-serif';
  c.textAlign = 'right';
  c.fillText(`${g.dialogLine + 1} / ${CAT_LINES.length}`, d.x + d.w - 66, d.y + 30);
  // Text.
  c.fillStyle = P.cream;
  c.font = '20px Georgia, serif';
  c.textAlign = 'left';
  const lines = wrap(c, CAT_LINES[g.dialogLine], d.w - 100);
  lines.forEach((ln, i) => c.fillText(ln, d.x + 20, d.y + 60 + i * 27));
  // Next / close buttons (always lit, never blinking).
  for (const [b, label] of [[DIALOG_NEXT, '›'], [DIALOG_CLOSE, '×']]) {
    c.fillStyle = 'rgba(217, 164, 65, 0.25)';
    rr(c, b.x, b.y, b.w, b.h, 8); c.fill();
    c.strokeStyle = P.brass; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = P.brassLight;
    c.font = 'bold 24px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, b.x + b.w / 2, b.y + b.h / 2 + 1);
  }
  c.fillStyle = 'rgba(244, 234, 210, 0.55)';
  c.font = '13px "Trebuchet MS", sans-serif';
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.fillText('Click the cat or › for the next hint', d.x + 20, d.y + d.h - 12);
}

function drawToast(c, g) {
  if (g.toastT <= 0 || !g.toast) return;
  c.font = '19px Georgia, serif';
  const w = Math.min(c.measureText(g.toast).width + 44, 900);
  const x = (W - w) / 2;
  const y = 196;
  c.globalAlpha = Math.min(1, g.toastT);
  c.fillStyle = P.panel;
  rr(c, x, y, w, 40, 10); c.fill();
  c.strokeStyle = P.brass; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = P.cream;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(g.toast, W / 2, y + 21);
  c.globalAlpha = 1;
}

// --- screens -----------------------------------------------------------------
function drawTitle(c, g) {
  c.fillStyle = 'rgba(12, 8, 5, 0.55)';
  c.fillRect(0, 56, W, 668);
  c.fillStyle = P.brassLight;
  c.font = 'bold 64px Georgia, serif';
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.fillText('THE CLOCKWORK ATTIC', 640, 250);
  c.fillStyle = P.cream;
  c.font = 'italic 26px Georgia, serif';
  c.fillText('A tiny point-and-click mystery', 640, 296);
  // How to play.
  c.fillStyle = P.panel;
  rr(c, 340, 340, 600, 190, 14); c.fill();
  c.strokeStyle = P.panelEdge; c.lineWidth = 2; c.stroke();
  c.fillStyle = P.cream;
  c.font = '21px Georgia, serif';
  c.textAlign = 'center';
  c.fillText('Click the drawer, the clock, the chest — and the cat.', 640, 384);
  c.fillText('Find the brass key  →  wind the clock  →  open the chest.', 640, 420);
  c.fillStyle = P.brassLight;
  c.font = '19px "Trebuchet MS", sans-serif';
  c.fillText('ENTER start  ·  M mute  ·  P pause', 640, 468);
  c.fillStyle = 'rgba(244, 234, 210, 0.7)';
  c.font = '17px "Trebuchet MS", sans-serif';
  c.fillText('Mouse + keyboard · runs offline in a desktop browser', 640, 500);
  // Start button (always lit).
  const b = START_BUTTON;
  c.fillStyle = '#8a5a1e';
  rr(c, b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 12); c.fill();
  c.strokeStyle = P.brassLight; c.lineWidth = 2.5; c.stroke();
  c.fillStyle = '#fff3d0';
  c.font = 'bold 26px Georgia, serif';
  c.textBaseline = 'middle';
  c.fillText('BEGIN THE MYSTERY', b.x, b.y + 1);
  c.textBaseline = 'alphabetic';
}

function drawWin(c, g) {
  c.fillStyle = 'rgba(12, 8, 5, 0.6)';
  c.fillRect(0, 56, W, 668);
  c.fillStyle = P.panel;
  rr(c, 340, 150, 600, 430, 16); c.fill();
  c.strokeStyle = P.panelEdge; c.lineWidth = 2.5; c.stroke();
  c.fillStyle = P.brassLight;
  c.font = 'bold 44px Georgia, serif';
  c.textAlign = 'center';
  c.fillText('THE MUSIC BOX SINGS!', 640, 224);
  c.fillStyle = P.cream;
  c.font = '21px Georgia, serif';
  c.fillText('The chest swings open. Inside, the Starlight Music Box', 640, 272);
  c.fillText('plays the tune the attic had forgotten.', 640, 302);
  // Little music box + notes.
  c.fillStyle = '#3a2c6a';
  rr(c, 590, 330, 100, 56, 8); c.fill();
  c.strokeStyle = P.brassLight; c.lineWidth = 2; c.stroke();
  c.fillStyle = P.brassLight;
  c.beginPath(); c.arc(640, 358, 13, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#3a2c6a';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    c.beginPath();
    c.moveTo(640 + Math.cos(a) * 4, 358 + Math.sin(a) * 4);
    c.lineTo(640 + Math.cos(a) * 12, 358 + Math.sin(a) * 12);
    c.lineTo(640 + Math.cos(a + 0.5) * 4, 358 + Math.sin(a + 0.5) * 4);
    c.closePath(); c.fill();
  }
  c.fillStyle = P.brassLight;
  c.font = 'bold 26px Georgia, serif';
  const bob = Math.sin(g.t * 2.5) * 5;
  c.fillText('♪', 560, 350 + bob);
  c.fillText('♫', 720, 340 - bob);
  c.fillText('♪', 700, 396 + bob);
  // Stats.
  c.fillStyle = P.cream;
  c.font = '20px "Trebuchet MS", sans-serif';
  c.fillText(`Solved in ${fmtTime(g.winTime)}  ·  ${g.clicks} clicks`, 640, 428);
  c.fillText('Treasure: the Starlight Music Box', 640, 460);
  c.fillStyle = 'rgba(244, 234, 210, 0.7)';
  c.font = '17px "Trebuchet MS", sans-serif';
  c.fillText('Marmalade purrs. The attic is quiet again — for now.', 640, 496);
  // Play-again button (always lit).
  const b = AGAIN_BUTTON;
  c.fillStyle = '#8a5a1e';
  rr(c, b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 12); c.fill();
  c.strokeStyle = P.brassLight; c.lineWidth = 2.5; c.stroke();
  c.fillStyle = '#fff3d0';
  c.font = 'bold 26px Georgia, serif';
  c.textBaseline = 'middle';
  c.fillText('PLAY AGAIN  (ENTER)', b.x, b.y + 1);
  c.textBaseline = 'alphabetic';
}

function drawPause(c) {
  c.fillStyle = 'rgba(12, 8, 5, 0.65)';
  c.fillRect(0, 56, W, 668);
  c.fillStyle = P.cream;
  c.font = 'bold 48px Georgia, serif';
  c.textAlign = 'center';
  c.fillText('PAUSED', 640, 380);
  c.font = '22px Georgia, serif';
  c.fillText('Press P to resume', 640, 424);
}

export function drawScene(g) {
  const c = g.ctx;
  c.clearRect(0, 0, W, H);
  drawRoom(c, g);
  drawDesk(c, g);
  drawClock(c, g);
  drawChest(c, g);
  drawCat(c, g);
  drawDust(c, g);
  drawHotspots(c, g);
  drawHUD(c, g);
  drawToast(c, g);
  drawDialog(c, g);
  drawInventory(c, g);
  if (g.phase === PHASE.TITLE) drawTitle(c, g);
  if (g.phase === PHASE.WIN) drawWin(c, g);
  if (g.paused && g.phase === PHASE.PLAY) drawPause(c);
}
