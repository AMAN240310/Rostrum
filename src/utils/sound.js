/**
 * Synthesized sound effects via the Web Audio API — no audio files.
 * Browsers keep AudioContext "suspended" until a real user gesture
 * resumes it, so call unlockAudio() on the very first pointerdown
 * anywhere in the app (see App.jsx), not just on the Spin button.
 */

let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      return null;
    }
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  const ctx = getCtx();
  if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
}

function tone(freq, dur, type = "sine", gain = 0.05) {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.value = gain;
  osc.connect(g);
  g.connect(ctx.destination);
  const now = ctx.currentTime;
  g.gain.setValueAtTime(g.gain.value, now);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.start(now);
  osc.stop(now + dur);
}

export const sfx = {
  // Wheel tick — fires on every word change during the rapid-cycle phase.
  tick: (enabled) => enabled && tone(680, 0.028, "square", 0.02),
  // Landing/selection sound — a quick two-tone chime when the word settles.
  select: (enabled) => {
    if (!enabled) return;
    tone(520, 0.09, "triangle", 0.06);
    setTimeout(() => tone(780, 0.16, "triangle", 0.06), 70);
  },
  // Gentle chime for timer completion.
  chime: (enabled) => {
    if (!enabled) return;
    tone(660, 0.18, "sine", 0.05);
    setTimeout(() => tone(880, 0.25, "sine", 0.05), 130);
  }
};
