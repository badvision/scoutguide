// Writes migration-work/integrations.json (integration-results schema) for The Scout Guide.
// Usage: node write-integrations.js [gtmCheckJson]
const fs = require('fs');

const repo = '/backups/badvision/scoutguide/repo';
const gtmCheck = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : null;
const gtmVerified = gtmCheck ? gtmCheck.verified === true : false;
const e = (id, name, category, status, gated, reason, prompt = '', files = [], check = null) => ({
  id, name, category, status, gated, reason, prompt, files, check,
});
const vendors = [
  e('osano', 'Osano (consent manager)', 'consent', 'gap', false,
    'Osano ran on the source (banner on 131 pages, consent accepted on 133) but its customer/config ID was not captured, so it is not wired. Until it is, nothing grants consent: Google Consent Mode stays denied for every visitor.',
    'Wire the Osano consent manager on the migrated site: I will give you the Osano script URL (https://cmp.osano.com/<customerId>/<configId>/osano.js). Load it from loadLazy in scripts/scripts.js and connect its consent-saved / consent-changed events to grant() in scripts/integrations.js (analytics, marketing, personalization).'),
  e('gtm', 'Google Tag Manager', 'tag-manager', gtmVerified ? 'migrated' : 'gap', false,
    gtmVerified
      ? 'Container GTM-NQG5LGRG loads from loadDelayed on the live hosts only, without waiting for consent, as on the source (it loaded before consent there). Consent Mode defaults are denied until the consent manager grants.'
      : 'Container GTM-NQG5LGRG is wired in scripts/integrations.js but the local check did not verify it (see check).',
    'Confirm the GTM-NQG5LGRG container\'s triggers that depend on WordPress/Beaver Builder CSS selectors or URL patterns still match the new EDS markup and paths (no trailing slashes; /location/<slug>/ now redirects to /<slug>).',
    ['scripts/integrations.js', 'scripts/scripts.js'], gtmCheck),
  e('ga4', 'Google Analytics 4', 'analytics', 'gap', false,
    'G-Q0NPD0MBHJ was seen alongside GTM; it may be loaded by the container or directly. Not wired separately to avoid double counting.',
    'Confirm the GTM container GTM-NQG5LGRG has a GA4 configuration tag for G-Q0NPD0MBHJ; if not, add a direct gtag.js loader for G-Q0NPD0MBHJ in scripts/integrations.js.'),
  e('search', 'Site search (EDS query index)', 'search', 'gap', false,
    'Source search was first-party WordPress search. The search-site block (searching /query-index.json) is built and imported on the insider-guides pages and the header search posts to /search?q=, but the query index is not configured in the site configuration yet and there is no /search page.',
    'Configure the Edge Delivery query index for badvision/scoutguide (index /query-index.json with title, description, image, path, lastModified) in the site configuration, and create a /search page holding the search-site block so the header search works.'),
  e('fontawesome.com', 'Font Awesome (icons)', 'other', 'skipped', false, 'Handled by the design step: header/footer icons are local SVGs; no icon font is loaded.'),
  e('typekit.net', 'Adobe Fonts', 'other', 'skipped', false, 'Handled by the design step (styles/fonts.css loads kit xfb1jfn).'),
  e('doubleclick.net', 'Google Ads / Floodlight (doubleclick)', 'ads', 'gap', false,
    'Seen on 106 pages, most likely fired by the GTM container. Not wired directly.',
    'Confirm whether the doubleclick.net (Google Ads / Floodlight) tags are fired by GTM-NQG5LGRG; if they were loaded directly on the source, give me the Ads/Floodlight IDs and the consent category they need.'),
  e('hubspot.com', 'HubSpot (tracking + forms: hubspot.com, hs-analytics.net, hsforms.com, hsforms.net)', 'analytics', 'gap', false,
    'HubSpot tracking ran on 106 pages; HubSpot forms on the franchise pages. The forms were imported as franchise-form blocks without a working submission endpoint; the tracking code portal ID was not captured.',
    'Give me the HubSpot portal ID so I can add the HubSpot tracking code (gated on marketing consent) in scripts/integrations.js, and the HubSpot form GUIDs so the franchise-form blocks can post to api.hsforms.com.'),
  e('facebook.net', 'Meta Pixel', 'ads', 'gap', false,
    'Seen on 31 event pages; likely fired by GTM.',
    'Confirm whether the Meta Pixel is in GTM-NQG5LGRG; if it was loaded directly, give me the pixel ID and I will add it gated on marketing consent.'),
  e('gstatic.com', 'Google reCAPTCHA (gstatic.com, google.com)', 'other', 'gap', false,
    'reCAPTCHA protected the Gravity Forms on 8 franchise/giveaway pages. The migrated forms have no backend, so there is nothing for reCAPTCHA to protect yet.',
    'Decide the form backend for the franchise/subscribe forms (HubSpot, a forms service, or an EDS form handler); then add reCAPTCHA or Turnstile with a site key you provide.'),
  e('cloudflare.com', 'Cloudflare (challenge/Turnstile, CDN)', 'other', 'gap', false,
    'Cloudflare bot protection and challenge scripts were injected at the source CDN; they do not come with the content.',
    'Set up bot protection on the new CDN in front of Edge Delivery if needed (Cloudflare or the AEM CDN rules).'),
  e('google.co.in', 'google.co.in', 'other', 'gap', false, 'One request on /directory/nicole-kessler-group/ only; could not identify the product.', 'Tell me what google.co.in was used for on /directory/nicole-kessler-group/ (map, search, ads) if it should be kept.'),
  e('viralsweep.com', 'ViralSweep giveaway widget', 'other', 'skipped', false, 'Handled by the content step: giveaway pages embed the widget iframe (embed block).'),
  e('newrelic.com', 'New Relic (inside ViralSweep widget: newrelic.com, nr-data.net)', 'other', 'skipped', false, 'Handled by the content step: loaded only inside the ViralSweep widget iframe.'),
  e('issuu.com', 'Issuu flipbook (issuu.com, isu.pub, bendingspoons.com)', 'other', 'skipped', false, 'Handled by the content step: embed-issuu block on virtual-guide pages.'),
  e('vimeo.com', 'Vimeo (vimeo.com, vimeocdn.com)', 'other', 'skipped', false, 'Handled by the content step: video embeds in columns-media / embed blocks.'),
  e('instagram.com', 'Instagram embed', 'other', 'skipped', false, 'Handled by the content step: in-content embed on /necc-elevate/.'),
  e('w.org', 'WordPress emoji images', 'other', 'skipped', false, 'Handled by the content step: emoji images are converted to characters.'),
];
const out = { schemaVersion: 1, liveHosts: ['thescoutguide.com', 'www.thescoutguide.com'], vendors };
fs.writeFileSync(`${repo}/migration-work/integrations.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify(vendors.map((v) => `${v.id}:${v.status}`)));
