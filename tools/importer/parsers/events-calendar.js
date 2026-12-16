/* eslint-disable */
/* global WebImporter */
/* Parser: events-calendar (The Scout Guide, Beaver Builder source) */

/* ---- shared Beaver Builder extraction helpers (The Scout Guide) ---- */

// Decorative / non-content markup that must not reach the block.
const NOISE_SELECTOR = [
  'style', 'script', 'noscript', 'link', 'meta', 'template',
  '.sr-only', '.screen-reader-text', '.fl-new-tab-notice',
  '.fl-separator', '.uabb-separator', '.uabb-infobox-separator',
  'svg', 'i[class*="fa-"]', '.fl-accordion-button-icon', '.uabb-adv-accordion-icon-wrap',
].join(', ');

// Content "leaves" collected in document order.
const LEAF_SELECTOR = 'h1, h2, h3, h4, h5, h6, p, ul, ol, blockquote, table, img, iframe, a.fl-button, a.uabb-button, a.button';

function isPlaceholderImage(img) {
  const src = img.getAttribute('src') || '';
  return !src || /\/pixel\.png|^data:image\/(gif|svg)|spacer\.gif/i.test(src);
}

function stripNoise(root) {
  root.querySelectorAll(NOISE_SELECTOR).forEach((n) => n.remove());
  root.querySelectorAll('img').forEach((img) => { if (isPlaceholderImage(img)) img.remove(); });
}

