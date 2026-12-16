import { getMetadata } from '../../scripts/aem.js';

// desktop breakpoint (mobile-first: everything below is the mobile layout)
const isDesktop = window.matchMedia('(width >= 900px)');

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Fetches the nav fragment. Metadata-independent dual fetch:
 * /content first (local preview), then the site root (DA / EDS).
 * @returns {Promise<{html: string, base: string}|null>}
 */
async function fetchNav() {
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) resp = await fetch('/nav.plain.html');
  if (!resp.ok) return null;
  return { html: await resp.text(), base: resp.url };
}

/**
 * Builds an inline SVG from a list of rect definitions.
 * @param {string} viewBox the viewBox attribute
 * @param {Array<Object>} rects rect attribute maps
 * @returns {SVGElement}
 */
function buildRectIcon(viewBox, rects) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  rects.forEach((attrs) => {
    const rect = document.createElementNS(SVG_NS, 'rect');
    Object.entries(attrs).forEach(([k, v]) => rect.setAttribute(k, v));
    svg.append(rect);
  });
  return svg;
}

/**
 * Builds a long thin right arrow (submit icon) as inline SVG.
 * @returns {SVGElement}
 */
function buildArrowIcon() {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', 'M0 12h22.5M17.5 7l5 5-5 5');
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '0.9');
  svg.append(path);
  return svg;
}

/**
 * Normalises a pathname for current-page comparison.
 * @param {string} pathname
 * @returns {string}
 */
function normalizePath(pathname) {
  return pathname.replace(/^\/content(?=\/)/, '').replace(/\.html$/, '').replace(/\/$/, '') || '/';
}

/**
 * Makes image and link references inside the fragment absolute relative to the
 * fragment URL, so relative `images/…` paths work on every page depth.
 * @param {Element} root fragment root
 * @param {string} base fragment URL
 */
