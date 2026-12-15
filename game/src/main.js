// main.js — Twin Lanterns Deluxe game state machine and rendering.
// States: playing -> won | timeup, with paused as a playing sub-state.
// Input is abstracted to actions (mark, hint, restart, scene, lens) so
// mouse, touch and keyboard all drive the same code paths.
"use strict";

const $ = (id) => document.getElementById(id);
const cvA = $("cv-a"), cvB = $("cv-b");
const ctxA = cvA.getContext("2d"), ctxB = cvB.getContext("2d");

// Offscreen copies of the two painted panels; the visible canvases add
// markers, hint rings and the magnifier lens on top each frame.
const offA = document.createElement("canvas");
const offB = document.createElement("canvas");
offA.width = offB.width = W; offA.height = offB.height = H;

const state = {
  sceneIndex: 0,
  phase: "playing",          // playing | won | timeup
  paused: false,
  found: new Set(),
  cleared: new Set(),
  campaignFound: 0,
  score: 0,
  misses: 0,
  combo: 1,
  comboClock: 0,
  timeLeft: 240,
  timeTotal: 240,
  hintIndex: -1,
  hintUntil: 0,
  wrongMarks: [],            // {panel, x, y, until}
  popMarks: [],              // {index, since}
  revealAll: false,
  lens: { panel: 1, x: 430, y: 210, zoom: 1.9, visible: false },
  keyboardLens: false,
  lastTickSecond: -1,
};

function scene() { return SCENES[state.sceneIndex]; }
function remain() { return scene().diffs.length - state.found.size; }

function paintPanels() {
  scene().paint(offA.getContext("2d"), false);
  scene().paint(offB.getContext("2d"), true);
}

function buildTabs() {
  const nav = $("scene-tabs");
  nav.innerHTML = "";
  SCENES.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "scene-tab" + (i === state.sceneIndex ? " active" : "")
      + (state.cleared.has(i) ? " cleared" : "");
    b.innerHTML = `${s.icon} ${s.name}<small>${s.diffs.length} diffs${state.cleared.has(i) ? " ★" : ""}</small>`;
    b.title = `${s.name} — ${s.level}, ${s.diffs.length} differences`;
    b.addEventListener("click", () => startScene(i, false));
    nav.appendChild(b);
  });
}

function setMessage(text) { $("message").textContent = text; }

function startScene(index, tutorial) {
  state.sceneIndex = index;
  state.phase = "playing";
  state.paused = false;
  state.found = new Set();
  state.misses = 0;
  state.combo = 1;
  state.comboClock = 0;
  state.timeTotal = scene().seconds;
  state.timeLeft = scene().seconds;
  state.hintIndex = -1;
  state.wrongMarks = [];
  state.popMarks = [];
  state.revealAll = false;
  state.lastTickSecond = -1;
  $("win-overlay").hidden = true;
  $("btn-pause").innerHTML = "⏸ Pause <kbd>P</kbd>";
  document.querySelectorAll(".panel-title").forEach((el) => {
    el.textContent = `${scene().icon} ${scene().name} — ${scene().diffs.length} differences · ${scene().level}`;
  });
  if (tutorial) {
    // First load teaches the game at a glance: four finds already circled.
    [0, 1, 3, 4].forEach((i) => state.found.add(i));
    state.score = 400;
    setMessage("4 differences are already circled for you — find the other 6!");
  } else {
    setMessage(`Find all ${scene().diffs.length} differences in ${scene().name}. Click either picture!`);
  }
  paintPanels();
  buildTabs();
  updateHud();
}

function updateHud() {
  $("hud-found").textContent = `${state.found.size}/${scene().diffs.length}`;
  $("hud-remain").textContent = String(remain());
  const mins = Math.floor(Math.max(0, state.timeLeft) / 60);
  const secs = Math.floor(Math.max(0, state.timeLeft) % 60);
  $("hud-time").textContent = `${mins}:${String(secs).padStart(2, "0")}`;
  $("hud-score").textContent = String(state.score);
  $("hud-combo").textContent = `×${state.combo}`;
  $("hud-miss").textContent = String(state.misses);
  $("hud-campaign").textContent = `${state.campaignFound}/${TOTAL_DIFFS}`;
  $("timefill").style.width = `${Math.max(0, (state.timeLeft / state.timeTotal) * 100)}%`;
  const pips = $("hud-pips");
  pips.innerHTML = "";
  scene().diffs.forEach((_, i) => {
    const p = document.createElement("span");
    p.className = "pip" + (state.found.has(i) ? " on" : "");
    pips.appendChild(p);
  });
}

