// Tiny WebAudio synth: no audio files, every blip is generated.
let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureCtx();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function sfxFound(combo = 1) {
  const base = 620 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.16, 'triangle', 0.2);
  tone(base * 1.5, 0.09, 0.22, 'triangle', 0.18);
}
export function sfxMiss() {
  tone(180, 0, 0.22, 'sawtooth', 0.08);
  tone(140, 0.08, 0.26, 'sawtooth', 0.07);
}
export function sfxHint() {
  tone(880, 0, 0.14, 'sine', 0.14);
  tone(1174, 0.12, 0.2, 'sine', 0.12);
}
export function sfxWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.18));
}
export function sfxLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.34, 'triangle', 0.14));
}
export function toggleMute() {
  muted = !muted;
  return muted;
}
export function isMuted() { return muted; }
