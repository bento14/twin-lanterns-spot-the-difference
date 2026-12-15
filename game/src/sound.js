// sound.js — tiny WebAudio chimes, no audio files needed.
"use strict";
const SoundKit = (() => {
  let ctx = null, muted = false;
  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, at, dur, type, gain) {
    if (muted || !ensure()) return;
    const t = ctx.currentTime + at;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain || 0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  return {
    get muted() { return muted; },
    toggle() { muted = !muted; return muted; },
    found(combo) {
      const base = 660 + Math.min(combo, 6) * 60;
      tone(base, 0, 0.16, "sine", 0.18);
      tone(base * 1.335, 0.07, 0.2, "sine", 0.16);
      tone(base * 2, 0.14, 0.26, "triangle", 0.12);
    },
    miss() { tone(180, 0, 0.22, "square", 0.07); tone(140, 0.08, 0.26, "square", 0.06); },
    hint() { tone(1180, 0, 0.14, "sine", 0.12); tone(1560, 0.1, 0.2, "sine", 0.1); },
    tick() { tone(980, 0, 0.06, "sine", 0.05); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.13, 0.4, "triangle", 0.16)); },
    lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.36, "triangle", 0.13)); },
  };
})();
