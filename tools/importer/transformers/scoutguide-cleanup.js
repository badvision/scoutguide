/* eslint-disable */
/* global WebImporter */

/**
 * The Scout Guide (thescoutguide.com) cleanup transformer.
 *
 * Source theme: Beaver Builder (bb-theme / bb-theme-child) + Beaver Themer + UABB.
 * Generic across templates: static pages, posts, events, directory listings and
 * market pages all render a Themer header (.fl-builder-content[data-type="header"]),
 * a Themer footer (data-type="footer") and a primary layout inside #fl-main-content.
 *
 * beforeTransform: ONLY removals of
 *   1. the per-page cleanup recorded at scoping (template.pageCleanup, keyed by URL),
 *      replayed selector-by-selector, skipping selectors matching zero or several nodes;
 *   2. catalog cleanup rules (late consent/popup overlays), applied only outside main
 *      content and only for pages that have no per-page cleanup entry;
 *   3. mobile-only photo modules duplicating desktop-only artwork.
 * afterTransform: removes site chrome, tracking markup and wp-login links.
 */

// Main authorable content containers (Beaver Builder / Themer).
const MAIN_SELECTOR = '.fl-builder-content-primary, #fl-main-content';

// catalog-template.json cleanup.rules[] (site-wide; override with template.cleanupRules).
const DEFAULT_CLEANUP_RULES = [
  'body [class*="overlay"]:not(nav *)',
  'body [class*="popup"]:not(nav *)',
  'body [class*="modal"]:not(nav *)',
];

function normalizeUrl(u) {
  if (!u || typeof u !== 'string') return '';
  try {
    const url = new URL(u, 'https://thescoutguide.com');
    let path = url.pathname.replace(/\/index\.html?$/, '/').replace(/\.html?$/, '');
    if (!path.endsWith('/')) path += '/';
    return `${url.hostname.replace(/^www\./, '').toLowerCase()}${path.toLowerCase()}`;
  } catch (e) {
    return u.trim().toLowerCase();
  }
}

function getPageUrl(document, payload) {
  const params = (payload && payload.params) || {};
  const candidates = [
    params.originalURL,
    payload && payload.url,
  ];
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) candidates.push(canonical.getAttribute('href'));
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) candidates.push(ogUrl.getAttribute('content'));
  try {
    if (document.location && /^https?:/.test(document.location.href)) {
      candidates.push(document.location.href);
    }
  } catch (e) { /* no location */ }
  return candidates.filter((c) => typeof c === 'string' && c.trim());
}

/**
 * Returns the cleanup selector list for this page, or null when the page has no entry.
 * Accepts pageCleanup as { url: [selectors] } or [{ url, selectors|cleanup }];
 * selector items may be strings or { selector }.
 */
function findPageCleanup(template, urls) {
  const pc = template && template.pageCleanup;
  if (!pc) return null;
  const entries = Array.isArray(pc)
    ? pc.map((e) => [e.url || e.page, e.selectors || e.cleanup || e.remove || []])
    : Object.entries(pc);
  const wanted = urls.map(normalizeUrl).filter(Boolean);
  // Exact URL first, then path-only match (host may differ in local/proxied runs).
  for (const w of wanted) {
    const hit = entries.find(([u]) => normalizeUrl(u) === w);
    if (hit) return hit[1] || [];
  }
  const pathOf = (n) => n.slice(n.indexOf('/'));
  for (const w of wanted) {
    const hit = entries.find(([u]) => pathOf(normalizeUrl(u)) === pathOf(w));
    if (hit) return hit[1] || [];
  }
  return null;
}

function safeQueryAll(root, selector) {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (e) {
    // Some selector engines do not support complex :not(); emulate ":not(nav *)".
    const m = selector.match(/^(.*):not\(\s*([a-z0-9_-]+)\s+\*\s*\)\s*$/i);
    if (m) {
      try {
        return Array.from(root.querySelectorAll(m[1])).filter((el) => !el.closest(m[2]));
      } catch (e2) { return []; }
    }
    return [];
  }
}

function isInOrAroundMain(el, document) {
  if (!el || el === document.body || el === document.documentElement) return true;
  if (el.closest(MAIN_SELECTOR)) return true;
  return Array.from(document.querySelectorAll(MAIN_SELECTOR)).some((m) => el.contains(m));
}

function isOutsideMain(el) {
  return !el.closest(MAIN_SELECTOR);
}

function removeAll(root, selector, filter) {
  safeQueryAll(root, selector).forEach((el) => {
    if (el.isConnected && (!filter || filter(el))) el.remove();
  });
}

