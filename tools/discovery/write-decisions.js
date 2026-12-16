// Writes catalog/.decisions.json (template names, structure-based) for Agent 3.
const fs = require('fs');

const catalog = '/backups/badvision/scoutguide/repo/catalog';
const scoped = JSON.parse(fs.readFileSync(`${catalog}/.template-catalog-scoped.json`, 'utf8'));
const fixed = {
  'template-0': ['standard-article', 'Single-column long-form page that opens with a serif heading below a tall top area; body is default content (text, images) with occasional embeds'],
  'template-1': ['photo-header-page', 'Page that opens with a full-width photo, followed by a short run of default content and a few custom sections'],
  'template-2': ['event-detail', 'Detail page that opens with a two-column split: photo on the left, title, date, description and venue on the right'],
  'template-3': ['sidebar-detail', 'Detail page with a main column and a right sidebar; main column holds columns blocks and default content'],
  'template-4': ['directory-profile', 'Listing profile with a main column of default content (description, contact, gallery) and a right sidebar'],
  'template-5': ['editorial-post', 'Post that opens with a heading near the top, long default-content body and a cards row of related items'],
  'template-6': ['centered-content-page', 'Long page that opens with a centered serif heading below a tall top area; default-content body'],
  'template-7': ['landing-page', 'Marketing landing page that opens with text over a full-width photo, followed by columns and cards sections'],
  'template-8': ['form-page', 'Page whose main content opens with an embedded form, with short default content around it'],
  'template-9': ['simple-text-page', 'Short page with a single block of paragraph text and links'],
  'template-10': ['category-archive', 'Archive page with a centered heading followed by a columns grid of post teasers'],
  'template-11': ['legacy-article', 'Long article with legacy inline formatting (plain serif heading), default-content body'],
  'template-12': ['events-calendar-page', 'Calendar page that opens with view controls and a long events calendar listing'],
  'template-13': ['card-listing-page', 'Page that opens with a repeated card grid followed by a calendar or listing widget'],
  'template-14': ['category-archive-alt', 'Archive page variant with a different opening section and a teaser grid'],
  'template-15': ['contact-page', 'Contact page with a heading, short text and a contact form'],
  'template-26': ['survey-form-page', 'Page holding a single long survey form'],
  'template-37': ['virtual-guide-page', 'Page that embeds a flipbook viewer of the printed guide'],
  'template-38': ['market-editorial-index', 'Market editorial index: heading followed by a teaser grid and pagination'],
  'template-39': ['subscribe-page', 'Subscription page with a heading, intro text and a signup form'],
  'template-50': ['insider-guides-index', 'Market insider-guides index: heading followed by a teaser grid of guide articles'],
};
const counters = { tag: 0, 'directory-category': 0, location: 0 };
const renames = scoped.templates.map((t) => {
  if (fixed[t.name]) return { id: t.name, new_name: fixed[t.name][0], description: fixed[t.name][1] };
  const url = typeof t.urls[0] === 'string' ? t.urls[0] : t.urls[0].url;
  const kind = new URL(url).pathname.split('/').filter(Boolean)[0];
  if (!(kind in counters)) throw new Error(`unnamed template ${t.name} ${url}`);
  counters[kind] += 1;
  return { id: t.name, new_name: `empty-${kind}-archive-${counters[kind]}`, description: `Taxonomy archive that returns HTTP 200 with an empty body at the source (no layout); redirected, not migrated` };
});
fs.writeFileSync(`${catalog}/.decisions.json`, JSON.stringify({ approved_merges: [], renames }, null, 2));
console.log(`renames: ${renames.length}`, counters);
