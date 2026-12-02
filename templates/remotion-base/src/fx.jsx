import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import brand from './brand.json'; // gerado por: node scripts/apply-brand.mjs (a partir do CLAUDE.md)
import { CHUNKS, CUTS } from './timeline.js';

/* ============ TOKENS — vêm do brand.json; nunca use hex solto nas cenas ============ */
export const C = brand.colors;
export const FONT = brand.fonts.display;
export const BODY = brand.fonts.body;
export const MONO = brand.fonts.mono;
export const GRAD = brand.gradient;
export const BTN = brand.buttonGradient;
export const S = brand.style;

/* ============ helpers de tempo ============ */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
export const easeInOut = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const back = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
export const rnd = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }; // aleatório determinístico
export const prog = (t, a, d) => clamp((t - a) / d); // progresso 0..1 a partir de `a` durante `d` s
export const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };

/* ============ fundo ============ */
export const Background = ({ T }) => {
  const stars = useMemo(() => Array.from({ length: 170 }, (_, i) => ({ x: rnd(i * 3 + 1) * 1080, y: rnd(i * 3 + 2) * 1920, r: 0.8 + rnd(i * 3 + 3) * 2.4, p: rnd(i * 7) * 6.28, s: 0.4 + rnd(i * 5) * 1.6 })), []);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {/* GLOWS DE FUNDO — altere intensidade/posição aqui */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(900px 700px at ${30 + Math.sin(T / 3) * 10}% 18%, ${C.secondary}44, transparent 70%), radial-gradient(900px 800px at ${72 + Math.cos(T / 4) * 8}% 78%, ${C.primary}28, transparent 70%)` }} />
      {S.stars && (
        <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
          {stars.map((s, i) => <circle key={i} cx={s.x} cy={(s.y - T * 14 * s.s + 19200) % 1920} r={s.r} fill={C.text} opacity={0.3 + 0.5 * Math.abs(Math.sin(T * s.s + s.p))} />)}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/* ============ título em tela (palavra por palavra) ============ */
export const Headline = ({ text, t, at = 0, y = 300, size = 88 }) => (
  <div style={{ position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', fontFamily: FONT, fontWeight: S.headlineWeight, fontSize: size, lineHeight: 1.03, letterSpacing: '-0.02em', textTransform: S.uppercaseHeadlines ? 'uppercase' : 'none', filter: `drop-shadow(0 8px 28px ${C.secondary}88)` }}>
    {text.split(' ').map((w, i) => {
      const p = easeOut(prog(t, at + i * 0.11, 0.45));
      return <span key={i} style={{ display: 'inline-block', margin: '0 13px', opacity: p, transform: `translateY(${(1 - p) * 46}px) scale(${0.9 + 0.1 * p})`, filter: `blur(${(1 - p) * 14}px)`, background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{w}</span>;
    })}
  </div>
);

/* ============ legendas karaokê (zona segura y 1345–1545) ============ */
export const Captions = ({ T }) => {
  const ch = CHUNKS.find((c) => T >= c.start - 0.04 && T <= c.end + 0.1);
  if (!ch) return null;
  const k = easeOut(prog(T, ch.start - 0.04, 0.12));
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: 1345, height: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div style={{ background: C.card, border: `1px solid ${C.border}`, padding: '16px 30px 20px', borderRadius: S.radius, textAlign: 'center', fontFamily: FONT, fontWeight: 900, fontSize: 62, lineHeight: 1.06, textTransform: 'uppercase', opacity: k, transform: `translateY(${(1 - k) * 18}px)`, boxShadow: '0 10px 40px rgba(0,0,0,.35)' }}>
        {ch.words.map((w, i) => {
          const on = T >= w.start && T < w.end + 0.03;
          return <span key={i} style={{ display: 'inline-block', margin: '0 16px', color: on ? C.accent : C.text, opacity: T >= w.start - 0.02 ? 1 : 0.5, transform: `scale(${on ? 1.1 : 1})`, textShadow: on ? `0 0 26px ${C.accent}cc` : '0 4px 14px rgba(0,0,0,.45)' }}>{w.w}</span>;
        })}
      </div>
    </div>
  );
};

/* ============ cortes: flash + tremida ============ */
export const lastCut = (T) => [0, ...CUTS].filter((c) => c <= T).pop() ?? 0;
export const Flashes = ({ T }) => {
  const d = T - lastCut(T);
  const o = d < 0.28 ? (1 - d / 0.28) * (T < 0.1 ? 1 : 0.5) : 0;
  return <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #ffffffee, ${C.secondary}80 55%, transparent 80%)`, opacity: o, pointerEvents: 'none' }} />;
};
export const shakeScale = (T) => { const d = T - lastCut(T); return 1 + (d < 0.35 ? 0.045 * Math.pow(1 - d / 0.35, 2) : 0); };
export const Vignette = () => <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.5) 100%)', pointerEvents: 'none' }} />;
