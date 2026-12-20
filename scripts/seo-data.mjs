// Builds src/lib/seo-data.json from content/seo/meta.{he,en}.md (task 10), so
// pages read plain JSON at runtime instead of the content folder.
// Run: node scripts/seo-data.mjs        (write)
//      node scripts/seo-data.mjs --check (fail if the JSON is out of date)
import { readFileSync, writeFileSync } from 'node:fs';

const FIELDS = { path: 'path', robots: 'robots', title: 'title', description: 'description', 'og:title': 'ogTitle', 'og:description': 'ogDescription' };

function parse(file) {
  const text = readFileSync(file, 'utf8');
  const status = (text.match(/^status:\s*(\S+)/m) || [])[1] || 'draft';
  const pages = {};
  let key = null;
  for (const line of text.split('\n')) {
    const h = line.match(/^### (\S+)/);
    if (h) { key = h[1]; pages[key] = {}; continue; }
    if (/^## /.test(line)) { key = null; continue; }
    const f = key && line.match(/^- ([a-z:]+)(?: \(\d+\))?: (.+)$/);
    if (f && FIELDS[f[1]]) pages[key][FIELDS[f[1]]] = f[2].trim();
  }
  return { status, pages };
}

const data = { he: parse('content/seo/meta.he.md'), en: parse('content/seo/meta.en.md') };
const out = JSON.stringify(data, null, 2) + '\n';
const target = 'src/lib/seo-data.json';
if (process.argv.includes('--check')) {
  const cur = readFileSync(target, 'utf8');
  if (cur !== out) { console.error('seo-data.json is out of date: run node scripts/seo-data.mjs'); process.exit(1); }
  console.log('seo data in sync');
} else {
  writeFileSync(target, out);
  console.log('wrote', target, Object.keys(data.he.pages).length, 'pages');
}
