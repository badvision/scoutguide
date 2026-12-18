// Per-family reconciliation: sitemap census vs imported content/<path>.plain.html vs redirected.
// Usage: node count-reconcile.js > docs/migration/count-reconciliation.json
const fs = require('fs');
const path = require('path');

const repo = '/backups/badvision/scoutguide/repo';
const famDir = `${repo}/migration-work/discovery/data/families`;
const manifest = JSON.parse(fs.readFileSync(`${repo}/docs/migration/bulk-manifest.json`, 'utf8'));
const failed = new Set(['https://thescoutguide.com/category/insider-guides/', 'https://thescoutguide.com/alexandria/events/old-town-historic-fitness-scavenger-hunt/', 'https://thescoutguide.com/oxford/events/ole-miss-baseball-vs-mississippi-state-3/', 'https://thescoutguide.com/franchise/blog/work-from-home-jobs-for-moms-with-the-scout-guide-2']);
// EDS document path: decoded, lowercased, accents stripped, anything but [a-z0-9] in a segment -> single '-'.
const edsPath = (p) => {
  let d = p;
  try { d = decodeURIComponent(p).normalize('NFKC'); } catch (e) { /* keep raw */ }
  return d.split('/').map((s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')).join('/');
};
// URLs that are 404 at the source now (sitemap is stale) and URLs the source itself 301s elsewhere.
const readList = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').map((x) => x.trim()).filter(Boolean) : []);
readList(`${repo}/tools/importer/bulk/gone-event-detail.txt`).forEach((u) => failed.add(u));
failed.add('https://thescoutguide.com/denver/editorial/a-matter-of-time-the-power-of-print/');
const srcRedirect = new Set(readList(`${repo}/tools/importer/redirects.csv`).filter((r) => /\/events\/[^,]+,\/series\//.test(r))
  .map((r) => `https://thescoutguide.com${r.split(',')[0]}`));
const plainFor = (u) => {
  const p = new URL(u).pathname.replace(/\/+$/, '').replace(/\.html?$/, '');
  const raw = path.join(repo, 'content', `${p === '' ? '/index' : p}.plain.html`);
  if (fs.existsSync(raw) || p === '') return raw;
  return path.join(repo, 'content', `${edsPath(p)}.plain.html`);
};
const out = {};
for (const f of fs.readdirSync(famDir)) {
  const fam = f.replace('.txt', '');
  const urls = fs.readFileSync(path.join(famDir, f), 'utf8').trim().split('\n').filter(Boolean);
  const m = manifest.families[fam];
  const imported = urls.filter((u) => fs.existsSync(plainFor(u)));
  if (process.env.MISSING) fs.writeFileSync(`${repo}/migration-work/missing-${fam}.txt`, urls.filter((u) => !fs.existsSync(plainFor(u))).join('\n') + '\n');
  out[fam] = {
    census: urls.length,
    redirected: m.redirected,
    toImport: m.assigned,
    imported: imported.length,
    notYetImported: m.assigned - imported.length,
    sourceErrors: urls.filter((u) => failed.has(u)).length,
    sourceRedirects: urls.filter((u) => srcRedirect.has(u)).length,
  };
  out[fam].unexplained = out[fam].notYetImported - urls.filter((u) => (failed.has(u) || srcRedirect.has(u)) && !fs.existsSync(plainFor(u))).length;
}
const tot = Object.values(out).reduce((a, r) => { Object.keys(r).forEach((k) => { a[k] = (a[k] || 0) + r[k]; }); return a; }, {});
console.log(JSON.stringify({ generated: new Date().toISOString(), families: out, total: tot }, null, 2));