function drawMarker(c, d, number, now, popSince) {
  const pop = popSince ? Math.min(1, (now - popSince) / 260) : 1;
  const scale = 1 + (1 - pop) * 0.55;
  const r = Math.max(24, d.r * 0.82) * scale;
  c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
  c.strokeStyle = "#ff2e55"; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 1.6; c.stroke();
  const bx = d.x + r * 0.78, by = d.y - r * 0.78;
  circ(c, bx, by, 13, "#ff2e55");
  ring(c, bx, by, 13, "#ffffff", 2);
  c.fillStyle = "#ffffff";
  c.font = "900 14px Trebuchet MS, sans-serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(String(number), bx, by + 1);
}

function drawPanel(c, off, panel, now) {
  c.clearRect(0, 0, W, H);
  c.drawImage(off, 0, 0);

  // Hint: a pulsing dashed ring around one unfound difference.
  if (state.hintIndex >= 0 && now < state.hintUntil && !state.found.has(state.hintIndex)) {
    const d = scene().diffs[state.hintIndex];
    const pulse = 1 + Math.sin(now / 160) * 0.1;
    c.save();
    c.setLineDash([9, 7]);
    c.beginPath(); c.arc(d.x, d.y, Math.max(30, d.r) * pulse, 0, Math.PI * 2);
    c.strokeStyle = "#ffc93c"; c.lineWidth = 5; c.stroke();
    c.restore();
  }

  // Found markers on BOTH panels, numbered in find order.
  let number = 0;
  const order = [...state.found];
  for (const i of order) {
    number++;
    const pop = state.popMarks.find((p) => p.index === i);
    drawMarker(c, scene().diffs[i], number, now, pop ? pop.since : 0);
  }
  // Time-up reveal: unfound differences in dashed blue.
  if (state.revealAll) {
    scene().diffs.forEach((d, i) => {
      if (state.found.has(i)) return;
      c.save(); c.setLineDash([7, 6]);
      c.beginPath(); c.arc(d.x, d.y, Math.max(24, d.r * 0.82), 0, Math.PI * 2);
      c.strokeStyle = "#4cc9f0"; c.lineWidth = 4.5; c.stroke();
      c.restore();
    });
  }
  // Wrong-click crosses fade out.
  for (const m of state.wrongMarks) {
    if (m.panel !== panel || now > m.until) continue;
    const a = Math.max(0, (m.until - now) / 700);
    c.save(); c.globalAlpha = a;
    line(c, m.x - 13, m.y - 13, m.x + 13, m.y + 13, "#ff2e55", 6);
    line(c, m.x + 13, m.y - 13, m.x - 13, m.y + 13, "#ff2e55", 6);
    c.restore();
  }

  // Magnifier lens: a real zoomed crop of this panel under the cursor.
  if (state.lens.visible && state.lens.panel === panel && state.phase === "playing") {
    const { x, y, zoom } = state.lens;
    const lr = 74, src = lr / zoom;
    c.save();
    c.beginPath(); c.arc(x, y, lr, 0, Math.PI * 2); c.clip();
    c.drawImage(off, x - src, y - src, src * 2, src * 2, x - lr, y - lr, lr * 2, lr * 2);
    c.restore();
    ring(c, x, y, lr, "#ffc93c", 5);
    ring(c, x, y, lr - 4, "rgba(255,255,255,0.7)", 1.6);
    line(c, x + lr * 0.72, y + lr * 0.72, x + lr * 1.18, y + lr * 1.18, "#8a5a1e", 11);
    line(c, x - 12, y, x + 12, y, "rgba(255,46,85,0.9)", 3);
    line(c, x, y - 12, x, y + 12, "rgba(255,46,85,0.9)", 3);
  }
  if (state.paused) {
    rect(c, 0, 0, W, H, "rgba(18,11,46,0.72)");
    c.fillStyle = "#ffffff";
    c.font = "900 44px Trebuchet MS, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("⏸ PAUSED", W / 2, H / 2);
  }
}