function textOf(el) {
  return (el?.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}

function hasHref(a) {
  const href = a?.getAttribute('href');
  return !!(href && href.trim());
}

function linkHref(a) {
  const raw = (a.getAttribute('href') || '').trim();
  if (raw.startsWith('#')) return raw;
  return a.href || raw;
}

function makeImage(document, img) {
  const out = document.createElement('img');
  out.src = img.src || img.getAttribute('src');
  out.alt = img.getAttribute('alt') || '';
  const link = img.closest('a');
  if (link && hasHref(link) && !link.matches('.fl-button, .uabb-button')) {
    const a = document.createElement('a');
    a.href = linkHref(link);
    a.append(out);
    return a;
  }
  return out;
}

function makeLinkParagraph(document, href, text) {
  const p = document.createElement('p');
  const a = document.createElement('a');
  a.href = href;
  a.textContent = text || href;
  p.append(a);
  return p;
}

function isLeafRoot(node, root) {
  let p = node.parentElement;
  while (p && p !== root) {
    if (p.matches(LEAF_SELECTOR)) return false;
    p = p.parentElement;
  }
  return true;
}

/**
 * Collects the authorable content of `root` as clean elements, in document order.
 * options.skip: element(s) whose subtree is ignored; options.images: false drops images.
 */
function collectContent(document, root, options = {}) {
  const skip = [].concat(options.skip || []).filter(Boolean);
  const out = [];
  const seenImages = new Set();
  if (!root) return out;
  const leaves = root.matches(LEAF_SELECTOR) ? [root] : [...root.querySelectorAll(LEAF_SELECTOR)]
    .filter((n) => isLeafRoot(n, root));
  leaves.forEach((node) => {
    if (skip.some((s) => s === node || s.contains(node))) return;
    const tag = node.tagName;
    if (tag === 'IMG') {
      if (options.images === false || isPlaceholderImage(node)) return;
      const src = node.src || node.getAttribute('src');
      if (seenImages.has(src)) return;
      seenImages.add(src);
      const img = makeImage(document, node);
      img.excatOrigin = node;
      out.push(img);
      return;
    }
    if (tag === 'IFRAME') {
      const src = node.src || node.getAttribute('src');
      if (!src || src === 'about:blank' || /recaptcha/i.test(src)) return;
      const p = makeLinkParagraph(document, src, node.getAttribute('title') || src);
      p.excatOrigin = node;
      out.push(p);
      return;
    }
    if (tag === 'A') {
      if (!hasHref(node) || !textOf(node)) return;
      const p = makeLinkParagraph(document, linkHref(node), textOf(node));
      p.excatOrigin = node;
      out.push(p);
      return;
    }
    if (!textOf(node) && !node.querySelector('img, iframe')) return;
    if (options.images === false) node.querySelectorAll('img').forEach((i) => i.remove());
    out.push(node);
  });
  return out;
}

/** Innermost Beaver Builder columns that hold content. */
function leafColumns(root) {
  const cols = [...root.querySelectorAll('.fl-col')].filter((c) => !c.querySelector('.fl-col'));
  if (!cols.length) return [root];
  return cols;
}

function isMediaNode(n) {
  if (n.tagName === 'IMG') return true;
  if (n.tagName === 'A' && n.querySelector('img') && !textOf(n)) return true;
  if (n.tagName === 'P' && n.children.length === 1 && n.querySelector('a') && /youtube|youtu\.be|vimeo|issuu/i.test(n.querySelector('a').href || '')) return true;
  return false;
}

/** Splits collected content into [media nodes, text nodes]. */
function splitMedia(nodes) {
  const media = nodes.filter(isMediaNode);
  return [media, nodes.filter((n) => !media.includes(n))];
}

function cssUrl(value) {
  const m = /url\(\s*["']?([^"')]+)["']?\s*\)/i.exec(value || '');
  return m && !/pixel\.png/i.test(m[1]) ? m[1] : null;
}

/** Background image (Beaver Builder row/column photo backgrounds live in CSS). */
function backgroundImage(document, root) {
  const cands = [
    ...root.querySelectorAll('.fl-col-bg-photo, .fl-col-bg-photo > .fl-col-content'),
    root,
    ...root.querySelectorAll(':scope > .fl-row-content-wrap, .fl-row-bg-photo > .fl-row-content-wrap'),
  ];
  const view = document.defaultView;
  for (const c of cands) {
    const inline = cssUrl(c.getAttribute('style'));
    if (inline) return inline;
    try {
      const computed = view && view.getComputedStyle ? cssUrl(view.getComputedStyle(c).backgroundImage) : null;
      if (computed) return computed;
    } catch (e) { /* ignore */ }
  }
  const ids = cands.map((c) => ((c.className || '').match(/fl-node-([a-z0-9]+)/) || [])[1]).filter(Boolean);
  if (ids.length && document.styleSheets) {
    for (const sheet of [...document.styleSheets]) {
      let rules;
      try { rules = sheet.cssRules; } catch (e) { continue; }
      for (const rule of [...(rules || [])]) {
        const sel = rule.selectorText || '';
        if (!ids.some((id) => sel.includes(`fl-node-${id}`))) continue;
        const url = cssUrl(rule.style && (rule.style.backgroundImage || rule.style.background));
        if (url) return url;
      }
    }
  }
  return null;
}

function imageFromUrl(document, url, alt) {
  const img = document.createElement('img');
  img.src = new URL(url, document.baseURI || 'https://thescoutguide.com/').href;
  img.alt = alt || '';
  return img;
}

/* ---- end shared helpers ---- */

/**
 * Parser for events-calendar.
 * Source: The Events Calendar (Tribe) list/widget views inside Beaver Builder modules.
 * Output rows: [intro] (single cell, optional) | date | title (link) | venue | image | description.
 * Date cell format: "December 16, 2026 @ 6:00 PM - 8:30 PM" (year added from <time datetime>).
 * Any non-event markup the block was matched on (e.g. an accordion of FAQs) is kept as the
 * single-cell intro row so no content is lost.
 */
const EVENT_SELECTOR = [
  '.tribe-events-calendar-list__event-row',
  '.tribe-events-widget-events-list__event-row',
  '.tribe-events-calendar-day__event',
  '.tribe-events-pro-photo__event',
  '.tribe-common-g-row.tribe-events-calendar-list__event-row',
  'article.type-tribe_events',
].join(', ');

function eventDate(ev) {
  const dt = ['.tribe-events-calendar-list__event-datetime-wrapper', '.tribe-events-calendar-list__event-datetime',
    '.tribe-events-widget-events-list__event-datetime', '.tribe-events-schedule', '.tribe-event-date-start', 'time']
    .map((sel) => ev.querySelector(sel)).find(Boolean);
  let text = textOf(dt);
  const time = (dt && dt.matches('time[datetime]') ? dt : dt?.querySelector('time[datetime]')) || ev.querySelector('time[datetime]');
  const iso = time?.getAttribute('datetime') || '';
  const year = (iso.match(/^(\d{4})/) || [])[1];
  if (year && text && !/\b\d{4}\b/.test(text)) {
    // "December 16 @ 6:00 pm - 8:30 pm" -> "December 16, 2026 @ 6:00 pm - 8:30 pm"
    text = text.replace(/^([A-Za-z]+\.? \d{1,2})(?!\d)/, `$1, ${year}`);
  }
  text = text.replace(/\b(\d{1,2}:\d{2})\s*(am|pm)\b/gi, (m, t, ap) => `${t} ${ap.toUpperCase()}`);
  return text;
}

export default function parse(element, { document }) {
  stripNoise(element);
  const events = [...element.querySelectorAll(EVENT_SELECTOR)]
    .filter((ev) => !ev.parentElement.closest(EVENT_SELECTOR));
  const cells = [];
  const intro = collectContent(document, element, { skip: events });
  if (intro.length) cells.push([intro]);
  events.forEach((ev) => {
    const titleEl = ev.querySelector('[class*="__event-title"], .tribe-events-list-event-title, .entry-title, h3, h2');
    const link = titleEl?.querySelector('a[href]') || ev.querySelector('a[href*="/event/"]');
    const title = document.createElement('p');
    if (link) {
      const a = document.createElement('a');
      a.href = linkHref(link);
      a.textContent = textOf(titleEl) || textOf(link);
      title.append(a);
    } else title.textContent = textOf(titleEl);
    const venue = textOf(ev.querySelector('[class*="__event-venue"], .tribe-events-venue-details, .tribe-venue'));
    const img = ev.querySelector('[class*="featured-image"] img, img');
    const description = ev.querySelector('[class*="__event-description"], .tribe-events-list-event-description');
    const desc = description ? collectContent(document, description, { images: false }) : [];
    cells.push([
      eventDate(ev),
      title,
      venue || '',
      img && !isPlaceholderImage(img) ? makeImage(document, img) : '',
      desc.length ? desc : '',
    ]);
  });
  if (!cells.length) { element.remove(); return; }
  const block = WebImporter.Blocks.createBlock(document, { name: 'events-calendar', cells });
  element.replaceWith(block);
}
