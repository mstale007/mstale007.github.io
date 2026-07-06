// Tiny opt-in sound engine. A single lazily-created AudioContext plays short,
// soft blips for interactions. Nothing is created until the user enables sound.
let ctx: AudioContext | null = null;
let enabled = false;

export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (on && !ctx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctor) ctx = new Ctor();
  }
  if (on) ctx?.resume();
}

export function playBlip(freq = 440, duration = 0.08, type: OscillatorType = 'sine', gain = 0.06) {
  if (!enabled || !ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(gain, now + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(g).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// A pleasant little arpeggio for the palette reroll.
export function playChord() {
  if (!enabled) return;
  [523.25, 659.25, 783.99].forEach((f, i) =>
    window.setTimeout(() => playBlip(f, 0.14, 'triangle', 0.05), i * 55),
  );
}
