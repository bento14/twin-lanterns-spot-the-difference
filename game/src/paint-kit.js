// paint-kit.js — shared drawing helpers for every Twin Lanterns scene.
// All scenes paint into a 620x500 picture; helpers take (ctx, ...) and
// never read game state, so both panels render from the same code path.
"use strict";
const PW = 620, PH = 500;

function seededRandom(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function ellipse(c, x, y, rx, ry, fill, rot) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function rect(c, x, y, w, h, fill) { if (fill) c.fillStyle = fill; c.fillRect(x, y, w, h); }
function roundRect(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
}
function line(c, x1, y1, x2, y2, stroke, width) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width || 3; c.lineCap = "round"; c.stroke();
}
function skyGradient(c, stops, height) {
  const g = c.createLinearGradient(0, 0, 0, height || PH);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, PW, height || PH);
}
function starShape(c, x, y, r, fill, rot) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = (rot || -Math.PI / 2) + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); }
}
function cloud(c, x, y, s, fill) {
  ellipse(c, x, y, 42 * s, 17 * s, fill);
  ellipse(c, x - 30 * s, y + 5 * s, 28 * s, 13 * s, fill);
  ellipse(c, x + 32 * s, y + 5 * s, 30 * s, 14 * s, fill);
  ellipse(c, x + 2 * s, y - 11 * s, 26 * s, 15 * s, fill);
}
function bird(c, x, y, s, stroke) {
  c.beginPath(); c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = stroke; c.lineWidth = 2.6 * s; c.lineCap = "round"; c.stroke();
}
function pineTree(c, x, y, h, dark, light, snow) {
  rect(c, x - 5, y - h * 0.16, 10, h * 0.18, "#6b4226");
  for (let i = 0; i < 3; i++) {
    const w = h * (0.52 - i * 0.12), top = y - h * (0.34 + i * 0.27);
    tri(c, x - w / 2, top + h * 0.34, x + w / 2, top + h * 0.34, x, top, i % 2 ? light : dark);
    if (snow) tri(c, x - w * 0.2, top + h * 0.15, x + w * 0.2, top + h * 0.15, x, top, "rgba(255,255,255,.9)");
  }
}
function lantern(c, x, y, r, body, rib) {
  line(c, x, y - r - 26, x, y - r + 2, "rgba(0,0,0,.45)", 2.5);
  ellipse(c, x, y, r * 0.82, r, body);
  c.strokeStyle = rib; c.lineWidth = 2;
  for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(f) * r * 1.35 + 2, r, 0, 0, Math.PI * 2); c.stroke();
  }
  rect(c, x - r * 0.34, y - r - 5, r * 0.68, 8, "#8a5a2b");
  rect(c, x - r * 0.34, y + r - 3, r * 0.68, 8, "#8a5a2b");
  line(c, x, y + r + 5, x, y + r + 22, "#e8b34b", 3);
  circle(c, x, y + r + 26, 4, "#e8b34b");
  ellipse(c, x - r * 0.3, y - r * 0.35, r * 0.2, r * 0.34, "rgba(255,255,255,.35)");
}
function person(c, x, y, s, coat, hat, skin) {
  ellipse(c, x, y + 34 * s, 17 * s, 5 * s, "rgba(0,0,0,.22)");
  roundRect(c, x - 15 * s, y - 6 * s, 30 * s, 42 * s, 12 * s, coat);
  circle(c, x, y - 20 * s, 14 * s, skin || "#f2c79b");
  c.beginPath(); c.arc(x, y - 24 * s, 15 * s, Math.PI, 0); c.fillStyle = hat; c.fill();
  rect(c, x - 17 * s, y - 26 * s, 34 * s, 5 * s, hat);
  circle(c, x - 5 * s, y - 19 * s, 1.8 * s, "#333");
  circle(c, x + 5 * s, y - 19 * s, 1.8 * s, "#333");
  c.beginPath(); c.arc(x, y - 14 * s, 5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = "#a85b3f"; c.lineWidth = 1.8 * s; c.stroke();
}
function crate(c, x, y, s, fill) {
  rect(c, x, y, s, s, fill);
  c.strokeStyle = "rgba(90,55,20,.8)"; c.lineWidth = 3; c.strokeRect(x + 2, y + 2, s - 4, s - 4);
  line(c, x + 3, y + 3, x + s - 3, y + s - 3, "rgba(90,55,20,.55)", 3);
  line(c, x + s - 3, y + 3, x + 3, y + s - 3, "rgba(90,55,20,.55)", 3);
}
function fishShape(c, x, y, s, body, fin, flip) {
  const d = flip ? -1 : 1;
  ellipse(c, x, y, 30 * s, 16 * s, body);
  tri(c, x - 26 * s * d, y, x - 48 * s * d, y - 17 * s, x - 48 * s * d, y + 17 * s, fin);
  tri(c, x - 2 * s * d, y - 13 * s, x + 12 * s * d, y - 13 * s, x + 4 * s * d, y - 26 * s, fin);
  circle(c, x + 18 * s * d, y - 3 * s, 3.4 * s, "#17324a");
  circle(c, x + 19 * s * d, y - 4 * s, 1.3 * s, "#fff");
}
function bubble(c, x, y, r) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = "rgba(220,245,255,.85)"; c.lineWidth = 2; c.stroke();
  circle(c, x - r * 0.35, y - r * 0.35, r * 0.22, "rgba(255,255,255,.8)");
}
function glowDot(c, x, y, r, fill) {
  const g = c.createRadialGradient(x, y, 0, x, y, r * 2.6);
  g.addColorStop(0, fill); g.addColorStop(1, "rgba(255,220,120,0)");
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.6, 0, Math.PI * 2); c.fill();
  circle(c, x, y, r, fill);
}
function scatterDots(c, seed, n, x0, y0, x1, y1, rMax, fill) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < n; i++) {
    circle(c, x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), 0.8 + rnd() * rMax, fill);
  }
}
