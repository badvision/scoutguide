/**
 * Fetches the footer fragment. Metadata-independent dual fetch:
 * /content first (local preview), then the site root (DA / EDS).
 * @returns {Promise<{html: string, base: string}|null>}
 */
async function fetchFooter() {
  let resp = await fetch('/content/footer.plain.html');
  if (!resp.ok) resp = await fetch('/footer.plain.html');
  if (!resp.ok) return null;
  return { html: await resp.text(), base: resp.url };
}

/**
 * Makes image references absolute relative to the fragment URL (so relative
 * `images/…` paths work at every page depth) and opens off-site links in a new tab.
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
 * Returns the paragraph's only link when the paragraph holds nothing else.
 * @param {Element} p paragraph
 * @returns {HTMLAnchorElement|null}
 */
function soleLink(p) {
  const links = p.querySelectorAll('a');
  if (links.length !== 1) return null;
  return p.textContent.trim() === links[0].textContent.trim() ? links[0] : null;
}

/**
 * Classifies a fragment section by its content.
 * - social: a list whose every link wraps an image
 * - links: any other list of links
 * - signup: text plus a paragraph holding a single link (becomes a form)
 * - bottom: anything else (copyright / legal copy)
 * @param {Element} section top-level fragment section
 * @returns {'social'|'links'|'signup'|'bottom'}
 */
function classifySection(section) {
  const list = section.querySelector('ul');
  if (list) {
    const links = [...list.querySelectorAll('a')];
    if (links.length && links.every((a) => a.querySelector('img'))) return 'social';
    return 'links';
  }
  const paragraphs = [...section.querySelectorAll('p')];
  if (paragraphs.length > 1 && soleLink(paragraphs[paragraphs.length - 1])) return 'signup';
  return 'bottom';
}

/**
 * Builds an email signup form from a section: the text paragraph becomes the
 * field label, the link becomes the submit button and its URL the form action.
 * @param {Element} section signup section
 * @param {number} index section index (for a unique field id)
 * @returns {Element}
 */
function buildSignup(section, index) {
  const paragraphs = [...section.querySelectorAll('p')];
  const link = soleLink(paragraphs.pop());
  const wrapper = document.createElement('div');
  wrapper.className = 'footer-signup';

  const fieldId = `footer-signup-email-${index}`;
  const label = document.createElement('label');
  label.className = 'footer-signup-label';
  label.htmlFor = fieldId;
  label.textContent = paragraphs.map((p) => p.textContent.trim()).join(' ');

  const form = document.createElement('form');
  form.className = 'footer-signup-form';
  form.method = 'get';
  form.action = link.href;

  const input = document.createElement('input');
  input.type = 'email';
  input.name = 'email';
  input.id = fieldId;
  input.required = true;
  input.autocomplete = 'email';

  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'footer-signup-submit';
  submit.textContent = link.textContent.trim();

  form.append(input, submit);
  wrapper.append(label, form);
  return wrapper;
}

/**
 * Moves a section's content into a container with the given class.
 * @param {Element} section list section
 * @param {string} className container class
 * @returns {Element}
 */
function buildList(section, className) {
  const wrapper = document.createElement('div');
  wrapper.className = className;
  wrapper.append(...section.childNodes);
  return wrapper;
}

/**
 * Turns each linked image into a single-colour icon: the image becomes a CSS
 * mask on a span, so the icon takes `currentColor` (and its hover colour) like
 * an icon font. Width follows the image's intrinsic aspect ratio.
 * @param {Element} container element holding the image links
 */
function buildMaskIcons(container) {
  container.querySelectorAll('a img').forEach((img) => {
    const icon = document.createElement('span');
    icon.className = 'footer-icon';
    icon.setAttribute('role', 'img');
    icon.setAttribute('aria-label', img.alt);
    icon.style.setProperty('--footer-icon-url', `url("${img.src}")`);
    const probe = new Image();
    probe.addEventListener('load', () => {
      if (probe.naturalWidth && probe.naturalHeight) {
        icon.style.aspectRatio = `${probe.naturalWidth} / ${probe.naturalHeight}`;
      }
    });
    probe.src = img.src;
    img.replaceWith(icon);
  });
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const data = await fetchFooter();
  if (!data) return;

  const fragment = document.createElement('div');
  fragment.innerHTML = data.html;
  resolveFragmentUrls(fragment, data.base);

  const main = document.createElement('div');
  main.className = 'footer-main';
  const lead = document.createElement('div');
  lead.className = 'footer-lead';
  const nav = document.createElement('div');
  nav.className = 'footer-nav';
  const bottom = document.createElement('div');
  bottom.className = 'footer-bottom';

  [...fragment.children].forEach((section, index) => {
    const kind = classifySection(section);
    if (kind === 'signup') {
      lead.append(buildSignup(section, index));
    } else if (kind === 'links') {
      nav.append(buildList(section, 'footer-links'));
    } else if (kind === 'social') {
      const social = buildList(section, 'footer-social');
      buildMaskIcons(social);
      nav.append(social);
    } else {
      bottom.append(...section.childNodes);
    }
  });

  const inner = document.createElement('div');
  inner.className = 'footer-main-inner';
  if (lead.children.length) inner.append(lead);
  if (nav.children.length) inner.append(nav);
  main.append(inner);

  block.textContent = '';
  block.append(main);
  if (bottom.children.length) block.append(bottom);
}
