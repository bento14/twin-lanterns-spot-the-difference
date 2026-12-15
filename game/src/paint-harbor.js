// paint-harbor.js — Scene 1 "Harbor Dawn" (Warm-up, 10 differences).
// paintHarbor(c, twin): twin=false paints the original, twin=true flips
// exactly the ten details listed in scenes.js and nothing else.
"use strict";

function paintHarbor(c, twin) {
  skyGradient(c, "#7fd4f2", "#cdeffd", "#ffe3b3", 330);
  // Sun — difference 1: pale gold sun turns deep orange on the twin.
  circ(c, 545, 80, 58, "rgba(255,214,90,0.35)");
  circ(c, 545, 80, 42, twin ? "#ff8c42" : "#ffe27a");
  circ(c, 532, 66, 12, "rgba(255,255,255,0.55)");

  cloud(c, 130, 62, 1.05, "#ffffff");
  cloud(c, 300, 44, 0.8, "#ffffff");
  if (!twin) cloud(c, 428, 96, 0.62, "#ffffff"); // diff 8: small cloud vanishes
  cloud(c, 205, 118, 0.66, "rgba(255,255,255,0.9)");
  cloud(c, 70, 150, 0.55, "rgba(255,255,255,0.85)");
  bird(c, 240, 96, 1, "#3d5a73"); bird(c, 335, 130, 0.8, "#3d5a73");
  bird(c, 455, 150, 0.9, "#3d5a73"); bird(c, 160, 175, 0.7, "#3d5a73");
  bird(c, 520, 185, 0.75, "#3d5a73");

  // Far hills and the village along the shore.
  poly(c, [[0, 330], [0, 268], [110, 222], [230, 272], [340, 232], [470, 278], [560, 240], [640, 282], [640, 330]], "#4e9a7d");
  poly(c, [[0, 330], [0, 300], [150, 262], [300, 302], [450, 268], [640, 306], [640, 330]], "#3c8468");
  house(c, 185, 322, 0.95, "#fff3d6", "#b5542f", false);
  house(c, 262, 326, 0.8, "#ffe0e6", "#8a4a6b", false);
  house(c, 420, 324, 0.9, "#e6f4ff", "#3f6d9e", false);
  // Diff 4: the big shore house gains lit amber windows on the twin.
  house(c, 512, 326, 1.15, "#fff8e6", "#7a3b2e", twin);
  house(c, 592, 328, 0.78, "#eaffea", "#4e7d4a", false);
  roundTree(c, 330, 330, 0.8, "#3f9e63", "#ff6b6b");
  roundTree(c, 140, 332, 0.7, "#35a06b", null);
  roundTree(c, 462, 332, 0.66, "#2f8f5f", "#ffd93c");

  // Sea.
  rect(c, 0, 330, W, 118, "#1f8fb8");
  rect(c, 0, 330, W, 10, "#37b6d9");
  waveRows(c, 41, 352, 440, "rgba(255,255,255,0.5)");
  ell(c, 545, 352, 52, 7, "rgba(255,226,122,0.55)");
  ell(c, 545, 378, 38, 6, "rgba(255,226,122,0.4)");
  ell(c, 545, 404, 26, 5, "rgba(255,226,122,0.3)");

  // Lighthouse on its rock — diff 6: middle band red -> navy.
  ell(c, 82, 438, 74, 26, "#5d6b7a");
  ell(c, 82, 428, 58, 20, "#71808f");
  poly(c, [[58, 428], [66, 238], [98, 238], [106, 428]], "#ffffff");
  poly(c, [[63, 330], [65, 282], [99, 282], [101, 330]], "#e63946");
  poly(c, [[66, 252], [67, 238], [97, 238], [98, 252]], twin ? "#1d3557" : "#e63946");
  poly(c, [[60, 404], [62, 368], [102, 368], [104, 404]], "#e63946");
  rect(c, 60, 222, 44, 16, "#33415c");
  tri(c, 54, 224, 110, 224, 82, 188, "#c1272d");
  circ(c, 82, 212, 9, "#ffe27a");
  rrect(c, 73, 388, 18, 40, 8, "#33415c");
  circ(c, 82, 308, 7, "#33415c"); circ(c, 82, 308, 4, "#bfe6f5");

  // Big sailboat — diff 2: cream sail -> teal; diff 3: mast flag red -> blue.
  line(c, 292, 238, 292, 408, "#6b4226", 5);
  tri(c, 292, 242, 292, 330, 356, 330, twin ? "#2ec4b6" : "#fff3cf");
  c.beginPath(); c.moveTo(292, 242); c.lineTo(292, 330); c.lineTo(356, 330);
  c.closePath(); c.strokeStyle = "#d9a05b"; c.lineWidth = 3; c.stroke();
  tri(c, 286, 258, 286, 330, 232, 330, "#ffe0ae");
  c.beginPath(); c.moveTo(286, 258); c.lineTo(286, 330); c.lineTo(232, 330);
  c.closePath(); c.strokeStyle = "#d9a05b"; c.lineWidth = 3; c.stroke();
  tri(c, 292, 238, 292, 256, 322, 247, twin ? "#4361ee" : "#e63946");
  poly(c, [[222, 408], [368, 408], [342, 440], [248, 440]], "#8a4a2b");
  rect(c, 222, 400, 146, 10, "#a85f36");
  circ(c, 268, 422, 7, "#ffe27a"); circ(c, 300, 422, 7, "#ffe27a"); circ(c, 332, 422, 7, "#ffe27a");

  // Small boat — diff 7: hull brown -> plum.
  line(c, 448, 300, 448, 398, "#6b4226", 4);
  tri(c, 448, 304, 448, 372, 494, 372, "#ffd93c");
  tri(c, 443, 316, 443, 372, 408, 372, "#fff6e0");
  poly(c, [[398, 398], [506, 398], [486, 424], [418, 424]], twin ? "#7b2d8b" : "#8a4a2b");
  rect(c, 398, 391, 108, 9, "#a85f36");

  // Rowboat far left.
  poly(c, [[150, 392], [214, 392], [200, 410], [162, 410]], "#3f6d9e");
  line(c, 182, 392, 182, 356, "#6b4226", 3.5);
  tri(c, 182, 358, 182, 388, 206, 388, "#ffffff");

  // Dock.
  rect(c, 0, 448, W, 72, "#8a5a36");
  rect(c, 0, 448, W, 9, "#a87448");
  for (let x = 26; x < W; x += 64) rect(c, x, 457, 5, 63, "rgba(0,0,0,0.18)");
  for (const x of [40, 210, 380, 600]) rect(c, x, 430, 13, 34, "#6b4226");

  // Crates and barrels — diff 9: barrel band colour swaps.
  rrect(c, 118, 402, 46, 46, 4, "#c98d4e");
  line(c, 118, 402, 164, 448, "#9a6a34", 4); line(c, 164, 402, 118, 448, "#9a6a34", 4);
  rrect(c, 128, 366, 38, 38, 4, "#dbab6d");
  line(c, 128, 366, 166, 404, "#b07f42", 4); line(c, 166, 366, 128, 404, "#b07f42", 4);
  rrect(c, 170, 410, 34, 40, 9, "#a85f36");
  rect(c, 170, 424, 34, 7, twin ? "#2ec4b6" : "#e63946");

  // Fisher with a bucket — diff 10: straw hat -> red cap.
  person(c, 392, 452, 1.05, "#4361ee", "#f2c49b", twin ? "#e63946" : "#f4d35e");
  line(c, 404, 428, 448, 404, "#5d3a22", 3);
  line(c, 448, 404, 448, 434, "rgba(255,255,255,0.8)", 1.6);
  circ(c, 448, 438, 3.5, "#e63946");
  rrect(c, 356, 436, 26, 20, 3, "#e63946");
  ell(c, 369, 436, 13, 4, "#ff8fa3");

  // Lifebuoy on a post and the dock gull — diff 5: gull flies away.
  rect(c, 520, 446, 9, 34, "#6b4226");
  circ(c, 524, 432, 17, "#ffffff");
  circ(c, 524, 432, 8, "#8a5a36");
  for (const a of [0.4, 1.9, 3.5, 5.1]) {
    circ(c, 524 + Math.cos(a) * 13, 432 + Math.sin(a) * 13, 5, "#e63946");
  }
  if (!twin) {
    ell(c, 578, 440, 17, 10, "#ffffff");
    circ(c, 592, 432, 8, "#ffffff");
    tri(c, 599, 432, 612, 435, 599, 438, "#ff9f1c");
    circ(c, 594, 430, 1.8, "#1d1430");
    line(c, 574, 450, 574, 460, "#ff9f1c", 2.5);
    line(c, 584, 450, 584, 460, "#ff9f1c", 2.5);
  }
  cat(c, 262, 472, 0.95, "#3a3a4a");
}
