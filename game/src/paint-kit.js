// paint-kit.js — shared drawing primitives for every Twin Lanterns scene.
// All scenes are painted in code on a 640x520 canvas; nothing is loaded.
// A seeded RNG keeps the two panels pixel-identical except for the
// deliberate differences each painter switches on the twin side.
"use strict";

const W = 640, H = 520;

// Deterministic pseudo-random stream (mulberry32) so decoration lands in
// exactly the same place on both panels.
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function skyGradient(c, top, mid, low, split) {
  const g = c.createLinearGradient(0, 0, 0, split || H);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, low);
  c.fillStyle = g; c.fillRect(0, 0, W, split || H);
}

function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
}
function ell(c, x, y, rx, ry, fill) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
}
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function rrect(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function line(c, x1, y1, x2, y2, stroke, width) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width || 3; c.lineCap = "round"; c.stroke();
}
function ring(c, x, y, r, stroke, width) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = stroke; c.lineWidth = width || 3; c.stroke();
}

function star(c, x, y, r, fill, points) {
  const n = points || 5;
  c.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / n) * i - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}

function cloud(c, x, y, s, fill) {
  ell(c, x, y, 34 * s, 15 * s, fill);
  ell(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ell(c, x + 2 * s, y - 9 * s, 24 * s, 14 * s, fill);
}

function bird(c, x, y, s, stroke) {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = stroke; c.lineWidth = 2.6 * s; c.lineCap = "round"; c.stroke();
}

function pine(c, x, y, s, dark, light) {
  rect(c, x - 3 * s, y - 12 * s, 6 * s, 14 * s, "#6b4226");
  tri(c, x - 20 * s, y - 8 * s, x + 20 * s, y - 8 * s, x, y - 44 * s, dark);
  tri(c, x - 16 * s, y - 30 * s, x + 16 * s, y - 30 * s, x, y - 62 * s, light || dark);
  tri(c, x - 11 * s, y - 50 * s, x + 11 * s, y - 50 * s, x, y - 76 * s, dark);
}

function roundTree(c, x, y, s, leaf, fruit) {
  rect(c, x - 4 * s, y - 26 * s, 8 * s, 28 * s, "#7a4a28");
  circ(c, x, y - 48 * s, 26 * s, leaf);
  circ(c, x - 20 * s, y - 34 * s, 18 * s, leaf);
  circ(c, x + 20 * s, y - 34 * s, 18 * s, leaf);
  if (fruit) {
    const r = rng(x * 7 + y);
    for (let i = 0; i < 7; i++) {
      circ(c, x + (r() - 0.5) * 44 * s, y - (30 + r() * 34) * s, 3.4 * s, fruit);
    }
  }
}

function house(c, x, y, s, wall, roof, litWindows) {
  rect(c, x - 26 * s, y - 34 * s, 52 * s, 36 * s, wall);
  tri(c, x - 32 * s, y - 34 * s, x + 32 * s, y - 34 * s, x, y - 58 * s, roof);
  rect(c, x - 6 * s, y - 20 * s, 12 * s, 22 * s, "#5d3a22");
  const win = litWindows ? "#ffd76e" : "#bfe6f5";
  rect(c, x - 20 * s, y - 27 * s, 10 * s, 10 * s, win);
  rect(c, x + 10 * s, y - 27 * s, 10 * s, 10 * s, win);
}

function lantern(c, x, y, s, body, glow) {
  if (glow) { circ(c, x, y, 30 * s, "rgba(255,205,90,0.16)"); }
  ell(c, x, y, 17 * s, 22 * s, body);
  c.save();
  c.beginPath(); c.ellipse(x, y, 17 * s, 22 * s, 0, 0, Math.PI * 2); c.clip();
  c.strokeStyle = "rgba(0,0,0,0.22)"; c.lineWidth = 1.6 * s;
  for (const dx of [-11, -5.5, 0, 5.5, 11]) {
    c.beginPath(); c.ellipse(x + dx * s, y, 6 * s, 22 * s, 0, 0, Math.PI * 2); c.stroke();
  }
  c.restore();
  rect(c, x - 7 * s, y - 26 * s, 14 * s, 5 * s, "#8a5a1e");
  rect(c, x - 7 * s, y + 21 * s, 14 * s, 5 * s, "#8a5a1e");
  line(c, x, y + 26 * s, x, y + 38 * s, "#e8b64c", 2.4 * s);
  circ(c, x, y + 41 * s, 3.4 * s, "#e8b64c");
}

function person(c, x, y, s, shirt, skin, hat) {
  circ(c, x, y - 30 * s, 9 * s, skin || "#f2c49b");
  if (hat) { ell(c, x, y - 37 * s, 13 * s, 4.5 * s, hat); circ(c, x, y - 40 * s, 8 * s, hat); }
  rrect(c, x - 9 * s, y - 21 * s, 18 * s, 24 * s, 6 * s, shirt);
  line(c, x - 9 * s, y - 14 * s, x - 16 * s, y - 2 * s, shirt, 5.5 * s);
  line(c, x + 9 * s, y - 14 * s, x + 16 * s, y - 2 * s, shirt, 5.5 * s);
}

function cat(c, x, y, s, fur) {
  ell(c, x, y, 20 * s, 11 * s, fur);
  circ(c, x + 19 * s, y - 8 * s, 10 * s, fur);
  tri(c, x + 12 * s, y - 15 * s, x + 16 * s, y - 24 * s, x + 20 * s, y - 15 * s, fur);
  tri(c, x + 21 * s, y - 15 * s, x + 26 * s, y - 24 * s, x + 28 * s, y - 14 * s, fur);
  c.beginPath();
  c.arc(x - 22 * s, y - 6 * s, 11 * s, Math.PI * 0.4, Math.PI * 1.5);
  c.strokeStyle = fur; c.lineWidth = 4.5 * s; c.lineCap = "round"; c.stroke();
  circ(c, x + 22 * s, y - 9 * s, 1.7 * s, "#1d1430");
}

function sparkleField(c, seed, count, yMax, color) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = r() * W, y = r() * yMax, s = 0.8 + r() * 1.9;
    circ(c, x, y, s, color);
  }
}

function waveRows(c, seed, y0, y1, color) {
  const r = rng(seed);
  c.strokeStyle = color; c.lineWidth = 2.4; c.lineCap = "round";
  for (let y = y0; y < y1; y += 22) {
    for (let x = 8 + r() * 30; x < W - 30; x += 58 + r() * 46) {
      c.beginPath();
      c.arc(x, y + r() * 6, 11, Math.PI * 1.12, Math.PI * 1.88);
      c.stroke();
    }
  }
}

function flowerPatch(c, seed, x0, x1, y0, y1, colors, count) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0);
    const col = colors[Math.floor(r() * colors.length)];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circ(c, x + Math.cos(a) * 3.4, y + Math.sin(a) * 3.4, 2.7, col);
    }
    circ(c, x, y, 2.1, "#ffe27a");
  }
}
