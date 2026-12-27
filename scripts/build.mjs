import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const order = [
  'src/config.mjs',
  'src/utils.mjs',
  'src/db.mjs',
  'src/security.mjs',
  'src/storage.mjs',
  'src/markdown.mjs',
  'src/svg.mjs',
  'src/styles.mjs',
  'src/public-pages.mjs',
  'src/admin-pages.mjs',
  'src/index.mjs'
];

function stripModuleSyntax(src, isEntry) {
  let out = src.replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];\s*$/gm, '');
  if (!isEntry) {
    out = out.replace(/^export\s+(?=(?:const|let|var|async\s+function|function|class)\b)/gm, '');
  }
  return out.trim();
}

function minifyCssLiteral(src) {
  return src.replace(/export const CSS = `([\s\S]*?)`;/, (_, css) => {
    const min = css
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([{}:;,>])\s*/g, '$1')
      .replace(/;}/g, '}')
      .trim();
    return `const CSS = \`${min}\`;`;
  });
}

const parts = [
  '// Banua Research — Generated single-file Cloudflare Worker bundle.',
  '// Edit modules under src/ and rebuild with: node scripts/build.mjs'
];

for (const file of order) {
  const full = resolve(root, file);
  let code = readFileSync(full, 'utf8');
  if (file === 'src/styles.mjs') code = minifyCssLiteral(code);
  code = stripModuleSyntax(code, file === 'src/index.mjs');
  parts.push(`\n/* --- ${file} --- */\n${code}`);
}

const bundle = parts.join('\n') + '\n';
const outPath = resolve(root, 'worker.mjs');
writeFileSync(outPath, bundle, 'utf8');
execFileSync(process.execPath, ['--check', outPath], { stdio: 'inherit' });
console.log(`Built worker.mjs (${bundle.length} bytes, ${(bundle.length / 1024).toFixed(1)} KB)`);
