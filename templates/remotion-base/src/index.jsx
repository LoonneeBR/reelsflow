import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { Ad } from './Ad.jsx';
import { FPS, DURATION_S } from './timeline.js';

/* 9:16 (Reels, TikTok, Stories) — 1080x1920. Para 1:1 ou 4:5 veja skills/reelsflow-variants-export. */
registerRoot(() => (
  <Composition id="Ad" component={Ad} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={1080} height={1920} />
));
