// Sounds are generated in the browser (no audio files needed). Off by default.
let ctx;
let enabled = false;
try { enabled = localStorage.getItem("arcana-sound") === "on"; } catch { /* ignore */ }

export const isSoundOn = () => enabled;
export function setSound(on) {
  enabled = on;
  try { localStorage.setItem("arcana-sound", on ? "on" : "off"); } catch { /* ignore */ }
}

function ac() {
  if (!enabled) return null;
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return null;
  ctx = ctx || new C();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

// Paper-like swish: a short burst of filtered noise
function swish(c, at, dur = 0.16, from = 900, to = 3200, vol = 0.12) {
  const len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 0.8;
  f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + dur);
  const g = c.createGain(); g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + dur);
  src.connect(f).connect(g).connect(c.destination); src.start(at);
}

function tone(c, at, freq, dur, vol = 0.08) {
  const o = c.createOscillator(); o.type = "sine"; o.frequency.value = freq;
  const g = c.createGain(); g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.001, at + dur);
  o.connect(g).connect(c.destination); o.start(at); o.stop(at + dur);
}

export const sfx = {
  shuffle() { const c = ac(); if (!c) return; for (let i = 0; i < 8; i++) swish(c, c.currentTime + i * 0.22, 0.18, 700 + i * 80, 2800); },
  pick() { const c = ac(); if (!c) return; tone(c, c.currentTime, 660, 0.12, 0.06); },
  flip() { const c = ac(); if (!c) return; swish(c, c.currentTime, 0.22, 1200, 4200, 0.14); },
  chime() { const c = ac(); if (!c) return; tone(c, c.currentTime, 880, 0.9, 0.07); tone(c, c.currentTime + 0.12, 1320, 1.1, 0.05); },
};
