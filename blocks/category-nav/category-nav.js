/**
 * Category Nav
 * Collects every authored link (a list, or one link per row/cell) into a
 * horizontal navigation list and marks the link for the current page.
 * @param {Element} block
 */
export default function decorate(block) {
  const links = [...block.querySelectorAll('a[href]')];
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', block.querySelector('h1, h2, h3, h4, h5, h6')?.textContent.trim() || 'Categories');
  const ul = document.createElement('ul');
  const here = window.location.pathname.replace(/\/$/, '');

  links.forEach((link) => {
    const li = document.createElement('li');
    li.className = 'category-nav-item';
    link.classList.remove('button', 'primary', 'secondary');
    link.closest('.button-container')?.classList.remove('button-container');
    const path = new URL(link.href, window.location.href).pathname.replace(/\/$/, '');
    if (path && path === here) {
      link.setAttribute('aria-current', 'page');
      li.classList.add('active');
    }
    li.append(link);
    ul.append(li);
  });

  nav.append(ul);
  block.replaceChildren(nav);
}
