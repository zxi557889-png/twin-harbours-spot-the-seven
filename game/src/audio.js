// WebAudio blips, synthesised on the fly — no audio files, no network.
// The context is created lazily on the first user gesture (browser rule),
// and every sound is a few oscillators with a soft envelope.

let ctx = null;
let muted = false;

function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const c = ensure();
  if (!c) return;
  const t0 = c.currentTime + at;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sound = {
  get muted() { return muted; },
  toggleMute() {
    muted = !muted;
    return muted;
  },
  click() { tone(660, 0, 0.07, 'triangle', 0.08); },
  /** A bright two-note chime, rising a little with each find in a level. */
  found(n = 0) {
    const base = 740 * Math.pow(2, Math.min(n, 6) / 12);
    tone(base, 0, 0.16, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  },
  wrong() {
    tone(196, 0, 0.18, 'square', 0.06);
    tone(147, 0.05, 0.2, 'square', 0.05);
  },
  hint() {
    tone(1046, 0, 0.14, 'triangle', 0.12);
    tone(1318, 0.09, 0.18, 'triangle', 0.1);
  },
  levelClear() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle', 0.15));
  },
  win() {
    [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) =>
      tone(f, i * 0.13, 0.38, 'triangle', 0.16));
  },
};
