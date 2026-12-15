// Twin Lanterns game logic: state machine, input (mouse + keyboard
// magnifier), timer/score/combo, hint, markers and the win/lose overlay.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { paintScene } from './paint.js';
import { sfxFound, sfxMiss, sfxHint, sfxWin, sfxLose, toggleMute, isMuted } from './sound.js';

const $ = (id) => document.getElementById(id);
const left = $('panel-left'), right = $('panel-right');
const ctxL = left.getContext('2d'), ctxR = right.getContext('2d');
const params = new URLSearchParams(location.search);

const game = {
  sceneIndex: 0,
  phase: 'playing', // playing | won | lost
  foundOrder: [], // diff indices in the order they were circled
  score: 0, misses: 0, combo: 1, lastFindAt: 0,
  secondsLeft: 180, hintIndex: -1, hintUntil: 0,
  wrongMark: null, // {panel, x, y, until}
  popIndex: -1, popAt: 0,
  lens: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  startedAt: performance.now(),
};

const scene = () => SCENES[game.sceneIndex];
const foundSet = () => new Set(game.foundOrder);
const remain = () => scene().diffs.length - game.foundOrder.length;

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function buildTabs() {
  const nav = $('scene-tabs');
  nav.innerHTML = '';
  SCENES.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerHTML = `${s.icon} ${s.name}<span class="n">${s.diffs.length} diffs</span>`;
    btn.classList.toggle('active', i === game.sceneIndex);
    btn.addEventListener('click', () => startScene(i));
    nav.appendChild(btn);
  });
}

function startScene(index, prefind = null) {
  game.sceneIndex = index;
  game.phase = 'playing';
  game.misses = 0;
  game.combo = 1;
  game.hintIndex = -1;
  game.wrongMark = null;
  game.popIndex = -1;
  game.secondsLeft = scene().seconds;
  game.startedAt = performance.now();
  const pre = prefind ?? scene().tutorial;
  game.foundOrder = scene().diffs.slice(0, pre).map((_, i) => i);
  game.score = pre * 100;
  game.lastFindAt = performance.now();
  $('overlay').hidden = true;
  document.querySelectorAll('.scene-name').forEach((el) => {
    el.textContent = `${scene().icon} ${scene().name} — ${scene().diffs.length} differences`;
  });
  buildTabs();
  if (pre > 0) setMessage(`${pre} differences are already circled for you — find the other ${remain()}!`);
  else setMessage(`${scene().blurb} Find all ${scene().diffs.length} differences!`);
  syncHud();
}

function syncHud() {
  $('found-count').textContent = `${game.foundOrder.length}/${scene().diffs.length}`;
  $('remain-count').textContent = String(remain());
  $('score').textContent = String(game.score);
  $('misses').textContent = String(game.misses);
  $('combo').textContent = `×${game.combo}`;
  const pips = $('pips');
  pips.innerHTML = '';
  scene().diffs.forEach((_, i) => {
    const pip = document.createElement('i');
    if (foundSet().has(i)) pip.className = 'on';
    pips.appendChild(pip);
  });
  const mm = Math.floor(Math.max(0, game.secondsLeft) / 60);
  const ss = String(Math.floor(Math.max(0, game.secondsLeft) % 60)).padStart(2, '0');
  const clock = $('clock');
  clock.textContent = `${mm}:${ss}`;
  clock.classList.toggle('low', game.secondsLeft <= 30 && game.phase === 'playing');
  const bar = $('timebar');
  bar.style.width = `${Math.max(0, (game.secondsLeft / scene().seconds) * 100)}%`;
  bar.classList.toggle('low', game.secondsLeft <= 30);
}

function starsForWin() {
  const frac = game.secondsLeft / scene().seconds;
  if (game.misses === 0 && frac > 0.35) return 3;
  if (game.misses <= 3 && frac > 0.12) return 2;
  return 1;
}

