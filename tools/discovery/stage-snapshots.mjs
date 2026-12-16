// Stages each catalog page's captured page.html as the bulk importer's offline snapshot
// (tools/importer/bd-snapshots/<host>/<doc-path>.html), so pilot/import run from the catalog capture
// instead of re-fetching a Cloudflare-protected page.
// Usage: node stage-snapshots.mjs <urls.txt>
import fs from 'fs';
import path from 'path';
import { resolveSavedHtmlPath } from '/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts/run-bulk-import.js';

const repo = '/backups/badvision/scoutguide/repo';
const pagesDir = `${repo}/catalog/.pages`;
const snapDir = `${repo}/tools/importer/bd-snapshots`;
const bySlugUrl = new Map();
for (const d of fs.readdirSync(pagesDir)) {
  const pc = path.join(pagesDir, d, 'page-catalog.json');
  if (fs.existsSync(pc)) bySlugUrl.set(JSON.parse(fs.readFileSync(pc, 'utf8')).url, d);
}
const urls = fs.readFileSync(process.argv[2], 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
let staged = 0;
const missing = [];
for (const url of urls) {
  const slug = bySlugUrl.get(url);
  const src = slug && path.join(pagesDir, slug, 'page.html');
  if (!src || !fs.existsSync(src)) { missing.push(url); continue; }
  const dest = resolveSavedHtmlPath(url, snapDir);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  staged += 1;
}
console.log(JSON.stringify({ staged, missing }));
