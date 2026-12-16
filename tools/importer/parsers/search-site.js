/* eslint-disable */
/* global WebImporter */
/* Parser: search-site (The Scout Guide, UABB search module -> EDS query-index search block).
 * Library convention: 1 column, 2 rows — block name, then the query-index URL to search.
 * The cell also carries the source placeholder text, which blocks/search-site reads. */

export default function parse(element, { document }) {
  const input = element.querySelector('input[type="search"], input[name="s"], input[type="text"]');
  const placeholder = (input && (input.getAttribute('placeholder') || input.getAttribute('aria-label')))
    || 'Search';
  const cell = document.createElement('div');
  const p = document.createElement('p');
  p.textContent = placeholder.trim();
  const a = document.createElement('a');
  a.href = '/query-index.json';
  a.textContent = '/query-index.json';
  const pa = document.createElement('p');
  pa.append(a);
  cell.append(p, pa);
  const block = WebImporter.Blocks.createBlock(document, { name: 'search-site', cells: [[cell]] });
  element.replaceWith(block);
}
