/* eslint-disable */
/* global WebImporter */
/* Parser: accordion-faq (The Scout Guide, Beaver Builder source) */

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
 * Parser for accordion-faq.
 * Source shapes (Beaver Builder / plugins):
 *  - Termly legal accordions: div.accordions > details.accordion (summary heading + .accordion-section list)
 *  - UABB advanced accordion: .uabb-adv-accordion-item (.uabb-adv-accordion-button-label + .uabb-adv-accordion-content)
 *    inside a row whose other column holds intro content (eyebrow, heading, image) and a CTA button.
 *  - Beaver Builder accordion: .fl-accordion-item (.fl-accordion-button-label + .fl-accordion-content)
 * Output rows: [intro] (single cell, optional) | question | answer ... | [CTA] (single cell, optional).
 * Variant `intro-image-left` when the intro holds an image.
 */
const ITEM_SELECTOR = 'details.accordion, .uabb-adv-accordion-item, .fl-accordion-item';

function itemLabel(item) {
  const label = item.querySelector(':scope > summary, .uabb-adv-accordion-button-label, .fl-accordion-button-label');
  return textOf(label);
}

function itemBody(document, item) {
  const body = item.querySelector('.accordion-content, .uabb-adv-accordion-content, .fl-accordion-content');
  if (!body) return [];
  const sections = body.querySelectorAll(':scope > .accordion-section');
  if (sections.length) {
    // Termly: heading + value pairs -> bold label paragraph + value content.
    const out = [];
    sections.forEach((section) => {
      const heading = section.querySelector('.accordion-section-heading');
      const value = section.querySelector('.accordion-section-content');
      if (heading && textOf(heading)) {
        const p = document.createElement('p');
        const strong = document.createElement('strong');
        strong.textContent = textOf(heading);
        p.append(strong);
        out.push(p);
      }
      if (value) {
        const blocks = collectContent(document, value);
        if (blocks.length) out.push(...blocks);
        else if (textOf(value)) {
          const p = document.createElement('p');
          p.append(...value.childNodes);
          out.push(p);
        }
      }
    });
    return out;
  }
  const blocks = collectContent(document, body);
  if (!blocks.length && textOf(body)) {
    const p = document.createElement('p');
    p.append(...body.childNodes);
    return [p];
  }
  return blocks;
}

export default function parse(element, { document }) {
  stripNoise(element);
  const items = [...element.querySelectorAll(ITEM_SELECTOR)]
    .filter((item) => !item.parentElement.closest(ITEM_SELECTOR));
  const container = items.length
    ? (items[0].closest('.fl-module-advanced-accordion, .fl-module-accordion, div.accordions') || items[0].parentElement)
    : null;

  const cells = [];
  const intro = [];
  const footer = [];
  if (container && container !== element && !element.matches('div.accordions')) {
    // Content around the accordion (intro column, trailing CTA).
    collectContent(document, element, { skip: [container] }).forEach((node) => {
      // eslint-disable-next-line no-bitwise
      const origin = node.excatOrigin || node;
      const after = container.compareDocumentPosition(origin) & 4; // DOCUMENT_POSITION_FOLLOWING
      (after ? footer : intro).push(node);
    });
  }
  if (intro.length) cells.push([intro]);
  items.forEach((item) => {
    const label = itemLabel(item);
    const body = itemBody(document, item);
    if (!label && !body.length) return;
    cells.push([label, body.length ? body : '']);
  });
  if (footer.length) cells.push([footer]);

  const hasIntroImage = intro.some((n) => n.tagName === 'IMG' || (n.querySelector && n.querySelector('img')));
  const name = hasIntroImage ? 'accordion-faq (intro-image-left)' : 'accordion-faq';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
