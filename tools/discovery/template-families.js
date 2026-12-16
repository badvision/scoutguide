// Prints, per discovered template, how its pages split across sitemap families/URL shapes.
// Usage: node template-families.js <template-catalog(-scoped).json> <familiesDir>
const fs = require('fs');
const path = require('path');

const [catFile, famDir] = process.argv.slice(2);
const fam = new Map();
for (const f of fs.readdirSync(famDir)) {
  for (const u of fs.readFileSync(path.join(famDir, f), 'utf8').trim().split('\n')) fam.set(u, f.replace('.txt', ''));
}
const shape = (u) => {
  const s = new URL(u).pathname.split('/').filter(Boolean);
  const f = fam.get(u) || (s[0] === 'location' ? 'location' : '?');
  if (f === 'post') return s.length === 1 ? 'post:/<slug>/' : s[0] === 'franchise' ? 'post:/franchise/blog/' : 'post:/<market>/editorial/';
  if (f === 'tribe_events') return s[0] === 'event' ? 'event:/event/' : s.length === 1 ? 'event:/events/' : 'event:/<market>/events/';
  if (f === 'markets') return s.length === 1 ? 'markets:landing' : `markets:${s[1]}`;
  return f;
};
const cat = JSON.parse(fs.readFileSync(catFile, 'utf8'));
for (const t of cat.templates) {
  const urls = (t.urls || t.pages || []).map((u) => (typeof u === 'string' ? u : u.url));
  const c = {};
  urls.forEach((u) => { const k = shape(u); c[k] = (c[k] || 0) + 1; });
  console.log(`${t.name}\t${urls.length}\t${Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}=${v}`).join(' ')}`);
}