function resolveFragmentUrls(root, base) {
  root.querySelectorAll('img[src]').forEach((img) => {
    img.src = new URL(img.getAttribute('src'), base).href;
  });
  root.querySelectorAll('a[href]').forEach((a) => {
    const url = new URL(a.getAttribute('href'), window.location.href);
    if (url.origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
}

/**
 * Sets open/closed state on a toggle control and its panel.
 * @param {Element} panel the panel
 * @param {Element[]} controls the buttons controlling it
 * @param {boolean} open desired state
 */
function setOpen(panel, controls, open) {
  panel.classList.toggle('is-open', open);
  panel.setAttribute('aria-hidden', open ? 'false' : 'true');
  if (open) panel.removeAttribute('inert');
  else panel.setAttribute('inert', '');
  controls.forEach((c) => c.setAttribute('aria-expanded', open ? 'true' : 'false'));
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navData = await fetchNav();
  if (!navData) return;

  const fragment = document.createElement('div');
  fragment.innerHTML = navData.html;
  resolveFragmentUrls(fragment, navData.base);
  const [brandSrc, sectionsSrc, toolsSrc] = [...fragment.children];

  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Main');

  // brand (logo)
  const brand = document.createElement('div');
  brand.className = 'nav-brand';
  if (brandSrc) {
    const brandLink = brandSrc.querySelector('a');
    if (brandLink) brand.append(brandLink);
    else brand.append(...brandSrc.childNodes);
  }

  // tools: search toggle + dropdown form, built from the fragment's search link
  const tools = document.createElement('div');
  tools.className = 'nav-tools';
  const searchLink = toolsSrc?.querySelector('a');
  const placeholder = [...(toolsSrc?.querySelectorAll('p') || [])]
    .map((p) => p.textContent.trim()).find((t) => t) || '';
  const searchIcon = searchLink?.querySelector('img');
  const searchAction = searchLink ? searchLink.href : '/search';
  const searchLabel = searchIcon?.alt || placeholder;

  const search = document.createElement('div');
  search.className = 'nav-search';
  search.id = 'nav-search';
  const form = document.createElement('form');
  form.setAttribute('role', 'search');
  form.method = 'get';
  form.action = searchAction;
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.placeholder = placeholder;
  input.setAttribute('aria-label', placeholder || searchLabel);
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'nav-search-submit';
  submit.setAttribute('aria-label', searchLabel);
  submit.append(buildArrowIcon());
  form.append(input, submit);
  search.append(form);

  const searchToggles = [];
  const makeSearchToggle = (className) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = className;
    btn.setAttribute('aria-controls', 'nav-search');
    btn.setAttribute('aria-label', searchLabel);
    if (searchIcon) btn.append(searchIcon.cloneNode(true));
    searchToggles.push(btn);
    return btn;
  };
  tools.append(makeSearchToggle('nav-search-toggle'));

  // off-canvas drawer with the section links
  const drawer = document.createElement('div');
  drawer.className = 'nav-drawer';
  drawer.id = 'nav-drawer';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'nav-drawer-close';
  close.setAttribute('aria-label', 'Close navigation');
  close.textContent = '×';
  const drawerPanel = document.createElement('div');
  drawerPanel.className = 'nav-drawer-panel';
  const list = sectionsSrc?.querySelector('ul') || document.createElement('ul');
  const here = normalizePath(window.location.pathname);
  list.querySelectorAll(':scope > li > a').forEach((a) => {
    const url = new URL(a.href);
    if (url.origin === window.location.origin && normalizePath(url.pathname) === here) {
      a.setAttribute('aria-current', 'page');
    }
  });
  const searchItem = document.createElement('li');
  searchItem.className = 'nav-drawer-search';
  searchItem.append(makeSearchToggle('nav-search-toggle nav-search-toggle-small'));
  list.append(searchItem);
  drawerPanel.append(list);
  drawer.append(close, drawerPanel);

  // hamburger
  const hamburger = document.createElement('div');
  hamburger.className = 'nav-hamburger';
  const hamburgerBtn = document.createElement('button');
  hamburgerBtn.type = 'button';
  hamburgerBtn.setAttribute('aria-controls', 'nav-drawer');
  hamburgerBtn.setAttribute('aria-label', 'Open navigation');
  hamburgerBtn.append(buildRectIcon('0 0 50 50', [
    { width: 50, height: 5, y: 0 },
    { width: 50, height: 5, y: 20 },
    { width: 50, height: 5, y: 40 },
  ]));
  hamburger.append(hamburgerBtn);

  nav.append(hamburger, brand, tools, search, drawer);

  const drawerControls = [hamburgerBtn, close];
  const toggleDrawer = (open) => {
    setOpen(drawer, drawerControls, open);
    nav.classList.toggle('drawer-open', open);
    if (open) close.focus({ preventScroll: true });
  };
  const toggleSearch = (open) => {
    setOpen(search, searchToggles, open);
    nav.classList.toggle('search-open', open);
    if (open) input.focus({ preventScroll: true });
  };
  setOpen(drawer, drawerControls, false);
  setOpen(search, searchToggles, false);

  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDrawer(!drawer.classList.contains('is-open'));
  });
  close.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDrawer(false);
    hamburgerBtn.focus({ preventScroll: true });
  });
  searchToggles.forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    // on mobile the drawer covers the search panel: close it first
    if (!isDesktop.matches && drawer.contains(btn)) toggleDrawer(false);
    toggleSearch(!search.classList.contains('is-open'));
  }));

  // click outside closes the drawer and the search panel
  document.addEventListener('click', (e) => {
    if (drawer.classList.contains('is-open') && !drawer.contains(e.target)) toggleDrawer(false);
    if (search.classList.contains('is-open') && !search.contains(e.target)) toggleSearch(false);
  });
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Escape') return;
    if (search.classList.contains('is-open')) toggleSearch(false);
    if (drawer.classList.contains('is-open')) {
      toggleDrawer(false);
      hamburgerBtn.focus({ preventScroll: true });
    }
  });

  // reset open panels when crossing the desktop breakpoint
  isDesktop.addEventListener('change', () => {
    toggleDrawer(false);
    toggleSearch(false);
  });

  const navWrapper = document.createElement('div');
  navWrapper.className = 'nav-wrapper';
  navWrapper.append(nav);
  block.append(navWrapper);

  // transparent-over-hero variant (source homepage); solid once scrolled
  const transparent = getMetadata('header-style') === 'transparent'
    || document.body.classList.contains('homepage');
  if (transparent) block.closest('header')?.classList.add('header-transparent');

  // sticky bar once the page scrolls
  const onScroll = () => navWrapper.classList.toggle('is-sticky', window.scrollY > 0);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
