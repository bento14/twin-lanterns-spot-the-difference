// paint-reef.js — "Coral Reef": turtle, jellyfish and a treasure chest.
// twin=true paints the altered copy; each `d.id` branch is one difference.
"use strict";
function paintReef(c, twin, d) {
  const sea = c.createLinearGradient(0, 0, 0, PH);
  sea.addColorStop(0, "#37b6d9"); sea.addColorStop(0.55, "#1a86b8"); sea.addColorStop(1, "#0d5a8a");
  c.fillStyle = sea; c.fillRect(0, 0, PW, PH);
  // god rays from the surface
  for (let i = 0; i < 6; i++) {
    poly(c, [[40 + i * 104, 0], [86 + i * 104, 0], [140 + i * 104, 500], [70 + i * 104, 500]],
      "rgba(210,245,255,.13)");
  }
  ellipse(c, 310, 6, 340, 26, "rgba(255,255,255,.35)");
  // distant reef silhouettes
  poly(c, [[0, 500], [0, 380], [70, 330], [140, 392], [210, 348], [300, 410], [390, 356],
    [480, 404], [560, 350], [620, 396], [620, 500]], "rgba(10,70,110,.45)");
  scatterDots(c, 101, 90, 0, 0, 620, 460, 1.8, "rgba(220,245,255,.6)");
  // background fish school
  const schoolCols = ["#a8e6f0", "#ffd9a0", "#ffb3c1", "#b8f0c8"];
  const srnd = seededRandom(5);
  for (let i = 0; i < 16; i++) {
    const x = 30 + srnd() * 560, y = 40 + srnd() * 300, s = 0.32 + srnd() * 0.3;
    fishShape(c, x, y, s, schoolCols[i % 4], "rgba(255,255,255,.55)", srnd() > 0.5);
  }
  // hero striped fish (difference: body colour)
  fishShape(c, 132, 148, 1.25, twin ? "#4361ee" : "#ffd166", twin ? "#ffd166" : "#4361ee");
  c.save();
  c.beginPath(); c.ellipse(132, 148, 38, 20, 0, 0, Math.PI * 2); c.clip();
  for (const dx of [-18, 2, 22]) rect(c, 132 + dx - 6, 122, 12, 52, twin ? "#ffd166" : "#4361ee");
  c.restore();
  circle(c, 154, 144, 4.6, "#17324a"); circle(c, 155.5, 142.5, 1.7, "#fff");
  // small pink fish (difference: colour)
  fishShape(c, 540, 196, 0.62, twin ? "#7bd88f" : "#ff7bac", "#fdf6e3", true);
  fishShape(c, 240, 96, 0.55, "#a8e6f0", "#fdf6e3");
  fishShape(c, 330, 150, 0.45, "#ffd9a0", "#f4845f", true);
  // jellyfish (difference: tentacle colour)
  jellyfish(c, 455, 128, 1, twin ? "#4cc9f0" : "#ff9ec4");
  jellyfish(c, 70, 250, 0.55, "#c3a6f5");
  jellyfish(c, 578, 96, 0.5, "#ffd9a0");
  // turtle (difference: shell spots)
  turtle(c, 302, 222, twin);
  // clam with pearl (difference: pearl missing on the twin)
  clam(c, 188, 312, !twin);
  // bubble column (difference: bubbles missing on the twin)
  if (!twin) { bubble(c, 520, 300, 9); bubble(c, 534, 272, 12); bubble(c, 518, 240, 7); bubble(c, 532, 214, 5); }
  bubble(c, 96, 330, 6); bubble(c, 108, 302, 8); bubble(c, 250, 262, 5);
  bubble(c, 420, 320, 6); bubble(c, 434, 292, 4.5);
  // seahorse (difference: missing on the twin)
  if (!twin) seahorse(c, 362, 356);
  // sandy floor with shells, pebbles and ripples
  const sand = c.createLinearGradient(0, 438, 0, 500);
  sand.addColorStop(0, "#f7e3ac"); sand.addColorStop(1, "#ecc987");
  c.fillStyle = sand;
  c.beginPath(); c.moveTo(0, 452);
  c.quadraticCurveTo(160, 434, 320, 450);
  c.quadraticCurveTo(480, 464, 620, 446);
  c.lineTo(620, 500); c.lineTo(0, 500); c.closePath(); c.fill();
  c.strokeStyle = "rgba(190,150,80,.5)"; c.lineWidth = 2.4;
  for (let i = 0; i < 8; i++) {
    c.beginPath(); c.arc(40 + i * 80, 472 + (i % 2) * 14, 26, Math.PI * 1.1, Math.PI * 1.55); c.stroke();
  }
  scatterDots(c, 111, 60, 0, 452, 620, 498, 2.2, "rgba(180,140,75,.6)");
  for (const [x, y, col] of [[70, 478, "#ffb3c1"], [268, 486, "#fdf6e3"], [420, 480, "#ffc8a2"], [560, 488, "#e8d9ff"]]) {
    c.beginPath(); c.arc(x, y, 11, Math.PI, 0); c.fillStyle = col; c.fill();
    for (let i = -2; i <= 2; i++) line(c, x, y, x + i * 5, y - 10, "rgba(160,110,90,.6)", 1.8);
  }
  // corals: branching (difference: branch colour), fans, tubes, anemones
  branchCoral(c, 92, 452, 1.15, twin ? "#ff7bac" : "#ff5964");
  branchCoral(c, 196, 458, 0.8, "#f4845f");
  branchCoral(c, 588, 440, 0.7, "#ff9ec4");
  fanCoral(c, 300, 452, "#c3a6f5");
  tubeCoral(c, 396, 458, "#ffd166");
  tubeCoral(c, 36, 466, "#7bd88f");
  anemone(c, 140, 466, "#2ec4b6");
  anemone(c, 512, 462, "#ff7bac");
  // seaweed forest
  for (const [x, h, col] of [[24, 120, "#1f9d6c"], [52, 88, "#27b87e"], [238, 104, "#1f9d6c"],
      [420, 128, "#27b87e"], [448, 92, "#1f9d6c"], [606, 116, "#27b87e"]]) {
    seaweed(c, x, 462, h, col);
  }
  // rocks
  ellipse(c, 330, 452, 52, 20, "#7d8a99"); ellipse(c, 318, 442, 34, 15, "#95a5b5");
  ellipse(c, 60, 446, 40, 16, "#7d8a99");
  scatterDots(c, 121, 20, 282, 432, 380, 460, 2.6, "rgba(70,85,100,.55)");
  // starfish (difference: colour)
  starShape(c, 196, 470, 24, twin ? "#9b5de5" : "#f4845f", -Math.PI / 2 + 0.3);
  scatterDots(c, 131, 12, 180, 454, 214, 486, 2, "rgba(255,255,255,.75)");
  starShape(c, 330, 482, 15, "#ff7bac", 0.4);
  // treasure chest (difference: open with gold vs shut)
  treasureChest(c, 478, 448, !twin);
  // anchor half-buried beside the chest
  c.strokeStyle = "#44586a"; c.lineWidth = 9; c.lineCap = "round";
  line(c, 566, 392, 566, 462, "#44586a", 9);
  line(c, 540, 408, 592, 408, "#44586a", 8);
  c.beginPath(); c.arc(566, 462, 34, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
  circle(c, 566, 384, 11, "rgba(0,0,0,0)");
  c.beginPath(); c.arc(566, 384, 11, 0, Math.PI * 2); c.stroke();
  tri(c, 532, 448, 516, 470, 546, 468, "#44586a");
  tri(c, 600, 448, 616, 470, 586, 468, "#44586a");
  // crab (difference: shell colour)
  crab(c, 96, 486, twin ? "#4361ee" : "#e63946");
  // tiny shrimp + plankton sparkle
  scatterDots(c, 141, 50, 0, 60, 620, 440, 1.4, "rgba(255,255,255,.5)");
}
function jellyfish(c, x, y, s, col) {
  glowDot(c, x, y, 20 * s, "rgba(255,190,220,.35)");
  c.beginPath(); c.arc(x, y, 34 * s, Math.PI, 0);
  c.quadraticCurveTo(x + 34 * s, y + 16 * s, x + 20 * s, y + 14 * s);
  c.quadraticCurveTo(x + 8 * s, y + 22 * s, x, y + 14 * s);
  c.quadraticCurveTo(x - 10 * s, y + 22 * s, x - 20 * s, y + 14 * s);
  c.quadraticCurveTo(x - 34 * s, y + 16 * s, x - 34 * s, y);
  c.fillStyle = col; c.fill();
  ellipse(c, x - 12 * s, y - 16 * s, 10 * s, 6 * s, "rgba(255,255,255,.55)", -0.5);
  circle(c, x - 9 * s, y - 4 * s, 3 * s, "#5e2a4a");
  circle(c, x + 9 * s, y - 4 * s, 3 * s, "#5e2a4a");
  c.beginPath(); c.arc(x, y + 2 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = "#5e2a4a"; c.lineWidth = 2.2 * s; c.stroke();
  c.strokeStyle = col; c.lineWidth = 5 * s; c.lineCap = "round";
  for (let i = -2; i <= 2; i++) {
    c.beginPath(); c.moveTo(x + i * 13 * s, y + 16 * s);
    c.bezierCurveTo(x + i * 13 * s - 9 * s, y + 44 * s, x + i * 13 * s + 9 * s, y + 66 * s,
      x + i * 13 * s, y + 92 * s);
    c.stroke();
  }
}
function turtle(c, x, y, twin) {
  ellipse(c, x - 52, y + 26, 24, 11, "#3d9970", 0.6);
  ellipse(c, x + 48, y + 28, 24, 11, "#3d9970", -0.6);
  ellipse(c, x + 66, y - 6, 17, 13, "#57b585");
  circle(c, x + 72, y - 10, 3.2, "#17324a");
  c.beginPath(); c.arc(x + 74, y - 2, 5, 0.1 * Math.PI, 0.8 * Math.PI);
  c.strokeStyle = "#1f5c40"; c.lineWidth = 2.2; c.stroke();
  ellipse(c, x, y, 64, 42, "#2a7d5c");
  ellipse(c, x, y - 4, 54, 34, "#35a06e");
  if (!twin) {
    for (const [dx, dy, r] of [[-30, -12, 11], [2, -20, 13], [30, -8, 10], [-12, 10, 12], [22, 14, 9]]) {
      circle(c, x + dx, y + dy, r, "rgba(190,240,200,.75)");
    }
  }
  c.strokeStyle = "rgba(20,80,55,.6)"; c.lineWidth = 3;
  c.beginPath(); c.ellipse(x, y - 4, 54, 34, 0, 0, Math.PI * 2); c.stroke();
  ellipse(c, x - 34, y - 40, 22, 10, "#3d9970", -0.7);
}
function clam(c, x, y, pearl) {
  ellipse(c, x, y + 22, 52, 13, "rgba(10,60,90,.35)");
  c.beginPath(); c.arc(x, y + 16, 46, Math.PI, 0);
  c.quadraticCurveTo(x, y - 34, x - 46, y + 16);
  c.fillStyle = "#8d7b9e"; c.fill();
  c.beginPath(); c.arc(x, y + 18, 48, 0, Math.PI);
  c.quadraticCurveTo(x, y + 44, x - 48, y + 18);
  c.fillStyle = "#a68fc0"; c.fill();
  for (let i = -3; i <= 3; i++) {
    line(c, x, y + 16, x + i * 14, y - 22 + Math.abs(i) * 5, "rgba(70,50,95,.55)", 3);
  }
  ellipse(c, x, y + 16, 34, 10, "#f3c6d8");
  if (pearl) {
    glowDot(c, x, y + 2, 6, "rgba(255,255,255,.7)");
    circle(c, x, y + 2, 12, "#fdfdff");
    circle(c, x - 4, y - 3, 4, "#ffe3f0");
  }
}
function seahorse(c, x, y) {
  c.strokeStyle = "#f4b41a"; c.lineWidth = 17; c.lineCap = "round";
  c.beginPath(); c.moveTo(x, y - 52);
  c.bezierCurveTo(x + 26, y - 30, x - 18, y - 2, x + 4, y + 26);
  c.bezierCurveTo(x + 20, y + 46, x - 6, y + 58, x - 16, y + 46);
  c.stroke();
  circle(c, x + 2, y - 58, 15, "#f4b41a");
  tri(c, x + 12, y - 64, x + 38, y - 56, x + 12, y - 48, "#f4b41a");
  starShape(c, x - 2, y - 78, 10, "#f4845f");
  circle(c, x + 6, y - 60, 3.2, "#17324a");
  tri(c, x - 14, y - 34, x - 36, y - 46, x - 30, y - 18, "#f4845f");
  c.strokeStyle = "rgba(180,110,10,.65)"; c.lineWidth = 3.4;
  for (let i = 0; i < 4; i++) {
    c.beginPath(); c.arc(x + 2, y - 30 + i * 20, 13, -0.4, 1.5); c.stroke();
  }
}
function branchCoral(c, x, y, s, col) {
  c.strokeStyle = col; c.lineCap = "round";
  const branch = (bx, by, len, ang, w, depth) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    line(c, bx, by, ex, ey, col, w);
    circle(c, ex, ey, w * 0.62, col);
    if (!depth) return;
    branch(ex, ey, len * 0.72, ang - 0.55, w * 0.72, depth - 1);
    branch(ex, ey, len * 0.72, ang + 0.5, w * 0.72, depth - 1);
  };
  branch(x, y, 52 * s, -Math.PI / 2, 13 * s, 3);
  branch(x - 16 * s, y, 38 * s, -Math.PI / 2 - 0.4, 10 * s, 2);
  branch(x + 16 * s, y, 40 * s, -Math.PI / 2 + 0.42, 10 * s, 2);
}
function fanCoral(c, x, y, col) {
  c.strokeStyle = col; c.lineWidth = 3;
  for (let i = -4; i <= 4; i++) {
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + i * 9, y - 44, x + i * 15, y - 78 + Math.abs(i) * 7);
    c.stroke();
  }
  for (const r of [26, 46, 64]) {
    c.beginPath(); c.arc(x, y, r, Math.PI * 1.18, Math.PI * 1.82);
    c.strokeStyle = "rgba(195,166,245,.65)"; c.stroke();
  }
}
function tubeCoral(c, x, y, col) {
  for (const [dx, h, w] of [[-22, 52, 17], [0, 74, 20], [24, 44, 15]]) {
    roundRect(c, x + dx - w / 2, y - h, w, h, 7, col);
    ellipse(c, x + dx, y - h + 3, w / 2 - 2, 5, "rgba(90,60,10,.55)");
    rect(c, x + dx - w / 2, y - h * 0.55, w, 4, "rgba(90,60,10,.3)");
  }
}
function anemone(c, x, y, col) {
  c.strokeStyle = col; c.lineWidth = 5; c.lineCap = "round";
  for (let i = -4; i <= 4; i++) {
    c.beginPath(); c.moveTo(x + i * 6, y);
    c.quadraticCurveTo(x + i * 9, y - 20, x + i * 12, y - 32 + Math.abs(i) * 3);
    c.stroke();
    circle(c, x + i * 12, y - 32 + Math.abs(i) * 3, 4, col);
  }
  ellipse(c, x, y + 3, 30, 8, "rgba(10,60,90,.3)");
}
function seaweed(c, x, y, h, col) {
  c.strokeStyle = col; c.lineWidth = 9; c.lineCap = "round";
  c.beginPath(); c.moveTo(x, y);
  c.bezierCurveTo(x - 16, y - h * 0.35, x + 16, y - h * 0.65, x - 6, y - h);
  c.stroke();
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(x + 12, y);
  c.bezierCurveTo(x + 26, y - h * 0.3, x - 2, y - h * 0.55, x + 10, y - h * 0.78);
  c.stroke();
  for (let i = 1; i <= 3; i++) ellipse(c, x + (i % 2 ? 10 : -10), y - h * i / 3.6, 10, 5, col, i % 2 ? -0.6 : 0.6);
}
function treasureChest(c, x, y, open) {
  ellipse(c, x, y + 34, 58, 11, "rgba(10,60,90,.35)");
  if (open) {
    poly(c, [[x - 50, y - 8], [x + 50, y - 8], [x + 42, y - 52], [x - 42, y - 52]], "#7a4a2b");
    rect(c, x - 46, y - 34, 92, 7, "#54371c");
    for (let i = 0; i < 9; i++) {
      circle(c, x - 38 + i * 10, y - 12 - (i % 3) * 6, 9, "#ffd166");
      circle(c, x - 38 + i * 10, y - 12 - (i % 3) * 6, 5, "#f5a623");
    }
    starShape(c, x + 6, y - 26, 11, "#ff5964");
    circle(c, x - 22, y - 24, 7, "#2ec4b6");
    glowDot(c, x, y - 20, 12, "rgba(255,209,102,.7)");
  } else {
    c.beginPath(); c.arc(x, y - 6, 50, Math.PI, 0);
    c.lineTo(x + 50, y - 6); c.closePath();
    c.fillStyle = "#7a4a2b"; c.fill();
    rect(c, x - 50, y - 14, 100, 8, "#54371c");
  }
  rect(c, x - 50, y - 6, 100, 40, "#935f36");
  for (const dx of [-50, -8, 42]) rect(c, x + dx, y - 6, 8, 40, "#54371c");
  roundRect(c, x - 11, y - 16, 22, 26, 5, "#ffd166");
  circle(c, x, y - 6, 5, "#8a5a10");
  rect(c, x - 2.5, y - 6, 5, 9, "#8a5a10");
}
function crab(c, x, y, col) {
  ellipse(c, x, y, 24, 15, col);
  circle(c, x - 8, y - 16, 4.5, "#fff"); circle(c, x + 8, y - 16, 4.5, "#fff");
  circle(c, x - 8, y - 16, 2.2, "#222"); circle(c, x + 8, y - 16, 2.2, "#222");
  circle(c, x - 34, y - 12, 12, col); circle(c, x + 34, y - 12, 12, col);
  tri(c, x - 42, y - 20, x - 28, y - 14, x - 40, y - 6, "#fdf6e3");
  tri(c, x + 42, y - 20, x + 28, y - 14, x + 40, y - 6, "#fdf6e3");
  c.strokeStyle = col; c.lineWidth = 5; c.lineCap = "round";
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    c.beginPath(); c.moveTo(x + s * 20, y + 6 + i * 4);
    c.lineTo(x + s * (36 + i * 4), y + 16 + i * 3); c.stroke();
  }
  c.beginPath(); c.arc(x, y + 2, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = "rgba(0,0,0,.45)"; c.lineWidth = 2.6; c.stroke();
}
