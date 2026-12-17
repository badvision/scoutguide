/* eslint-disable */
/* global WebImporter */
/* Parser: columns-event-detail (The Scout Guide, Beaver Builder source) */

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
 * Builds media | content rows from Beaver Builder columns.
 *  - A column holding both media and text becomes its own row: media | text.
 *  - Media-only and text-only columns are kept side by side (source order) in one row.
 * Rows are padded to two cells.
 */
function buildColumnRows(document, element) {
  const rows = [];
  let pending = [];
  const flush = () => {
    if (!pending.length) return;
    // A lone text column keeps the media slot (first cell) empty.
    if (pending.length === 1 && !pending[0].some(isMediaNode)) pending.unshift('');
    while (pending.length < 2) pending.push('');
    rows.push(pending);
    pending = [];
  };
  leafColumns(element).forEach((col) => {
    const nodes = collectContent(document, col);
    if (!nodes.length) return;
    const [media, text] = splitMedia(nodes);
    if (media.length && text.length) {
      flush();
      rows.push([[media[0]], [...media.slice(1), ...text]]);
      return;
    }
    pending.push(nodes);
    if (pending.length === 2) flush();
  });
  flush();
  return rows;
}

/* ---- event layout (The Events Calendar single event, Beaver Themer) ---- */

const EVENT_MARKERS = '.tsg-event-when, .tsg-event-where, .tsg-event-series, .tribe-events-schedule';
const FLOW_BLOCK_TAGS = /^(P|H[1-6]|UL|OL|BLOCKQUOTE|TABLE|PRE)$/;
const FLOW_CONTAINER_TAGS = /^(DIV|SECTION|ARTICLE|FIGURE|FIGCAPTION|HEADER|FOOTER|MAIN|ASIDE|CENTER|DL|DD|DT)$/;
const KEEP_ATTRS = { A: ['href'], IMG: ['src', 'alt'], TD: ['colspan', 'rowspan'], TH: ['colspan', 'rowspan'] };

function isEventLayout(element) {
  return !!(element.querySelector(EVENT_MARKERS) || element.closest('#tribe-events-content, .tribe-events-single'));
}

function isEmojiImage(img) {
  const src = img.getAttribute('src') || '';
  return img.classList.contains('emoji') || /s\.w\.org\/images\/core\/emoji/i.test(src);
}

function isEventJunkImage(img) {
  const src = img.getAttribute('src') || '';
  return isPlaceholderImage(img) || /tribe-loading|loading\.gif/i.test(src);
}

/** Emoji images become their text; loaders/placeholders are dropped. */
function prepareEventImages(document, root) {
  root.querySelectorAll('img').forEach((img) => {
    if (isEmojiImage(img)) img.replaceWith(document.createTextNode(img.getAttribute('alt') || ''));
    else if (isEventJunkImage(img)) img.remove();
  });
}

/** Clean copy keeping only semantic attributes, absolute href/src. */
function cleanClone(node) {
  const copy = node.cloneNode(true);
  const orig = [node, ...node.querySelectorAll('*')];
  const copies = [copy, ...copy.querySelectorAll('*')];
  copies.forEach((el, i) => {
    const keep = KEEP_ATTRS[el.tagName] || [];
    [...el.attributes].forEach((attr) => { if (!keep.includes(attr.name)) el.removeAttribute(attr.name); });
    if (el.tagName === 'A' && orig[i].getAttribute('href')) el.setAttribute('href', linkHref(orig[i]));
    if (el.tagName === 'IMG') el.setAttribute('src', orig[i].src || orig[i].getAttribute('src'));
  });
  return copy;
}

function hasFlowBlock(node) {
  return !!node.querySelector('p, h1, h2, h3, h4, h5, h6, ul, ol, blockquote, table, pre, div, section, article, figure, figcaption');
}

function trimBreaks(p) {
  const edge = (pick) => {
    let n = pick();
    while (n && ((n.nodeType === 3 && !n.textContent.trim()) || n.tagName === 'BR')) { n.remove(); n = pick(); }
  };
  edge(() => p.firstChild);
  edge(() => p.lastChild);
}

/**
 * Converts rich-text markup into flat block-level content: keeps p/headings/lists/tables,
 * wraps loose inline runs (e.g. text inside <div>s) into <p>, standalone images get their own <p>.
 */
function normalizeFlow(document, root, out) {
  let buf = null;
  const flush = () => {
    if (buf) {
      trimBreaks(buf);
      if (textOf(buf) || buf.querySelector('img')) out.push(buf);
    }
    buf = null;
  };
  const para = () => { if (!buf) buf = document.createElement('p'); return buf; };
  [...root.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      if (n.textContent.trim() || buf) para().append(document.createTextNode(n.textContent));
      return;
    }
    if (n.nodeType !== 1) return;
    const tag = n.tagName;
    if (tag === 'BR') { if (buf) buf.append(document.createElement('br')); return; }
    if (tag === 'HR') { flush(); return; }
    if (tag === 'IMG') {
      flush();
      const p = document.createElement('p');
      p.append(makeImage(document, n));
      out.push(p);
      return;
    }
    if (FLOW_BLOCK_TAGS.test(tag)) {
      flush();
      if (!textOf(n) && !n.querySelector('img')) return;
      if (tag === 'P' && hasFlowBlock(n)) { normalizeFlow(document, n, out); return; }
      out.push(cleanClone(n));
      return;
    }
    if (FLOW_CONTAINER_TAGS.test(tag) || hasFlowBlock(n)) {
      flush();
      normalizeFlow(document, n, out);
      flush();
      return;
    }
    para().append(cleanClone(n));
  });
  flush();
}

