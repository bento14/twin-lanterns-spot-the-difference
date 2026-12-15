// paint-alpine.js — Scene 3 "Alpine Cabin" (Sneaky, 12 differences).
"use strict";

function paintAlpine(c, twin) {
  skyGradient(c, "#8ecdf0", "#d8f2fd", "#fdf6e3", 340);
  // Sun with rays — diff 1: ray count drops (a ray is missing).
  circ(c, 92, 82, 34, "#ffe27a");
  circ(c, 80, 70, 10, "rgba(255,255,255,0.6)");
  for (let i = 0; i < 8; i++) {
    if (twin && i === 2) continue;
    const a = (i / 8) * Math.PI * 2 + 0.3;
    line(c, 92 + Math.cos(a) * 42, 82 + Math.sin(a) * 42,
            92 + Math.cos(a) * 56, 82 + Math.sin(a) * 56, "#ffb703", 5);
  }
  cloud(c, 280, 66, 0.95, "#ffffff");
  cloud(c, 470, 100, 0.75, "#ffffff");
  // Diff 2: a small cloud appears on the twin.
  if (twin) cloud(c, 580, 52, 0.55, "#ffffff");
  bird(c, 380, 150, 0.9, "#33566e"); bird(c, 500, 176, 0.75, "#33566e");

  // Snow peaks.
  poly(c, [[-20, 350], [130, 150], [280, 350]], "#7fa8c9");
  poly(c, [[130, 150], [168, 206], [146, 196], [128, 214], [108, 196], [94, 208]], "#ffffff");
  poly(c, [[180, 350], [360, 118], [540, 350]], "#6b97bd");
  poly(c, [[360, 118], [408, 188], [382, 176], [360, 198], [338, 176], [314, 190]], "#ffffff");
  poly(c, [[420, 350], [560, 190], [680, 350]], "#87b0cf");
  poly(c, [[560, 190], [592, 238], [572, 230], [556, 246], [540, 230], [526, 240]], "#ffffff");

  // Meadow and path.
  rect(c, 0, 340, W, 180, "#57b06e");
  ell(c, 120, 392, 190, 44, "#4da763");
  ell(c, 540, 420, 200, 52, "#4da763");
  poly(c, [[300, 520], [338, 420], [362, 420], [420, 520]], "#e8d5a8");
  const r = rng(31);
  for (let i = 0; i < 9; i++) ell(c, 322 + r() * 70, 436 + r() * 76, 11, 4.5, "#d9c48f");
  flowerPatch(c, 55, 8, 300, 420, 512, ["#ff8fab", "#ffffff", "#ffd93c"], 30);
  flowerPatch(c, 56, 440, 632, 430, 512, ["#b197fc", "#ff8fab", "#ffffff"], 26);

  // Pine forest edges.
  pine(c, 36, 420, 1.25, "#1e6b4a", "#27855c");
  pine(c, 88, 448, 1.5, "#185c3e", "#1e6b4a");
  pine(c, 150, 414, 1.0, "#27855c", "#2f9e6e");
  pine(c, 596, 424, 1.35, "#1e6b4a", "#27855c");
  pine(c, 548, 452, 1.1, "#185c3e", "#1e6b4a");
  // Diff 3: one pine gains red baubles on the twin.
  if (twin) {
    for (const [x, y] of [[80, 386], [96, 402], [86, 420], [100, 436], [74, 440]]) {
      circ(c, x, y, 4.6, "#e63946");
    }
  }

  // Cabin — diff 4: roof red -> teal; diff 5: chimney smoke rings count.
  rect(c, 238, 330, 178, 104, "#a87448");
  for (let y = 346; y < 434; y += 16) rect(c, 238, y, 178, 3, "rgba(0,0,0,0.16)");
  poly(c, [[222, 336], [327, 262], [432, 336]], twin ? "#2a9d8f" : "#c1272d");
  poly(c, [[222, 336], [327, 262], [432, 336], [414, 336], [327, 278], [240, 336]], "rgba(255,255,255,0.85)");
  rect(c, 376, 272, 24, 44, "#8d6e63");
  rect(c, 372, 264, 32, 10, "#6d4c41");
  circ(c, 392, 248, 10, "rgba(255,255,255,0.9)");
  circ(c, 402, 228, 13, "rgba(255,255,255,0.8)");
  if (!twin) circ(c, 416, 204, 16, "rgba(255,255,255,0.65)");
  // Door and windows — diff 6: door wreath appears; diff 7: window curtain.
  rrect(c, 306, 368, 44, 66, 6, "#5d3a22");
  circ(c, 340, 402, 3.6, "#ffd93c");
  if (twin) {
    ring(c, 328, 386, 11, "#2f9e6e", 6);
    circ(c, 328, 375, 4, "#e63946"); circ(c, 319, 392, 4, "#e63946"); circ(c, 337, 392, 4, "#e63946");
  }
  rect(c, 256, 356, 34, 34, "#bfe6f5");
  rect(c, 256, 356, 34, 12, twin ? "#ff8fab" : "#4361ee");
  line(c, 273, 356, 273, 390, "#5d3a22", 3); line(c, 256, 373, 290, 373, "#5d3a22", 3);
  rect(c, 364, 356, 34, 34, "#ffe9a3");
  line(c, 381, 356, 381, 390, "#5d3a22", 3); line(c, 364, 373, 398, 373, "#5d3a22", 3);
  rrect(c, 250, 392, 46, 12, 4, "#7a4a28");
  for (let i = 0; i < 5; i++) circ(c, 258 + i * 9, 390, 4.4, ["#ff6b6b", "#ffd93c", "#ff8fab"][i % 3]);

  // Wood pile and axe stump — diff 8: log count (top log missing).
  for (const [x, y] of [[452, 420], [478, 420], [465, 400]]) {
    circ(c, x, y, 14, "#c98d4e"); ring(c, x, y, 8, "#a87448", 2.4); circ(c, x, y, 2.6, "#a87448");
  }
  if (!twin) { circ(c, 465, 380, 14, "#dbab6d"); ring(c, 465, 380, 8, "#a87448", 2.4); }
  rrect(c, 512, 420, 40, 26, 4, "#8a5a36");
  line(c, 532, 420, 552, 388, "#a87448", 5);
  poly(c, [[552, 388], [570, 396], [558, 408], [546, 400]], "#adb5bd");

  // Fence — diff 9: one fence post is shorter / missing its cap.
  for (let i = 0; i < 6; i++) {
    const x = 120 + i * 34;
    if (twin && i === 3) { rect(c, x, 452, 9, 30, "#8a5a36"); continue; }
    rect(c, x, 438, 9, 44, "#8a5a36");
    tri(c, x - 2, 438, x + 11, 438, x + 4.5, 428, "#a87448");
  }
  rect(c, 116, 450, 196, 6, "#a87448");
  rect(c, 116, 466, 196, 6, "#a87448");

  // Skier signpost — diff 10: arrow points the other way.
  rect(c, 478, 452, 8, 52, "#6b4226");
  if (twin) poly(c, [[486, 452], [440, 452], [428, 462], [440, 472], [486, 472]], "#ffd93c");
  else poly(c, [[478, 452], [524, 452], [536, 462], [524, 472], [478, 472]], "#ffd93c");
  circ(c, 482, 446, 6, "#e63946");

  // Goat — diff 11: bell colour; diff 12: butterfly count near flowers.
  ell(c, 196, 486, 30, 17, "#f1faee");
  circ(c, 226, 470, 13, "#f1faee");
  tri(c, 218, 460, 210, 444, 224, 456, "#d8c9a3");
  tri(c, 230, 458, 228, 442, 238, 454, "#d8c9a3");
  circ(c, 230, 468, 2.2, "#1d1430");
  rect(c, 178, 496, 7, 18, "#e6ddc8"); rect(c, 208, 496, 7, 18, "#e6ddc8");
  circ(c, 218, 488, 6, twin ? "#4361ee" : "#ffd93c");
  const butterfly = (x, y, col) => {
    ell(c, x - 7, y, 7, 5, col); ell(c, x + 7, y, 7, 5, col);
    ell(c, x, y + 2, 2.4, 6, "#33415c");
  };
  butterfly(96, 352, "#ff8fab");
  butterfly(520, 348, "#b197fc");
  if (!twin) butterfly(448, 316, "#4cc9f0");
  person(c, 350, 486, 0.95, "#e63946", "#f2c49b", "#2a9d8f");
}
