// Builds the bulk-import manifest and redirect map from the sitemap census.
// - tools/importer/bulk/<template>.txt : every sitemap URL assigned to its import template
// - tools/importer/redirects.csv       : Source,Destination for URLs that are redirected, not migrated
// - docs/migration/bulk-manifest.json  : per-family counts (census vs assigned vs redirected vs imported)
// Usage: node build-bulk-manifest.js
const fs = require('fs');
const path = require('path');

const repo = '/backups/badvision/scoutguide/repo';
const famDir = `${repo}/migration-work/discovery/data/families`;
const read = (f) => fs.readFileSync(path.join(famDir, `${f}.txt`), 'utf8').trim().split('\n').filter(Boolean);
const segs = (u) => new URL(u).pathname.split('/').filter(Boolean);
const tc = JSON.parse(fs.readFileSync(`${repo}/catalog/template-catalog.json`, 'utf8')).templates;
const catalogTemplate = new Map();
tc.forEach((t) => t.urls.forEach((u) => catalogTemplate.set(u, t.name)));
const KIT = { about: 'market-about', events: 'market-events', virtualguide: 'market-virtual-guide', advertise: 'market-advertise', editorial: 'market-editorial-index', 'insider-guides': 'market-insider-guides' };

function templateFor(fam, url) {
  if (catalogTemplate.has(url) && catalogTemplate.get(url) !== 'not-migrated-redirect') return catalogTemplate.get(url);
  const s = segs(url);
  switch (fam) {
    case 'post': return s.length === 1 && s[0] === 'editorial' ? 'editorial-index' : 'editorial-post';
    case 'tribe_events': return 'event-detail'; // series pages are told apart only at fetch time (body class)
    case 'directory': return s.length === 1 ? 'directory-index' : 'directory-listing';
    case 'markets': return s.length === 1 ? 'market-landing' : KIT[s[1]];
    case 'category': return 'category-archive';
    case 'page': return 'static-page';
    default: return null;
  }
}
const toPath = (u) => { const p = new URL(u).pathname.replace(/\/+$/, ''); return p || '/'; };

const bulk = {};
const redirects = [['Source', 'Destination']];
const families = {};
const markets = new Set(read('markets').filter((u) => segs(u).length === 1).map((u) => segs(u)[0]));
for (const fam of fs.readdirSync(famDir).map((f) => f.replace('.txt', ''))) {
  const urls = read(fam);
  const f = { census: urls.length, assigned: 0, redirected: 0 };
  for (const url of urls) {
    if (fam === 'post_tag') { redirects.push([new URL(url).pathname, '/editorial']); f.redirected += 1; continue; }
    if (fam === 'directory-category') { redirects.push([new URL(url).pathname, '/']); f.redirected += 1; continue; }
    if (fam === 'tribe_events' && toPath(url) === '/events') { redirects.push(['/events/', '/']); f.redirected += 1; continue; }
    // Directory listings are stubs at the source (user decision 2026-12-17): 301 to /directory,
    // except the listing pages already imported (kept until the user removes them).
    if (fam === 'directory' && segs(url).length > 1) {
      const p = new URL(url).pathname.replace(/\/+$/, '');
      if (!fs.existsSync(`${repo}/content${p}.plain.html`)) { redirects.push([new URL(url).pathname, '/directory']); f.redirected += 1; continue; }
    }
    const t = templateFor(fam, url);
    if (!t) continue;
    (bulk[t] ||= []).push(url);
    f.assigned += 1;
  }
  families[fam] = f;
}
// /location/<slug>/ archives (not in the sitemap) -> market landing
JSON.parse(`[${fs.readFileSync(`${repo}/migration-work/discovery/data/location-terms.jsonl`, 'utf8').trim().split('\n').join(',')}]`)
  .forEach((t) => redirects.push([`/location/${t.slug}/`, markets.has(t.slug) ? `/${t.slug}` : '/cities']));
// Old URLs had trailing slashes; EDS pages have none.
redirects.push(['(all migrated URLs)', 'trailing-slash form -> same path without slash (handle at CDN or confirm EDS behaviour)']);

fs.mkdirSync(`${repo}/tools/importer/bulk`, { recursive: true });
Object.entries(bulk).forEach(([t, urls]) => fs.writeFileSync(`${repo}/tools/importer/bulk/${t}.txt`, `${urls.join('\n')}\n`));
fs.writeFileSync(`${repo}/tools/importer/redirects.csv`, redirects.slice(0, -1).map((r) => r.join(',')).join('\n') + '\n');
const out = { generated: new Date().toISOString(), families, templates: Object.fromEntries(Object.entries(bulk).map(([t, u]) => [t, u.length])), redirects: redirects.length - 2 };
fs.writeFileSync(`${repo}/docs/migration/bulk-manifest.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
