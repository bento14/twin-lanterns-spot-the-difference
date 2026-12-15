// Code-painted scenes. Each painter draws the same picture twice; when
// `twin` is true it quietly changes exactly the spots listed in scenes.js.
import { PANEL_W, PANEL_H } from './scenes.js';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function circ(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
}
function box(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function rbox(c, x, y, w, h, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill();
}
function stroke(c, pts, color, width, close = false) {
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  if (close) c.closePath();
  c.stroke();
}
function skyGrad(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  box(c, 0, 0, PANEL_W, PANEL_H, g);
}
function cloud(c, x, y, s, fill) {
  ell(c, x, y, 34 * s, 15 * s, fill); ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill); ell(c, x + 2 * s, y - 9 * s, 22 * s, 13 * s, fill);
}
function gull(c, x, y, s, color) {
  stroke(c, [[x - 13 * s, y], [x - 4 * s, y - 6 * s], [x, y]], color, 2.4 * s);
  stroke(c, [[x, y], [x + 5 * s, y - 6 * s], [x + 14 * s, y - 1 * s]], color, 2.4 * s);
}
function star(c, x, y, r, fill) {
  c.fillStyle = fill; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
function pine(c, x, y, h, dark, light) {
  box(c, x - 4, y - h * 0.14, 8, h * 0.16, '#5b3a29');
  for (let i = 0; i < 4; i++) {
    const w = h * (0.42 - i * 0.085), ty = y - h * 0.12 - i * h * 0.2;
    tri(c, x - w / 2, ty, x + w / 2, ty, x, ty - h * 0.3, i % 2 ? light : dark);
  }
}
function speckles(c, seed, n, y0, y1, color, rMax = 2.2) {
  const rand = rng(seed);
  for (let i = 0; i < n; i++) circ(c, rand() * PANEL_W, y0 + rand() * (y1 - y0), 0.7 + rand() * rMax, color);
}

/* ---------------- Harbor Dawn ---------------- */
function paintHarbor(c, twin, t) {
  skyGrad(c, [[0, '#7ec8e3'], [0.42, '#f7c8a0'], [0.62, '#ffd9a0'], [1, '#2a7f9e']]);
  // sun (diff 1: smaller + orange in the twin)
  const sunR = twin ? 24 : 34;
  circ(c, 472, 78, sunR + 14, '#fff3b055');
  circ(c, 472, 78, sunR, twin ? '#f3722c' : '#ffd60a');
  circ(c, 472, 78, sunR * 0.72, twin ? '#f8961e' : '#ffe45e');
  cloud(c, 120, 52, 0.9, '#ffffffd9'); cloud(c, 330, 40, 0.7, '#ffffffc9');
  cloud(c, 540, 130, 0.65, '#ffe8d6cc'); cloud(c, 250, 104, 0.55, '#ffffffb8');
  // gulls (diff 5: one missing)
  gull(c, 150, 92, 1, '#33566b'); gull(c, 392, 120, 0.8, '#33566b'); gull(c, 520, 170, 0.7, '#33566b');
  if (!twin) gull(c, 206, 66, 1.1, '#26455a');
  // distant headland + sea
  tri(c, 0, 252, 210, 196, 360, 252, '#5b8a72');
  tri(c, 330, 252, 500, 210, 580, 252, '#6b9a7d');
  box(c, 0, 248, PANEL_W, 187, '#1d7a9c');
  const sea = c.createLinearGradient(0, 248, 0, 435);
  sea.addColorStop(0, '#35a3c4'); sea.addColorStop(1, '#14586e');
  box(c, 0, 248, PANEL_W, 187, sea);
  const rand = rng(41);
  c.strokeStyle = '#ffffff66'; c.lineWidth = 2; c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const y = 258 + rand() * 150, x = rand() * 560, w = 12 + rand() * 30;
    const bob = Math.sin(t / 900 + i) * 2;
    c.beginPath(); c.moveTo(x, y + bob); c.quadraticCurveTo(x + w / 2, y - 4 + bob, x + w, y + bob); c.stroke();
  }
  ell(c, 472, 300, 42, 90, '#ffd60a2e'); // sun glitter path
  // lighthouse on rocks (diff 2: a stripe vanishes)
  ell(c, 96, 316, 74, 24, '#6d6875'); ell(c, 62, 306, 40, 18, '#857f8f'); ell(c, 132, 308, 38, 16, '#5d5766');
  for (let i = 0; i < 5; i++) {
    const y = 300 - i * 34, w = 46 - i * 4;
    const red = i % 2 === 0 && !(twin && i === 2);
    box(c, 96 - w / 2, y - 34, w, 34, red ? '#e63946' : '#f8f4ec');
  }
  box(c, 74, 118, 44, 12, '#33415c');
  rbox(c, 82, 92, 28, 28, 4, '#ffe45e'); box(c, 93, 92, 5, 28, '#33415c');
  tri(c, 72, 92, 120, 92, 96, 66, '#e63946');
  circ(c, 96, 62, 5, '#33415c');
  rbox(c, 88, 262, 16, 26, 7, '#33415c'); circ(c, 100, 276, 2.4, '#ffd60a');
  // cottages right (diff 7: window goes dark)
  for (const [hx, col, roof] of [[468, '#f4e1c1', '#b5654d'], [522, '#e8f0e4', '#7a5c48']]) {
    box(c, hx, 208, 52, 48, col); tri(c, hx - 5, 210, hx + 57, 210, hx + 26, 182, roof);
    box(c, hx + 38, 186, 9, 18, '#8d8577');
  }
  rbox(c, 504, 212, 20, 20, 3, twin ? '#33415c' : '#ffd60a');
  stroke(c, [[514, 212], [514, 232]], '#8d6e63', 2.5); stroke(c, [[504, 222], [524, 222]], '#8d6e63', 2.5);
  rbox(c, 534, 214, 16, 16, 3, '#ffe9a8'); rbox(c, 478, 228, 15, 28, 3, '#7a4a35');
  // big sailboat (diff 3: sail colour)
  const bobA = Math.sin(t / 1100) * 2.5;
  c.save(); c.translate(0, bobA);
  stroke(c, [[292, 338], [292, 228]], '#5b3a29', 5);
  tri(c, 298, 236, 298, 330, 356, 330, twin ? '#2ec4b6' : '#fff8ec');
  tri(c, 286, 248, 286, 330, 240, 330, twin ? '#fff8ec' : '#ffd9a0');
  tri(c, 292, 228, 292, 242, 314, 235, '#e63946');
  c.fillStyle = '#9c4a2f'; c.beginPath();
  c.moveTo(232, 338); c.lineTo(360, 338); c.lineTo(338, 364); c.lineTo(254, 364); c.closePath(); c.fill();
  box(c, 232, 332, 128, 8, '#c97b4a');
  for (const px of [262, 292, 322]) circ(c, px, 350, 6, '#ffe9a8');
  c.restore();
  ell(c, 296, 372, 62, 7, '#ffffff40');
  // little boat (diff 4: flag gone)
  const bobB = Math.cos(t / 1000) * 2.5;
  c.save(); c.translate(0, bobB);
  stroke(c, [[448, 322], [448, 246]], '#5b3a29', 4);
  tri(c, 454, 256, 454, 316, 494, 316, '#a8dadc');
  tri(c, 442, 266, 442, 316, 412, 316, '#f1fa8c');
  if (!twin) tri(c, 448, 246, 448, 260, 472, 253, '#ffd60a');
  c.fillStyle = '#1d6f77'; c.beginPath();
  c.moveTo(404, 322); c.lineTo(500, 322); c.lineTo(482, 344); c.lineTo(420, 344); c.closePath(); c.fill();
  c.restore();
  ell(c, 452, 352, 48, 6, '#ffffff38');
  // buoy (diff 6: red -> green)
  const bobC = Math.sin(t / 700) * 3;
  tri(c, 152, 340 + bobC, 132, 388 + bobC, 172, 388 + bobC, twin ? '#2a9d5c' : '#e63946');
  box(c, 140, 364 + bobC, 24, 9, '#fff8ec');
  circ(c, 152, 338 + bobC, 6, '#ffd60a');
  ell(c, 152, 392, 30, 6, '#ffffff45');
  // dock, crates, barrels (diff 8: extra barrel), lantern post, rope
  box(c, 0, 402, PANEL_W, 33, '#8a5a3b');
  for (let x = 0; x < PANEL_W; x += 46) box(c, x, 402, 3, 33, '#6e452a');
  box(c, 0, 398, PANEL_W, 6, '#a9714b');
  rbox(c, 36, 366, 40, 34, 3, '#c98f4e'); stroke(c, [[36, 366], [76, 400]], '#9a6a35', 3);
  stroke(c, [[76, 366], [36, 400]], '#9a6a35', 3);
  rbox(c, 84, 376, 32, 24, 3, '#b57e42');
  const barrel = (x) => {
    rbox(c, x, 368, 30, 34, 9, '#9c6642');
    box(c, x, 378, 30, 4, '#5b3a29'); box(c, x, 392, 30, 4, '#5b3a29');
    ell(c, x + 15, 369, 14, 4, '#c98f4e');
  };
  barrel(326);
  if (twin) barrel(363);
  stroke(c, [[470, 402], [470, 330]], '#4a3222', 6);
  stroke(c, [[470, 334], [496, 334]], '#4a3222', 5);
  rbox(c, 486, 334, 20, 26, 5, '#33415c'); rbox(c, 490, 338, 12, 18, 3, '#ffe45e');
  circ(c, 496, 347, 17, '#ffe45e33');
  stroke(c, [[120, 402], [170, 416], [230, 404]], '#d9c39a', 4);
  circ(c, 540, 384, 14, '#fff8ec');
  c.strokeStyle = '#e63946'; c.lineWidth = 8;
  for (const a of [0.4, 1.97, 3.54, 5.11]) {
    c.beginPath(); c.arc(540, 384, 11, a, a + 0.85); c.stroke();
  }
  circ(c, 540, 384, 6.5, '#1d7a9c');
  speckles(c, 7, 60, 404, 432, '#00000022', 1.6);
}

