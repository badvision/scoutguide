/* eslint-disable */
/* global WebImporter */
/* Parser: category-nav (The Scout Guide) */

/**
 * Source: a horizontal row of links, e.g. The Events Calendar pagination nav
 * (nav.tribe-events-c-nav > ul > li > a | button) on event-series pages.
 * Output: one cell holding a list of links (block contract: "a list of links").
 * Disabled buttons (e.g. "Next Events" with nothing after) carry no destination and are dropped.
 */
function textOf(el) {
  return (el?.textContent || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
}

export default function parse(element, { document }) {
  element.querySelectorAll('svg, script, style, noscript, .fl-new-tab-notice').forEach((n) => n.remove());
  const seen = new Set();
  const ul = document.createElement('ul');
  element.querySelectorAll('a[href]').forEach((link) => {
    const raw = (link.getAttribute('href') || '').trim();
    if (!raw || raw === '#' || /^javascript:/i.test(raw)) return;
    const label = textOf(link) || (link.getAttribute('aria-label') || link.getAttribute('title') || '').trim();
    if (!label) return;
    const href = raw.startsWith('#') ? raw : (link.href || raw);
    if (seen.has(href)) return;
    seen.add(href);
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    const li = document.createElement('li');
    li.append(a);
    ul.append(li);
  });
  if (!ul.children.length) { element.remove(); return; }
  const heading = element.querySelector('h1, h2, h3, h4, h5, h6');
  const content = [];
  if (heading && textOf(heading) && !heading.closest('a')) {
    const h = document.createElement(heading.tagName.toLowerCase());
    h.textContent = textOf(heading);
    content.push(h);
  }
  content.push(ul);
  const block = WebImporter.Blocks.createBlock(document, { name: 'category-nav', cells: [[content]] });
  element.replaceWith(block);
}
