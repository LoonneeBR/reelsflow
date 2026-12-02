// Trilha cinematográfica sintetizada em código (sem direitos autorais), guiada por script.json -> music.
// Gera public/trilha.wav. Uso: node scripts/make-music.mjs  (depois defina audio.music = "trilha.wav" no script.json)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const s = JSON.parse(readFileSync('script.json', 'utf8'));
const m = s.music;
const SR = 44100, DUR = s.durationS, N = Math.floor(SR * DUR), TAU = Math.PI * 2;
const L = new Float32Array(N), R = new Float32Array(N);
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
let seed = 7; const noise = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; };
const add = (i, l, r = l) => { if (i >= 0 && i < N) { L[i] += l; R[i] += r; } };
const level = (t) => { let v = m.sections[0][1]; m.sections.forEach(([a, l]) => { if (t >= a) v = l; }); return v; };
const beat = 60 / m.bpm;

// 1) pad + baixo seguindo os acordes (transição suave de 1,2 s)
for (let i = 0; i < N; i++) {
  const t = i / SR; let l = 0, r = 0;
  m.chords.forEach(([a, notes, bass], k) => {
    const e = k + 1 < m.chords.length ? m.chords[k + 1][0] : DUR + 5;
    const w = sm((t - a) / 1.2) * (1 - sm((t - e + 1.2) / 1.2)); if (w <= 0) return;
    notes.forEach((f, j) => { const v = Math.sin(TAU * f * t + j) + 0.5 * Math.sin(TAU * f * 1.004 * t); const g = 0.045 * w; l += v * g * (j % 2 ? 1 : 0.7); r += v * g * (j % 2 ? 0.7 : 1); });
    const b = Math.sin(TAU * bass * t) * 0.2 * w * (0.7 + 0.3 * Math.sin(TAU * 0.25 * t)); l += b; r += b;
  });
  const g = sm(t / 3) * level(t); add(i, l * g, r * g);
}
// 2) bumbo que cresce por seção
for (let b = 0; b * beat < DUR; b++) {
  const t0 = b * beat; if (t0 < 1.2) continue; const amp = 0.75 * level(t0);
  for (let n = 0; n < SR * 0.35; n++) { const t = n / SR; add(Math.floor(t0 * SR) + n, Math.sin(TAU * (45 + 110 * Math.exp(-t * 28)) * t) * Math.exp(-t * 9) * amp); }
}
// 3) hi-hat + arpejo a partir de arpFrom
if (m.arpFrom != null) {
  const ARP = [220, 261.63, 329.63, 392, 440, 392, 329.63, 261.63];
  for (let b = 0; m.arpFrom + b * beat / 2 < DUR - 1; b++) {
    const t0 = m.arpFrom + b * beat / 2, base = Math.floor(t0 * SR), a = 0.55 + 0.45 * level(t0);
    for (let n = 0; n < SR * 0.05; n++) add(base + n, noise() * Math.exp(-n / SR * 70) * 0.1 * a);
    const f = ARP[b % ARP.length];
    for (let n = 0; n < SR * 0.4; n++) { const t = n / SR; const v = (Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * f * 2 * t)) * Math.exp(-t * 7) * 0.06 * a; add(base + n, v, v * 0.6); add(base + n + Math.floor(SR * 0.025), v * 0.4, v * 0.9); }
  }
}
// 4) whooshes nos cortes (0,5 s antes de cada corte)
(s.cuts || []).forEach((c) => {
  const len = Math.floor(SR * 0.6), s0 = Math.floor((c - 0.5) * SR); let lp = 0;
  for (let n = 0; n < len; n++) { const p = n / len; lp += (noise() - lp) * (0.02 + 0.5 * p * p); const env = Math.sin(Math.PI * Math.min(1, p * 1.05)) * p; add(s0 + n, lp * env * 0.5, -lp * env * 0.5); }
});
// 5) riser + impacto (antes da oferta)
if (m.riser) { const [a, d] = m.riser; for (let n = 0; n < SR * d; n++) { const t = n / SR, p = t / d; add(Math.floor(a * SR) + n, (Math.sin(TAU * (200 + 1500 * p * p) * t) * 0.04 + noise() * 0.07 * p) * p); } }
if (m.impact != null) for (let n = 0; n < SR * 1.6; n++) { const t = n / SR; add(Math.floor(m.impact * SR) + n, Math.sin(TAU * (34 + 40 * Math.exp(-t * 6)) * t) * Math.exp(-t * 2.2) * 0.9 + noise() * Math.exp(-t * 9) * 0.25); }
// 6) sinos (preço / conquista)
(m.bells || []).forEach(([t0, f]) => { for (let n = 0; n < SR * 1.8; n++) { const t = n / SR; const v = Math.sin(TAU * f * t + 2.5 * Math.sin(TAU * f * 2.01 * t) * Math.exp(-t * 4)) * Math.exp(-t * 2.6) * 0.07; add(Math.floor(t0 * SR) + n, v, v); } });

// master: fade, saturação suave, normalização
let peak = 0;
for (let i = 0; i < N; i++) { const t = i / SR; const g = sm(t / 0.4) * (1 - sm((t - (DUR - 1.8)) / 1.8)); L[i] = Math.tanh(L[i] * 1.4) * g; R[i] = Math.tanh(R[i] * 1.4) * g; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
const k = 0.9 / (peak || 1);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(L[i] * k * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(R[i] * k * 32767), 46 + i * 4); }
mkdirSync('public', { recursive: true });
writeFileSync('public/trilha.wav', buf);
console.log(`public/trilha.wav gerada (${DUR}s). Defina "audio": {"music":"trilha.wav"} no script.json.`);