/** TSG event meta snippet (.tsg-event-where / -series / -organizer ...): label + values. */
function eventMetaParagraph(document, meta) {
  const p = document.createElement('p');
  const title = meta.querySelector('[class$="__title"]');
  if (title && textOf(title)) {
    const strong = document.createElement('strong');
    strong.textContent = textOf(title);
    p.append(strong);
  }
  const parts = [...meta.children].filter((c) => c !== title && (textOf(c) || c.querySelector('img')));
  parts.forEach((part, i) => {
    if (i === 0) { if (p.childNodes.length) p.append(' '); } else p.append(document.createElement('br'));
    if (part.tagName === 'A' && hasHref(part)) {
      const a = document.createElement('a');
      a.href = linkHref(part);
      a.textContent = textOf(part);
      p.append(a);
    } else if (part.querySelector('a, img')) {
      [...cleanClone(part).childNodes].forEach((c) => p.append(c));
    } else {
      p.append(textOf(part));
    }
  });
  return textOf(p) ? p : null;
}

function headingFrom(document, module) {
  const h = module.matches('h1, h2, h3, h4, h5, h6') ? module : module.querySelector('h1, h2, h3, h4, h5, h6');
  const text = textOf(h || module);
  if (!text) return null;
  const out = document.createElement(h ? h.tagName.toLowerCase() : 'h1');
  const link = (h || module).querySelector('a');
  if (link && hasHref(link) && textOf(link) === text) {
    const a = document.createElement('a');
    a.href = linkHref(link);
    a.textContent = text;
    out.append(a);
  } else {
    out.textContent = text;
  }
  return out;
}

/**
 * Event layout: one row, media (first real event photo) | details (title, date/time line,
 * description, venue/organizer/series meta, ticket/website links), in source order.
 */
function buildEventRows(document, element) {
  prepareEventImages(document, element);
  const media = [];
  const details = [];
  let dateDone = false;
  const modules = [...element.querySelectorAll('.fl-module')].filter((m) => !m.parentElement.closest('.fl-module'));
  const roots = modules.length ? modules : [element];
  roots.forEach((mod) => {
    if (mod.matches('.fl-module-heading')) {
      const h = headingFrom(document, mod);
      if (h) details.push(h);
      return;
    }
    if (mod.matches('.fl-module-photo')) {
      mod.querySelectorAll('img').forEach((img) => {
        const node = makeImage(document, img);
        if (!media.length) media.push(node);
        else { const p = document.createElement('p'); p.append(node); details.push(p); }
      });
      return;
    }
    if (mod.matches('.fl-module-button, .fl-module-button-group, .fl-module-uabb-button')) {
      mod.querySelectorAll('a').forEach((a) => {
        if (hasHref(a) && textOf(a)) details.push(makeLinkParagraph(document, linkHref(a), textOf(a)));
      });
      return;
    }
    const when = mod.querySelector('.tsg-event-when, .tribe-events-schedule');
    if (when) {
      const dt = when.querySelector('.tsg-event-when__datetime') || when;
      if (textOf(dt) && !dateDone) {
        const p = document.createElement('p');
        p.textContent = textOf(dt);
        details.push(p);
        dateDone = true;
      }
      return;
    }
    const metas = [...mod.querySelectorAll('[class^="tsg-event-"], [class*=" tsg-event-"]')]
      .filter((m) => !m.parentElement.closest('[class^="tsg-event-"], [class*=" tsg-event-"]'));
    if (metas.length) {
      metas.forEach((m) => { const p = eventMetaParagraph(document, m); if (p) details.push(p); });
      return;
    }
    normalizeFlow(document, mod, details);
  });
  // no photo module: promote the first standalone description image to the media cell
  if (!media.length) {
    const idx = details.findIndex((n) => n.tagName === 'P' && n.querySelector('img') && !textOf(n));
    if (idx >= 0) media.push(details.splice(idx, 1)[0].firstElementChild);
  }
  if (!media.length && !details.length) return [];
  return [[media.length ? media : '', details.length ? details : '']];
}

/**
 * Parser for columns-event-detail.
 * Output: image | details (title heading, date/time, description, venue/links), one row per
 * column that holds both, else media/text columns side by side. Button groups become a
 * details cell with the links. Event pages (The Events Calendar layout) get a single
 * media | details row built by buildEventRows.
 */
export default function parse(element, { document }) {
  const eventLayout = isEventLayout(element);
  stripNoise(element);
  // Rich text pasted with <div> paragraphs (no <p>): make them paragraphs so they are collected.
  element.querySelectorAll('.uabb-text-editor div, .fl-rich-text div').forEach((div) => {
    if (!textOf(div) || div.querySelector('p, h1, h2, h3, h4, h5, h6, ul, ol, div, table, blockquote')) return;
    const p = document.createElement('p');
    p.append(...div.childNodes);
    div.replaceWith(p);
  });
  const cells = eventLayout ? buildEventRows(document, element) : buildColumnRows(document, element);
  if (!cells.length) { element.remove(); return; }
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-event-detail', cells });
  element.replaceWith(block);
}
