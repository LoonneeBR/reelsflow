/*
 * LINHA DO TEMPO — tudo vem de script.json (não edite tempos aqui).
 * Palavras dentro de cada segmento são distribuídas por "peso de fala" (tamanho), com margem de ~0,1 s.
 */
import script from '../script.json';

export const FPS = script.fps;
export const DURATION_S = script.durationS;
export const SC = script.scenes;
export const HEADLINES = script.headlines || {};
export const AUDIO = script.audio || {};
export const MUSIC = script.music || {};
export const CUTS = script.cuts || [];

export const clean = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

const WEIGHT = script.weights || {}; // palavras ditas por extenso no áudio (ex.: "27,90." -> 24)
export const WORDS = [];
export const CHUNKS = [];

script.segments.forEach(([a, b, text]) => {
  const toks = text.split(' ');
  const w = toks.map((t) => (WEIGHT[t] != null ? WEIGHT[t] : t.replace(/[^\p{L}\p{N}]/gu, '').length + 1) + (/[.,:;!?]$/.test(t) ? 1.5 : 0));
  const sum = w.reduce((x, y) => x + y, 0);
  let acc = a;
  const words = toks.map((t, i) => {
    const d = ((b - a) * w[i]) / sum;
    const o = { w: t, start: acc, end: acc + d, key: clean(t) };
    acc += d; WORDS.push(o); return o;
  });
  // blocos de legenda: até 3 palavras, quebra em pontuação ou ao passar de 18 caracteres
  let cur = [];
  words.forEach((o, i) => {
    cur.push(o);
    const nxt = words[i + 1];
    const chars = cur.reduce((n, x) => n + x.w.length, 0);
    if (cur.length >= 3 || /[.,:;!?]$/.test(o.w) || (nxt && chars + nxt.w.length > 18)) {
      CHUNKS.push({ start: cur[0].start, end: cur[cur.length - 1].end, words: cur }); cur = [];
    }
  });
  if (cur.length) CHUNKS.push({ start: cur[0].start, end: cur[cur.length - 1].end, words: cur });
});

/* início (s) da primeira palavra cujo texto limpo é `key` — ÂNCORA de eventos visuais */
export const wt = (key) => {
  const o = WORDS.find((x) => x.key === key);
  if (!o) throw new Error('palavra não encontrada na timeline: ' + key);
  return o.start;
};
