import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Hero Banner
 * Rows: background image (picture-only cell) and content (eyebrow,
 * heading, subline, CTA). Image and content may share a row or sit in
 * separate rows. The image becomes a full-bleed background.
 * Options: `dark` (dark scrim, light centered text),
 * `boxed-text-right` (content in a translucent box on the right).
 * @param {Element} block
 */
export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const media = document.createElement('div');
  media.className = 'hero-banner-media';
  const content = document.createElement('div');
  content.className = 'hero-banner-content';

  cells.forEach((cell) => {
    const pic = cell.querySelector('picture');
    if (pic && !cell.textContent.trim()) {
      if (!media.querySelector('picture')) media.append(pic);
    } else {
      content.append(...cell.childNodes);
    }
  });

  // a short paragraph directly before the heading is the eyebrow
  const heading = content.querySelector('h1, h2, h3, h4, h5, h6');
  const prev = heading?.previousElementSibling;
  if (prev && prev.tagName === 'P' && !prev.querySelector('a, picture') && prev.textContent.trim().length < 60) {
    prev.classList.add('hero-banner-eyebrow');
  }

  // short all-caps paragraphs ("PRINT BUILDS TRUST:") are spaced labels
  content.querySelectorAll('p:not(.hero-banner-eyebrow)').forEach((p) => {
    const text = p.textContent.trim();
    if (text && text.length < 60 && !/[a-z]/.test(text) && /[A-Z]/.test(text) && !p.querySelector('a, picture')) {
      p.classList.add('hero-banner-label');
    }
  });

  // a long text banner without an option reads as a text column over the photo
  const isOption = ['dark', 'boxed-text-right'].some((c) => block.classList.contains(c));
  if (!isOption && content.textContent.trim().length > 300) block.classList.add('long-text');

  media.querySelectorAll('picture > img').forEach((img) => {
    img.loading = 'eager';
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, true, [
      { media: '(min-width: 900px)', width: '2000' },
      { width: '900' },
    ]));
  });

  const inner = document.createElement('div');
  inner.className = 'hero-banner-inner';
  inner.append(content);
  block.replaceChildren();
  if (media.children.length) block.append(media);
  else block.classList.add('no-image');
  block.append(inner);
}
