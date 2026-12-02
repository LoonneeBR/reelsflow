// Wrapper do Remotion que resolve o erro de caminho longo do Windows (MAX_PATH): usa um Chrome headless em caminho curto.
// Uso: node scripts/render.mjs render out/video.mp4 --crf=18
//      node scripts/render.mjs still out/f90.png --frame=90
//      node scripts/render.mjs studio
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, cpSync, statSync } from 'node:fs';
import { join } from 'node:path';
import os from 'node:os';

const [cmd = 'render', ...rest] = process.argv.slice(2);
const COMP = process.env.COMP || 'Ad';

function findExe(dir) {
  if (!existsSync(dir)) return null;
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) { const r = findExe(p); if (r) return r; }
    else if (/^chrome-headless-shell(\.exe)?$/.test(n)) return p;
  }
  return null;
}

let exe = process.env.BROWSER_EXE || null;
if (!exe) {
  const short = join(os.homedir(), 'rf-chrome');
  exe = findExe(short);
  if (!exe) {
    // baixa (se preciso) e copia para caminho curto
    spawnSync('npx', ['remotion', 'browser', 'ensure'], { stdio: 'inherit', shell: true });
    const orig = findExe(join(process.cwd(), 'node_modules', '.remotion', 'chrome-headless-shell'));
    if (!orig) { console.error('Chrome headless do Remotion não encontrado. Rode: npx remotion browser ensure'); process.exit(1); }
    if (process.platform === 'win32' && orig.length > 150) {
      const srcDir = join(orig, '..');
      cpSync(srcDir, short, { recursive: true });
      exe = findExe(short);
      console.log('Chrome copiado para caminho curto: ' + exe);
    } else exe = orig;
  }
}

const args = cmd === 'studio' ? ['remotion', 'studio', 'src/index.jsx'] : ['remotion', cmd, 'src/index.jsx', COMP, ...rest];
args.push('--browser-executable=' + exe);
if (cmd !== 'studio' && !args.some((a) => a.startsWith('--log'))) args.push('--log=error');
const r = spawnSync('npx', args, { stdio: 'inherit', shell: true });
process.exit(r.status ?? 1);
