import React from 'react';
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, FONT, Background, Captions, Flashes, Vignette, Headline, shakeScale, easeOut, prog } from './fx.jsx';
import { BookCover, CtaButton } from './kit.jsx';
import { SC, HEADLINES, AUDIO, CHUNKS } from './timeline.js';

/* volume da trilha: abaixa sob a voz (ducking) e sobe nas pausas */
const duck = (T) => {
  const d = Math.min(...CHUNKS.map((c) => (T >= c.start && T <= c.end ? 0 : Math.min(Math.abs(T - c.start), Math.abs(T - c.end)))), 9);
  return 0.34 + 0.4 * Math.min(1, d / 0.35);
};

/* CENAS — substitua pelo conteúdo do seu vídeo. Cada cena recebe T (s absoluto) e calcula t = T - início. */
const Scene = ({ name, T, children }) => {
  const [a, b] = SC[name];
  if (T < a || T >= b) return null;
  const t = T - a;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <Headline text={HEADLINES[name] || ''} t={t} at={0.3} y={260} />
      {children && children(t)}
    </div>
  );
};

export const Ad = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = f / fps;
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: FONT, color: C.text, overflow: 'hidden' }}>
      {AUDIO.voice && <Audio src={staticFile(AUDIO.voice)} />}
      {AUDIO.music && <Audio src={staticFile(AUDIO.music)} volume={(fr) => duck(fr / fps)} />}
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${shakeScale(T)})` }}>
        <Background T={T} />
        <Scene name="hook" T={T} />
        <Scene name="body" T={T} />
        <Scene name="cta" T={T}>
          {(t) => (
            <>
              <div style={{ position: 'absolute', left: 280, top: 520, opacity: easeOut(prog(t, 0.2, 0.5)) }}>
                <BookCover title={'SEU\nPRODUTO'} sub="Promessa em uma linha." pills={['TAG 1', 'TAG 2']} rot={-18} scale={0.7} />
              </div>
              <CtaButton text="COMECE AGORA" T={T + 0} at={SC.cta[0] + 0.6} y={1150} />
            </>
          )}
        </Scene>
      </div>
      <Flashes T={T} />
      <Vignette />
      <Captions T={T} />
    </AbsoluteFill>
  );
};
