import React from 'react';
import { C, FONT, MONO, GRAD, BTN, S, clamp, easeOut, back, rnd, prog } from './fx.jsx';

/* KIT DE COMPONENTES REUTILIZÁVEIS — blocos testados em vídeos reais.
 * Todos usam só tokens do brand.json. Posicione dentro da faixa central (y 640–1340) ou nas áreas livres da zona segura. */

/* brilho suave (SEMPRE radialGradient; círculo com opacity vira disco opaco) */
export const Glow = ({ cx, cy, r, color = C.accent, id = 'glow', o = 0.35 }) => (
  <>
    <defs><radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={o} /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
  </>
);

/* faixa de visuais (SVG 1080x700 posicionado em y=640) */
export const Stage = ({ children, opacity = 1, scale = 1 }) => (
  <div style={{ position: 'absolute', left: 0, top: 640, width: 1080, height: 700, opacity, transform: `scale(${scale})` }}>
    <svg width="1080" height="700" viewBox="0 0 1080 700" style={{ overflow: 'visible' }}>{children}</svg>
  </div>
);

/* etiqueta de seção (chip com borda) */
export const Tag = ({ text, color = C.accent, y = 575, p = 1 }) => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
    <span style={{ display: 'inline-block', padding: '10px 32px', borderRadius: 999, border: `2px solid ${color}`, color, fontFamily: FONT, fontWeight: 800, fontSize: 34, letterSpacing: '.28em', background: C.card, boxShadow: `0 0 30px ${color}55` }}>{text}</span>
  </div>
);

/* chip de vidro que entra em uma palavra da narração (use p = prog(T, wt('palavra'), .45)) */
export const Chip = ({ text, color = C.primary, x, y, p, w = 290, align = 'left' }) => (
  <div style={{ position: 'absolute', [align]: x, top: y, width: w, opacity: clamp(p * 2), transform: `translateY(${(1 - easeOut(p)) * 40}px) scale(${0.85 + 0.15 * back(p)})`, padding: '18px 26px', borderRadius: 22, background: C.card, border: `2px solid ${color}`, boxShadow: `0 0 40px ${color}55`, color: C.text, fontFamily: FONT, fontWeight: 900, fontSize: 31, textTransform: 'uppercase', textAlign: 'center' }}>{text}</div>
);

/* número que conta até `to` (formatado pt-BR) */
export const Counter = ({ t, a = 0, d = 1.2, to = 100, prefix = '', size = 120, color = C.text }) => (
  <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color }}>{prefix}{Math.round(easeOut(prog(t, a, d)) * to).toLocaleString('pt-BR')}</span>
);

/* botão de CTA (fica em y<=1330 para não colidir com legendas) */
export const CtaButton = ({ text, T, at, y = 1150 }) => {
  const p = easeOut(prog(T, at, 0.5));
  return (
    <div style={{ position: 'absolute', left: 130, right: 130, top: y, height: 118, borderRadius: 34, background: BTN, boxShadow: `0 0 60px ${C.primary}a6, 0 14px 40px rgba(0,0,0,.4)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, color: C.onPrimary, fontFamily: FONT, fontWeight: 900, fontSize: 58, opacity: p, transform: `scale(${(0.7 + 0.3 * p) * (1 + Math.sin(T * 7) * 0.03)})` }}>
      {text} <span style={{ display: 'inline-block', transform: `translateX(${Math.sin(T * 8) * 10}px)` }}>→</span>
    </div>
  );
};

/* confete (t = segundos desde o disparo) */
export const Confetti = ({ t, x = 540, y = 1020 }) => (
  <svg width="1080" height="1920" style={{ position: 'absolute', inset: 0 }}>
    {Array.from({ length: 70 }, (_, i) => {
      const ang = -Math.PI / 2 + (rnd(i + 1) - 0.5) * 2.6, sp = 500 + rnd(i + 40) * 900;
      const px = x + Math.cos(ang) * sp * t, py = y + Math.sin(ang) * sp * t + 1500 * t * t;
      return <rect key={i} x={px} y={py} width="16" height="26" rx="4" fill={[C.primary, C.accent, C.secondary, C.danger][i % 4]} opacity={clamp(1.2 - t)} transform={`rotate(${t * 500 * (rnd(i + 9) - 0.5) + i * 20} ${px} ${py})`} />;
    })}
  </svg>
);

/* celular genérico (440x800) — coloque o conteúdo em children */
export const PhoneFrame = ({ children }) => (
  <div style={{ width: 440, height: 800, borderRadius: 64, background: `linear-gradient(160deg, ${C.bgSoft}, ${C.bg})`, border: `4px solid ${C.border}`, boxShadow: `0 0 90px ${C.secondary}70, 0 40px 80px rgba(0,0,0,.5)`, padding: 18, position: 'relative', overflow: 'hidden', fontFamily: FONT }}>
    <div style={{ position: 'absolute', top: 14, left: 150, width: 140, height: 28, borderRadius: 20, background: '#02040f' }} />
    <div style={{ marginTop: 52 }}>{children}</div>
  </div>
);

/* capa 3D de ebook/produto em CSS (520x720) — rot em graus, scale já considera o centro */
export const BookCover = ({ title = 'TÍTULO', sub = 'Subtítulo do produto', tag = 'GUIA PRÁTICO', pills = [], rot = 0, scale = 1 }) => (
  <div style={{ width: 520, height: 720, transform: `scale(${scale})`, perspective: 1800, filter: `drop-shadow(0 0 70px ${C.secondary}8c)` }}>
    <div style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d', transform: `rotateY(${rot}deg)` }}>
      {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: 'absolute', inset: 0, borderRadius: 22, background: i % 2 ? C.bgSoft : C.text, transform: `translateZ(${-i * 3 - 2}px)` }} />)}
      <div style={{ position: 'absolute', inset: 0, borderRadius: 22, background: `linear-gradient(165deg, ${C.bgSoft}, ${C.bg} 70%)`, border: `2px solid ${C.border}`, overflow: 'hidden', padding: 34, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', fontFamily: FONT }}>
        <div style={{ color: C.primary, fontSize: 19, letterSpacing: '.3em', fontWeight: 800 }}>{tag}</div>
        <div style={{ marginTop: 'auto', fontSize: 84, lineHeight: 0.95, fontWeight: 900, letterSpacing: '-0.03em', background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', whiteSpace: 'pre-line' }}>{title}</div>
        <div style={{ marginTop: 18, color: C.dim, fontSize: 23, lineHeight: 1.3 }}>{sub}</div>
        <div style={{ marginTop: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {pills.map((x) => <span key={x} style={{ fontSize: 16, fontWeight: 800, letterSpacing: '.12em', color: C.primary, border: `1.5px solid ${C.primary}`, borderRadius: 99, padding: '5px 12px' }}>{x}</span>)}
        </div>
      </div>
    </div>
  </div>
);

/* brilho de 4 pontas */
export const Sparkle = ({ x, y, s = 30, p = 1, color = '#fff' }) => (
  <svg style={{ position: 'absolute', left: x - s, top: y - s, opacity: p }} width={s * 2} height={s * 2} viewBox="-1 -1 2 2">
    <path d="M0 -1 Q0 0 1 0 Q0 0 0 1 Q0 0 -1 0 Q0 0 0 -1Z" fill={color} transform={`scale(${p})`} />
  </svg>
);