/* ---------------- Night Market ---------------- */
function lantern(c, x, y, r, body, glow) {
  circ(c, x, y, r * 1.7, glow);
  ell(c, x, y, r, r * 1.18, body);
  c.strokeStyle = '#00000030'; c.lineWidth = 1.6;
  for (const k of [-0.55, 0, 0.55]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(r * k) + 2, r * 1.16, 0, 0, 7); c.stroke();
  }
  box(c, x - r * 0.42, y - r * 1.32, r * 0.84, 5, '#8a5a1e');
  box(c, x - r * 0.42, y + r * 1.18, r * 0.84, 5, '#8a5a1e');
  stroke(c, [[x, y + r * 1.25], [x, y + r * 1.75]], '#ffd60a', 2.5);
}
function paintMarket(c, twin, t) {
  skyGrad(c, [[0, '#141b3d'], [0.55, '#2b2a5e'], [0.8, '#4a2a5e'], [1, '#2a1a3a']]);
  speckles(c, 99, 130, 6, 190, '#ffffffcc', 1.5);
  // moon (diff 2: bite taken out)
  circ(c, 500, 58, 30, '#fff3b033'); circ(c, 500, 58, 24, '#fdf6d8');
  circ(c, 492, 50, 5, '#e8ddb0'); circ(c, 508, 66, 4, '#e8ddb0');
  if (twin) circ(c, 516, 48, 19, '#1c2150');
  // rooftops silhouette
  c.fillStyle = '#1e1a3d';
  c.beginPath(); c.moveTo(0, 190);
  for (const [x, y] of [[60, 150], [130, 178], [200, 138], [280, 172], [350, 146], [430, 176], [500, 150], [580, 182], [580, 435], [0, 435]]) c.lineTo(x, y);
  c.closePath(); c.fill();
  const rand = rng(12);
  for (let i = 0; i < 26; i++) rbox(c, rand() * 560 + 6, 168 + rand() * 60, 9, 12, 2, rand() > 0.4 ? '#ffd60a99' : '#ffffff2e');
  // string lights (diff 4: one bulb out)
  for (const [x0, x1, sag] of [[10, 290, 46], [290, 570, 52]]) {
    c.strokeStyle = '#0d0a24'; c.lineWidth = 2.5; c.beginPath();
    c.moveTo(x0, 84); c.quadraticCurveTo((x0 + x1) / 2, 84 + sag * 2, x1, 84); c.stroke();
    for (let i = 1; i < 10; i++) {
      const u = i / 10, x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * (x0 + x1) / 2 + u * u * x1;
      const y = (1 - u) * (1 - u) * 84 + 2 * (1 - u) * u * (84 + sag * 2) + u * u * 84;
      const isDiff = Math.abs(x - 330) < 16 && Math.abs(y - 128) < 18;
      const lit = !(twin && isDiff);
      if (lit) circ(c, x, y + 9, 11, '#ffd60a30');
      circ(c, x, y + 9, 5, lit ? ['#ffd60a', '#ff8fa3', '#7bf1a8', '#90e0ef'][i % 4] : '#3a3a55');
      box(c, x - 2, y, 4, 6, '#0d0a24');
    }
  }
  // hanging lanterns (diff 1: red -> teal)
  stroke(c, [[84, 40], [84, 62]], '#0d0a24', 3);
  lantern(c, 84, 92, 21, twin ? '#2ec4b6' : '#e63946', twin ? '#2ec4b633' : '#e6394633');
  stroke(c, [[238, 30], [238, 48]], '#0d0a24', 3);
  lantern(c, 238, 72, 16, '#ff9f1c', '#ff9f1c2e');
  stroke(c, [[420, 36], [420, 56]], '#0d0a24', 3);
  lantern(c, 420, 82, 18, '#ff70a6', '#ff70a62e');
  // sign (diff 9: star gone)
  stroke(c, [[528, 104], [528, 122]], '#0d0a24', 3);
  rbox(c, 496, 122, 64, 56, 8, '#7a2e2e'); rbox(c, 502, 128, 52, 44, 6, '#a63d40');
  if (!twin) star(c, 528, 150, 17, '#ffd60a');
  else circ(c, 528, 150, 8, '#ffd60a');
  // left stall: awning (diff 3: stripes flip), counter, fruit (diff 6)
  box(c, 66, 238, 204, 132, '#4a2c4a');
  for (let i = 0; i < 7; i++) {
    const colA = twin ? '#2ec4b6' : '#e63946', colB = '#f8f4ec';
    c.fillStyle = i % 2 ? colA : colB;
    c.beginPath();
    c.moveTo(56 + i * 32, 238); c.lineTo(88 + i * 32, 238); c.lineTo(168 + i * 9, 188); c.lineTo(140 + i * 9, 188);
    c.closePath(); c.fill();
  }
  for (let i = 0; i < 7; i++) ell(c, 72 + i * 32, 240, 16, 8, i % 2 ? '#c92a3a' : '#e8ddc8');
  box(c, 60, 336, 216, 14, '#8a5a3b'); box(c, 66, 350, 204, 52, '#6e452a');
  for (let x = 78; x < 270; x += 34) box(c, x, 352, 3, 48, '#59371f');
  // jars + fruit piles on counter
  for (const [jx, col] of [[92, '#90e0ef'], [118, '#ffb703'], [144, '#ff70a6']]) {
    rbox(c, jx, 306, 20, 30, 5, col); box(c, jx + 3, 300, 14, 7, '#5b3a29');
  }
  const oranges = [[226, 328], [246, 328], [266, 328], [236, 312], [256, 312], [246, 296]];
  oranges.forEach(([ox, oy], i) => {
    if (twin && i === 5) return;
    circ(c, ox, oy, 13, '#fb8500'); circ(c, ox - 4, oy - 5, 4, '#ffb703');
    ell(c, ox + 3, oy - 13, 6, 3, '#2a9d5c', -0.5);
  });
  for (const [ax, ay] of [[186, 328], [204, 328], [195, 312]]) { circ(c, ax, ay, 11, '#d90429'); stroke(c, [[ax, ay - 10], [ax + 3, ay - 16]], '#5b3a29', 2.5); }
  // right stall: umbrella (diff 5), steamer + steam (diff 8)
  box(c, 356, 300, 190, 102, '#3d2b52');
  box(c, 350, 336, 202, 14, '#8a5a3b'); box(c, 356, 350, 190, 52, '#5d3a24');
  stroke(c, [[452, 336], [452, 232]], '#4a3222', 5);
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i * Math.PI) / 6, a1 = Math.PI + ((i + 1) * Math.PI) / 6;
    c.fillStyle = i % 2 ? (twin ? '#9d4edd' : '#2ec4b6') : (twin ? '#c77dff' : '#ffd60a');
    c.beginPath(); c.moveTo(452, 238);
    c.arc(452, 238, 96, a0, a1); c.closePath(); c.fill();
  }
  circ(c, 452, 140, 6, '#e63946');
  // bamboo steamer stack
  for (let i = 0; i < 3; i++) { rbox(c, 368, 316 - i * 17, 60, 16, 6, i % 2 ? '#d9a05b' : '#c98f4e'); }
  ell(c, 398, 264, 30, 8, '#e8b877');
  for (const dx of [-16, 0, 16]) ell(c, 398 + dx, 258, 11, 7, '#fff8ec');
  if (!twin) {
    c.strokeStyle = '#ffffffb8'; c.lineWidth = 4; c.lineCap = 'round';
    const wob = Math.sin(t / 600) * 3;
    c.beginPath(); c.moveTo(398, 246);
    c.bezierCurveTo(386 + wob, 228, 410 - wob, 216, 398, 196); c.stroke();
    c.beginPath(); c.moveTo(380, 248);
    c.bezierCurveTo(372 + wob, 234, 388 - wob, 226, 380, 210); c.stroke();
  }
  // hanging goods + bowls right counter
  for (const [bx, col] of [[478, '#e63946'], [506, '#2ec4b6'], [534, '#ffb703']]) {
    ell(c, bx, 322, 15, 8, col); ell(c, bx, 318, 12, 5, '#fff8ec');
  }
  for (let i = 0; i < 4; i++) lantern(c, 376 + i * 52, 282, 9, ['#e63946', '#ffb703', '#2ec4b6', '#ff70a6'][i], '#ffffff14');
  // shoppers (simple happy figures)
  const person = (x, y, coat, skin, hat) => {
    ell(c, x, y + 34, 17, 26, coat); circ(c, x, y, 13, skin);
    ell(c, x, y - 11, 15, 6, hat); box(c, x - 9, y - 20, 18, 10, hat);
    circ(c, x - 4, y - 1, 1.8, '#26221f'); circ(c, x + 5, y - 1, 1.8, '#26221f');
    c.strokeStyle = '#26221f'; c.lineWidth = 2;
    c.beginPath(); c.arc(x + 1, y + 3, 5, 0.3, 2.6); c.stroke();
  };
  person(306, 352, '#4361ee', '#f2c49b', '#ffd60a');
  person(560, 366, '#e63946', '#c68642', '#2ec4b6');
  // cobbled ground + cat (diff 7)
  box(c, 0, 402, PANEL_W, 33, '#241a3d');
  const cob = rng(5);
  for (let i = 0; i < 34; i++) ell(c, cob() * 580, 406 + cob() * 26, 16 + cob() * 14, 5, '#34265a');
  if (!twin) {
    ell(c, 96, 388, 26, 15, '#f4a261'); circ(c, 72, 376, 13, '#f4a261');
    tri(c, 62, 368, 66, 354, 74, 366, '#f4a261'); tri(c, 74, 366, 84, 354, 86, 368, '#f4a261');
    tri(c, 65, 365, 67, 358, 71, 364, '#ffb4a2');
    circ(c, 68, 375, 2.2, '#26221f'); circ(c, 78, 375, 2.2, '#26221f');
    stroke(c, [[120, 386], [140, 374], [138, 356]], '#f4a261', 7);
    stroke(c, [[88, 378], [88, 396]], '#d97c3f', 4); stroke(c, [[104, 378], [104, 396]], '#d97c3f', 4);
  } else {
    ell(c, 96, 394, 30, 8, '#00000033');
    rbox(c, 78, 382, 36, 18, 4, '#8a5a3b');
  }
  speckles(c, 21, 40, 404, 432, '#ffd60a22', 1.4);
}

