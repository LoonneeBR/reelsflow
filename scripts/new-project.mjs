// Cria um projeto de vídeo novo a partir do template: node scripts/new-project.mjs <pasta-destino> [--install]
// Copia template + CLAUDE.md + scripts + memory/ERRORS.md, gera src/brand.json e (opcional) instala dependências.
// DICA Windows: use uma pasta de destino CURTA (ex.: C:/dev/meu-video) (evita o erro de caminho longo, MAX_PATH).
import { cpSync, mkdirSync, existsSync, copyFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dest = resolve(process.argv[2] || '');
if (!process.argv[2]) { console.error('Uso: node scripts/new-project.mjs <pasta-destino> [--install]'); process.exit(1); }
if (existsSync(join(dest, 'package.json'))) { console.error('Destino já tem um projeto: ' + dest); process.exit(1); }

mkdirSync(dest, { recursive: true });
cpSync(join(root, 'templates/remotion-base'), dest, { recursive: true });
mkdirSync(join(dest, 'scripts'), { recursive: true });
for (const f of ['apply-brand.mjs', 'log-error.mjs']) copyFileSync(join(root, 'scripts', f), join(dest, 'scripts', f));
copyFileSync(join(root, 'CLAUDE.md'), join(dest, 'CLAUDE.md'));
mkdirSync(join(dest, 'memory'), { recursive: true });
// Log de erros: usa o seu ERRORS.md pessoal se existir (não versionado); senão, começa do modelo vazio.
const errorsSrc = existsSync(join(root, 'memory/ERRORS.md')) ? 'memory/ERRORS.md' : 'memory/ERRORS.template.md';
copyFileSync(join(root, errorsSrc), join(dest, 'memory/ERRORS.md'));
mkdirSync(join(dest, 'public'), { recursive: true });

const run = (args) => spawnSync(args[0], args.slice(1), { cwd: dest, stdio: 'inherit', shell: true });
run(['node', 'scripts/apply-brand.mjs', 'CLAUDE.md', 'src/brand.json']);
if (process.argv.includes('--install')) run(['npm', 'install']);
console.log(`\nProjeto criado em ${dest}\nPróximos passos: edite CLAUDE.md (marca), siga /reelsflow.`);
