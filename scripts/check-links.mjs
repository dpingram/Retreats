// Verifies internal links and anchors in the built site. Run after `npm run build`.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p);
  }
})(dist);

const ids = new Map();
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const resolve = (path) => {
  if (path === '/' || path === '') return join(dist, 'index.html');
  const c = [join(dist, path), join(dist, path + '.html'), join(dist, path, 'index.html')];
  return c.find((x) => existsSync(x) && statSync(x).isFile());
};

let bad = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|data:|#$)/.test(u)) continue;
    const [path, hash] = u.split('#');
    const target = path ? resolve(path) : f;
    if (!target) { console.error(`BROKEN ${f}: ${u}`); bad++; continue; }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) {
      console.error(`MISSING ANCHOR ${f}: ${u}`); bad++;
    }
  }
}
console.log(bad ? `${bad} problem(s)` : `OK: ${files.length} pages, all internal links resolve`);
process.exit(bad ? 1 : 0);