/* ---------------- Alpine Cabin ---------------- */
function paintAlpine(c, twin, t) {
  skyGrad(c, [[0, '#1d3557'], [0.5, '#457b9d'], [0.78, '#a8dadc'], [1, '#f1faee']]);
  speckles(c, 77, 90, 6, 170, '#ffffffd9', 1.4);
  // moon (diff 1: crescent in twin)
  circ(c, 486, 66, 34, '#fff3b02e'); circ(c, 486, 66, 25, '#fdf6d8');
  circ(c, 478, 58, 5, '#e8ddb0'); circ(c, 494, 76, 4, '#e8ddb0');
  if (twin) circ(c, 500, 56, 21, '#274a73');
  // mountains with snow caps
  tri(c, -30, 300, 150, 110, 330, 300, '#5d7a99');
  tri(c, 108, 152, 150, 110, 194, 154, '#ffffff');
  tri(c, 102, 160, 150, 110, 198, 162, '#eaf6fb');
  tri(c, 300, 300, 470, 130, 620, 300, '#4a6a8a');
  tri(c, 432, 168, 470, 130, 510, 170, '#ffffff');
  tri(c, 160, 300, 300, 180, 440, 300, '#6b8cae');
  tri(c, 268, 208, 300, 180, 334, 210, '#f4fbff');
  // snowy ground
  c.fillStyle = '#eef7fc'; c.beginPath();
  c.moveTo(0, 318); c.quadraticCurveTo(160, 292, 320, 314);
  c.quadraticCurveTo(470, 332, 580, 312); c.lineTo(580, 435); c.lineTo(0, 435);
  c.closePath(); c.fill();
  ell(c, 120, 398, 130, 26, '#dceef8'); ell(c, 470, 410, 140, 24, '#dceef8');
  // pine forest (diff 5: star on the tall pine)
  pine(c, 44, 330, 130, '#1d5c46', '#2a7a5c');
  pine(c, 120, 322, 168, '#17503c', '#237052');
  if (!twin) star(c, 120, 150, 15, '#ffd60a');
  pine(c, 186, 330, 104, '#1d5c46', '#2a7a5c');
  pine(c, 556, 336, 120, '#17503c', '#237052');
  pine(c, 18, 392, 92, '#237052', '#2f8a68');
  for (const [sx, sy] of [[120, 210], [96, 252], [146, 262], [44, 268], [556, 282]]) {
    ell(c, sx, sy, 20, 6, '#ffffffd9');
  }
  for (const [ox, oy, col] of [[104, 232, '#e63946'], [138, 282, '#ffb703'], [112, 296, '#ff70a6'], [44, 300, '#ffb703']]) {
    circ(c, ox, oy, 5, col);
  }
  // cabin
  box(c, 232, 238, 196, 116, '#8a5a3b');
  for (let y = 252; y < 354; y += 16) box(c, 232, y, 196, 3, '#6e452a');
  tri(c, 214, 244, 446, 244, 330, 168, '#6e3b2a');
  tri(c, 214, 244, 446, 244, 330, 168, '#00000000');
  c.fillStyle = '#ffffff'; c.beginPath();
  c.moveTo(214, 244); c.lineTo(330, 168); c.lineTo(446, 244); c.lineTo(424, 244);
  c.lineTo(330, 184); c.lineTo(238, 244); c.closePath(); c.fill();
  // chimney + smoke (diff 2: curls the other way)
  box(c, 306, 128, 26, 52, '#9c6642'); box(c, 302, 122, 34, 10, '#7a4a35');
  const dir = twin ? -1 : 1, wob = Math.sin(t / 800) * 3;
  for (let i = 0; i < 4; i++) {
    const sy = 112 - i * 17, sx = 319 + dir * i * 13 + wob * (i / 3);
    circ(c, sx, sy, 9 + i * 4, `rgba(255,255,255,${0.85 - i * 0.16})`);
  }
  // windows (diff 3: left window dark), door + wreath (diff 4: bow gone)
  rbox(c, 246, 246, 34, 34, 4, twin ? '#33415c' : '#ffd60a');
  stroke(c, [[263, 246], [263, 280]], '#6e452a', 3); stroke(c, [[246, 263], [280, 263]], '#6e452a', 3);
  rbox(c, 382, 246, 34, 34, 4, '#ffe9a8');
  stroke(c, [[399, 246], [399, 280]], '#6e452a', 3); stroke(c, [[382, 263], [416, 263]], '#6e452a', 3);
  box(c, 238, 282, 50, 8, '#ffffff'); box(c, 374, 282, 50, 8, '#ffffff');
  rbox(c, 330, 258, 52, 96, 6, '#5d3a24');
  stroke(c, [[356, 262], [356, 350]], '#4a2c18', 3);
  circ(c, 374, 310, 4, '#ffd60a');
  c.strokeStyle = '#2a7a5c'; c.lineWidth = 9;
  c.beginPath(); c.arc(356, 286, 15, 0, 7); c.stroke();
  for (const [bx, by] of [[344, 276], [368, 276], [356, 300], [342, 292], [370, 292]]) circ(c, bx, by, 3.4, '#e63946');
  if (!twin) {
    tri(c, 356, 302, 342, 314, 350, 318, '#e63946');
    tri(c, 356, 302, 370, 314, 362, 318, '#e63946');
    circ(c, 356, 303, 4.5, '#c92a3a');
  }
  // wood pile + axe stump
  for (let i = 0; i < 6; i++) {
    const lx = 246 + (i % 3) * 22, ly = 332 - Math.floor(i / 3) * 17;
    circ(c, lx, ly, 10, '#c98f4e'); circ(c, lx, ly, 6, '#e0aa6e'); circ(c, lx, ly, 2.4, '#9a6a35');
  }
  // woodshed right with icicles (diff 9: one melts)
  box(c, 478, 252, 86, 84, '#7a4a35');
  for (let y = 266; y < 336; y += 15) box(c, 478, y, 86, 3, '#5d3a24');
  tri(c, 466, 254, 576, 254, 521, 212, '#5d3a24');
  c.fillStyle = '#ffffff'; c.beginPath();
  c.moveTo(466, 254); c.lineTo(521, 212); c.lineTo(576, 254); c.lineTo(558, 254);
  c.lineTo(521, 226); c.lineTo(486, 254); c.closePath(); c.fill();
  rbox(c, 500, 282, 42, 54, 4, '#4a2c18');
  for (const [ix, len] of [[486, 20], [504, 28], [528, 24], [550, 18], [566, 26]]) {
    if (twin && ix === 528) continue;
    tri(c, ix - 4, 252, ix + 4, 252, ix, 252 + len, '#cdeffd');
  }
  // fence + footprints
  for (let x = 8; x < 220; x += 34) { box(c, x, 344, 7, 34, '#8a5a3b'); ell(c, x + 3, 343, 7, 4, '#ffffff'); }
  box(c, 4, 356, 224, 6, '#a9714b');
  const fp = rng(3);
  for (let i = 0; i < 9; i++) ell(c, 330 + i * 16 + fp() * 6, 366 + (i % 2) * 12, 6, 3.4, '#c9e2f2', 0.4);
  // snowman (diff 6: scarf colour)
  ell(c, 452, 392, 34, 10, '#c9e2f2');
  circ(c, 452, 368, 27, '#ffffff'); circ(c, 452, 326, 19, '#ffffff'); circ(c, 452, 298, 14, '#ffffff');
  circ(c, 447, 295, 2.2, '#26221f'); circ(c, 457, 295, 2.2, '#26221f');
  tri(c, 452, 300, 452, 306, 472, 303, '#fb8500');
  for (const by of [320, 334, 362, 378]) circ(c, 452, by, 3, '#33415c');
  rbox(c, 434, 308, 36, 11, 5, twin ? '#4361ee' : '#e63946');
  rbox(c, 462, 314, 11, 30, 5, twin ? '#4361ee' : '#e63946');
  box(c, 462, 338, 11, 4, '#ffffff88');
  stroke(c, [[428, 330], [402, 312]], '#5b3a29', 4);
  stroke(c, [[410, 318], [402, 302]], '#5b3a29', 3);
  stroke(c, [[476, 330], [500, 314]], '#5b3a29', 4);
  ell(c, 452, 286, 17, 5, '#33415c'); box(c, 440, 262, 24, 24, '#33415c');
  box(c, 440, 278, 24, 7, '#e63946');
  // sled (diff 7: red -> blue)
  const sledCol = twin ? '#4361ee' : '#e63946';
  rbox(c, 128, 366, 96, 13, 6, sledCol);
  for (let x = 140; x < 220; x += 18) box(c, x, 368, 4, 9, '#ffffff55');
  stroke(c, [[138, 392], [226, 392]], '#8d8577', 5);
  stroke(c, [[146, 380], [146, 392]], '#8d8577', 5);
  stroke(c, [[214, 380], [214, 392]], '#8d8577', 5);
  stroke(c, [[226, 392], [240, 380]], '#8d8577', 5);
  stroke(c, [[224, 372], [252, 386]], '#d9c39a', 3.5);
  rbox(c, 152, 344, 40, 24, 5, '#ffb703'); stroke(c, [[172, 344], [172, 368]], '#e63946', 5);
  stroke(c, [[152, 356], [192, 356]], '#e63946', 5);
  // rabbit (diff 8: hopped away)
  if (!twin) {
    ell(c, 64, 338, 20, 14, '#f8f4ec'); circ(c, 46, 326, 11, '#f8f4ec');
    ell(c, 42, 306, 5, 15, '#f8f4ec', -0.25); ell(c, 42, 306, 2.4, 10, '#ffb4a2', -0.25);
    ell(c, 54, 308, 5, 14, '#f8f4ec', 0.3); ell(c, 54, 308, 2.4, 9, '#ffb4a2', 0.3);
    circ(c, 42, 325, 2.2, '#26221f'); circ(c, 36, 330, 2.4, '#ff8fa3');
    circ(c, 84, 332, 7, '#ffffff');
    ell(c, 56, 350, 12, 5, '#e8e0d0');
  } else {
    ell(c, 52, 352, 7, 3.4, '#c9e2f2', 0.4); ell(c, 76, 360, 7, 3.4, '#c9e2f2', 0.4);
    ell(c, 100, 352, 7, 3.4, '#c9e2f2', 0.4);
  }
  // falling snow
  const snow = rng(55);
  for (let i = 0; i < 70; i++) {
    const sx = (snow() * 600 + t / 60 * (0.4 + snow())) % 590 - 5;
    const sy = (snow() * 450 + t / 34) % 440;
    circ(c, sx, sy, 1.4 + snow() * 2, '#ffffffb8');
  }
}