function finish(won) {
  game.phase = won ? 'won' : 'lost';
  const overlay = $('overlay');
  if (won) {
    const bonus = Math.round(game.secondsLeft) * 5;
    game.score += bonus;
    $('overlay-stars').textContent = '★★★'.slice(0, starsForWin()) + '☆☆☆'.slice(0, 3 - starsForWin());
    $('overlay-title').textContent = `${scene().name} complete! 🎉`;
    $('overlay-text').textContent =
      `All ${scene().diffs.length} differences found · time bonus +${bonus} · ` +
      `score ${game.score} · misses ${game.misses}`;
    $('overlay-next').textContent =
      game.sceneIndex < SCENES.length - 1 ? `Next: ${SCENES[game.sceneIndex + 1].name} →` : 'Back to Harbor Dawn →';
    sfxWin();
    setMessage('Every difference circled. Beautiful hunting!', 'good');
  } else {
    $('overlay-stars').textContent = '⏰';
    $('overlay-title').textContent = 'Time up!';
    $('overlay-text').textContent =
      `${remain()} difference${remain() === 1 ? '' : 's'} stayed hidden — ` +
      `they are ringed in blue. Score ${game.score}.`;
    $('overlay-next').textContent = 'Try this scene again';
    sfxLose();
    setMessage('The blue rings show what was still hiding.', 'bad');
  }
  overlay.hidden = false;
  syncHud();
}

function markAt(panel, x, y) {
  if (game.phase !== 'playing') return;
  const found = foundSet();
  let best = -1, bestDist = Infinity;
  scene().diffs.forEach((d, i) => {
    if (found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 8 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    const now = performance.now();
    game.combo = now - game.lastFindAt < 9000 && game.foundOrder.length > scene().tutorial
      ? Math.min(game.combo + 1, 6) : 1;
    game.lastFindAt = now;
    const gained = 100 * game.combo;
    game.score += gained;
    game.foundOrder.push(best);
    game.popIndex = best;
    game.popAt = now;
    if (game.hintIndex === best) game.hintIndex = -1;
    sfxFound(game.combo);
    setMessage(`+${gained} — ${scene().diffs[best].label}! ${remain()} to go.`, 'good');
    syncHud();
    if (remain() === 0) finish(true);
  } else {
    game.misses += 1;
    game.combo = 1;
    game.secondsLeft = Math.max(0, game.secondsLeft - 5);
    game.wrongMark = { panel, x, y, until: performance.now() + 900 };
    sfxMiss();
    setMessage('Not a difference — −5 seconds. Compare the twins again…', 'bad');
    syncHud();
    if (game.secondsLeft <= 0) finish(false);
  }
}

function useHint() {
  if (game.phase !== 'playing' || remain() === 0) return;
  const found = foundSet();
  const hidden = scene().diffs.map((_, i) => i).filter((i) => !found.has(i));
  game.hintIndex = hidden[Math.floor(Math.random() * hidden.length)];
  game.hintUntil = performance.now() + 2600;
  game.score = Math.max(0, game.score - 50);
  game.combo = 1;
  sfxHint();
  setMessage('The lantern glows near one hiding difference… (−50)');
  syncHud();
}

/* ---------- drawing markers over the painted panels ---------- */
function drawMarkers(ctx, panel, now) {
  const found = foundSet();
  game.foundOrder.forEach((diffIndex, order) => {
    const d = scene().diffs[diffIndex];
    const pop = diffIndex === game.popIndex
      ? 1 + 0.45 * Math.max(0, 1 - (now - game.popAt) / 380) : 1;
    const r = (d.r + 4) * pop;
    ctx.strokeStyle = '#ff2333';
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(d.x, d.y, r + 3.4, 0, 7); ctx.stroke();
    const bx = d.x + r * 0.72, by = d.y - r * 0.72;
    ctx.fillStyle = '#ff2333';
    ctx.beginPath(); ctx.arc(bx, by, 11, 0, 7); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(order + 1), bx, by + 0.5);
  });
  if (game.phase === 'lost') {
    scene().diffs.forEach((d, i) => {
      if (found.has(i)) return;
      ctx.strokeStyle = '#2f7bff'; ctx.lineWidth = 4.5;
      ctx.setLineDash([9, 6]);
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r + 4, 0, 7); ctx.stroke();
      ctx.setLineDash([]);
    });
  }
  if (game.hintIndex >= 0 && now < game.hintUntil && game.phase === 'playing') {
    const d = scene().diffs[game.hintIndex];
    const pulse = 1 + 0.16 * Math.sin(now / 130);
    ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 5;
    ctx.setLineDash([12, 8]); ctx.lineDashOffset = -now / 40;
    ctx.beginPath(); ctx.arc(d.x, d.y, (d.r + 12) * pulse, 0, 7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '24px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('💡', d.x, d.y - d.r - 22);
  }
  if (game.wrongMark && game.wrongMark.panel === panel && now < game.wrongMark.until) {
    const { x, y } = game.wrongMark;
    ctx.strokeStyle = '#ff2333'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 14); ctx.lineTo(x + 14, y + 14);
    ctx.moveTo(x + 14, y - 14); ctx.lineTo(x - 14, y + 14);
    ctx.stroke();
  }
  if (game.lens.visible && game.lens.panel === panel && game.phase === 'playing') {
    const { x, y } = game.lens;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 26, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 34, y); ctx.lineTo(x - 12, y);
    ctx.moveTo(x + 12, y); ctx.lineTo(x + 34, y);
    ctx.moveTo(x, y - 34); ctx.lineTo(x, y - 12);
    ctx.moveTo(x, y + 12); ctx.lineTo(x, y + 34);
    ctx.stroke();
    ctx.fillStyle = '#ffb703';
    ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  }
}

