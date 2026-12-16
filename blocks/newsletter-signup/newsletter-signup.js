import { createOptimizedPicture } from '../../scripts/aem.js';

const HUBSPOT_SUBMIT = /api\.hsforms\.com\/submissions\/v3\/integration\/submit\//i;

/**
 * Posts the email to a HubSpot Forms submission endpoint (plain fetch, no
 * HubSpot script). Returns true on success.
 * @param {string} endpoint
 * @param {string} email
 */
async function submitHubspot(endpoint, email) {
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: [{ name: 'email', value: email }],
      context: { pageUri: window.location.href, pageName: document.title },
    }),
  });
  return resp.ok;
}

/**
 * Newsletter Signup
 * Row: [image] | content (heading, text, link).
 * The content link is the subscribe target: its text is the button label and
 * its href is either a HubSpot submission endpoint (posted with fetch) or a
 * hosted signup page (opened with the email as `?email=`). An optional
 * paragraph in italics sets the input placeholder. No third-party scripts.
 * @param {Element} block
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const media = cells.find((c) => c.querySelector('picture') && !c.textContent.trim());
  const content = cells.find((c) => c !== media) || document.createElement('div');
  media?.classList.add('newsletter-signup-media');
  content.classList.add('newsletter-signup-content');

  const link = content.querySelector('a[href]');
  const placeholderEl = content.querySelector('p > em:only-child');
  const placeholder = placeholderEl?.textContent.trim() || 'Enter your email address';
  placeholderEl?.parentElement.remove();

  const form = document.createElement('form');
  form.className = 'newsletter-signup-form';
  const label = document.createElement('label');
  label.className = 'newsletter-signup-label';
  label.textContent = 'Email address';
  const input = document.createElement('input');
  input.type = 'email';
  input.name = 'email';
  input.required = true;
  input.autocomplete = 'email';
  input.placeholder = placeholder;
  input.id = `newsletter-signup-email-${Math.random().toString(36).slice(2, 8)}`;
  label.htmlFor = input.id;
  // submit input (not <button>) mirrors the source form control
  const button = document.createElement('input');
  button.type = 'submit';
  button.className = 'button';
  button.value = link?.textContent.trim() || 'Subscribe';
  const status = document.createElement('p');
  status.className = 'newsletter-signup-status';
  status.setAttribute('aria-live', 'polite');
  form.append(label, input, button, status);

  const target = link?.href;
  if (link) {
    const container = link.closest('p');
    if (container && container.textContent.trim() === link.textContent.trim()) container.remove();
    else link.remove();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!input.checkValidity()) {
      input.reportValidity();
      return;
    }
    if (!target) return;
    if (HUBSPOT_SUBMIT.test(target)) {
      button.disabled = true;
      try {
        const ok = await submitHubspot(target, input.value);
        status.textContent = ok ? 'Thank you for subscribing.' : 'Something went wrong. Please try again.';
        if (ok) form.reset();
      } catch (err) {
        status.textContent = 'Something went wrong. Please try again.';
      } finally {
        button.disabled = false;
      }
      return;
    }
    const url = new URL(target);
    url.searchParams.set('email', input.value);
    window.open(url.href, '_blank', 'noopener');
  });

  content.append(form);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  const wrapper = document.createElement('div');
  wrapper.className = 'newsletter-signup-inner';
  if (media) wrapper.append(media);
  wrapper.append(content);
  block.replaceChildren(wrapper);
}
