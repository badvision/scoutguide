/* eslint-disable */
/* global WebImporter */
/* Parser: franchise-form (The Scout Guide, Beaver Builder source) */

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
 * Parser for franchise-form.
 * Source: Gravity Forms (UABB Gravity Form module) or HubSpot embedded forms in Beaver Builder rows.
 * Output rows (see blocks/franchise-form/README.md):
 *  - [intro] single cell: content around the form (heading, text, image)
 *  - Label | type | options (one paragraph per option) or placeholder/value | required
 *  - action | URL (HubSpot submission endpoint only; Gravity Forms needs WP nonces, so none)
 *  - submit | button label
 * Variant `panel`: form row on a photo background (compact tinted panel).
 */
const FORM_SELECTOR = '.gform_wrapper, .hbspt-form, form';

function cleanLabel(el) {
  if (!el) return '';
  const c = el.cloneNode(true);
  c.querySelectorAll('.gfield_required, .hs-form-required, .screen-reader-text').forEach((n) => n.remove());
  return textOf(c).replace(/\(required\)\s*$/i, '').replace(/\*\s*$/, '').trim();
}

function optionParagraphs(document, texts) {
  return texts.filter(Boolean).map((t) => {
    const p = document.createElement('p');
    p.textContent = t;
    return p;
  });
}

function gravityField(document, field) {
  const m = (field.className.match(/gfield--type-([a-z]+)/g) || [])
    .map((c) => c.replace('gfield--type-', '')).filter((t) => t !== 'choice');
  const gtype = m[0] || 'text';
  if (['captcha', 'page', 'honeypot'].includes(gtype)) return null;
  if (field.classList.contains('gfield_visibility_hidden') && gtype !== 'hidden') return null;
  const label = cleanLabel(field.querySelector('.gfield_label, legend, label'));
  const required = field.classList.contains('gfield_contains_required') ? 'required' : '';
  if (gtype === 'html' || gtype === 'section') {
    const content = collectContent(document, field);
    return content.length ? [content] : null;
  }
  const control = field.querySelector('input:not([type="hidden"]), textarea, select');
  const placeholder = control?.getAttribute('placeholder') || '';
  const map = {
    name: 'name', text: /zip|postal/i.test(label) ? 'zip' : 'text', email: 'email', phone: 'tel',
    textarea: 'textarea', select: 'select', multiselect: 'select', radio: 'radio', checkbox: 'checkbox',
    fileupload: 'file', date: 'date', number: 'number', website: 'url', hidden: 'hidden', consent: 'checkbox',
  };
  const type = map[gtype] || 'text';
  let extra = placeholder;
  if (type === 'radio' || type === 'checkbox') {
    const opts = [...field.querySelectorAll('.gchoice label, .ginput_container_consent label')].map(textOf);
    extra = optionParagraphs(document, opts);
  } else if (type === 'select') {
    extra = optionParagraphs(document, [...field.querySelectorAll('option')]
      .filter((o) => o.value !== '').map(textOf));
  } else if (type === 'hidden') {
    extra = field.querySelector('input')?.getAttribute('value') || '';
  }
  return [label || gtype, type, extra || '', required];
}

function hubspotField(document, field) {
  const htype = ((field.className.match(/hs-fieldtype-([a-z]+)/) || [])[1]) || 'text';
  const label = cleanLabel(field.querySelector(':scope > label'));
  const control = field.querySelector('input, textarea, select');
  const required = (field.querySelector(':scope > label .hs-form-required') || control?.hasAttribute('required')) ? 'required' : '';
  let type = 'text';
  let extra = control?.getAttribute('placeholder') || '';
  if (control?.getAttribute('type') === 'hidden') {
    type = 'hidden';
    extra = control.getAttribute('value') || '';
  } else if (htype === 'textarea') type = 'textarea';
  else if (htype === 'select') {
    type = 'select';
    extra = optionParagraphs(document, [...field.querySelectorAll('option')].filter((o) => o.value !== '').map(textOf));
  } else if (htype === 'radio' || htype === 'checkbox' || htype === 'booleancheckbox') {
    type = htype === 'radio' ? 'radio' : 'checkbox';
    const opts = [...field.querySelectorAll('li label, .hs-form-booleancheckbox-display')].map(textOf);
    extra = optionParagraphs(document, opts.length ? opts : [label]);
    if (opts.length === 1 && (!label || opts[0] === label)) {
      return ['Consent', type, extra, required];
    }
  } else if (htype === 'phonenumber') type = 'tel';
  else if (htype === 'file') type = 'file';
  else if (htype === 'date') type = 'date';
  else if (htype === 'number') type = 'number';
  else {
    const t = control?.getAttribute('type');
    if (['email', 'tel', 'number', 'url', 'date'].includes(t)) type = t;
  }
  return [label || control?.getAttribute('name') || htype, type, extra || '', required];
}

export default function parse(element, { document }) {
  const row = element.matches('.fl-row') ? element : element.closest('.fl-row');
  const panel = !!(row && row.classList.contains('fl-row-bg-photo'));
  element.querySelectorAll('iframe[src*="recaptcha"], .gform_validation_container, .gform_ajax_frame, iframe[name^="gform_ajax_frame"]').forEach((n) => n.remove());

  const wrappers = [...element.querySelectorAll(FORM_SELECTOR)].filter((w) => !w.parentElement.closest(FORM_SELECTOR));
  const form = wrappers[0];
  const formEl = form ? (form.matches('form') ? form : form.querySelector('form')) : null;
  const isHubspot = !!(form && (form.matches('.hbspt-form') || formEl?.classList.contains('hs-form')));

  // Field rows (read before noise stripping so hidden inputs keep their values).
  const fieldRows = [];
  if (form) {
    if (isHubspot) {
      form.querySelectorAll('.hs-form-field, .hs-richtext, .legal-consent-container').forEach((f) => {
        if (f.matches('.hs-form-field')) {
          if (f.parentElement.closest('.hs-form-field')) return;
          if (f.matches('.hs_recaptcha') || f.querySelector('.g-recaptcha, [name="g-recaptcha-response"]')) return;
          fieldRows.push(hubspotField(document, f));
        } else if (!f.parentElement.closest('.legal-consent-container')) {
          const content = collectContent(document, f);
          if (content.length) fieldRows.push([content]);
        }
      });
    } else {
      form.querySelectorAll('.gfield').forEach((f) => {
        const r = gravityField(document, f);
        if (r) fieldRows.push(r);
      });
    }
  }
  const submitEl = form?.querySelector('[type="submit"], .gform_button, .hs-button');
  const submitLabel = submitEl ? (textOf(submitEl) || submitEl.getAttribute('value') || '').trim() : '';
  const action = isHubspot ? (formEl?.getAttribute('action') || '') : '';

  stripNoise(element);
  const intro = [];
  const after = [];
  collectContent(document, element, { skip: wrappers }).forEach((n) => {
    const origin = n.excatOrigin || n;
    // eslint-disable-next-line no-bitwise
    (form && form.compareDocumentPosition(origin) & 4 ? after : intro).push(n);
  });

  const cells = [];
  if (intro.length) cells.push([intro]);
  fieldRows.forEach((r) => cells.push(r));
  if (action) cells.push(['action', action]);
  if (submitLabel) cells.push(['submit', submitLabel]);
  if (after.length) cells.push([after]);
  if (!cells.length) { element.remove(); return; }

  const name = panel ? 'franchise-form (panel)' : 'franchise-form';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