let lastTick = performance.now();
function frame(now) {
  const dt = (now - lastTick) / 1000;
  lastTick = now;
  if (game.phase === 'playing') {
    game.secondsLeft -= dt;
    if (game.secondsLeft <= 0) {
      game.secondsLeft = 0;
      syncHud();
      finish(false);
    } else if (Math.floor(game.secondsLeft * 4) !== Math.floor((game.secondsLeft + dt) * 4)) {
      syncHud();
    }
  }
  paintScene(ctxL, scene().id, false, now);
  paintScene(ctxR, scene().id, true, now);
  drawMarkers(ctxL, 0, now);
  drawMarkers(ctxR, 1, now);
  requestAnimationFrame(frame);
}

/* ---------- input ---------- */
function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}
[left, right].forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (event) => {
    game.lens.visible = false;
    const p = panelPoint(canvas, event);
    markAt(panel, p.x, p.y);
  });
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key >= '1' && key <= '4') { startScene(Number(key) - 1); return; }
  if (key === 'h') { useHint(); return; }
  if (key === 'r') { startScene(game.sceneIndex); return; }
  if (key === 'm') { toggleSound(); return; }
  const step = event.shiftKey ? 6 : 18;
  const lens = game.lens;
  if (key === 'tab') {
    event.preventDefault();
    lens.panel = lens.visible ? 1 - lens.panel : lens.panel;
    lens.visible = true;
  } else if (key === 'arrowleft') { lens.visible = true; lens.x = Math.max(0, lens.x - step); }
  else if (key === 'arrowright') { lens.visible = true; lens.x = Math.min(PANEL_W, lens.x + step); }
  else if (key === 'arrowup') { lens.visible = true; lens.y = Math.max(0, lens.y - step); }
  else if (key === 'arrowdown') { lens.visible = true; lens.y = Math.min(PANEL_H, lens.y + step); }
  else if (key === 'enter' || key === ' ') {
    if (lens.visible) { event.preventDefault(); markAt(lens.panel, lens.x, lens.y); }
  } else return;
  if (key.startsWith('arrow')) event.preventDefault();
});

function toggleSound() {
  const muted = toggleMute();
  $('btn-sound').innerHTML = muted ? '🔇 Muted <kbd>M</kbd>' : '🔊 Sound <kbd>M</kbd>';
}
$('btn-hint').addEventListener('click', useHint);
$('btn-restart').addEventListener('click', () => startScene(game.sceneIndex));
$('btn-sound').addEventListener('click', toggleSound);
$('overlay-again').addEventListener('click', () => startScene(game.sceneIndex));
$('overlay-next').addEventListener('click', () => {
  if (game.phase === 'lost') startScene(game.sceneIndex);
  else startScene((game.sceneIndex + 1) % SCENES.length);
});

/* Deep links for screenshots / sharing a scene: ?scene=2&prefind=4&hint=1 */
const startIndex = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('scene') || 1) - 1));
const prefindParam = params.get('prefind');
startScene(startIndex, prefindParam === null ? null : Number(prefindParam));
if (params.get('hint') === '1') {
  const found = foundSet();
  game.hintIndex = scene().diffs.findIndex((_, i) => !found.has(i));
  game.hintUntil = performance.now() + 60000;
  setMessage('The lantern glows near one hiding difference… (−50)');
}
requestAnimationFrame(frame);

/* Small handle for automated play-testing. */
window.__twinLanterns = { game, scene, remain, startScene, markAt, useHint };