function markAt(panel, x, y) {
  if (state.phase !== "playing" || state.paused) return;
  const now = performance.now();
  let best = -1, bestDist = Infinity;
  scene().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= Math.max(30, d.r) && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.campaignFound = Math.min(TOTAL_DIFFS, state.campaignFound + 1);
    state.popMarks.push({ index: best, since: now });
    const gained = 100 * state.combo;
    state.score += gained;
    setMessage(`+${gained} — ${scene().diffs[best].label} ${remain()} to go!`);
    Sound.find(state.combo);
    state.combo = Math.min(5, state.combo + 1);
    state.comboClock = 9;
    if (state.hintIndex === best) state.hintIndex = -1;
    if (remain() === 0) winScene();
  } else {
    state.misses++;
    state.combo = 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.wrongMarks.push({ panel, x, y, until: now + 700 });
    setMessage("Not a difference — −5 seconds. Keep hunting!");
    Sound.miss();
  }
  updateHud();
}

function useHint() {
  if (state.phase !== "playing" || state.paused) return;
  const unfound = scene().diffs.map((_, i) => i).filter((i) => !state.found.has(i));
  if (!unfound.length) return;
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + 4200;
  state.score = Math.max(0, state.score - 50);
  setMessage("💡 The golden ring glows near one hiding difference… (−50)");
  Sound.hint();
  updateHud();
}

function winScene() {
  state.phase = "won";
  state.cleared.add(state.sceneIndex);
  const bonus = Math.floor(state.timeLeft) * 5;
  state.score += bonus;
  const stars = state.misses === 0 ? 3 : state.misses <= 3 ? 2 : 1;
  $("win-stars").textContent = "★★★".slice(0, stars) + "☆☆☆".slice(0, 3 - stars);
  $("win-title").textContent = `${scene().name} cleared!`;
  $("win-line").textContent =
    `All ${scene().diffs.length} differences found · time bonus +${bonus} · score ${state.score}`
    + (state.cleared.size === SCENES.length ? " · 🏆 Every twin world cleared!" : "");
  $("win-next").textContent = state.sceneIndex < SCENES.length - 1 ? "Next scene ▸" : "Back to Harbor ▸";
  $("win-overlay").hidden = false;
  setMessage(`🎉 ${scene().name} complete — every difference circled!`);
  Sound.win();
  buildTabs();
}

function timeUp() {
  state.phase = "timeup";
  state.revealAll = true;
  setMessage(`⏰ Time up! The dashed blue rings show the ${remain()} you missed — press R to retry.`);
  Sound.lose();
}

function togglePause() {
  if (state.phase !== "playing") return;
  state.paused = !state.paused;
  $("btn-pause").innerHTML = state.paused ? "▶ Resume <kbd>P</kbd>" : "⏸ Pause <kbd>P</kbd>";
  setMessage(state.paused ? "Paused — the twins wait for you." : "Go! The clock is running.");
}

function canvasPoint(ev, canvas) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * W,
    y: ((ev.clientY - r.top) / r.height) * H,
  };
}

function bindPanel(canvas, panel) {
  canvas.addEventListener("pointermove", (ev) => {
    const p = canvasPoint(ev, canvas);
    state.lens = { ...state.lens, panel, x: p.x, y: p.y, visible: true };
    state.keyboardLens = false;
    $("panel-a").classList.toggle("focused", panel === 0);
    $("panel-b").classList.toggle("focused", panel === 1);
  });
  canvas.addEventListener("pointerleave", () => { state.lens.visible = false; });
  canvas.addEventListener("pointerdown", (ev) => {
    const p = canvasPoint(ev, canvas);
    markAt(panel, p.x, p.y);
  });
  canvas.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    state.lens.zoom = Math.min(3.2, Math.max(1.3, state.lens.zoom - Math.sign(ev.deltaY) * 0.25));
  }, { passive: false });
}
bindPanel(cvA, 0);
bindPanel(cvB, 1);

