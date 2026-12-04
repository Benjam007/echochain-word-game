// Echochain sound: tiny WebAudio bleeps, generated in code — no audio files.
// Pitch climbs with the streak so a clean run literally sounds better.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, duration, type = 'sine', gain = 0.12) {
  if (muted || !ensureContext()) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(amp).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration);
}

/** A word landed: two rising notes, higher as the streak grows. */
export function playAccept(streak) {
  if (!ensureContext()) return;
  const base = 440 + Math.min(streak, 12) * 30;
  tone(base, ctx.currentTime, 0.12, 'triangle');
  tone(base * 1.5, ctx.currentTime + 0.07, 0.16, 'triangle');
}

/** A word was refused: a short low buzz. */
export function playReject() {
  if (!ensureContext()) return;
  tone(140, ctx.currentTime, 0.18, 'sawtooth', 0.06);
}

/** Golden link bonus: a quick sparkle. */
export function playGolden() {
  if (!ensureContext()) return;
  [880, 1174, 1568].forEach((f, i) => tone(f, ctx.currentTime + i * 0.06, 0.14, 'sine', 0.08));
}

/** Last-seconds tick. */
export function playTick() {
  if (!ensureContext()) return;
  tone(980, ctx.currentTime, 0.05, 'square', 0.04);
}

/** Echo Quest complete: a bright four-note arpeggio. */
export function playQuest() {
  if (!ensureContext()) return;
  [659, 784, 988, 1319].forEach((f, i) => tone(f, ctx.currentTime + i * 0.07, 0.16, 'triangle', 0.1));
}

/** Rescue Echo: a relieved rising sweep out of a dead end. */
export function playRescue() {
  if (!ensureContext()) return;
  [330, 440, 554, 659].forEach((f, i) => tone(f, ctx.currentTime + i * 0.05, 0.14, 'sine', 0.1));
}

/** Milestone (every five links): two warm chimes. */
export function playMilestone() {
  if (!ensureContext()) return;
  tone(784, ctx.currentTime, 0.18, 'triangle', 0.1);
  tone(1046, ctx.currentTime + 0.1, 0.24, 'triangle', 0.1);
}

/** Round over: a small three-note settle (brighter when the daily is won). */
export function playEnd(won) {
  if (!ensureContext()) return;
  const notes = won ? [523, 659, 784, 1046] : [392, 330, 262];
  notes.forEach((f, i) => tone(f, ctx.currentTime + i * 0.12, 0.22, 'triangle', 0.1));
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}
