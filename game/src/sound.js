// sound.js — tiny WebAudio synth for finds, misses, hints and wins.
// No audio files: every blip is an oscillator with a short envelope.
"use strict";

const Sound = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, delay, dur, type, gain) {
    if (!enabled || !ensureCtx()) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(gain || 0.16, t0);
    amp.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }

  return {
    toggle() { enabled = !enabled; return enabled; },
    isEnabled() { return enabled; },
    find(combo) {
      const base = 660 + Math.min(combo, 6) * 60;
      tone(base, 0, 0.16, "sine", 0.18);
      tone(base * 1.5, 0.07, 0.22, "sine", 0.16);
    },
    miss() { tone(180, 0, 0.2, "sawtooth", 0.07); tone(140, 0.08, 0.22, "sawtooth", 0.06); },
    hint() { tone(990, 0, 0.14, "triangle", 0.14); tone(1320, 0.1, 0.18, "triangle", 0.12); },
    tick() { tone(1200, 0, 0.05, "square", 0.04); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, "triangle", 0.17)); },
    lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.32, "triangle", 0.14)); },
  };
})();
