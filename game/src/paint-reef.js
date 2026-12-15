// paint-reef.js — Scene 4 "Coral Reef" (Expert, 12 differences).
"use strict";

function fishShape(c, x, y, s, body, fin, flip) {
  const d = flip ? -1 : 1;
  ell(c, x, y, 26 * s, 14 * s, body);
  tri(c, x - 22 * s * d, y, x - 42 * s * d, y - 15 * s, x - 42 * s * d, y + 15 * s, fin);
  tri(c, x - 2 * s, y - 12 * s, x + 10 * s, y - 12 * s, x + 4 * s, y - 24 * s, fin);
  circ(c, x + 15 * s * d, y - 3 * s, 3.4 * s, "#102a43");
  c.beginPath();
  c.arc(x + 6 * s * d, y, 10 * s, -1.1, 1.1, d < 0);
  c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = 2.6 * s; c.stroke();
}

function paintReef(c, twin) {
  skyGradient(c, "#0b6e99", "#1288b8", "#35b6d9", 430);
  // Light rays from the surface.
  for (const [x, w] of [[90, 46], [240, 62], [420, 50], [560, 40]]) {
    poly(c, [[x, 0], [x + w, 0], [x + w + 70, 430], [x + 30, 430]], "rgba(255,255,255,0.10)");
  }
  rect(c, 0, 0, W, 14, "rgba(255,255,255,0.35)");
  waveRows(c, 63, 26, 60, "rgba(255,255,255,0.55)");

  // Bubbles — diff 1: a bubble cluster near the diver is gone.
  const bubbles = (x, y, n, seed) => {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const bx = x + (r() - 0.5) * 26, by = y - i * 22 - r() * 8, br = 3 + r() * 5;
      ring(c, bx, by, br, "rgba(255,255,255,0.8)", 1.8);
      circ(c, bx - br * 0.35, by - br * 0.35, br * 0.28, "rgba(255,255,255,0.9)");
    }
  };
  if (!twin) bubbles(512, 150, 6, 12);
  bubbles(120, 300, 5, 13);
  bubbles(330, 210, 4, 14);

  // Fish school (seeded, identical) + hero fish with the differences.
  const r = rng(2024);
  const schoolCols = ["#ffd93c", "#ff9f1c", "#4cc9f0", "#ff8fab"];
  for (let i = 0; i < 16; i++) {
    fishShape(c, 40 + r() * 560, 70 + r() * 210, 0.42 + r() * 0.3,
      schoolCols[i % 4], schoolCols[(i + 1) % 4], r() > 0.5);
  }
  // Diff 2: big clownfish stripes turn purple.
  fishShape(c, 168, 168, 1.25, "#ff8c42", twin ? "#7b2d8b" : "#ffffff", false);
  c.save();
  c.beginPath(); c.ellipse(168, 168, 33, 18, 0, 0, Math.PI * 2); c.clip();
  rect(c, 156, 146, 11, 46, twin ? "#7b2d8b" : "#ffffff");
  rect(c, 184, 150, 8, 38, twin ? "#7b2d8b" : "#ffffff");
  c.restore();
  circ(c, 188, 164, 4.2, "#102a43");
  // Diff 3: blue tang faces the other way.
  fishShape(c, 420, 128, 1.05, "#4361ee", "#ffd93c", twin);
  // Diff 4: seahorse colour.
  const seahorse = (x, y, col) => {
    c.beginPath(); c.arc(x, y, 20, Math.PI * 0.2, Math.PI * 1.65);
    c.strokeStyle = col; c.lineWidth = 13; c.lineCap = "round"; c.stroke();
    circ(c, x + 16, y - 18, 11, col);
    tri(c, x + 24, y - 20, x + 40, y - 15, x + 24, y - 10, col);
    tri(c, x + 8, y - 30, x + 14, y - 44, x + 20, y - 29, col);
    circ(c, x + 19, y - 20, 2.4, "#102a43");
  };
  seahorse(282, 292, twin ? "#51cf66" : "#ffd93c");
  // Diff 5: jellyfish count (one extra on the twin).
  const jelly = (x, y, col) => {
    c.beginPath(); c.arc(x, y, 22, Math.PI, 0); c.closePath();
    c.fillStyle = col; c.fill();
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(x + i * 9, y);
      c.quadraticCurveTo(x + i * 9 + 6, y + 22, x + i * 9, y + 44);
      c.strokeStyle = col; c.lineWidth = 3.4; c.stroke();
    }
    circ(c, x - 7, y - 9, 2.6, "#102a43"); circ(c, x + 7, y - 9, 2.6, "#102a43");
  };
  jelly(84, 108, "rgba(255,143,171,0.9)");
  if (twin) jelly(586, 238, "rgba(177,151,252,0.9)");

  // Turtle — diff 6: shell spots pattern (extra spot).
  ell(c, 520, 330, 52, 34, "#2f9e6e");
  ell(c, 520, 324, 42, 26, "#57b06e");
  for (const [x, y] of [[500, 316], [528, 310], [544, 330], [508, 338]]) {
    circ(c, x, y, 8, "#2f7d52");
  }
  if (twin) circ(c, 488, 330, 8, "#2f7d52");
  circ(c, 580, 322, 15, "#57b06e");
  circ(c, 585, 318, 2.6, "#102a43");
  ell(c, 486, 360, 17, 8, "#2f9e6e"); ell(c, 552, 360, 17, 8, "#2f9e6e");

  // Sandy floor, corals and plants.
  poly(c, [[0, 520], [0, 448], [160, 430], [340, 452], [500, 434], [640, 452], [640, 520]], "#f2d492");
  const coral = (x, y, s, col) => {
    line(c, x, y, x, y - 44 * s, col, 9 * s);
    line(c, x, y - 26 * s, x - 22 * s, y - 52 * s, col, 7 * s);
    line(c, x, y - 32 * s, x + 22 * s, y - 58 * s, col, 7 * s);
    line(c, x - 22 * s, y - 52 * s, x - 30 * s, y - 72 * s, col, 5.5 * s);
    line(c, x + 22 * s, y - 58 * s, x + 30 * s, y - 78 * s, col, 5.5 * s);
    for (const [px, py] of [[0, -44], [-30, -72], [30, -78], [-22, -52], [22, -58]]) {
      circ(c, x + px * s, y + py * s, 5 * s, col);
    }
  };
  // Diff 7: left coral pink -> orange.
  coral(66, 478, 1.15, twin ? "#ff9f1c" : "#ff6b9d");
  coral(596, 486, 1.0, "#b197fc");
  coral(238, 492, 0.8, "#ff8fab");
  // Seaweed — diff 8: one frond missing.
  const weed = (x, h, col) => {
    c.beginPath(); c.moveTo(x, 492);
    c.quadraticCurveTo(x - 14, 492 - h * 0.55, x + 4, 492 - h);
    c.quadraticCurveTo(x + 16, 492 - h * 0.5, x + 10, 492);
    c.closePath(); c.fillStyle = col; c.fill();
  };
  weed(140, 96, "#2f9e6e"); weed(166, 74, "#35b06e");
  if (!twin) weed(440, 88, "#2f9e6e");
  weed(466, 64, "#35b06e"); weed(330, 70, "#2f9e6e");
  // Anemone + starfish — diff 9: starfish colour.
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI - Math.PI;
    line(c, 196, 486, 196 + Math.cos(a) * 26, 486 + Math.sin(a) * 30, "#ff8fab", 5);
    circ(c, 196 + Math.cos(a) * 26, 486 + Math.sin(a) * 30, 4, "#ffd93c");
  }
  star(c, 392, 486, 22, twin ? "#4cc9f0" : "#ff9f1c");
  circ(c, 392, 486, 4, "rgba(255,255,255,0.7)");
  star(c, 120, 500, 15, "#ff6b9d");

  // Treasure chest — diff 10: lid open vs shut; diff 11: gem colour.
  rrect(c, 272, 452, 76, 44, 6, "#8a4a2b");
  rect(c, 272, 452, 76, 9, "#6d3a20");
  if (twin) {
    poly(c, [[272, 452], [348, 452], [338, 416], [282, 416]], "#a85f36");
    circ(c, 292, 448, 8, "#ffd93c"); circ(c, 312, 444, 9, "#ffd93c"); circ(c, 332, 448, 8, "#ffd93c");
  } else {
    c.beginPath(); c.arc(310, 452, 38, Math.PI, 0); c.closePath();
    c.fillStyle = "#a85f36"; c.fill();
  }
  rect(c, 302, 446, 16, 22, "#ffd93c");
  circ(c, 310, 456, 4.5, "#8a5a1e");
  circ(c, 262, 492, 7, "#ffd93c"); circ(c, 356, 494, 7, "#ffd93c");
  poly(c, [[310, 500], [322, 488], [334, 500], [322, 512]], twin ? "#e63946" : "#2ee6a8");

  // Diver silhouette top-right — diff 12: fin colour.
  circ(c, 540, 96, 13, "#f2c49b");
  ring(c, 540, 96, 14, "#33415c", 4);
  rrect(c, 516, 106, 20, 46, 9, "#33415c");
  line(c, 522, 148, 500, 186, "#33415c", 10);
  line(c, 534, 148, 548, 188, "#33415c", 10);
  poly(c, [[492, 186], [512, 192], [500, 208], [484, 198]], twin ? "#ffd93c" : "#e63946");
  poly(c, [[542, 188], [562, 192], [556, 210], [540, 202]], twin ? "#ffd93c" : "#e63946");
  rrect(c, 500, 104, 13, 38, 6, "#adb5bd");
  line(c, 530, 116, 566, 132, "#33415c", 9);
}
