// QA visual: renderiza quadros-chave (meio de cada cena, logo após cada corte e o último segundo) em out/qa/.
// Uso: node scripts/stills.mjs  — depois ABRA as imagens (Read) e confira sobreposição, legendas e zona segura.
import { readFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const s = JSON.parse(readFileSync('script.json', 'utf8'));
const fps = s.fps;
const times = new Set();
Object.values(s.scenes).forEach(([a, b]) => { times.add(+(a + 0.9).toFixed(2)); times.add(+((a + b) / 2).toFixed(2)); });
(s.cuts || []).forEach((c) => times.add(+(c + 0.35).toFixed(2)));
times.add(+(s.durationS - 0.4).toFixed(2));
mkdirSync('out/qa', { recursive: true });
[...times].sort((a, b) => a - b).forEach((t) => {
  const frame = Math.min(Math.round(t * fps), Math.round(s.durationS * fps) - 1);
  const out = `out/qa/t${String(t).replace('.', '_')}s.png`;
  const r = spawnSync('node', ['scripts/render.mjs', 'still', out, `--frame=${frame}`], { stdio: 'inherit', shell: true });
  if (r.status !== 0) process.exit(r.status);
  console.log('ok ' + out);
});
