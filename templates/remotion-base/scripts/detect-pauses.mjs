// Detecta pausas na narração e imprime os trechos de fala [início, fim, ""] para colar em script.json -> segments.
// Uso: node scripts/detect-pauses.mjs public/narracao.mp3 [ruidoDb=-32] [pausaMin=0.22]
// Depois: preencha o texto EXIBIDO de cada trecho, na ordem da fala. Se o nº de trechos não bater com o roteiro,
// ajuste ruidoDb (-28 = mais pausas, -38 = menos) ou junte/separe trechos à mão.
import { spawnSync } from 'node:child_process';

const [file, db = '-32', dur = '0.22'] = process.argv.slice(2);
if (!file) { console.error('Informe o arquivo de áudio.'); process.exit(1); }
const r = spawnSync('npx', ['remotion', 'ffmpeg', '-i', file, '-af', `silencedetect=noise=${db}dB:d=${dur}`, '-f', 'null', '-'], { shell: true, encoding: 'utf8' });
const out = (r.stdout || '') + (r.stderr || '');
const total = (out.match(/Duration: (\d+):(\d+):([\d.]+)/) || []).slice(1).map(Number);
const T = total.length ? total[0] * 3600 + total[1] * 60 + total[2] : null;
const starts = [...out.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]);
const ends = [...out.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);

const seg = [];
let cur = 0.02;
starts.forEach((s, i) => { if (s - cur > 0.15) seg.push([cur, s]); cur = ends[i] ?? s; });
if (T && T - cur > 0.15) seg.push([cur, T - 0.05]);
console.log(`Duração do áudio: ${T?.toFixed(2)} s · ${seg.length} trechos de fala\n`);
console.log(JSON.stringify(seg.map(([a, b]) => [+a.toFixed(2), +b.toFixed(2), '']), null, 0).replace(/\],\[/g, '],\n['));
