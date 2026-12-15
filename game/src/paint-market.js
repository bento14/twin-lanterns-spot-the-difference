// paint-market.js — "Night Market": lantern stalls under a starry sky.
// twin=true paints the altered copy; each `d.id` branch is one difference.
"use strict";
function paintMarket(c, twin, d) {
  skyGradient(c, [[0, "#141033"], [0.55, "#2a1a52"], [1, "#3a2060"]]);
  scatterDots(c, 21, 150, 0, 0, 620, 240, 1.7, "rgba(255,255,255,.85)");
  scatterDots(c, 22, 40, 0, 0, 620, 200, 2.6, "rgba(255,230,160,.9)");
  // moon (difference: full moon vs crescent)
  glowDot(c, 522, 78, 26, "rgba(255,240,200,.5)");
  circle(c, 522, 78, 36, "#fdf3d0");
  circle(c, 510, 66, 7, "#e8d9ae"); circle(c, 534, 92, 5, "#e8d9ae");
  if (twin) circle(c, 540, 66, 31, "#1d1440");
  // rooftop silhouettes with lit windows
  const roofs = [[0, 196, 130], [118, 172, 110], [400, 182, 120], [508, 204, 112]];
  for (const [x, y, w] of roofs) {
    rect(c, x, y, w, 150, "#1c1238");
    tri(c, x - 8, y + 4, x + w + 8, y + 4, x + w / 2, y - 42, "#150d2e");
    const rnd = seededRandom(x + 3);
    for (let i = 0; i < 8; i++) {
      rect(c, x + 12 + rnd() * (w - 30), y + 16 + rnd() * 90, 11, 14,
        rnd() > 0.4 ? "rgba(255,209,102,.9)" : "rgba(120,110,180,.5)");
    }
  }
  // two swags of string lights (difference: one bulb missing)
  stringLights(c, -10, 150, 320, 196, 630, 142, -1);
  stringLights(c, -10, 196, 310, 238, 630, 190, -1);
  // hanging lanterns (difference: hero lantern colour)
  lantern(c, 92, 118, 34, twin ? "#2ec4b6" : "#e63946", "rgba(0,0,0,.3)");
  lantern(c, 228, 96, 27, "#f5a623", "rgba(0,0,0,.28)");
  lantern(c, 352, 112, 30, "#ff7bac", "rgba(0,0,0,.28)");
  lantern(c, 452, 92, 24, "#ffd166", "rgba(0,0,0,.28)");
  lantern(c, 160, 168, 20, "#ff5964", "rgba(0,0,0,.28)");
  lantern(c, 300, 158, 18, "#7bd88f", "rgba(0,0,0,.28)");
  lantern(c, 560, 150, 21, "#f4845f", "rgba(0,0,0,.28)");
  // hanging sign between the stalls (difference: star vs crescent)
  line(c, 302, 178, 302, 196, "#0f0a24", 4); line(c, 342, 178, 342, 196, "#0f0a24", 4);
  roundRect(c, 282, 196, 80, 52, 9, "#7a2e35");
  c.strokeStyle = "#ffd166"; c.lineWidth = 3; c.beginPath(); c.roundRect(282, 196, 80, 52, 9); c.stroke();
  if (twin) {
    circle(c, 322, 222, 16, "#ffd166"); circle(c, 331, 216, 13, "#7a2e35");
  } else starShape(c, 322, 222, 18, "#ffd166");
  // ground
  rect(c, 0, 446, PW, 54, "#241547");
  for (let i = 0; i < 13; i++) ellipse(c, 26 + i * 50, 472 + (i % 2) * 14, 21, 6, "rgba(140,115,210,.28)");
  scatterDots(c, 31, 40, 0, 450, 620, 496, 1.8, "rgba(255,209,102,.35)");
  // left stall: striped awning (difference: awning colours)
  marketStall(c, 36, 300, 248, twin ? ["#2ec4b6", "#fdf6e3"] : ["#e63946", "#fdf6e3"]);
  // jars on the counter (difference: first jar colour)
  const jarCols = [twin ? "#ff5964" : "#4cc9f0", "#ffd166", "#ff7bac", "#7bd88f"];
  jarCols.forEach((col, i) => {
    roundRect(c, 56 + i * 34, 356, 24, 34, 6, col);
    rect(c, 60 + i * 34, 350, 16, 8, "#8a5a2b");
    ellipse(c, 63 + i * 34, 366, 4, 9, "rgba(255,255,255,.45)");
  });
  // fruit piles (difference: right pile colour)
  fruitPile(c, 208, 388, "#f4845f", "#e63946");
  fruitPile(c, 256, 388, twin ? "#7bd88f" : "#f5a623", twin ? "#2a9d5c" : "#e07b24");
  // right stall: big umbrella (difference: umbrella colour)
  marketStall(c, 348, 322, 240, null);
  umbrella(c, 468, 300, 128, twin ? ["#9b5de5", "#7b3fd4"] : ["#f4d35e", "#2ec4b6"]);
  // steamer baskets + steam, bowls, skewers
  for (let i = 0; i < 3; i++) {
    roundRect(c, 372, 372 - i * 17, 66, 16, 6, "#d9a05c");
    rect(c, 372, 378 - i * 17, 66, 3, "rgba(120,75,30,.6)");
  }
  ellipse(c, 405, 332, 30, 8, "#fdf6e3");
  circle(c, 392, 328, 8, "#fff"); circle(c, 408, 326, 9, "#fff"); circle(c, 420, 329, 7, "#fff");
  steamCurl(c, 392, 306); steamCurl(c, 416, 300);
  const bowlCols = ["#ff5964", "#2ec4b6", "#ffd166", "#ff7bac"];
  bowlCols.forEach((col, i) => {
    c.beginPath(); c.arc(470 + i * 34, 388, 14, 0, Math.PI); c.fillStyle = col; c.fill();
    ellipse(c, 470 + i * 34, 388, 14, 4, "#fdf6e3");
  });
  for (let i = 0; i < 5; i++) {
    line(c, 452 + i * 13, 356, 448 + i * 13, 322, "#d9b380", 3);
    circle(c, 450 + i * 13, 338, 6.5, i % 2 ? "#e63946" : "#f4845f");
    // difference: the first skewer's top bite changes colour
    circle(c, 449 + i * 13, 326, 5.5,
      i === 0 && twin ? "#4361ee" : i % 2 ? "#7bd88f" : "#ffd166");
  }
  // crates, stools, sacks around the stalls
  crate(c, 292, 412, 36, "#8a5a36"); crate(c, 296, 378, 32, "#a06a3e");
  roundRect(c, 150, 428, 34, 26, 10, "#b08968");
  ellipse(c, 167, 430, 15, 6, "#cda57e");
  for (const sx of [210, 540]) {
    rect(c, sx, 436, 34, 8, "#7a4a2b");
    rect(c, sx + 3, 444, 6, 18, "#5e3d20"); rect(c, sx + 25, 444, 6, 18, "#5e3d20");
  }
  // people (difference: middle shopper's hat colour)
  person(c, 322, 420, 0.95, "#4361ee", twin ? "#ff5964" : "#ffd166");
  person(c, 596, 424, 0.9, "#e63946", "#2ec4b6");
  person(c, 120, 332, 0.8, "#7b3fd4", "#ffd166");
  person(c, 500, 344, 0.78, "#2a9d5c", "#f4845f");
  // cat under the left stall (difference: cat missing on the twin)
  if (!twin) marketCat(c, 96, 438);
  // paper banners between stalls
  for (let i = 0; i < 6; i++) {
    const x = 292 + i * 11;
    tri(c, x, 252 + Math.sin(i) * 3, x + 10, 252 + Math.sin(i + 1) * 3, x + 5, 272,
      ["#ff5964", "#ffd166", "#2ec4b6", "#ff7bac"][i % 4]);
  }
}
function stringLights(c, x0, y0, xm, ym, x1, y1, skipIndex) {
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(xm, ym, x1, y1);
  c.strokeStyle = "rgba(10,6,26,.8)"; c.lineWidth = 2.5; c.stroke();
  const cols = ["#ffd166", "#ff7bac", "#2ec4b6", "#ff5964", "#7bd88f"];
  for (let i = 0; i <= 14; i++) {
    if (i === skipIndex) continue;
    const t = i / 14;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xm + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * ym + t * t * y1;
    line(c, x, y, x, y + 7, "rgba(10,6,26,.8)", 2);
    glowDot(c, x, y + 13, 5, cols[i % 5]);
  }
}
function marketStall(c, x, y, w, awningCols) {
  rect(c, x + 8, y + 60, 9, 96, "#5e3d20");
  rect(c, x + w - 17, y + 60, 9, 96, "#5e3d20");
  rect(c, x, y + 92, w, 58, "#6e4525");
  rect(c, x, y + 92, w, 12, "#2a9d8f");
  for (let i = 0; i < 6; i++) rect(c, x + 14 + i * (w / 6), y + 112, 4, 34, "rgba(40,24,10,.5)");
  if (awningCols) {
    for (let i = 0; i < 8; i++) {
      const sx = x - 8 + i * ((w + 16) / 8);
      poly(c, [[sx, y + 46], [sx + (w + 16) / 8, y + 46],
        [sx + (w + 16) / 8 - 4, y - 14], [sx + 4, y - 14]], awningCols[i % 2]);
      circle(c, sx + (w + 16) / 16, y + 48, (w + 16) / 16, awningCols[i % 2]);
    }
    rect(c, x - 8, y + 40, w + 16, 8, "rgba(0,0,0,.18)");
  }
}
function umbrella(c, x, y, r, cols) {
  line(c, x, y - r * 0.72, x, y + 96, "#5e3d20", 6);
  for (let i = 0; i < 8; i++) {
    const a0 = Math.PI + i * Math.PI / 8, a1 = Math.PI + (i + 1) * Math.PI / 8;
    c.beginPath(); c.moveTo(x, y);
    c.arc(x, y, r, a0, a1); c.closePath();
    c.fillStyle = cols[i % 2]; c.fill();
  }
  c.beginPath(); c.arc(x, y, r, Math.PI, 0);
  c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 3; c.stroke();
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + i * Math.PI / 8;
    circle(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 5, cols[i % 2]);
  }
  circle(c, x, y - r - 4, 7, "#ffd166");
  lantern(c, x, y + 34, 15, "#ffd166", "rgba(0,0,0,.25)");
}
function fruitPile(c, x, y, main, shade) {
  const pts = [[-24, 0], [0, 0], [24, 0], [-12, -16], [12, -16], [0, -31]];
  for (const [dx, dy] of pts) {
    circle(c, x + dx, y + dy, 14, main);
    ellipse(c, x + dx - 5, y + dy - 5, 4.5, 3, "rgba(255,255,255,.5)");
  }
  ellipse(c, x, y - 46, 7, 4, "#2a9d5c", -0.5);
  rect(c, x - 38, y + 12, 76, 10, shade);
}
function steamCurl(c, x, y) {
  c.beginPath(); c.moveTo(x, y);
  c.bezierCurveTo(x - 9, y - 14, x + 9, y - 24, x, y - 40);
  c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 4; c.lineCap = "round"; c.stroke();
}
function marketCat(c, x, y) {
  ellipse(c, x, y, 30, 15, "#f4a259");
  circle(c, x + 30, y - 12, 14, "#f4a259");
  tri(c, x + 20, y - 20, x + 24, y - 34, x + 29, y - 21, "#f4a259");
  tri(c, x + 31, y - 22, x + 38, y - 34, x + 40, y - 19, "#f4a259");
  for (const dx of [-16, -2, 12]) line(c, x + dx, y - 13, x + dx - 3, y + 2, "#c96f2e", 4);
  c.beginPath(); c.arc(x - 36, y - 8, 17, Math.PI * 0.85, Math.PI * 1.95);
  c.strokeStyle = "#f4a259"; c.lineWidth = 7; c.lineCap = "round"; c.stroke();
  circle(c, x + 35, y - 13, 2.2, "#333");
  line(c, x + 40, y - 7, x + 52, y - 9, "rgba(255,255,255,.8)", 1.6);
  line(c, x + 40, y - 4, x + 52, y - 2, "rgba(255,255,255,.8)", 1.6);
}
