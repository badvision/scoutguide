// Groups analyzed pages by the WordPress/Beaver Themer layout named in <body class> of the
// captured page.html (independent of whether CSS loaded during capture).
// Usage: node body-class-groups.js <catalogFolder> [--json out.json]
const fs = require('fs');
const path = require('path');

const [catalog, flag, out] = process.argv.slice(2);
const pagesDir = path.join(catalog, '.pages');
const tc = JSON.parse(fs.readFileSync(path.join(catalog, 'template-catalog.json'), 'utf8'));
const tmplOf = new Map();
for (const t of tc.templates) for (const u of t.urls) tmplOf.set(typeof u === 'string' ? u : u.url, t.name);

function layoutKey(cls, url) {
  const has = (c) => cls.includes(c);
  const p = new URL(url).pathname;
  if (has('home')) return 'homepage';
  if (has('error404')) return 'error-404';
  if (has('single-tribe_events')) return 'event';
  if (has('single-directory')) return 'directory-listing';
  if (has('single-market')) return 'market-landing';
  if (has('single-post')) return 'post';
  if (has('category')) return 'category-archive';
  if (has('archive')) return 'archive-other';
  if (has('page')) {
    const seg = p.split('/').filter(Boolean);
    return 'page';
  }
  return cls.trim() ? 'other' : 'empty-body';
}

const rows = [];
for (const d of fs.readdirSync(pagesDir)) {
  const pc = path.join(pagesDir, d, 'page-catalog.json');
  if (!fs.existsSync(pc)) continue;
  const { url } = JSON.parse(fs.readFileSync(pc, 'utf8'));
  let html = '';
  for (const f of ['page.html', 'snapshot.html']) {
    const p = path.join(pagesDir, d, f);
    if (fs.existsSync(p)) { html = fs.readFileSync(p, 'utf8'); break; }
  }
  const m = html.match(/<body[^>]*class="([^"]*)"/i);
  const cls = m ? m[1] : '';
  const themer = (cls.match(/fl-theme-builder-(?:singular|archive|404)-[a-z0-9-]+/g) || []).join(' ');
  rows.push({ url, slug: d, key: layoutKey(cls, url), themer, template: tmplOf.get(url) || '(none)', hasHtml: !!html });
}
const byKey = {};
for (const r of rows) (byKey[r.key] ||= []).push(r);
for (const [k, list] of Object.entries(byKey).sort((a, b) => b[1].length - a[1].length)) {
  const t = {};
  list.forEach((r) => { t[r.template] = (t[r.template] || 0) + 1; });
  const th = {};
  list.forEach((r) => { th[r.themer || '-'] = (th[r.themer || '-'] || 0) + 1; });
  console.log(`${k} (${list.length})\n  templates: ${Object.entries(t).sort((a, b) => b[1] - a[1]).map(([n, c]) => `${n}=${c}`).join(' ')}\n  themer: ${Object.entries(th).sort((a, b) => b[1] - a[1]).map(([n, c]) => `${n}=${c}`).join(' ')}`);
}
if (flag === '--json') fs.writeFileSync(out, JSON.stringify(rows, null, 1));
