// scenes.js — the four Twin Lanterns picture sets and their differences.
// Each difference: click centre (x,y in the 620x500 picture), forgiving
// radius r, and the label announced when a player finds it.
"use strict";
const SCENES = [
  {
    id: "harbor", name: "Harbor Dawn", icon: "⚓", level: "Warm-up",
    seconds: 240, paint: paintHarbor,
    diffs: [
      { id: "sun", x: 505, y: 82, r: 52, label: "The sun turned orange" },
      { id: "stripe", x: 105, y: 316, r: 44, label: "A lighthouse stripe vanished" },
      { id: "sail", x: 335, y: 335, r: 52, label: "The big sail changed colour" },
      { id: "flag", x: 320, y: 262, r: 32, label: "The mast flag changed colour" },
      { id: "portholes", x: 285, y: 388, r: 44, label: "Two portholes are missing" },
      { id: "window", x: 544, y: 304, r: 32, label: "The house window went dark" },
      { id: "buoy", x: 185, y: 432, r: 42, label: "The buoy turned green" },
      { id: "crates", x: 73, y: 402, r: 40, label: "The top crate is gone" },
      { id: "lamp", x: 488, y: 403, r: 32, label: "The dock lamp went out" },
      { id: "ring", x: 575, y: 448, r: 32, label: "The life ring changed colour" },
    ],
  },
  {
    id: "market", name: "Night Market", icon: "🏮", level: "Tricky",
    seconds: 270, paint: paintMarket,
    diffs: [
      { id: "lantern", x: 92, y: 118, r: 46, label: "The red lantern turned teal" },
      { id: "moon", x: 522, y: 78, r: 46, label: "The full moon became a crescent" },
      { id: "sign", x: 322, y: 222, r: 38, label: "The sign's star became a moon" },
      { id: "awning", x: 160, y: 322, r: 58, label: "The awning stripes changed colour" },
      { id: "jar", x: 68, y: 373, r: 32, label: "The first jar changed colour" },
      { id: "fruit", x: 256, y: 372, r: 44, label: "The oranges turned green" },
      { id: "umbrella", x: 468, y: 240, r: 62, label: "The umbrella turned purple" },
      { id: "cat", x: 96, y: 430, r: 44, label: "The market cat slipped away" },
      { id: "skewer", x: 452, y: 334, r: 32, label: "The first skewer's top bite changed colour" },
      { id: "hat", x: 322, y: 396, r: 32, label: "The shopper's hat changed colour" },
    ],
  },
  {
    id: "alpine", name: "Alpine Cabin", icon: "🏔", level: "Sharp eyes",
    seconds: 300, paint: paintAlpine,
    diffs: [
      { id: "moon", x: 522, y: 76, r: 46, label: "The full moon became a crescent" },
      { id: "smoke", x: 356, y: 146, r: 46, label: "Extra smoke puffs from the chimney" },
      { id: "star", x: 118, y: 196, r: 34, label: "The tree-top star is gone" },
      { id: "baubles", x: 122, y: 342, r: 62, label: "Every bauble turned blue" },
      { id: "window", x: 263, y: 353, r: 42, label: "The cabin window went dark" },
      { id: "wreath", x: 318, y: 378, r: 38, label: "The wreath bow changed colour" },
      { id: "shedlamp", x: 495, y: 371, r: 30, label: "The shed lamp went out" },
      { id: "gift", x: 171, y: 438, r: 42, label: "The big gift changed colour" },
      { id: "scarf", x: 470, y: 372, r: 38, label: "The snowman's scarf changed colour" },
      { id: "rabbit", x: 72, y: 424, r: 46, label: "The snow rabbit hopped away" },
    ],
  },
  {
    id: "reef", name: "Coral Reef", icon: "🐠", level: "Expert",
    seconds: 330, paint: paintReef,
    diffs: [
      { id: "fish", x: 132, y: 148, r: 52, label: "The striped fish swapped its colours" },
      { id: "jelly", x: 455, y: 150, r: 58, label: "The jellyfish turned blue" },
      { id: "turtle", x: 302, y: 218, r: 64, label: "The turtle lost its shell spots" },
      { id: "clam", x: 188, y: 306, r: 54, label: "The pearl is missing" },
      { id: "bubbles", x: 526, y: 262, r: 50, label: "A whole bubble column vanished" },
      { id: "seahorse", x: 362, y: 352, r: 54, label: "The seahorse swam away" },
      { id: "coral", x: 92, y: 400, r: 60, label: "The branching coral changed colour" },
      { id: "starfish", x: 196, y: 470, r: 36, label: "The starfish turned purple" },
      { id: "chest", x: 478, y: 428, r: 60, label: "The treasure chest slammed shut" },
      { id: "smallfish", x: 540, y: 196, r: 38, label: "The little fish changed colour" },
      { id: "crab", x: 96, y: 482, r: 44, label: "The crab turned blue" },
    ],
  },
];
