// paint-oasis.js — Scene 5 "Desert Oasis" (Master, 13 differences).
"use strict";

function palm(c, x, y, s, lean, leaf) {
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + lean * 22 * s, y - 70 * s, x + lean * 40 * s, y - 118 * s);
  c.strokeStyle = "#8a5a36"; c.lineWidth = 11 * s; c.lineCap = "round"; c.stroke();
  const tx = x + lean * 40 * s, ty = y - 118 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 40 * s - 8 * s,
      tx + Math.cos(a) * 78 * s, ty - Math.sin(a) * 34 * s + 26 * s);
    c.strokeStyle = leaf; c.lineWidth = 6.5 * s; c.stroke();
  }
  circ(c, tx - 7 * s, ty + 8 * s, 6 * s, "#6d4c41");
  circ(c, tx + 7 * s, ty + 8 * s, 6 * s, "#6d4c41");
}

function paintOasis(c, twin) {
  skyGradient(c, "#ffb703", "#ffd97a", "#fff0c9", 330);
  // Blazing sun — diff 1: inner disc colour.
  circ(c, 118, 92, 66, "rgba(255,150,50,0.30)");
  circ(c, 118, 92, 46, "#ff9f1c");
  circ(c, 118, 92, 34, twin ? "#ffd93c" : "#ffe27a");
  cloud(c, 330, 70, 0.8, "rgba(255,255,255,0.9)");
  cloud(c, 540, 116, 0.65, "rgba(255,255,255,0.85)");
  bird(c, 440, 66, 0.9, "#7a4a28"); bird(c, 520, 170, 0.7, "#7a4a28");

  // Dunes — diff 2: a dune crest line / small dune appears.
  poly(c, [[0, 360], [0, 300], [180, 252], [380, 312], [640, 268], [640, 360]], "#f2c46d");
  poly(c, [[0, 400], [160, 330], [360, 386], [640, 330], [640, 430], [0, 430]], "#eda93f");
  c.beginPath(); c.moveTo(30, 318); c.quadraticCurveTo(180, 268, 360, 322);
  c.strokeStyle = "rgba(255,255,255,0.5)"; c.lineWidth = 4; c.stroke();
  if (twin) {
    poly(c, [[470, 360], [560, 316], [640, 352], [640, 380], [470, 380]], "#f7d08a");
  }
  // Distant pyramids — diff 3: pyramid tip cap colour.
  poly(c, [[452, 320], [528, 222], [604, 320]], "#e0aa54");
  poly(c, [[528, 222], [604, 320], [528, 320]], "#c98f3a");
  poly(c, [[514, 244], [528, 222], [542, 244]], twin ? "#4361ee" : "#f7d08a");
  poly(c, [[372, 322], [424, 256], [476, 322]], "#e8b968");

  // Oasis pool.
  ell(c, 320, 452, 218, 52, "#f7d08a");
  ell(c, 320, 448, 196, 44, "#2ec4b6");
  ell(c, 320, 440, 168, 34, "#4cc9f0");
  waveRows(c, 88, 424, 478, "rgba(255,255,255,0.55)");
  ell(c, 220, 438, 34, 7, "rgba(255,255,255,0.5)");

  // Palms — diff 4: left palm fronds turn autumn orange;
  // diff 5: right palm loses its coconuts (drawn over with sky-dune tone
  // is wrong, so instead the twin palm is shorter — see lean/scale swap).
  palm(c, 96, 452, 1.25, 1, twin ? "#e07a2f" : "#2f9e6e");
  palm(c, 556, 458, twin ? 1.02 : 1.18, -1, "#27855c");
  palm(c, 176, 470, 0.85, 1, "#35b06e");
  // Grass tufts around the pool.
  const r = rng(17);
  for (let i = 0; i < 26; i++) {
    const x = 90 + r() * 460, y = 470 + r() * 40;
    line(c, x, y, x - 5, y - 14, "#2f9e6e", 2.6);
    line(c, x, y, x + 1, y - 17, "#35b06e", 2.6);
    line(c, x, y, x + 6, y - 13, "#2f9e6e", 2.6);
  }

  // Tent — diff 6: tent stripe colour; diff 7: flag on tent pole.
  poly(c, [[420, 452], [492, 356], [564, 452]], "#fff3d6");
  poly(c, [[492, 356], [564, 452], [492, 452]], "#f2e2bc");
  poly(c, [[456, 452], [492, 392], [528, 452]], twin ? "#4361ee" : "#c1272d");
  poly(c, [[478, 452], [492, 420], [506, 452]], "#5d3a22");
  line(c, 492, 356, 492, 322, "#6b4226", 4);
  tri(c, 492, 322, 492, 340, 520, 331, twin ? "#2ec4b6" : "#e63946");
  for (const x of [440, 544]) line(c, x, 430, x - 16, 466, "#a87448", 2.6);

  // Camel — diff 8: saddle blanket colour; diff 9: bell / tassel.
  ell(c, 238, 384, 52, 27, "#d9a05b");
  circ(c, 222, 360, 19, "#d9a05b");
  circ(c, 254, 358, 17, "#d9a05b");
  c.beginPath(); c.moveTo(282, 372);
  c.quadraticCurveTo(306, 340, 316, 316);
  c.strokeStyle = "#d9a05b"; c.lineWidth = 17; c.lineCap = "round"; c.stroke();
  ell(c, 322, 310, 17, 11, "#d9a05b");
  circ(c, 330, 306, 2.6, "#3a2a18");
  tri(c, 312, 300, 306, 286, 318, 296, "#c98d4e");
  for (const x of [202, 226, 258, 280]) {
    rect(c, x, 402, 10, 44, "#c98d4e");
    ell(c, x + 5, 450, 9, 4.5, "#a87448");
  }
  rrect(c, 216, 336, 46, 26, 6, twin ? "#2ec4b6" : "#e63946");
  for (let i = 0; i < 5; i++) circ(c, 224 + i * 9, 366, 3.6, "#ffd93c");
  if (!twin) circ(c, 306, 344, 6, "#ffd93c");
  line(c, 188, 372, 172, 410, "#c98d4e", 6);
  circ(c, 170, 414, 6, "#8a5a36");

  // Jugs and rug — diff 10: rug pattern diamond colour.
  poly(c, [[96, 492], [196, 492], [216, 516], [76, 516]], "#c1272d");
  poly(c, [[146, 496], [162, 504], [146, 512], [130, 504]], twin ? "#ffd93c" : "#ffffff");
  const jug = (x, y, col) => {
    ell(c, x, y, 15, 19, col);
    rect(c, x - 6, y - 28, 12, 12, col);
    ell(c, x, y - 28, 9, 4, "#8a5a36");
  };
  jug(238, 488, "#b5542f");
  // Diff 11: second jug missing on the twin.
  if (!twin) jug(272, 492, "#4361ee");
  person(c, 150, 486, 0.95, "#7b2d8b", "#c68642", "#ffffff");

  // Rocks and cactus — diff 12: cactus flower; diff 13: scorpion / lizard.
  ell(c, 60, 506, 34, 13, "#c98d4e");
  ell(c, 586, 508, 40, 14, "#c98d4e");
  rrect(c, 40, 420, 17, 62, 8, "#2f9e6e");
  rrect(c, 18, 438, 12, 30, 6, "#2f9e6e");
  rrect(c, 18, 438, 26, 11, 5, "#2f9e6e");
  rrect(c, 64, 448, 12, 26, 6, "#27855c");
  rrect(c, 52, 448, 24, 11, 5, "#27855c");
  if (twin) { circ(c, 48, 416, 8, "#ff6b9d"); circ(c, 48, 416, 3.4, "#ffd93c"); }
  if (!twin) {
    ell(c, 470, 502, 17, 7, "#8a5a36");
    c.beginPath(); c.arc(452, 496, 11, Math.PI * 0.9, Math.PI * 1.9);
    c.strokeStyle = "#8a5a36"; c.lineWidth = 4; c.stroke();
    circ(c, 490, 498, 5, "#8a5a36");
  }
}