$("btn-hint").addEventListener("click", useHint);
$("btn-restart").addEventListener("click", () => startScene(state.sceneIndex, false));
$("btn-pause").addEventListener("click", togglePause);
$("btn-sound").addEventListener("click", () => {
  $("btn-sound").innerHTML = Sound.toggle() ? "🔊 Sound <kbd>M</kbd>" : "🔇 Muted <kbd>M</kbd>";
});
$("win-next").addEventListener("click", () =>
  startScene((state.sceneIndex + 1) % SCENES.length, false));
$("win-again").addEventListener("click", () => startScene(state.sceneIndex, false));

document.addEventListener("keydown", (ev) => {
  const key = ev.key.toLowerCase();
  if (key >= "1" && key <= "6") { startScene(Number(key) - 1, false); return; }
  if (key === "h") useHint();
  else if (key === "r") startScene(state.sceneIndex, false);
  else if (key === "p") togglePause();
  else if (key === "m") $("btn-sound").click();
  else if (key === "tab") {
    ev.preventDefault();
    state.lens.panel = 1 - state.lens.panel;
    state.lens.visible = true;
    state.keyboardLens = true;
    $("panel-a").classList.toggle("focused", state.lens.panel === 0);
    $("panel-b").classList.toggle("focused", state.lens.panel === 1);
  } else if (key.startsWith("arrow")) {
    ev.preventDefault();
    const step = ev.shiftKey ? 42 : 16;
    if (key === "arrowleft") state.lens.x -= step;
    if (key === "arrowright") state.lens.x += step;
    if (key === "arrowup") state.lens.y -= step;
    if (key === "arrowdown") state.lens.y += step;
    state.lens.x = Math.min(W - 8, Math.max(8, state.lens.x));
    state.lens.y = Math.min(H - 8, Math.max(8, state.lens.y));
    state.lens.visible = true;
    state.keyboardLens = true;
  } else if (key === "enter" || key === " ") {
    if (state.keyboardLens) { ev.preventDefault(); markAt(state.lens.panel, state.lens.x, state.lens.y); }
  }
});

// Demo presets for screenshots / sharing a mid-game moment:
// ?demo=market&found=5&hint=1&lens=430,210
function applyDemo() {
  const q = new URLSearchParams(location.search);
  const demo = q.get("demo");
  if (!demo) { startScene(0, true); return; }
  const idx = Math.max(0, SCENES.findIndex((s) => s.id === demo));
  startScene(idx, false);
  const foundCount = Math.min(scene().diffs.length - 2, Number(q.get("found") || 4));
  for (let i = 0; i < foundCount; i++) state.found.add(i);
  state.campaignFound = foundCount;
  state.score = foundCount * 100;
  state.combo = 3;
  state.timeLeft = scene().seconds - 62;
  if (q.get("hint")) {
    state.hintIndex = foundCount;
    state.hintUntil = performance.now() + 60000;
    setMessage("💡 The golden ring glows near one hiding difference… (−50)");
  } else {
    setMessage(`${foundCount} circled — ${remain()} differences still hiding. Keep hunting!`);
  }
  const lens = (q.get("lens") || "").split(",").map(Number);
  if (lens.length === 2 && lens.every(Number.isFinite)) {
    state.lens = { panel: 1, x: lens[0], y: lens[1], zoom: 1.9, visible: true };
  }
  updateHud();
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.phase === "playing" && !state.paused) {
    state.timeLeft -= dt;
    if (state.comboClock > 0) {
      state.comboClock -= dt;
      if (state.comboClock <= 0 && state.combo > 1) { state.combo = 1; updateHud(); }
    }
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) Sound.tick();
      updateHud();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); updateHud(); }
  }
  drawPanel(ctxA, offA, 0, now);
  drawPanel(ctxB, offB, 1, now);
  requestAnimationFrame(frame);
}

applyDemo();
requestAnimationFrame(frame);

// Exposed for automated play-testing in a headless browser.
window.TwinLanterns = { state, markAt, useHint, startScene, SCENES };
