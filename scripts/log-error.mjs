// Registro de erros e correções (memory/ERRORS.md) — para nunca resolver o mesmo problema duas vezes.
// Buscar:    node scripts/log-error.mjs --search "ENOENT"
// Registrar: node scripts/log-error.mjs --title "..." --symptom "..." --cause "..." --fix "..." --prevent "..." --tags a,b --minutes 10
// Reocorreu: node scripts/log-error.mjs --hit E-003
// Promover:  node scripts/log-error.mjs --promote E-003
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const FILE = resolve(process.env.ERRORS_FILE || fileURLToPath(new URL('../memory/ERRORS.md', import.meta.url)));
const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith('--')) { const k = a.slice(2); const v = process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[++i] : true; args[k] = v; }
}
mkdirSync(dirname(FILE), { recursive: true });
let text = existsSync(FILE) ? readFileSync(FILE, 'utf8') : '# ERRORS — registro de erros e correções\n\n';

const entries = () => text.split(/\n(?=### E-\d+)/).slice(1);
const today = new Date().toISOString().slice(0, 10);

if (args.search) {
  const q = String(args.search).toLowerCase();
  const hit = entries().filter((e) => e.toLowerCase().includes(q));
  console.log(hit.length ? hit.join('\n\n') : `Nenhuma entrada para "${args.search}".`);
} else if (args.hit || args.promote) {
  const id = String(args.hit || args.promote);
  const re = new RegExp(`(### ${id} [^\\n]*\\n[\\s\\S]*?)(?=\\n### E-|$)`);
  const m = text.match(re);
  if (!m) { console.error('Entrada não encontrada: ' + id); process.exit(1); }
  let block = m[1];
  if (args.hit) {
    block = block.replace(/\*\*Ocorrências:\*\* (\d+)/, (_, n) => `**Ocorrências:** ${+n + 1}`).replace(/\*\*Última vez:\*\* [\d-]+/, `**Última vez:** ${today}`);
  } else block = block.replace(/\*\*Status:\*\* \w+/, '**Status:** promovido');
  text = text.replace(m[1], block);
  writeFileSync(FILE, text);
  console.log(`${id} atualizado.`);
} else if (args.title) {
  const nums = [...text.matchAll(/### E-(\d+)/g)].map((m) => +m[1]);
  const id = 'E-' + String((nums.length ? Math.max(...nums) : 0) + 1).padStart(3, '0');
  const f = (k) => (args[k] && args[k] !== true ? args[k] : '—');
  text = text.trimEnd() + `

### ${id} ${args.title}
- **Data:** ${today} · **Última vez:** ${today} · **Ocorrências:** 1 · **Status:** ativo
- **Tags:** ${f('tags')} · **Tempo perdido:** ${f('minutes')} min
- **Sintoma:** ${f('symptom')}
- **Causa:** ${f('cause')}
- **Correção:** ${f('fix')}
- **Prevenção:** ${f('prevent')}
`;
  writeFileSync(FILE, text);
  console.log(`${id} registrado em ${FILE}`);
} else {
  console.log('Uso: --search <termo> | --title ... --symptom ... --cause ... --fix ... --prevent ... [--tags a,b --minutes N] | --hit E-001 | --promote E-001');
}
