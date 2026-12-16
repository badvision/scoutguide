// Review fix: re-group catalog templates by the WordPress/Beaver Themer layout named in each
// captured page's <body class> (CSS-independent), replacing layout-measurement clusters that were
// skewed by unstyled captures. Writes catalog/template-catalog.json and an undo record.
// Usage: node regroup-templates.js <catalogFolder> <body-class-groups.json>
const fs = require('fs');
const path = require('path');

const [catalog, groupsFile] = process.argv.slice(2);
const tcPath = path.join(catalog, 'template-catalog.json');
const old = JSON.parse(fs.readFileSync(tcPath, 'utf8'));
const rows = JSON.parse(fs.readFileSync(groupsFile, 'utf8'));
const oldTemplateOf = new Map();
for (const t of old.templates) for (const u of t.urls) oldTemplateOf.set(u, t.name);

const FORM_TEMPLATES = new Set(['form-page', 'survey-form-page', 'subscribe-page', 'contact-page']);
const KIT = { about: 'market-about', events: 'market-events', virtualguide: 'market-virtual-guide', advertise: 'market-advertise', editorial: 'market-editorial-index', 'insider-guides': 'market-insider-guides' };
const DESC = {
  homepage: 'Site homepage: full-width photo hero with text, market finder, editorial and directory teaser sections',
  'static-page': 'Free-form Beaver Builder static page (about, legal, franchise, member resources, giveaways): default content with optional columns, cards, hero and accordion sections',
  'form-page': 'Static page whose main content is an embedded form (franchise webinars and applications, contact, subscribe, surveys)',
  'editorial-post': 'Editorial post (single post, one Themer layout for every URL shape): title, byline, long default-content body with images, related-posts teaser grid',
  'event-detail': 'Single event (The Events Calendar, one Themer layout for /<market>/events/<slug>/ and /event/<slug>/): photo beside title, date, description and venue',
  'event-series': 'Recurring event series page (The Events Calendar series): series details and the list of its occurrences',
  'directory-listing': 'Business directory listing profile: name, description, contact details and gallery in a main column with a right sidebar',
  'category-archive': 'Editorial category archive: centered category heading over a script-loaded (FacetWP) grid of post teasers',
  'market-landing': 'Market (city guide) landing page: city hero, intro and teaser sections for the market\'s editorial, events and directory',
  'market-about': 'Market about page: editor introduction and market details',
  'market-events': 'Market events page: the market\'s events calendar listing',
  'market-virtual-guide': 'Market virtual guide page: embedded flipbook (Issuu) of the printed guide',
  'market-advertise': 'Market advertise page: advertising pitch and inquiry form',
  'market-editorial-index': 'Market editorial index: heading over a teaser grid of the market\'s posts with pagination',
  'market-insider-guides': 'Market insider-guides index: heading over a teaser grid of insider guide articles',
  'directory-index': 'Directory archive (/directory/): category navigation and listing grid',
  'editorial-index': 'Editorial archive (/editorial/): category navigation and post grid',
  'not-migrated-redirect': 'Not migrated (user decision 2026-12-16): tag, directory-category and location archives that return an empty body at the source, plus /events/ which redirects to /; each gets a 301 instead of a page',
};

function target(r) {
  const segs = new URL(r.url).pathname.split('/').filter(Boolean);
  switch (r.key) {
    case 'post': return 'editorial-post';
    case 'event': return 'event-detail';
    case 'other': return 'event-series';
    case 'directory-listing': return 'directory-listing';
    case 'category-archive': return 'category-archive';
    case 'market-landing': return segs.length === 1 ? 'market-landing' : KIT[segs[1]];
    case 'archive-other': return segs[0] === 'directory' ? 'directory-index' : 'editorial-index';
    case 'empty-body': return oldTemplateOf.has(r.url) ? 'not-migrated-redirect' : null; // failed pages stay out
    case 'homepage':
      if (segs[0] === 'category') return 'category-archive';
      if (segs[0] === 'events') return 'not-migrated-redirect';
      return 'homepage';
    case 'page': return FORM_TEMPLATES.has(oldTemplateOf.get(r.url)) || r.url.endsWith('/market-monthly-status-report/') || r.url.endsWith('/market-weekly-status-report/') ? 'form-page' : 'static-page';
    default: throw new Error(`no target for ${r.key} ${r.url}`);
  }
}

const groups = {};
for (const r of rows) {
  const t = target(r);
  if (!t) continue;
  if (!DESC[t]) throw new Error(`no description for ${t}`);
  (groups[t] ||= []).push(r.url);
}
const order = Object.keys(DESC);
const templates = order.filter((n) => groups[n]).map((n) => ({ name: n, description: DESC[n], urls: groups[n].sort() }));
const before = old.templates.reduce((s, t) => s + t.urls.length, 0);
const after = templates.reduce((s, t) => s + t.urls.length, 0);
if (before !== after) throw new Error(`page count changed ${before} -> ${after}`);

const undoPath = path.join(catalog, 'review-undo.json');
const undo = fs.existsSync(undoPath) ? JSON.parse(fs.readFileSync(undoPath, 'utf8')) : { fixes: [] };
const n = (undo.fixes.at(-1)?.number || 0) + 1;
undo.fixes.push({
  number: n,
  did: 'Re-grouped templates by the Beaver Themer layout in each page\'s <body class> (layout clusters were skewed by 200 unstyled captures)',
  file: 'catalog/template-catalog.json',
  old: old,
  new: { templates },
});
fs.writeFileSync(undoPath, JSON.stringify(undo, null, 1));
fs.writeFileSync(tcPath, JSON.stringify({ templates }, null, 2));
console.log(JSON.stringify({ fix: n, before: old.templates.length, after: templates.length, pages: after, templates: templates.map((t) => `${t.name}=${t.urls.length}`) }, null, 1));
