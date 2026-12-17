// Per-family reconciliation: sitemap census vs imported content/<path>.plain.html vs redirected.
// Usage: node count-reconcile.js > docs/migration/count-reconciliation.json
const fs = require('fs');
const path = require('path');

const repo = '/backups/badvision/scoutguide/repo';
const famDir = `${repo}/migration-work/discovery/data/families`;
const manifest = JSON.parse(fs.readFileSync(`${repo}/docs/migration/bulk-manifest.json`, 'utf8'));
const failed = new Set(['https://thescoutguide.com/category/insider-guides/', 'https://thescoutguide.com/alexandria/events/old-town-historic-fitness-scavenger-hunt/', 'https://thescoutguide.com/oxford/events/ole-miss-baseball-vs-mississippi-state-3/', 'https://thescoutguide.com/franchise/blog/work-from-home-jobs-for-moms-with-the-scout-guide-2']);
const plainFor = (u) => {
  const p = new URL(u).pathname.replace(/\/+$/, '').replace(/\.html?$/, '');
  return path.join(repo, 'content', `${p === '' ? '/index' : p}.plain.html`);
};
const out = {};
for (const f of fs.readdirSync(famDir)) {
  const fam = f.replace('.txt', '');
  const urls = fs.readFileSync(path.join(famDir, f), 'utf8').trim().split('\n').filter(Boolean);
  const m = manifest.families[fam];
  const imported = urls.filter((u) => fs.existsSync(plainFor(u)));
  out[fam] = {
    census: urls.length,
    redirected: m.redirected,
    toImport: m.assigned,
    imported: imported.length,
    notYetImported: m.assigned - imported.length,
    sourceErrors: urls.filter((u) => failed.has(u)).length,
  };
}
const tot = Object.values(out).reduce((a, r) => { Object.keys(r).forEach((k) => { a[k] = (a[k] || 0) + r[k]; }); return a; }, {});
console.log(JSON.stringify({ generated: new Date().toISOString(), families: out, total: tot }, null, 2));
