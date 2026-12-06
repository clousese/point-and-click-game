// audio.js — one job: small sounds made from nothing but the Web Audio API.
// No sound files, no network: every blip is synthesised in code.

// The audio context is created on the first real click (browsers require a
// gesture); until then every call below is a harmless no-op.
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    } catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}

// One short tone: frequency, seconds, shape, and how loud.
function tone(freq, dur, type, vol, when) {
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime + (when || 0);
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A soft click for any hotspot that answers.
function clickSound() { tone(660, 0.07, "triangle", 0.08); }

// A two-note chime for picking something up.
function pickupSound() {
  tone(880, 0.12, "sine", 0.12);
  tone(1318, 0.18, "sine", 0.10, 0.09);
}

// A low thunk for a wrong combination.
function thunkSound() { tone(160, 0.12, "square", 0.06); }

// The little arpeggio when the great lamp catches.
function lampSound() {
  tone(523, 0.25, "sine", 0.12);
  tone(659, 0.25, "sine", 0.12, 0.12);
  tone(784, 0.35, "sine", 0.14, 0.24);
  tone(1046, 0.6, "sine", 0.12, 0.38);
}
