/**
 * Pagination
 * Authored list (or row of cells) of page links: numbers, an ellipsis and
 * Previous/Next links. An item without a link, or a link to the current
 * page, is the current page. Rendered as an accessible nav list.
 * @param {Element} block
 */
export default function decorate(block) {
  let sources = [...block.querySelectorAll('li')];
  if (!sources.length) {
    sources = [...block.querySelectorAll(':scope > div > div')].flatMap((cell) => {
      const ps = [...cell.querySelectorAll(':scope > p')];
      if (ps.length) return ps;
      const links = [...cell.querySelectorAll('a')];
      return links.length > 1 ? links : [cell];
    });
  }

  const here = window.location.pathname.replace(/\/$/, '') + window.location.search;
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Pagination');
  const ul = document.createElement('ul');
  ul.className = 'pagination-list';

  sources.forEach((src) => {
    const text = src.textContent.trim();
    if (!text) return;
    const li = document.createElement('li');
    li.className = 'pagination-item';
    const link = src.tagName === 'A' ? src : src.querySelector('a[href]');
    if (link) {
      link.classList.remove('button', 'primary', 'secondary');
      const url = new URL(link.href, window.location.href);
      const target = url.pathname.replace(/\/$/, '') + url.search;
      if (/next/i.test(text)) {
        li.classList.add('pagination-next');
        link.rel = 'next';
      } else if (/prev/i.test(text)) {
        li.classList.add('pagination-prev');
        link.rel = 'prev';
      } else if (target === here) {
        li.classList.add('pagination-current');
        link.setAttribute('aria-current', 'page');
      }
      li.append(link);
    } else if (/^(\.{3}|…)$/.test(text)) {
      li.classList.add('pagination-ellipsis');
      li.setAttribute('aria-hidden', 'true');
      li.textContent = '…';
    } else {
      li.classList.add('pagination-current');
      const span = document.createElement('span');
      span.setAttribute('aria-current', 'page');
      span.textContent = text;
      li.append(span);
    }
    ul.append(li);
  });

  nav.append(ul);
  block.replaceChildren(nav);
}
