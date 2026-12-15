// paint-alpine.js — "Alpine Cabin": snowy lodge, pines and a snowman.
// twin=true paints the altered copy; each `d.id` branch is one difference.
"use strict";
function paintAlpine(c, twin, d) {
  skyGradient(c, [[0, "#1d3a5f"], [0.5, "#3d6a96"], [0.78, "#a8c8dd"]], 360);
  scatterDots(c, 61, 90, 0, 0, 620, 210, 1.6, "rgba(255,255,255,.8)");
  // moon (difference: full vs crescent)
  glowDot(c, 522, 76, 25, "rgba(255,243,208,.5)");
  circle(c, 522, 76, 35, "#fdf3d0");
  circle(c, 510, 64, 6.5, "#e8d9ae"); circle(c, 535, 90, 5, "#e8d9ae");
  if (twin) circle(c, 540, 64, 30, "#274a70");
  cloud(c, 130, 66, 0.85, "rgba(230,240,250,.75)");
  cloud(c, 330, 46, 0.65, "rgba(230,240,250,.6)");
  // mountain ranges, far then near
  poly(c, [[-10, 330], [110, 190], [210, 300], [330, 168], [450, 300], [540, 206], [630, 320], [630, 360], [-10, 360]], "#5b7fa6");
  for (const [x, y, s] of [[110, 190, 44], [330, 168, 52], [540, 206, 38]]) {
    poly(c, [[x - s, y + s * 1.15], [x, y], [x + s, y + s * 1.15],
      [x + s * 0.45, y + s * 0.85], [x + s * 0.15, y + s * 1.1], [x - s * 0.2, y + s * 0.8],
      [x - s * 0.5, y + s * 1.05]], "#f4f9fd");
  }
  poly(c, [[-10, 380], [150, 286], [320, 366], [480, 292], [630, 372], [630, 420], [-10, 420]], "#3f6a72");
  // back forest row
  for (let i = 0; i < 11; i++) pineTree(c, 18 + i * 58, 392 - (i % 3) * 8, 92 + (i % 4) * 14, "#24513e", "#2f6a4e", true);
  // snowfield
  const snow = c.createLinearGradient(0, 386, 0, 500);
  snow.addColorStop(0, "#eef6fc"); snow.addColorStop(1, "#cfe2f2");
  c.fillStyle = snow; c.fillRect(0, 386, PW, 114);
  ellipse(c, 130, 470, 190, 30, "rgba(255,255,255,.65)");
  ellipse(c, 500, 486, 200, 26, "rgba(255,255,255,.55)");
  scatterDots(c, 71, 70, 0, 392, 620, 498, 1.7, "rgba(160,195,225,.8)");
  // cabin: log walls, snowy roof, chimney smoke (difference: smoke puffs)
  rect(c, 218, 300, 196, 128, "#7a4a2b");
  for (let i = 0; i < 8; i++) {
    rect(c, 218, 306 + i * 16, 196, 4, "rgba(50,30,14,.55)");
    circle(c, 230, 314 + i * 16, 5, "#935f36");
    circle(c, 402, 314 + i * 16, 5, "#935f36");
  }
  poly(c, [[196, 308], [316, 222], [436, 308], [414, 308], [316, 244], [218, 308]], "#5e3d20");
  poly(c, [[196, 308], [316, 222], [436, 308], [420, 308], [316, 236], [212, 308]], "#f7fbfe");
  for (let i = 0; i < 7; i++) {
    const x = 232 + i * 28;
    tri(c, x, 296 - Math.abs(i - 3) * -2, x + 7, 296, x + 3.5, 316, "rgba(210,235,250,.95)");
  }
  rect(c, 330, 196, 30, 52, "#8a5a44");
  rect(c, 326, 190, 38, 10, "#6e4630");
  const puffs = twin ? 4 : 2;
  for (let i = 0; i < puffs; i++) {
    circle(c, 345 + i * 13, 172 - i * 22, 13 + i * 4, `rgba(240,246,252,${0.92 - i * 0.14})`);
  }
  // windows (difference: left window lit or dark) + flower boxes
  rect(c, 240, 330, 46, 46, twin ? "#33506e" : "#ffd166");
  rect(c, 348, 330, 46, 46, "#ffd166");
  for (const wx of [240, 348]) {
    c.strokeStyle = "#4a2e16"; c.lineWidth = 5; c.strokeRect(wx, 330, 46, 46);
    line(c, wx + 23, 330, wx + 23, 376, "#4a2e16", 4);
    line(c, wx, 353, wx + 46, 353, "#4a2e16", 4);
    rect(c, wx - 4, 378, 54, 12, "#935f36");
    for (let i = 0; i < 4; i++) circle(c, wx + 6 + i * 13, 376, 5, ["#ff5964", "#ff7bac", "#ffd166"][i % 3]);
  }
  // door with wreath (difference: wreath bow colour)
  roundRect(c, 298, 348, 40, 80, 16, "#5e3d20");
  circle(c, 330, 390, 4, "#ffd166");
  c.beginPath(); c.arc(318, 372, 17, 0, Math.PI * 2);
  c.strokeStyle = "#2a7d4f"; c.lineWidth = 10; c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    circle(c, 318 + Math.cos(a) * 17, 372 + Math.sin(a) * 17, 3.4, "#e63946");
  }
  const bow = twin ? "#ffd166" : "#e63946";
  tri(c, 318, 390, 304, 382, 306, 398, bow);
  tri(c, 318, 390, 332, 382, 330, 398, bow);
  circle(c, 318, 390, 4.5, bow);
  // woodpile + axe stump + skis leaning on the wall
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
      circle(c, 238 + i * 21 + row * 9, 416 - row * 17, 10, "#c98d4e");
      circle(c, 238 + i * 21 + row * 9, 416 - row * 17, 5.5, "#e5bc82");
    }
  }
  rect(c, 404, 408, 26, 22, "#935f36");
  line(c, 417, 408, 434, 384, "#8a5a2b", 5);
  poly(c, [[434, 384], [448, 390], [440, 402], [430, 394]], "#9fb6c4");
  line(c, 210, 428, 228, 344, "#e63946", 6); line(c, 222, 428, 240, 344, "#2ec4b6", 6);
  // shed with a hanging lamp (difference: lamp lit or dark)
  rect(c, 478, 344, 104, 84, "#6e4525");
  for (let i = 0; i < 5; i++) rect(c, 478, 352 + i * 16, 104, 3.5, "rgba(40,24,10,.55)");
  poly(c, [[466, 350], [530, 300], [594, 350]], "#4a2e16");
  poly(c, [[466, 350], [530, 300], [594, 350], [580, 350], [530, 314], [480, 350]], "#f7fbfe");
  roundRect(c, 508, 368, 44, 60, 8, "#54371c");
  line(c, 530, 368, 530, 428, "rgba(0,0,0,.4)", 4);
  circle(c, 542, 400, 3.6, "#ffd166");
  roundRect(c, 486, 360, 18, 22, 4, twin ? "#33506e" : "#ffd166");
  if (!twin) glowDot(c, 495, 371, 6, "rgba(255,209,102,.85)");
  c.strokeStyle = "#33475e"; c.lineWidth = 3; c.strokeRect(486, 360, 18, 22);
  // decorated pine (differences: star on top, bauble colour set)
  pineTree(c, 118, 442, 238, "#1f4d38", "#2a6a4a", true);
  if (!twin) starShape(c, 118, 196, 17, "#ffd166");
  const baubles = twin ? ["#4cc9f0", "#4cc9f0", "#4cc9f0", "#4cc9f0", "#4cc9f0", "#4cc9f0"]
    : ["#ff5964", "#ffd166", "#ff7bac", "#ff5964", "#ffd166", "#2ec4b6"];
  [[104, 268], [134, 292], [96, 326], [142, 348], [112, 378], [136, 404]].forEach(([x, y], i) => {
    circle(c, x, y, 7, baubles[i]);
    circle(c, x - 2.4, y - 2.4, 2.2, "rgba(255,255,255,.75)");
  });
  c.strokeStyle = "rgba(255,209,102,.85)"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(92, 300); c.quadraticCurveTo(118, 322, 146, 298); c.stroke();
  c.beginPath(); c.moveTo(84, 362); c.quadraticCurveTo(118, 388, 154, 360); c.stroke();
  pineTree(c, 36, 452, 150, "#24513e", "#2f6a4e", true);
  pineTree(c, 452, 448, 128, "#24513e", "#2f6a4e", true);
  pineTree(c, 600, 456, 142, "#1f4d38", "#2a6a4a", true);
  // fence with snow caps and a robin
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 34;
    rect(c, x, 446, 9, 34, "#7a4a2b");
    ellipse(c, x + 4.5, 445, 8, 4.5, "#fff");
  }
  rect(c, 24, 456, 196, 6, "#935f36"); rect(c, 24, 470, 196, 6, "#935f36");
  ellipse(c, 196, 436, 11, 8.5, "#8a6a52");
  circle(c, 204, 430, 6.5, "#8a6a52");
  ellipse(c, 202, 437, 6, 6.5, "#e63946");
  tri(c, 210, 429, 218, 432, 210, 435, "#333");
  // sled with gifts (difference: big gift colour)
  line(c, 128, 478, 236, 478, "#8a5a2b", 6);
  c.beginPath(); c.arc(240, 470, 10, Math.PI * 0.4, Math.PI * 1.5);
  c.strokeStyle = "#8a5a2b"; c.lineWidth = 6; c.stroke();
  for (const sx of [142, 176, 210]) line(c, sx, 478, sx, 462, "#6e4525", 6);
  rect(c, 132, 454, 104, 9, "#c92a3a");
  rect(c, 148, 420, 46, 36, twin ? "#4361ee" : "#e63946");
  rect(c, 167, 420, 8, 36, "#ffd166"); rect(c, 148, 434, 46, 7, "#ffd166");
  rect(c, 198, 430, 34, 26, "#2a9d5c");
  rect(c, 211, 430, 7, 26, "#fdf6e3");
  // snowman (difference: scarf colour)
  ellipse(c, 470, 452, 34, 10, "rgba(150,185,215,.6)");
  circle(c, 470, 430, 30, "#fdfdff"); circle(c, 470, 384, 22, "#fdfdff");
  circle(c, 470, 348, 16, "#fdfdff");
  circle(c, 464, 344, 2.6, "#222"); circle(c, 477, 344, 2.6, "#222");
  tri(c, 470, 348, 494, 353, 470, 356, "#f4845f");
  c.beginPath(); c.arc(470, 352, 8, 0.2 * Math.PI, 0.8 * Math.PI);
  c.strokeStyle = "#7a8a9a"; c.lineWidth = 2.4; c.stroke();
  rect(c, 452, 322, 36, 7, "#33475e"); rect(c, 458, 298, 24, 26, "#33475e");
  rect(c, 458, 316, 24, 6, "#e63946");
  const scarf = twin ? "#4361ee" : "#e63946";
  roundRect(c, 450, 360, 40, 13, 6, scarf);
  roundRect(c, 478, 368, 13, 34, 6, scarf);
  line(c, 480, 396, 489, 396, "#ffd166", 4);
  circle(c, 470, 392, 3.6, "#222"); circle(c, 470, 410, 3.6, "#222"); circle(c, 470, 428, 3.6, "#222");
  line(c, 448, 382, 414, 358, "#6e4525", 5);
  line(c, 428, 366, 420, 350, "#6e4525", 4);
  line(c, 492, 382, 524, 362, "#6e4525", 5);
  // rabbit in the snow (difference: rabbit missing on the twin)
  if (!twin) {
    ellipse(c, 66, 436, 24, 16, "#fdfdff");
    circle(c, 88, 424, 12, "#fdfdff");
    ellipse(c, 82, 402, 5, 16, "#fdfdff", -0.25);
    ellipse(c, 93, 402, 5, 16, "#fdfdff", 0.2);
    ellipse(c, 82, 404, 2.4, 10, "#ffb3c1", -0.25);
    circle(c, 92, 422, 2.4, "#222");
    circle(c, 99, 428, 2.6, "#ff7bac");
    circle(c, 44, 430, 8, "#fff");
  }
  // path lanterns + footprints + falling snow
  for (const [x, y] of [[262, 470], [352, 482], [448, 492]]) {
    rect(c, x, y - 26, 5, 26, "#5e3d20");
    roundRect(c, x - 7, y - 42, 19, 19, 4, "#ffd166");
    glowDot(c, x + 2.5, y - 32, 5, "rgba(255,209,102,.8)");
  }
  scatterDots(c, 81, 26, 240, 446, 470, 498, 3.2, "rgba(150,185,215,.55)");
  scatterDots(c, 91, 130, 0, 0, 620, 500, 2.3, "rgba(255,255,255,.9)");
}
