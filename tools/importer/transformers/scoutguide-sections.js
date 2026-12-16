/* eslint-disable */
/* global WebImporter */

/**
 * The Scout Guide (thescoutguide.com) section transformer.
 *
 * Sections are Beaver Builder rows: .fl-builder-content-primary > .fl-row, as listed
 * in template.sections[] (selectors tried in order). Generic for every Beaver Themer
 * template: when a template has no sections[], rows are discovered from the DOM.
 *
 * Section style: template section.style when set; otherwise derived from the row's
 * Beaver Builder background class (fl-row-bg-color -> "warm-beige"), else no style.
 *
 * beforeTransform: insert <hr> before every non-first section (while parser targets
 * still exist); styled sections get a temporary marked <hr> (the first section too).
 * afterTransform: add Section Metadata after each marker, drop markers and the first
 * section's temporary <hr>.
 */

const ROW_SELECTOR = '.fl-builder-content-primary > .fl-row';
const MARKER_ATTR = 'data-excat-section-id';
const STYLE_ATTR = 'data-excat-section-style';
const FIRST_ATTR = 'data-excat-section-first';

// Beaver Builder row class -> EDS section style.
// fl-row-bg-color rows are white, dark (#333) or beige depending on per-node layout CSS that the
// captured HTML does not carry, so a class-based style was wrong more often than right: no style.
const ROW_CLASS_STYLES = [];

function findElement(document, selectors) {
  const list = Array.isArray(selectors) ? selectors : [selectors];
  for (const sel of list) {
    if (!sel) continue;
    try {
      const el = document.querySelector(sel);
      if (el) return el;
    } catch (e) { /* invalid selector: try next */ }
  }
  return null;
}

function rowStyle(section, el) {
  if (section && section.style) return section.style;
  if (!el || !el.classList) return null;
  const hit = ROW_CLASS_STYLES.find((r) => el.classList.contains(r.className));
  return hit ? hit.style : null;
}

function resolveSections(document, template) {
  const defs = (template && Array.isArray(template.sections) && template.sections.length)
    ? template.sections
    : Array.from(document.querySelectorAll(ROW_SELECTOR)).map((row, i) => ({
      id: `row-${i + 1}`, selector: [`${ROW_SELECTOR}:nth-child(${i + 1})`], style: null,
    }));
  const seen = new Set();
  const resolved = [];
  defs.forEach((section, i) => {
    const el = findElement(document, section.selector);
    if (!el || seen.has(el)) return;
    // Skip a fallback container that already holds a resolved section element.
    if (resolved.some((r) => el.contains(r.el) || r.el.contains(el))) return;
    seen.add(el);
    resolved.push({ id: section.id || `section-${i + 1}`, el, style: rowStyle(section, el) });
  });
  // Keep document order.
  resolved.sort((a, b) => {
    if (a.el === b.el) return 0;
    // eslint-disable-next-line no-bitwise
    return a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1;
  });
  return resolved;
}

export default function transform(hookName, element, payload) {
  const document = (payload && payload.document) || element.ownerDocument;
  const template = (payload && payload.template) || {};

  if (hookName === 'beforeTransform') {
    const sections = resolveSections(document, template);
    if (sections.length < 2 && !(sections[0] && sections[0].style)) return;
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const { id, el, style } = sections[i];
      if (i === 0 && !style) continue;
      const hr = document.createElement('hr');
      if (style) {
        hr.setAttribute(MARKER_ATTR, id);
        hr.setAttribute(STYLE_ATTR, style);
      }
      if (i === 0) hr.setAttribute(FIRST_ATTR, 'true');
      el.parentNode.insertBefore(hr, el);
    }
  }

  if (hookName === 'afterTransform') {
    const markers = Array.from(document.querySelectorAll(`hr[${MARKER_ATTR}]`)).reverse();
    markers.forEach((hr) => {
      const style = hr.getAttribute(STYLE_ATTR);
      if (style) {
        const meta = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style },
        });
        hr.after(meta);
      }
      hr.removeAttribute(MARKER_ATTR);
      hr.removeAttribute(STYLE_ATTR);
      if (hr.hasAttribute(FIRST_ATTR)) hr.remove();
    });
  }
}
