// paint-library.js — Scene 6 "Grand Library" (Grand Finale, 14 differences).
"use strict";

const BOOK_COLS = ["#c1272d", "#4361ee", "#2a9d8f", "#ff9f1c", "#7b2d8b", "#e63946", "#2f9e6e", "#b5542f"];

function bookRow(c, x, y, w, seed, swapIndex, swapCol) {
  const r = rng(seed);
  let bx = x, i = 0;
  while (bx < x + w - 14) {
    const bw = 13 + r() * 9, bh = 52 + r() * 22;
    const col = i === swapIndex ? swapCol : BOOK_COLS[Math.floor(r() * BOOK_COLS.length)];
    rrect(c, bx, y - bh, bw, bh, 2, col);
    rect(c, bx + 2, y - bh + 7, bw - 4, 3, "rgba(255,217,60,0.85)");
    rect(c, bx + 2, y - 12, bw - 4, 3, "rgba(255,255,255,0.5)");
    bx += bw + 2.5; i++;
  }
}

function paintLibrary(c, twin) {
  rect(c, 0, 0, W, H, "#3a2418");
  rect(c, 0, 0, W, 60, "#2c1a10");
  // Arched window with night sky — diff 1: moon phase in the window.
  rrect(c, 248, 34, 144, 196, 66, "#5d3a22");
  rrect(c, 258, 44, 124, 176, 58, "#1b2a5e");
  sparkleField(c, 4242, 26, 190, "rgba(255,255,255,0.9)");
  circ(c, 340, 96, 24, "#ffeec2");
  if (twin) circ(c, 352, 88, 20, "#1b2a5e");
  line(c, 320, 44, 320, 220, "#5d3a22", 7);
  line(c, 258, 140, 382, 140, "#5d3a22", 7);
  // Diff 2: curtains red -> teal.
  poly(c, [[258, 44], [292, 44], [282, 220], [258, 220]], twin ? "#2a9d8f" : "#a41623");
  poly(c, [[382, 44], [348, 44], [358, 220], [382, 220]], twin ? "#2a9d8f" : "#a41623");

  // Bookshelves left and right, three rows each.
  const shelf = (x, swapRow, swapIdx, swapCol) => {
    rect(c, x, 84, 196, 330, "#5d3a22");
    for (let row = 0; row < 3; row++) {
      const y = 188 + row * 104;
      rect(c, x + 8, y - 92, 180, 92, "#4a2c18");
      bookRow(c, x + 14, y - 4, 168, 900 + x + row * 37,
        row === swapRow ? swapIdx : -1, swapCol);
      rect(c, x + 4, y - 2, 188, 9, "#7a4a28");
    }
  };
  // Diff 3: one book on the left shelf changes colour.
  shelf(18, twin ? 1 : -1, 4, "#ffd93c");
  // Diff 4: one book on the right shelf changes colour.
  shelf(426, twin ? 0 : -1, 6, "#2ee6a8");

  // Rolling ladder — diff 5: ladder side (left shelf vs right shelf).
  const ladderX = twin ? 452 : 128;
  line(c, ladderX, 128, ladderX - 26, 452, "#a87448", 8);
  line(c, ladderX + 44, 128, ladderX + 18, 452, "#a87448", 8);
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    line(c, ladderX - 26 * t + 2, 160 + t * 272, ladderX + 44 - 26 * t - 2, 160 + t * 272, "#c98d4e", 6);
  }
  circ(c, ladderX - 26, 458, 9, "#33415c");
  circ(c, ladderX + 18, 458, 9, "#33415c");

  // Globe on a stand — diff 6: continent colour.
  circ(c, 320, 300, 52, "rgba(255,217,60,0.14)");
  circ(c, 320, 296, 40, "#4cc9f0");
  ell(c, 304, 282, 17, 12, twin ? "#ff9f1c" : "#2f9e6e");
  ell(c, 338, 306, 14, 10, twin ? "#ff9f1c" : "#2f9e6e");
  ell(c, 316, 318, 10, 7, twin ? "#ff9f1c" : "#57b06e");
  c.beginPath(); c.arc(320, 296, 46, Math.PI * 0.15, Math.PI * 1.25);
  c.strokeStyle = "#c98d4e"; c.lineWidth = 5; c.stroke();
  poly(c, [[306, 348], [334, 348], [344, 384], [296, 384]], "#6d4c41");
  rect(c, 288, 384, 64, 9, "#5d3a22");

  // Clock on the wall — diff 7: clock hands move.
  circ(c, 320, 420, 0, "#000"); // (anchor, invisible)
  circ(c, 112, 62, 26, "#fff6e0");
  ring(c, 112, 62, 26, "#c98d4e", 5);
  if (twin) { line(c, 112, 62, 112, 44, "#33415c", 4); line(c, 112, 62, 126, 68, "#33415c", 4); }
  else { line(c, 112, 62, 100, 50, "#33415c", 4); line(c, 112, 62, 112, 42, "#33415c", 4); }
  circ(c, 112, 62, 3.4, "#c1272d");
  // Diff 8: portrait frame on the right wall swaps its sitter's hat colour.
  rrect(c, 500, 36, 62, 78, 5, "#c98d4e");
  rect(c, 507, 43, 48, 64, "#2a1660");
  circ(c, 531, 74, 14, "#f2c49b");
  ell(c, 531, 60, 19, 6, twin ? "#2ec4b6" : "#e63946");
  circ(c, 531, 54, 11, twin ? "#2ec4b6" : "#e63946");
  poly(c, [[512, 107], [550, 107], [542, 88], [520, 88]], "#4361ee");

  // Reading table, lamp, open book — diff 9: lamp shade colour;
  // diff 10: teacup appears on the table.
  rect(c, 0, 452, W, 68, "#2c1a10");
  for (let x = 0; x < W; x += 80) rect(c, x, 452, 4, 68, "rgba(0,0,0,0.3)");
  ell(c, 320, 486, 210, 26, "#7a1f2b");
  ell(c, 320, 486, 178, 20, "#8a2a3a");
  rect(c, 196, 414, 248, 16, "#6d4c41");
  rect(c, 210, 430, 14, 44, "#5d3a22");
  rect(c, 416, 430, 14, 44, "#5d3a22");
  line(c, 244, 414, 244, 366, "#33415c", 6);
  poly(c, [[218, 366], [270, 366], [258, 334], [230, 334]], twin ? "#7b2d8b" : "#2f9e6e");
  circ(c, 244, 372, 26, "rgba(255,230,150,0.28)");
  // Open book.
  poly(c, [[320, 414], [272, 404], [272, 384], [320, 394]], "#fff6e0");
  poly(c, [[320, 414], [368, 404], [368, 384], [320, 394]], "#fdf0d0");
  line(c, 320, 394, 320, 414, "#c98d4e", 3);
  for (let i = 0; i < 3; i++) {
    line(c, 282, 392 + i * 6, 310, 398 + i * 6, "#b9aede", 2.4);
    line(c, 330, 398 + i * 6, 358, 392 + i * 6, "#b9aede", 2.4);
  }
  if (twin) {
    rrect(c, 388, 396, 24, 16, 4, "#ff8fab");
    ell(c, 400, 396, 12, 4, "#fff6e0");
    c.beginPath(); c.arc(414, 404, 7, -1.2, 1.2);
    c.strokeStyle = "#ff8fab"; c.lineWidth = 3.4; c.stroke();
  }
  // Stack of books — diff 11: top book colour.
  rrect(c, 150, 398, 52, 15, 3, "#4361ee");
  rrect(c, 156, 384, 44, 14, 3, "#c1272d");
  rrect(c, 162, 370, 36, 14, 3, twin ? "#ffd93c" : "#2a9d8f");

  // Armchair + cat — diff 12: chair cushion colour; diff 13: cat present.
  rrect(c, 452, 372, 92, 84, 16, "#7a1f2b");
  rrect(c, 464, 384, 68, 52, 12, twin ? "#ffd93c" : "#a41623");
  rrect(c, 446, 408, 22, 48, 10, "#8a2a3a");
  rrect(c, 528, 408, 22, 48, 10, "#8a2a3a");
  cat(c, 498, 430, 1.05, twin ? "#f08c3c" : "#3a3a4a");
  // Diff 14: candle flames on the candelabra (one snuffed).
  line(c, 84, 452, 84, 398, "#c98d4e", 6);
  for (const dx of [-20, 0, 20]) {
    line(c, 84, 414, 84 + dx, 396, "#c98d4e", 4);
    rect(c, 80 + dx, 368, 8, 28, "#fff6e0");
    if (!(twin && dx === 20)) {
      ell(c, 84 + dx, 360, 5, 9, "#ffb703");
      ell(c, 84 + dx, 363, 2.6, 5, "#ffe27a");
    }
  }
  // Slippers under the table, ready for the next reader.
  ell(c, 300, 482, 17, 7, "#4361ee");
  ell(c, 340, 482, 17, 7, "#4361ee");
}
