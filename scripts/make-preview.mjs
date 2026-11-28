// Builds a self-contained, relative-link copy of dist/ for previewing without a server.
// Usage: npm run build && node scripts/make-preview.mjs <outDir>
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
if (!out) { console.error('usage: make-preview.mjs <outDir>'); process.exit(1); }
mkdirSync(out, { recursive: true });

const rewrite = (html) =>
  html
    .replace(/<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)">/g, (_, p) => `<style>${readFileSync(join('dist', p), 'utf8')}</style>`)
    .replace(/<link rel="icon"[^>]*>/g, '')
    .replace(/<meta property="og:image"[^>]*>|<meta name="twitter:image"[^>]*>/g, '')
    .replace(/(href)="\/([a-z-]*)(#[^"]*)?"/g, (_, a, page, hash = '') => `${a}="${page || 'index'}.html${hash}"`);

for (const f of readdirSync('dist').filter((n) => n.endsWith('.html'))) {
  let html = rewrite(readFileSync(join('dist', f), 'utf8'));
  if (f === 'index.html') {
    // The viewer wraps the main page in its own skeleton, so publish it as a fragment.
    const title = html.match(/<title>.*?<\/title>/s)[0];
    const styles = [...html.matchAll(/<style>.*?<\/style>/gs)].map((m) => m[0]).join('\n');
    const body = html.match(/<body[^>]*>(.*)<\/body>/s)[1];
    html = `${title}\n${styles}\n${body}`;
  }
  writeFileSync(join(out, f), html);
}
console.log('preview written to', out);
