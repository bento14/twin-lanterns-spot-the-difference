// main.js — Twin Lanterns game state, input and rendering.
// State machine: playing -> won | lost; scenes raise the hunt from
// Warm-up (10 finds) to Expert (11). Both panels share one diff list.
"use strict";
const $ = (id) => document.getElementById(id);
const canvases = [$("cv-a"), $("cv-b")];
const params = new URLSearchParams(location.search);

const game = {
  sceneIndex: 0, found: new Set(), score: 0, misses: 0, combo: 1,
  timeLeft: 240, state: "playing", hintId: null, hintUntil: 0,
  focusPanel: 0, lens: { x: 310, y: 250, r: 62, visible: false },
  particles: [], missMark: null, lastTickSecond: -1, startedAt: 0,
};
const scene = () => SCENES[game.sceneIndex];
const remain = () => scene().diffs.length - game.found.size;

function buildTabs() {
  const nav = $("scene-tabs");
  nav.innerHTML = "";
  SCENES.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab" + (i === game.sceneIndex ? " active" : "");
    b.innerHTML = `${s.icon} ${s.name}<small>${s.diffs.length} diffs</small>`;
    b.addEventListener("click", () => startScene(i));
    nav.appendChild(b);
  });
}
function startScene(index, preset) {
  game.sceneIndex = index;
  game.found = new Set();
  game.score = 0; game.misses = 0; game.combo = 1;
  game.timeLeft = scene().seconds;
  game.state = "playing"; game.hintId = null; game.missMark = null;
  game.particles = []; game.lastTickSecond = -1;
  game.startedAt = performance.now();
  $("win-overlay").hidden = true;
  document.querySelectorAll(".panel-title").forEach((el) => {
    el.textContent = `${scene().icon} ${scene().name} — ${scene().diffs.length} differences · ${scene().level}`;
  });
  if (preset) {
    preset.foundIds.forEach((id) => game.found.add(id));
    game.score = preset.score; game.timeLeft = preset.timeLeft;
    if (preset.hintId) { game.hintId = preset.hintId; game.hintUntil = performance.now() + 60000; }
    if (preset.lens) game.lens = { ...preset.lens, visible: true };
    setMessage(preset.message);
  } else {
    setMessage(`${scene().name}: find all ${scene().diffs.length} differences before the lanterns dim!`);
  }
  buildTabs(); updateHud(); draw();
}
function setMessage(text) { $("message").textContent = text; }
function formatTime(sec) {
  sec = Math.max(0, Math.ceil(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}
function updateHud() {
  $("hud-found").textContent = `${game.found.size}/${scene().diffs.length}`;
  $("hud-remain").textContent = remain();
  $("hud-time").textContent = formatTime(game.timeLeft);
  $("hud-time").className = game.timeLeft <= 30 && game.state === "playing" ? "low" : "";
  $("hud-score").textContent = game.score;
  $("hud-miss").textContent = game.misses;
  $("hud-combo").textContent = `x${game.combo}`;
  $("timefill").style.width = `${Math.max(0, game.timeLeft / scene().seconds * 100)}%`;
  const pips = $("hud-pips");
  pips.innerHTML = "";
  scene().diffs.forEach((d) => {
    const p = document.createElement("span");
    p.className = "pip" + (game.found.has(d.id) ? " on" : "");
    pips.appendChild(p);
  });
  document.querySelectorAll(".panel").forEach((el, i) =>
    el.classList.toggle("focused", i === game.focusPanel));
}
// ---- rendering -------------------------------------------------------
function draw() {
  canvases.forEach((cv, panel) => {
    const c = cv.getContext("2d");
    c.clearRect(0, 0, PW, PH);
    scene().paint(c, panel === 1, null);
    drawFoundRings(c);
    if (game.hintId && performance.now() < game.hintUntil) drawHintRing(c);
    if (game.missMark && game.missMark.panel === panel) drawMissMark(c);
    drawParticles(c, panel);
    if (game.lens.visible && panel === game.focusPanel && game.state === "playing") {
      drawMagnifier(c, panel);
    }
  });
}
function drawFoundRings(c) {
  let n = 0;
  for (const d of scene().diffs) {
    if (!game.found.has(d.id)) continue;
    n++;
    const r = Math.min(d.r, 46);
    c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 9; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = "#ff2e4d"; c.lineWidth = 5.5; c.stroke();
    const bx = d.x + r * 0.78, by = d.y - r * 0.78;
    circle(c, bx, by, 14, "#ff2e4d");
    c.beginPath(); c.arc(bx, by, 14, 0, Math.PI * 2);
    c.strokeStyle = "#fff"; c.lineWidth = 3; c.stroke();
    c.fillStyle = "#fff"; c.font = "900 16px system-ui, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(String(n), bx, by + 1);
  }
}
function drawHintRing(c) {
  const d = scene().diffs.find((x) => x.id === game.hintId);
  if (!d) return;
  const pulse = 1 + Math.sin(performance.now() / 160) * 0.14;
  c.save();
  c.setLineDash([10, 8]);
  c.beginPath(); c.arc(d.x, d.y, Math.min(d.r, 48) * pulse, 0, Math.PI * 2);
  c.strokeStyle = "#ffd166"; c.lineWidth = 6; c.stroke();
  c.restore();
  starShape(c, d.x, d.y - Math.min(d.r, 48) * pulse - 12, 11, "#ffd166");
}
function drawMissMark(c) {
  const { x, y } = game.missMark;
  const age = performance.now() - game.missMark.at;
  if (age > 650) { game.missMark = null; return; }
  c.strokeStyle = "#ff2e4d"; c.lineWidth = 7; c.lineCap = "round";
  line(c, x - 15, y - 15, x + 15, y + 15, "#ff2e4d", 7);
  line(c, x + 15, y - 15, x - 15, y + 15, "#ff2e4d", 7);
}
function drawParticles(c, panel) {
  for (const p of game.particles) {
    if (p.panel !== panel) continue;
    c.globalAlpha = Math.max(0, 1 - p.age / 700);
    starShape(c, p.x, p.y, p.r, p.col, p.age / 300);
  }
  c.globalAlpha = 1;
}
function drawMagnifier(c, panel) {
  const { x, y, r } = game.lens;
  c.save();
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.clip();
  c.translate(x, y); c.scale(1.9, 1.9); c.translate(-x, -y);
  scene().paint(c, panel === 1, null);
  drawFoundRings(c);
  c.restore();
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = "#ffd166"; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(x, y, r + 5, 0, Math.PI * 2);
  c.strokeStyle = "rgba(30,18,60,.85)"; c.lineWidth = 3; c.stroke();
  line(c, x + r * 0.72, y + r * 0.72, x + r * 1.25, y + r * 1.25, "#ffd166", 11);
  line(c, x - 13, y, x + 13, y, "rgba(255,46,77,.9)", 3.4);
  line(c, x, y - 13, x, y + 13, "rgba(255,46,77,.9)", 3.4);
}
// ---- play ------------------------------------------------------------
function burst(panel, x, y) {
  const cols = ["#ffd166", "#ff5964", "#2ec4b6", "#ff7bac", "#fff"];
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2, v = 0.05 + Math.random() * 0.16;
    game.particles.push({
      panel, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.05,
      r: 4 + Math.random() * 6, col: cols[i % cols.length], age: 0,
    });
  }
}
function markAt(panel, x, y) {
  if (game.state !== "playing") return "over";
  const hit = scene().diffs.find((d) =>
    !game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    game.found.add(hit.id);
    const gained = 100 * game.combo;
    game.score += gained;
    game.combo = Math.min(5, game.combo + 1);
    if (game.hintId === hit.id) game.hintId = null;
    burst(0, hit.x, hit.y); burst(1, hit.x, hit.y);
    SoundKit.found(game.combo);
    setMessage(remain()
      ? `✦ ${hit.label}! +${gained} — ${remain()} still hiding.`
      : `✦ ${hit.label}! That was the last one!`);
    updateHud(); draw();
    if (!remain()) winScene();
    return "found";
  }
  game.misses++; game.combo = 1;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.missMark = { panel, x, y, at: performance.now() };
  SoundKit.miss();
  setMessage("Not there — the twins match at that spot. −5 seconds!");
  updateHud(); draw();
  return "miss";
}
function useHint() {
  if (game.state !== "playing" || !remain()) return;
  const left = scene().diffs.filter((d) => !game.found.has(d.id));
  const pick = left[Math.floor(Math.random() * left.length)];
  game.hintId = pick.id;
  game.hintUntil = performance.now() + 5000;
  game.score = Math.max(0, game.score - 50);
  SoundKit.hint();
  setMessage("💡 The lantern glows near one hiding difference… (−50)");
  updateHud(); draw();
}
function winScene() {
  game.state = "won";
  const bonus = Math.ceil(game.timeLeft) * 5;
  game.score += bonus;
  SoundKit.win();
  const stars = game.misses === 0 ? 3 : game.misses <= 3 ? 2 : 1;
  $("win-stars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  $("win-title").textContent = `${scene().name} cleared!`;
  $("win-line").textContent =
    `All ${scene().diffs.length} differences found · time bonus +${bonus} · ` +
    `score ${game.score} · misses ${game.misses}`;
  $("win-next").textContent = game.sceneIndex < SCENES.length - 1
    ? `Next: ${SCENES[game.sceneIndex + 1].name} ▸` : "Back to Harbor Dawn ▸";
  $("win-overlay").hidden = false;
  updateHud(); draw();
}
function loseScene() {
  game.state = "lost";
  SoundKit.lose();
  $("win-stars").textContent = "☆☆☆";
  $("win-title").textContent = "The lanterns dimmed…";
  $("win-line").textContent =
    `Time ran out with ${remain()} difference${remain() === 1 ? "" : "s"} still hiding ` +
    `in ${scene().name}. Score ${game.score}.`;
  $("win-next").textContent = "Try this scene again ▸";
  $("win-overlay").hidden = false;
  setMessage("Out of time — restart and hunt again!");
  updateHud(); draw();
}
// ---- input -----------------------------------------------------------
function canvasPoint(cv, ev) {
  const r = cv.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) / r.width * PW,
    y: (ev.clientY - r.top) / r.height * PH,
  };
}
canvases.forEach((cv, panel) => {
  cv.addEventListener("pointermove", (ev) => {
    const p = canvasPoint(cv, ev);
    game.focusPanel = panel;
    game.lens = { ...game.lens, x: p.x, y: p.y, visible: true };
    updateHud(); draw();
  });
  cv.addEventListener("pointerleave", () => { game.lens.visible = false; draw(); });
  cv.addEventListener("click", (ev) => {
    const p = canvasPoint(cv, ev);
    game.focusPanel = panel;
    markAt(panel, p.x, p.y);
  });
  cv.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    game.lens.r = Math.max(40, Math.min(96, game.lens.r - Math.sign(ev.deltaY) * 8));
    draw();
  }, { passive: false });
});
document.addEventListener("keydown", (ev) => {
  const k = ev.key;
  if (k >= "1" && k <= "4") startScene(Number(k) - 1);
  else if (k === "h" || k === "H") useHint();
  else if (k === "r" || k === "R") startScene(game.sceneIndex);
  else if (k === "m" || k === "M") toggleSound();
  else if (k === "Tab") {
    ev.preventDefault();
    game.focusPanel = 1 - game.focusPanel;
    game.lens.visible = true;
    updateHud(); draw();
  } else if (k.startsWith("Arrow")) {
    ev.preventDefault();
    const step = ev.shiftKey ? 34 : 14;
    game.lens.visible = true;
    if (k === "ArrowLeft") game.lens.x -= step;
    if (k === "ArrowRight") game.lens.x += step;
    if (k === "ArrowUp") game.lens.y -= step;
    if (k === "ArrowDown") game.lens.y += step;
    game.lens.x = Math.max(0, Math.min(PW, game.lens.x));
    game.lens.y = Math.max(0, Math.min(PH, game.lens.y));
    draw();
  } else if (k === "Enter" || k === " ") {
    if (game.state === "playing") { ev.preventDefault(); markAt(game.focusPanel, game.lens.x, game.lens.y); }
  }
});
function toggleSound() {
  const muted = SoundKit.toggle();
  $("btn-sound").innerHTML = muted ? "🔇 Muted <kbd>M</kbd>" : "🔊 Sound <kbd>M</kbd>";
}
$("btn-hint").addEventListener("click", useHint);
$("btn-restart").addEventListener("click", () => startScene(game.sceneIndex));
$("btn-sound").addEventListener("click", toggleSound);
$("win-again").addEventListener("click", () => startScene(game.sceneIndex));
$("win-next").addEventListener("click", () => {
  if (game.state === "lost") startScene(game.sceneIndex);
  else startScene((game.sceneIndex + 1) % SCENES.length);
});
// ---- clock -----------------------------------------------------------
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(100, now - lastFrame);
  lastFrame = now;
  let dirty = false;
  if (game.state === "playing" && !params.has("still")) {
    game.timeLeft -= dt / 1000;
    const sec = Math.ceil(game.timeLeft);
    if (sec !== game.lastTickSecond) {
      game.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) SoundKit.tick();
      updateHud();
    }
    if (game.timeLeft <= 0) { game.timeLeft = 0; loseScene(); }
  }
  if (game.particles.length) {
    for (const p of game.particles) {
      p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 0.00035 * dt;
    }
    game.particles = game.particles.filter((p) => p.age < 700);
    dirty = true;
  }
  if (game.hintId && now < game.hintUntil) dirty = true;
  if (game.missMark) dirty = true;
  if (dirty) draw();
  requestAnimationFrame(frame);
}
// ---- boot: optional screenshot preset (?scene=&found=&hint=&still) ---
(function boot() {
  const idx = Math.max(0, Math.min(SCENES.length - 1, Number(params.get("scene") || 0)));
  const foundCount = Number(params.get("found") || 0);
  if (foundCount > 0 || params.has("hint")) {
    const s = SCENES[idx];
    // Spread the pre-found rings across the whole picture, the way a
    // real mid-game board looks, instead of clustering them in order.
    const foundIds = [];
    for (let i = 0; i < foundCount; i++) {
      foundIds.push(s.diffs[Math.floor(i * s.diffs.length / foundCount)].id);
    }
    const next = s.diffs.find((d) => !foundIds.includes(d.id));
    startScene(idx, {
      foundIds,
      score: foundCount * 100,
      timeLeft: s.seconds - 62 - idx * 20,
      hintId: params.has("hint") && next ? next.id : null,
      // Lens parked beside the hinted spot so both stay readable;
      // only shown when asked for, so most boards stay uncluttered.
      lens: next && params.has("lens") ? {
        x: Math.max(70, Math.min(PW - 70, next.x - 118)),
        y: Math.max(70, Math.min(PH - 70, next.y + 84)),
        r: 52,
      } : null,
      message: params.has("hint")
        ? "💡 The lantern glows near one hiding difference… (−50)"
        : `${foundCount} differences are already circled for you — find the other ${s.diffs.length - foundCount}!`,
    });
    game.focusPanel = 1;
    updateHud(); draw();
  } else {
    startScene(idx);
  }
  requestAnimationFrame(frame);
  if (params.has("test")) runSelfTest();
})();
// Headless self-test (?test=1): real clicks through markAt, win path,
// hint, keyboard lens; verdict lands in the title and window.__test.
function runSelfTest() {
  const log = [];
  startScene(0);
  log.push("miss=" + markAt(0, 310, 60));
  useHint();
  log.push("hint=" + (game.hintId ? "set" : "none"));
  game.focusPanel = 1; game.lens.x = scene().diffs[0].x; game.lens.y = scene().diffs[0].y;
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
  log.push("keyboardFound=" + game.found.size);
  scene().diffs.slice(1).forEach((d, i) => markAt(i % 2, d.x, d.y));
  log.push("found=" + game.found.size + "/" + scene().diffs.length);
  log.push("state=" + game.state);
  log.push("winVisible=" + !$("win-overlay").hidden);
  log.push("score=" + game.score);
  startScene(3);
  log.push("reefDiffs=" + scene().diffs.length);
  window.__test = log.join(" ");
  document.title = "TEST " + window.__test;
  setMessage("Self-test: " + window.__test);
}