export default function transform(hookName, element, payload) {
  const document = (payload && payload.document) || element.ownerDocument;
  const template = (payload && payload.template) || {};

  if (hookName === 'beforeTransform') {
    // Some WordPress post bodies carry corrupted image URLs (CSS pasted after the file name,
    // e.g. "photo.jpg%;%0A ..."), which make the importer's URL decoding throw "URI malformed".
    // Cut such URLs at the first invalid percent escape.
    element.querySelectorAll('[src], [href], [srcset], [data-src]').forEach((el) => {
      ['src', 'href', 'srcset', 'data-src'].forEach((attr) => {
        const v = el.getAttribute(attr);
        if (!v || !v.includes('%')) return;
        try { decodeURIComponent(v); } catch (e) {
          const bad = v.search(/%(?![0-9a-fA-F]{2})/);
          const fixed = bad > 0 ? v.slice(0, bad) : v.replace(/%/g, '%25');
          el.setAttribute(attr, fixed);
        }
      });
    });
    const urls = getPageUrl(document, payload);
    const pageSelectors = findPageCleanup(template, urls);

    if (pageSelectors) {
      // Block targets this page's catalog recorded (pageInstances): a cleanup removal that would
      // take one of them with it (e.g. an off-canvas "overlay" holding the page's form) is skipped.
      const wantedKeys = urls.map(normalizeUrl).filter(Boolean);
      const keyPath = (n) => n.slice(n.indexOf('/'));
      const blockTargets = [];
      (template.blocks || []).forEach((b) => {
        Object.entries(b.pageInstances || {}).forEach(([u, sels]) => {
          const n = normalizeUrl(u);
          if (!wantedKeys.some((w) => w === n || keyPath(w) === keyPath(n))) return;
          (sels || []).forEach((s) => safeQueryAll(document, s).forEach((t) => blockTargets.push(t)));
        });
      });
      // 1. Replay recorded per-page cleanup, in order, unique matches only.
      pageSelectors.forEach((item) => {
        const selector = typeof item === 'string' ? item : (item && item.selector);
        if (!selector) return;
        const matches = safeQueryAll(document, selector);
        if (matches.length !== 1) return;
        const el = matches[0];
        if (el === document.body || el === document.documentElement) return;
        if (blockTargets.some((t) => el === t || el.contains(t))) return;
        // Positional catalog selectors (body > div:nth-child(n)) can drift onto the wrapper of the
        // page content: never remove an ancestor of the main content area.
        if (el.matches(MAIN_SELECTOR) || el.querySelector(MAIN_SELECTOR)) return;
        el.remove();
      });
    } else {
      // 2. Catalog rules for pages not covered by per-page cleanup, outside main only.
      const rules = (Array.isArray(template.cleanupRules) && template.cleanupRules.length
        ? template.cleanupRules
        : DEFAULT_CLEANUP_RULES)
        .map((r) => (typeof r === 'string' ? r : r && r.rule))
        .filter(Boolean);
      rules.forEach((rule) => {
        safeQueryAll(document, rule).forEach((el) => {
          if (el.isConnected && !isInOrAroundMain(el, document)) el.remove();
        });
      });
    }

    // 3. Mobile-only photo modules re-cut the artwork of a desktop-only row (market heroes):
    //    EDS serves one markup, so the desktop artwork is kept and the mobile duplicates dropped.
    if (document.querySelector('.fl-visible-desktop')) {
      removeAll(document, '.fl-module-photo.fl-visible-mobile:not(.fl-visible-desktop):not(.fl-visible-large)', (el) => !(el.textContent || '').trim());
    }
  }

  if (hookName === 'afterTransform') {
    const root = document;

    // Parsed blocks (tables) that live outside the main content — e.g. a form in an off-canvas
    // panel opened by a button — are page content: move them into main before chrome removal.
    const mainEl = root.querySelector(MAIN_SELECTOR);
    if (mainEl) {
      safeQueryAll(root, 'table').forEach((t) => {
        if (!t.closest(MAIN_SELECTOR) && !t.closest('header, footer') && !t.parentElement.closest('table')) {
          mainEl.append(t);
        }
      });
    }

    // Global Themer header / footer (ids 42 / 93 on this site; data-type generic).
    removeAll(root, [
      'header.fl-builder-content-42',
      'footer.fl-builder-content-93',
      '.fl-builder-content[data-type="header"]',
      '.fl-builder-content[data-type="footer"]',
      'header[itemtype*="WPHeader"]',
      'footer[itemtype*="WPFooter"]',
    ].join(', '), isOutsideMain);

    // Other Themer parts / global rows outside the page's main content.
    removeAll(root, '.fl-builder-content:not(.fl-builder-content-primary)', (el) => (
      !el.closest('#fl-main-content') && !el.querySelector(MAIN_SELECTOR)
      || ['header', 'footer', 'part'].includes(el.getAttribute('data-type')) && isOutsideMain(el)
    ));
    removeAll(root, '.fl-row', (el) => !el.closest(MAIN_SELECTOR) && !el.querySelector(MAIN_SELECTOR));

    // Osano consent manager markup.
    removeAll(root, '.osano-cm-window, .osano-cm-dialog, .osano-cm-widget, [class^="osano-"], [class*=" osano-"]');

    // Skip links and a11y live regions.
    removeAll(root, 'a.fl-screen-reader-text, a.skip-link, a[href="#fl-main-content"], .screen-reader-shortcut');
    removeAll(root, '#a11y-speak-intro-text, .a11y-speak-region, .uabb-js-breakpoint');
    // Beaver Builder's visually hidden "(opens in new tab)" suffix inside link text.
    removeAll(root, '.fl-new-tab-notice');

    // Beaver Builder / UABB button modules left in default content (block parsers handle their
    // own): authored emphasis makes EDS decorate the link as a (secondary, outlined) button.
    // Long labels are button modules the site styles as plain text links (e.g. "Visit Our Online
    // Store to Shop Your Favorite City Guides"): left as links.
    safeQueryAll(root, 'a.fl-button, a.uabb-button').forEach((a) => {
      const label = (a.textContent || '').replace(/\s+/g, ' ').trim();
      if (a.closest('table, em, strong') || !label || label.length > 40) return;
      const em = document.createElement('em');
      a.replaceWith(em);
      em.append(a);
    });

    // UABB off-canvas menu / search overlays left outside main.
    removeAll(root, '.uabb-off-canvas-menu, .uabb-offcanvas-overlay, .uabb-search-overlay', isOutsideMain);

    // Scripts, styles, noscript, link tags.
    removeAll(root, 'script, style, noscript, link');

    // Tracking-only / hidden iframes (keep real embeds).
    removeAll(root, 'iframe', (el) => {
      const src = (el.getAttribute('src') || '').trim();
      const name = el.getAttribute('name') || '';
      const style = (el.getAttribute('style') || '').replace(/\s+/g, '').toLowerCase();
      const w = el.getAttribute('width');
      const h = el.getAttribute('height');
      return !src
        || src === 'about:blank'
        || /googletagmanager|doubleclick|facebook\.com\/tr|analytics|osano|recaptcha/i.test(src)
        || /^__(usp|tcf|gpp)/i.test(name)
        || /^gform_ajax_frame/i.test(name)
        || style.includes('display:none')
        || style.includes('visibility:hidden')
        || (w === '1' && h === '1')
        || (w === '0' && h === '0');
    });

    // Same-site links become site-relative paths matching the imported page paths (no trailing
    // slash); /location/<slug>/ archives are redirected to the market page /<slug>.
    safeQueryAll(root, 'a[href]').forEach((a) => {
      const href = a.getAttribute('href') || '';
      const m = href.match(/^https?:\/\/(?:www\.)?thescoutguide\.com(\/[^?#]*)?([?#].*)?$/i);
      if (!m) return;
      let path = m[1] || '/';
      if (/^\/(wp-admin|wp-login\.php|wp-content|wp-json)/i.test(path)) return;
      path = path.replace(/^\/location\/([^/]+)\/?$/i, '/$1');
      if (path.length > 1) path = path.replace(/\/+$/, '');
      a.setAttribute('href', `${path}${m[2] || ''}`);
    });

    // The Events Calendar loading spinner (kept by its <img> in captured markup).
    safeQueryAll(root, 'img[src*="tribe-loading"]').forEach((img) => {
      const p = img.closest('p, picture') || img;
      p.remove();
    });

    // WordPress default widget sidebar (Archives / Categories / Meta with a Log in link) that the
    // theme shows on post types without a Themer layout: site chrome, not page content.
    safeQueryAll(root, '.fl-sidebar').forEach((sb) => {
      if (sb.querySelector('.widget_archive, .widget_categories, .widget_meta, .widget_recent_entries')) sb.remove();
    });

    // Author archives (/author/<name>/) are not in the sitemap and are not migrated: keep the name as text.
    safeQueryAll(root, 'a[href^="/author/"], a[href*="thescoutguide.com/author/"]').forEach((a) => {
      a.replaceWith(...a.childNodes);
    });

    // Archive pagination (?paged=N / /page/N/) — those archive pages are not migrated.
    removeAll(root, '.uabb-blogs-pagination, .fl-builder-pagination, nav.navigation.pagination');
    safeQueryAll(root, 'a[href*="paged="], a[href*="/page/"]').forEach((a) => {
      if (/[?&]paged=\d+|\/page\/\d+\/?$/.test(a.getAttribute('href') || '')) {
        const li = a.closest('li');
        (li || a).remove();
      }
    });

    // Stray reCAPTCHA notices left behind by Gravity Forms.
    safeQueryAll(root, 'a, p').forEach((el) => {
      if (/recaptcha challenge expires/i.test(el.textContent || '')) el.remove();
    });

    // wp-login links (user requirement): remove the link; drop an emptied list item.
    safeQueryAll(root, 'a[href*="wp-login.php"], a[href*="/wp-admin/"]').forEach((a) => {
      const li = a.parentElement && a.parentElement.tagName === 'LI' ? a.parentElement : null;
      a.remove();
      if (li && !li.textContent.trim() && !li.querySelector('img, picture, a')) li.remove();
    });

    // Tracking / inline event attributes.
    safeQueryAll(root, 'body *').forEach((el) => {
      Array.from(el.attributes).forEach((attr) => {
        const n = attr.name.toLowerCase();
        if (n.startsWith('on') || n.startsWith('data-gtm') || n.startsWith('data-ga')
          || n === 'data-track' || n.startsWith('data-analytics')) {
          el.removeAttribute(attr.name);
        }
      });
    });
  }
}
