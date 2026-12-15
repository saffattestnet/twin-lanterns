// Tiny synthesized sound effects — no audio files, no network.
let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', volume = 0.16) {
  if (!enabled) return;
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function setSoundEnabled(on) { enabled = on; }
export function soundEnabled() { return enabled; }

export function playFound(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.12);
}
export function playMiss() {
  tone(190, 0, 0.22, 'sawtooth', 0.07);
  tone(150, 0.08, 0.26, 'sawtooth', 0.06);
}
export function playHint() {
  tone(1180, 0, 0.16, 'triangle', 0.12);
  tone(1560, 0.1, 0.24, 'triangle', 0.1);
}
export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.16));
}
export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'sine', 0.14));
}
export function playClick() { tone(880, 0, 0.08, 'triangle', 0.07); }
