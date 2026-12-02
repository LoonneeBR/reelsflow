// Lê o bloco BRAND do CLAUDE.md (preset ativo + overrides "custom") e grava src/brand.json.
// Uso: node scripts/apply-brand.mjs [caminho/CLAUDE.md] [saida=src/brand.json]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const mdPath = resolve(process.argv[2] || 'CLAUDE.md');
const outPath = resolve(process.argv[3] || 'src/brand.json');
const md = readFileSync(mdPath, 'utf8');

const block = md.match(/<!-- BRAND:START -->\s*```json\s*([\s\S]*?)```\s*<!-- BRAND:END -->/);
if (!block) { console.error('Bloco BRAND não encontrado em ' + mdPath); process.exit(1); }
const cfg = JSON.parse(block[1]);
const active = (md.match(/^PRESET_ATIVO:\s*([\w-]+)/m) || [])[1];
if (!active || !cfg.presets[active]) {
  console.error(`PRESET_ATIVO inválido: "${active}". Disponíveis: ${Object.keys(cfg.presets).join(', ')}`);
  process.exit(1);
}

// merge raso por grupo: custom só substitui o que não for null
const out = JSON.parse(JSON.stringify(cfg.presets[active]));
for (const group of Object.keys(cfg.custom || {})) {
  out[group] = out[group] || {};
  for (const [k, v] of Object.entries(cfg.custom[group])) if (v !== null && v !== undefined) out[group][k] = v;
}
out.preset = active;
// derivados usados pelo código
out.gradient = `linear-gradient(120deg, #ffffff 15%, ${out.colors.primary} 45%, ${out.colors.secondary} 75%, ${out.colors.accent})`;
out.buttonGradient = `linear-gradient(135deg, ${out.colors.primary}, ${out.colors.info || out.colors.secondary})`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(out, null, 2));
console.log(`brand.json gerado (preset: ${active}) -> ${outPath}`);