/* ---------------- Coral Reef ---------------- */
function fish(c, x, y, s, body, fin, flip = 1) {
  c.save(); c.translate(x, y); c.scale(flip * s, s);
  ell(c, 0, 0, 26, 14, body);
  tri(c, -24, 0, -42, -14, -42, 14, fin);
  tri(c, -4, -12, 8, -12, 2, -22, fin);
  circ(c, 15, -3, 3.4, '#ffffff'); circ(c, 16, -3, 1.9, '#123');
  c.strokeStyle = '#123a'; c.lineWidth = 2;
  c.beginPath(); c.arc(20, 4, 5, 0.4, 2.2); c.stroke();
  c.restore();
}
function paintReef(c, twin, t) {
  skyGrad(c, [[0, '#48cae4'], [0.45, '#0096c7'], [0.8, '#0077b6'], [1, '#023e8a']]);
  // god rays
  c.fillStyle = '#ffffff1f';
  for (const [rx, rw] of [[60, 46], [200, 64], [360, 50], [500, 70]]) {
    c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx + rw, 0);
    c.lineTo(rx + rw + 90, 435); c.lineTo(rx + 40, 435); c.closePath(); c.fill();
  }
  speckles(c, 31, 90, 10, 400, '#ffffff55', 1.6);
  // distant reef silhouettes
  ell(c, 60, 420, 150, 70, '#005f8f'); ell(c, 540, 426, 170, 76, '#005f8f');
  ell(c, 300, 440, 220, 60, '#006a9e');
  // sandy floor
  c.fillStyle = '#f4e2b8'; c.beginPath();
  c.moveTo(0, 398); c.quadraticCurveTo(180, 376, 340, 394);
  c.quadraticCurveTo(480, 408, 580, 392); c.lineTo(580, 435); c.lineTo(0, 435);
  c.closePath(); c.fill();
  speckles(c, 8, 70, 398, 432, '#d9b978', 1.8);
  // seaweed clumps
  const weed = (x, h, col) => {
    c.strokeStyle = col; c.lineWidth = 8; c.lineCap = 'round';
    for (const dx of [-12, 0, 12]) {
      const sway = Math.sin(t / 900 + x + dx) * 7;
      c.beginPath(); c.moveTo(x + dx, 410);
      c.quadraticCurveTo(x + dx + sway, 410 - h * 0.55, x + dx - sway, 410 - h);
      c.stroke();
    }
  };
  weed(36, 120, '#2a9d5c'); weed(330, 84, '#21865a'); weed(556, 104, '#2a9d5c');
  weed(250, 62, '#35b06e');
  // coral garden left (diff 5: branch grows)
  const coral = (x, y, h, col) => {
    c.strokeStyle = col; c.lineCap = 'round';
    const branch = (bx, by, len, ang, w, depth) => {
      if (!depth) { circ(c, bx, by, w * 0.9, col); return; }
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
      branch(ex, ey, len * 0.72, ang - 0.55, w * 0.72, depth - 1);
      branch(ex, ey, len * 0.72, ang + 0.5, w * 0.72, depth - 1);
    };
    branch(x, y, h, -Math.PI / 2, 11, 4);
  };
  coral(82, 404, twin ? 52 : 34, '#ff70a6');
  coral(150, 408, 26, '#ff9f1c');
  coral(500, 406, 28, '#c77dff');
  ell(c, 210, 402, 34, 16, '#ff8fa3');
  for (let i = 0; i < 9; i++) circ(c, 188 + i * 6, 392 - Math.sin(i) * 5, 4.5, '#ffb4c8');
  // anemone + clownfish
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI - Math.PI;
    stroke(c, [[300, 402], [300 + Math.cos(a) * 22, 402 + Math.sin(a) * 20]], '#ff70a6', 5);
  }
  fish(c, 300, 374, 0.55, '#fb8500', '#e36414');
  // striped hero fish (diff 1: colour swap)
  const hero = twin ? '#4361ee' : '#ffd60a', heroFin = twin ? '#90e0ef' : '#fb8500';
  fish(c, 120, 110, 1.25, hero, heroFin);
  c.save(); c.translate(120, 110); c.scale(1.25, 1.25);
  c.fillStyle = twin ? '#ffd60a' : '#4361ee';
  for (const sx of [-12, 2]) { c.beginPath(); c.ellipse(sx, 0, 5, 13, 0.15, 0, 7); c.fill(); }
  c.restore();
  // small school
  const school = [[210, 70], [248, 92], [196, 104], [520, 150], [486, 172], [64, 176], [96, 196]];
  school.forEach(([fx, fy], i) => {
    const drift = Math.sin(t / 1000 + i * 1.7) * 6;
    fish(c, fx + drift, fy, 0.5, ['#90e0ef', '#ffb4a2', '#b9fbc0'][i % 3], '#ffffff88', i > 2 ? -1 : 1);
  });
  // jellyfish (diff 2: a tentacle missing)
  const jy = 96 + Math.sin(t / 1200) * 6;
  c.fillStyle = '#ffafccbb'; c.beginPath();
  c.arc(430, jy, 34, Math.PI, 0); c.quadraticCurveTo(430, jy + 16, 396, jy);
  c.closePath(); c.fill();
  ell(c, 418, jy - 18, 12, 7, '#ffffff88', -0.5);
  c.strokeStyle = '#ff8fab'; c.lineCap = 'round';
  const tentacles = twin ? [-26, -9, 9, 26] : [-26, -13, 0, 13, 26];
  for (const dx of tentacles) {
    c.lineWidth = 5; c.beginPath(); c.moveTo(430 + dx, jy + 8);
    c.bezierCurveTo(430 + dx - 8, jy + 34, 430 + dx + 8, jy + 52, 430 + dx - 3, jy + 76);
    c.stroke();
  }
  circ(c, 420, jy - 8, 3, '#7a2e4a'); circ(c, 440, jy - 8, 3, '#7a2e4a');
  // turtle (diff 3: shell spot gone)
  const tx = 286 + Math.sin(t / 1600) * 8, ty = 168 + Math.cos(t / 1400) * 5;
  ell(c, tx - 44, ty + 22, 20, 9, '#40916c', 0.7);
  ell(c, tx + 40, ty + 24, 20, 9, '#40916c', -0.6);
  ell(c, tx, ty, 56, 38, '#2d6a4f');
  ell(c, tx, ty - 4, 46, 30, '#40916c');
  const spots = [[-24, -14], [2, -20], [26, -10], [-12, 8], [16, 10]];
  spots.forEach(([sx, sy], i) => {
    if (twin && i === 1) return;
    ell(c, tx + sx, ty + sy, 11, 8, '#74c69d');
  });
  circ(c, tx + 62, ty - 6, 15, '#52b788');
  circ(c, tx + 67, ty - 10, 3, '#123');
  c.strokeStyle = '#123a'; c.lineWidth = 2;
  c.beginPath(); c.arc(tx + 66, ty - 1, 6, 0.3, 2.4); c.stroke();
  ell(c, tx - 58, ty + 2, 10, 6, '#40916c', 0.4);
  // clam with pearl (diff 9)
  ell(c, 150, 240, 44, 20, '#6d6875');
  c.fillStyle = '#b5838d'; c.beginPath();
  c.moveTo(112, 216); c.quadraticCurveTo(150, 176, 188, 216);
  c.quadraticCurveTo(150, 230, 112, 216); c.closePath(); c.fill();
  c.fillStyle = '#e5989b'; c.beginPath();
  c.moveTo(112, 216); c.quadraticCurveTo(150, 244, 188, 216);
  c.quadraticCurveTo(150, 228, 112, 216); c.closePath(); c.fill();
  for (let i = 0; i < 5; i++) stroke(c, [[150, 214], [122 + i * 14, 192]], '#8d5a66', 3);
  if (!twin) { circ(c, 150, 212, 11, '#ffffff'); circ(c, 146, 208, 4, '#ffe9f3'); circ(c, 150, 212, 18, '#ffffff2e'); }
  // bubbles column (diff 4: two popped)
  const bubbles = [[512, 268, 7], [504, 240, 9], [516, 214, 6], [506, 188, 8], [518, 162, 5]];
  bubbles.forEach(([bx, by, br], i) => {
    if (twin && (i === 1 || i === 3)) return;
    const rise = ((t / 28 + i * 37) % 26) - 13;
    c.strokeStyle = '#ffffffcc'; c.lineWidth = 2;
    c.beginPath(); c.arc(bx, by - rise, br, 0, 7); c.stroke();
    circ(c, bx - br * 0.35, by - rise - br * 0.35, br * 0.28, '#ffffff');
  });
  // seahorse (diff 8: swims off)
  if (!twin) {
    c.strokeStyle = '#ffb703'; c.lineCap = 'round'; c.lineWidth = 13;
    c.beginPath(); c.moveTo(352, 268);
    c.bezierCurveTo(330, 292, 374, 306, 358, 330);
    c.bezierCurveTo(348, 346, 330, 340, 334, 326); c.stroke();
    circ(c, 354, 264, 13, '#ffb703');
    tri(c, 362, 258, 384, 264, 362, 272, '#fb8500');
    circ(c, 358, 260, 3, '#123');
    for (let i = 0; i < 4; i++) tri(c, 340 - i * 2, 282 + i * 14, 324 - i * 2, 290 + i * 14, 342 - i * 2, 294 + i * 14, '#fb8500');
    ell(c, 372, 292, 12, 6, '#ffd60a', -0.7);
  }
  // starfish (diff 7: colour)
  c.save(); c.translate(206, 392); c.rotate(0.4);
  star(c, 0, 0, 24, twin ? '#9d4edd' : '#fb8500');
  star(c, 0, 0, 13, twin ? '#c77dff' : '#ffb703');
  c.restore();
  star(c, 96, 414, 13, '#ff70a6');
  // treasure chest (diff 6: open vs shut)
  rbox(c, 428, 352, 84, 46, 6, '#7a4a35');
  for (const bx of [442, 470, 498]) box(c, bx, 352, 7, 46, '#5d3a24');
  if (!twin) {
    c.save(); c.translate(428, 354); c.rotate(-1.15);
    c.fillStyle = '#8a5a3b'; c.beginPath();
    c.moveTo(0, 0); c.quadraticCurveTo(42, -38, 84, 0); c.closePath(); c.fill();
    for (const bx of [14, 42, 70]) box(c, bx, -24, 7, 24, '#5d3a24');
    c.restore();
    for (const [gx, gy] of [[448, 350], [470, 344], [492, 350], [459, 338], [481, 338]]) {
      circ(c, gx, gy, 9, '#ffd60a'); circ(c, gx - 3, gy - 3, 3, '#fff3b0');
    }
    circ(c, 470, 330, 14, '#ffd60a33');
  } else {
    c.fillStyle = '#8a5a3b'; c.beginPath();
    c.moveTo(428, 354); c.quadraticCurveTo(470, 318, 512, 354); c.closePath(); c.fill();
    for (const bx of [442, 470, 498]) box(c, bx, 330, 7, 24, '#5d3a24');
  }
  rbox(c, 460, 348, 20, 24, 4, '#ffd60a'); circ(c, 470, 358, 4.5, '#7a4a00');
  // anchor + chain (diff 10: a link missing)
  c.strokeStyle = '#495057'; c.lineCap = 'round';
  c.lineWidth = 9; c.beginPath(); c.moveTo(540, 356); c.lineTo(540, 414); c.stroke();
  c.lineWidth = 7; c.beginPath(); c.moveTo(516, 374); c.lineTo(564, 374); c.stroke();
  c.beginPath(); c.arc(540, 398, 26, 0.25, Math.PI - 0.25); c.stroke();
  tri(c, 512, 392, 500, 412, 522, 410, '#495057');
  tri(c, 568, 392, 580, 412, 558, 410, '#495057');
  c.strokeStyle = '#6c757d'; c.lineWidth = 4;
  const links = twin ? [[540, 340], [540, 322]] : [[540, 340], [540, 322], [540, 304]];
  for (const [lx, ly] of links) { c.beginPath(); c.ellipse(lx, ly, 7, 10, 0, 0, 7); c.stroke(); }
  // shells
  for (const [shx, shy, col] of [[262, 416, '#ffb4a2'], [386, 420, '#ffc8dd'], [52, 420, '#bde0fe']]) {
    c.fillStyle = col; c.beginPath();
    c.arc(shx, shy, 12, Math.PI, 0); c.closePath(); c.fill();
    for (let i = -2; i <= 2; i++) stroke(c, [[shx, shy], [shx + i * 5, shy - 11]], '#00000022', 2);
  }
}

const PAINTERS = { harbor: paintHarbor, market: paintMarket, alpine: paintAlpine, reef: paintReef };

export function paintScene(ctx, sceneId, twin, timeMs) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  PAINTERS[sceneId](ctx, twin, timeMs);
  // soft inner frame so both panels share one storybook edge
  ctx.strokeStyle = '#00000026'; ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, PANEL_W - 6, PANEL_H - 6);
}
