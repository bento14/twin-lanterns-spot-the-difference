// paint-market.js — Scene 2 "Night Market" (Tricky, 11 differences).
"use strict";

function paintMarket(c, twin) {
  skyGradient(c, "#160b36", "#2a1660", "#3d1d78", 400);
  sparkleField(c, 77, 130, 300, "rgba(255,255,255,0.85)");
  sparkleField(c, 78, 40, 220, "#ffd76e");

  // Moon — diff 1: full moon becomes a crescent.
  circ(c, 540, 78, 52, "rgba(255,230,160,0.18)");
  circ(c, 540, 78, 36, "#ffeec2");
  if (twin) circ(c, 558, 68, 31, "#241254");
  else { circ(c, 526, 66, 7, "#f2d492"); circ(c, 552, 92, 5, "#f2d492"); }
  star(c, 540, 26, 10, "#ffd93c");
  ring(c, 540, 78, 45, "rgba(255,217,60,0.55)", 2.5);

  // String lights across the top.
  for (const [y0, sag] of [[36, 34], [86, 30]]) {
    c.beginPath(); c.moveTo(-6, y0);
    c.quadraticCurveTo(W / 2, y0 + sag * 2, W + 6, y0);
    c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 2; c.stroke();
    const cols = ["#ff6b6b", "#ffd93c", "#2ee6a8", "#4cc9f0", "#ff8fab"];
    for (let i = 0; i < 15; i++) {
      const t = (i + 0.5) / 15;
      const x = -6 + t * (W + 12);
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
      circ(c, x, y + 7, 7, "rgba(255,220,130,0.22)");
      circ(c, x, y + 7, 4.2, cols[i % cols.length]);
    }
  }

  // Hanging lanterns — diff 2: big red lantern turns teal;
  // diff 3: small green lantern is missing on the twin.
  const hang = (x, y) => line(c, x, 0, x, y - 30, "rgba(255,255,255,0.4)", 2);
  hang(88, 150); lantern(c, 88, 150, 1.45, twin ? "#2ec4b6" : "#e63946", true);
  hang(205, 118); lantern(c, 205, 118, 1.05, "#ff9f1c", true);
  hang(300, 152); lantern(c, 300, 152, 1.2, "#ff8fab", true);
  hang(398, 116); lantern(c, 398, 116, 1.0, "#ffd93c", true);
  if (!twin) { hang(158, 196); lantern(c, 158, 196, 0.72, "#51cf66", true); }
  hang(468, 168); lantern(c, 468, 168, 0.85, "#b197fc", true);
  hang(596, 196); lantern(c, 596, 196, 0.9, "#ff6b6b", true);
  hang(352, 208); lantern(c, 352, 208, 0.66, "#4cc9f0", true);

  // Bunting flags — diff 4: middle pennant colour.
  const flagCols = ["#ff6b6b", "#ffd93c", "#2ee6a8", "#4cc9f0", "#ff8fab", "#b197fc", "#ff9f1c"];
  c.beginPath(); c.moveTo(0, 248); c.quadraticCurveTo(W / 2, 292, W, 248);
  c.strokeStyle = "rgba(255,255,255,0.4)"; c.lineWidth = 2; c.stroke();
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13, x = t * W;
    const y = (1 - t) * (1 - t) * 248 + 2 * (1 - t) * t * 292 + t * t * 248;
    const col = i === 6 && twin ? "#ffffff" : flagCols[i % flagCols.length];
    tri(c, x - 13, y, x + 13, y, x, y + 26, col);
  }

  // Left stall: striped awning — diff 5: awning stripes red -> teal.
  rect(c, 36, 368, 196, 96, "#5d3a22");
  rect(c, 36, 368, 196, 14, "#7a4a28");
  for (let i = 0; i < 6; i++) {
    const col = i % 2 === 0 ? (twin ? "#2ec4b6" : "#e63946") : "#fff6e0";
    poly(c, [[30 + i * 35, 300], [65 + i * 35, 300], [58 + i * 35, 344], [37 + i * 35, 344]], col);
    ell(c, 47 + i * 35, 344, 11, 6, col);
  }
  rect(c, 44, 344, 8, 24, "#6b4226"); rect(c, 216, 344, 8, 24, "#6b4226");
  // Jars on the counter — diff 6: first jar blue -> pink.
  const jarCols = [twin ? "#ff8fab" : "#4cc9f0", "#ffd93c", "#51cf66", "#ff9f1c", "#b197fc"];
  jarCols.forEach((col, i) => {
    rrect(c, 52 + i * 34, 332, 24, 36, 6, col);
    rect(c, 57 + i * 34, 326, 14, 8, "#8a5a1e");
    ell(c, 60 + i * 34, 344, 4, 9, "rgba(255,255,255,0.5)");
  });
  // Fruit pyramid.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - row; i++) {
      circ(c, 168 + i * 19 + row * 9, 360 - row * 15, 10, row === 2 ? "#ff9f1c" : "#ffa94d");
    }
  }
  person(c, 128, 330, 0.95, "#7b2d8b", "#f2c49b", null);

  // Middle sign — diff 7: star emblem becomes a crescent.
  line(c, 286, 268, 286, 306, "#8a5a1e", 4);
  rrect(c, 244, 306, 84, 62, 10, "#6d1f2c");
  rrect(c, 250, 312, 72, 50, 8, "#8a2a3a");
  if (twin) {
    circ(c, 286, 337, 17, "#ffd93c");
    circ(c, 295, 331, 14, "#8a2a3a");
  } else star(c, 286, 337, 19, "#ffd93c");

  // Right stall: fan awning — diff 8: fan teal/gold -> purple.
  rect(c, 408, 368, 200, 96, "#5d3a22");
  rect(c, 408, 368, 200, 14, "#7a4a28");
  for (let i = 0; i < 7; i++) {
    const a0 = Math.PI + (i / 7) * Math.PI, a1 = Math.PI + ((i + 1) / 7) * Math.PI;
    c.beginPath(); c.moveTo(508, 356);
    c.arc(508, 356, 118, a0, a1); c.closePath();
    c.fillStyle = twin
      ? (i % 2 ? "#7b2d8b" : "#9d4edd")
      : (i % 2 ? "#ffd93c" : "#2ec4b6");
    c.fill();
  }
  circ(c, 508, 356, 13, "#e63946");
  rect(c, 416, 344, 8, 24, "#6b4226"); rect(c, 592, 344, 8, 24, "#6b4226");
  // Steam buns — diff 9: one steamer stack loses its top bun.
  for (const x of [448, 500, 552]) {
    rrect(c, x - 24, 344, 48, 13, 5, "#d9a05b");
    rrect(c, x - 24, 330, 48, 13, 5, "#e8b873");
    ell(c, x - 11, 328, 11, 8, "#fff6e0");
    if (!(twin && x === 500)) ell(c, x + 11, 328, 11, 8, "#fff6e0");
    c.beginPath(); c.arc(x, 312, 8, Math.PI * 1.1, Math.PI * 1.9);
    c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = 2.6; c.stroke();
  }
  person(c, 596, 392, 1.0, "#2a9d8f", "#c68642", "#e63946");

  // Ground, crates, balloons — diff 10: balloon bunch loses the blue one.
  rect(c, 0, 464, W, 56, "#241254");
  rect(c, 0, 464, W, 6, "#3d1d78");
  const r = rng(99);
  for (let i = 0; i < 46; i++) ell(c, r() * W, 478 + r() * 36, 13, 3.4, "rgba(255,255,255,0.07)");
  rrect(c, 258, 420, 44, 44, 4, "#a87448");
  line(c, 258, 420, 302, 464, "#7a4a28", 4); line(c, 302, 420, 258, 464, "#7a4a28", 4);
  person(c, 352, 466, 1.05, "#4361ee", "#f2c49b", "#ffd93c");
  const balloons = twin
    ? [[392, 392, "#ff6b6b"], [420, 378, "#ffd93c"]]
    : [[392, 392, "#ff6b6b"], [420, 378, "#ffd93c"], [406, 362, "#4cc9f0"]];
  for (const [x, y, col] of balloons) {
    line(c, 362, 438, x, y + 20, "rgba(255,255,255,0.7)", 1.6);
    ell(c, x, y, 16, 20, col);
    ell(c, x - 5, y - 7, 5, 8, "rgba(255,255,255,0.55)");
  }
  // Diff 11: the market cat changes from ginger to grey.
  cat(c, 108, 486, 1.15, twin ? "#8d99ae" : "#f08c3c");
  person(c, 508, 492, 0.92, "#e63946", "#f2c49b", null);
}
