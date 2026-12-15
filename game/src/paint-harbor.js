// paint-harbor.js — "Harbor Dawn": lighthouse, sailboats, dock town.
// twin=true paints the altered copy; each `d.id` branch is one difference.
"use strict";
function paintHarbor(c, twin, d) {
  skyGradient(c, [[0, "#7fd4e8"], [0.42, "#f7d9a8"], [0.62, "#f9bd8a"]], 300);
  // sun with halo rings (difference: sun colour)
  glowDot(c, 505, 82, 30, twin ? "rgba(255,140,60,.55)" : "rgba(255,224,102,.6)");
  circle(c, 505, 82, 44, twin ? "#ff8c42" : "#ffe066");
  circle(c, 505, 82, 34, twin ? "#ffa25e" : "#ffec99");
  circle(c, 492, 68, 9, "rgba(255,255,255,.5)");
  cloud(c, 120, 62, 1, "rgba(255,255,255,.92)");
  cloud(c, 300, 44, 0.8, "rgba(255,255,255,.85)");
  cloud(c, 415, 118, 0.65, "rgba(255,244,230,.9)");
  cloud(c, 565, 168, 0.7, "rgba(255,244,230,.85)");
  cloud(c, 205, 128, 0.55, "rgba(255,255,255,.75)");
  bird(c, 215, 92, 1, "#4a5a6a"); bird(c, 262, 118, 0.8, "#4a5a6a");
  bird(c, 360, 76, 0.9, "#4a5a6a"); bird(c, 168, 150, 0.7, "#5a6a7a");
  bird(c, 448, 150, 0.75, "#5a6a7a"); bird(c, 70, 108, 0.8, "#4a5a6a");
  // layered headlands
  poly(c, [[0, 300], [90, 238], [210, 282], [330, 232], [470, 288], [620, 246], [620, 320], [0, 320]], "#5e8f6e");
  poly(c, [[0, 312], [140, 262], [300, 306], [450, 258], [620, 300], [620, 330], [0, 330]], "#48755a");
  scatterDots(c, 41, 46, 0, 240, 620, 315, 2.2, "rgba(30,70,45,.5)");
  // harbour town: rows of little houses on both shores
  const houseCols = ["#fdf3e0", "#f6dcc0", "#e8eef7", "#f9e2d0", "#eef3da"];
  const roofCols = ["#8a4b3a", "#6e4a5e", "#7a5230", "#93503f"];
  for (let i = 0; i < 5; i++) harborHouse(c, 8 + i * 34, 292 - (i % 2) * 8, 30, houseCols[i], roofCols[i % 4]);
  for (let i = 0; i < 4; i++) harborHouse(c, 452 + i * 40, 286 - (i % 2) * 10, 36, houseCols[(i + 2) % 5], roofCols[(i + 1) % 4]);
  // hero house with the lit-window difference
  harborHouse(c, 520, 262, 62, "#fdf3e0", "#7a4632");
  rect(c, 534, 292, 20, 24, twin ? "#5a6a7a" : "#ffd166");
  line(c, 544, 292, 544, 316, "#7a4632", 3); line(c, 534, 304, 554, 304, "#7a4632", 3);
  rect(c, 560, 292, 14, 24, "#8fb8c9");
  // sea
  const sea = c.createLinearGradient(0, 312, 0, 462);
  sea.addColorStop(0, "#2e9db8"); sea.addColorStop(1, "#1668a0");
  c.fillStyle = sea; c.fillRect(0, 312, PW, 150);
  const rnd = seededRandom(7);
  c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 2.4; c.lineCap = "round";
  for (let row = 0; row < 7; row++) {
    for (let i = 0; i < 9; i++) {
      const x = 16 + i * 70 + rnd() * 26, y = 328 + row * 19 + rnd() * 6;
      c.beginPath(); c.arc(x, y, 13, Math.PI * 1.08, Math.PI * 1.62); c.stroke();
    }
  }
  scatterDots(c, 99, 60, 0, 318, 620, 455, 1.8, "rgba(255,240,190,.55)");
  ellipse(c, 505, 352, 46, 7, "rgba(255,200,110,.4)");
  ellipse(c, 505, 378, 34, 6, "rgba(255,200,110,.3)");
  // lighthouse on its rock (difference: middle red stripe)
  ellipse(c, 105, 392, 74, 24, "#5d6470"); ellipse(c, 105, 384, 58, 18, "#767e8c");
  scatterDots(c, 12, 22, 45, 368, 168, 402, 3, "rgba(40,46,58,.5)");
  poly(c, [[82, 384], [88, 196], [122, 196], [128, 384]], "#fdfbf5");
  rect(c, 86, 232, 38, 30, "#e63946");
  if (!twin) rect(c, 84, 300, 42, 32, "#e63946");
  rect(c, 83, 352, 44, 32, "#e63946");
  roundRect(c, 97, 272, 16, 22, 7, "#33475e");
  roundRect(c, 97, 338, 16, 26, 7, "#33475e");
  circle(c, 105, 351, 3, "#ffd166");
  rect(c, 80, 182, 50, 16, "#33475e");
  for (let i = 0; i < 6; i++) rect(c, 84 + i * 8, 168, 3, 16, "#33475e");
  rect(c, 88, 140, 34, 30, "#ffd166");
  rect(c, 100, 140, 4, 30, "#33475e"); rect(c, 88, 153, 34, 4, "#33475e");
  tri(c, 80, 142, 130, 142, 105, 104, "#c92a3a");
  circle(c, 105, 100, 6, "#33475e");
  // main sailboat (differences: sail colour, flag, portholes)
  sailboat(c, 300, 402, 1.15, twin ? "#2ec4b6" : "#fdf6e3", "#e8dcc0");
  tri(c, 303, 252, 303, 272, 338, 262, twin ? "#2ec4b6" : "#ff5964");
  const holes = twin ? 2 : 4;
  for (let i = 0; i < holes; i++) {
    circle(c, 262 + i * 26, 388, 7.5, "#fdf6e3");
    circle(c, 262 + i * 26, 388, 4.5, "#33475e");
  }
  // two smaller boats behind
  sailboat(c, 448, 386, 0.72, "#f4d35e", "#e8dcc0");
  sailboat(c, 196, 372, 0.55, "#a8dadc", "#fdf6e3");
  // rowboat with crates and a fisher
  poly(c, [[392, 428], [468, 428], [452, 452], [406, 452]], "#7a4a2b");
  rect(c, 392, 422, 76, 8, "#935f36");
  person(c, 430, 408, 0.72, "#4361ee", "#ffd166");
  line(c, 442, 404, 478, 378, "#6b4226", 3);
  line(c, 478, 378, 478, 414, "rgba(255,255,255,.7)", 1.6);
  circle(c, 478, 418, 4, "#ff5964");
  // channel buoy (difference: buoy colour)
  ellipse(c, 185, 458, 30, 7, "rgba(255,255,255,.35)");
  tri(c, 164, 456, 206, 456, 185, 408, twin ? "#2a9d5c" : "#e63946");
  rect(c, 172, 434, 26, 9, "#fdfbf5");
  circle(c, 185, 402, 7, "#ffd166"); glowDot(c, 185, 402, 4, "rgba(255,209,102,.8)");
  // dock: planks, posts, rope, barrels, lantern string
  rect(c, 0, 458, PW, 42, "#8a5a36");
  for (let i = 0; i < 14; i++) {
    rect(c, i * 46, 458, 3, 42, "rgba(70,42,18,.65)");
    circle(c, i * 46 + 22, 466, 2.2, "rgba(60,36,14,.8)");
    circle(c, i * 46 + 22, 492, 2.2, "rgba(60,36,14,.8)");
  }
  rect(c, 0, 458, PW, 7, "#a06a3e");
  for (const px of [36, 238, 402, 586]) { rect(c, px, 436, 11, 30, "#6e4525"); ellipse(c, px + 5, 436, 8, 4, "#8a5a36"); }
  c.strokeStyle = "#d9b380"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(42, 444); c.quadraticCurveTo(140, 466, 243, 444); c.stroke();
  c.beginPath(); c.moveTo(408, 444); c.quadraticCurveTo(500, 466, 591, 444); c.stroke();
  // crate stack (difference: top crate missing on the twin)
  crate(c, 52, 420, 38, "#c98d4e"); crate(c, 94, 420, 38, "#b97f42");
  if (!twin) crate(c, 73, 384, 36, "#d9a05c");
  barrel(c, 140, 424); barrel(c, 512, 424);
  // dock lamp (difference: lamp lit or dark)
  rect(c, 466, 392, 6, 68, "#33475e");
  line(c, 469, 392, 488, 392, "#33475e", 5);
  roundRect(c, 478, 390, 20, 26, 4, twin ? "#5a6a7a" : "#ffd166");
  if (!twin) glowDot(c, 488, 403, 7, "rgba(255,209,102,.85)");
  c.strokeStyle = "#33475e"; c.lineWidth = 3; c.strokeRect(478, 390, 20, 26);
  // life ring on a post (difference: ring colour)
  rect(c, 572, 428, 7, 34, "#6e4525");
  circle(c, 575, 448, 17, twin ? "#2ec4b6" : "#ff5964");
  circle(c, 575, 448, 9, "#8a5a36");
  for (const a of [0.6, 2.2, 3.7, 5.3]) {
    circle(c, 575 + Math.cos(a) * 13, 448 + Math.sin(a) * 13, 4.6, "#fdfbf5");
  }
  // gulls on posts + a cat watching the boats
  gull(c, 41, 424); gull(c, 591, 424);
  catSilhouette(c, 330, 446, "#3a2e4a");
  scatterDots(c, 55, 26, 0, 462, 620, 498, 1.6, "rgba(70,42,18,.45)");
}
function harborHouse(c, x, y, w, wall, roof) {
  rect(c, x, y, w, w * 0.95, wall);
  tri(c, x - 3, y + 2, x + w + 3, y + 2, x + w / 2, y - w * 0.52, roof);
  rect(c, x + w * 0.14, y + w * 0.22, w * 0.26, w * 0.3, "#ffd98a");
  rect(c, x + w * 0.6, y + w * 0.22, w * 0.26, w * 0.3, "#9fc6d8");
  rect(c, x + w * 0.38, y + w * 0.58, w * 0.24, w * 0.37, "#7a4a2b");
}
function sailboat(c, x, y, s, sail, jib) {
  ellipse(c, x, y + 16 * s, 62 * s, 8 * s, "rgba(255,255,255,.3)");
  line(c, x, y - 128 * s, x, y - 6 * s, "#5e3d20", 5 * s);
  tri(c, x + 6 * s, y - 122 * s, x + 6 * s, y - 22 * s, x + 62 * s, y - 22 * s, sail);
  tri(c, x - 6 * s, y - 112 * s, x - 6 * s, y - 22 * s, x - 52 * s, y - 22 * s, jib);
  c.strokeStyle = "rgba(90,60,30,.35)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x + 6 * s, y - 122 * s); c.lineTo(x + 62 * s, y - 22 * s); c.stroke();
  poly(c, [[x - 66 * s, y - 14 * s], [x + 66 * s, y - 14 * s], [x + 46 * s, y + 16 * s], [x - 46 * s, y + 16 * s]], "#9c5a30");
  rect(c, x - 66 * s, y - 20 * s, 132 * s, 8 * s, "#7a4522");
}
function barrel(c, x, y) {
  roundRect(c, x, y, 30, 36, 8, "#a06a3e");
  rect(c, x, y + 7, 30, 4, "#6e4525"); rect(c, x, y + 25, 30, 4, "#6e4525");
  ellipse(c, x + 15, y + 2, 13, 4, "#c98d4e");
}
function gull(c, x, y) {
  ellipse(c, x, y, 13, 8, "#fdfbf5");
  circle(c, x + 11, y - 7, 6, "#fdfbf5");
  tri(c, x + 16, y - 8, x + 25, y - 5, x + 16, y - 3, "#f5a623");
  circle(c, x + 12, y - 8, 1.6, "#333");
  line(c, x - 2, y + 8, x - 2, y + 14, "#f5a623", 2.4);
  line(c, x + 4, y + 8, x + 4, y + 14, "#f5a623", 2.4);
}
function catSilhouette(c, x, y, fill) {
  ellipse(c, x, y, 17, 12, fill);
  circle(c, x + 14, y - 12, 9, fill);
  tri(c, x + 7, y - 18, x + 11, y - 26, x + 14, y - 18, fill);
  tri(c, x + 15, y - 19, x + 20, y - 26, x + 22, y - 17, fill);
  c.beginPath(); c.arc(x - 20, y - 6, 13, Math.PI * 0.9, Math.PI * 1.9);
  c.strokeStyle = fill; c.lineWidth = 5; c.lineCap = "round"; c.stroke();
  circle(c, x + 17, y - 13, 1.7, "#ffd166");
}
