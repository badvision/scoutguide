import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Accordion FAQ
 * Rows with two cells (question | answer) become disclosure items.
 * Rows with one cell are intro content (before the first item) or
 * footer content such as a CTA (after the items).
 * Option `intro-image-left` lays the intro beside the item list.
 * @param {Element} block
 */
export default function decorate(block) {
  const intro = document.createElement('div');
  intro.className = 'accordion-faq-intro';
  const items = document.createElement('div');
  items.className = 'accordion-faq-items';
  const footer = document.createElement('div');
  footer.className = 'accordion-faq-footer';

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 2) {
      const [label, body] = cells;
      const summary = document.createElement('summary');
      summary.className = 'accordion-faq-item-label';
      summary.append(...label.childNodes);
      body.className = 'accordion-faq-item-body';
      const details = document.createElement('details');
      details.className = 'accordion-faq-item';
      details.append(summary, body);
      items.append(details);
    } else if (cells.length === 1) {
      const target = items.children.length ? footer : intro;
      target.append(...cells[0].childNodes);
    }
  });

  intro.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
  });

  const main = document.createElement('div');
  main.className = 'accordion-faq-main';
  main.append(items);
  if (footer.childNodes.length) {
    footer.querySelectorAll('a[href]').forEach((a) => a.classList.add('accordion-faq-cta'));
    main.append(footer);
  }

  block.replaceChildren();
  if (intro.childNodes.length) block.append(intro);
  block.append(main);
  if (!block.classList.contains('intro-image-left') || !intro.childNodes.length) {
    block.classList.remove('intro-image-left');
  } else {
    // source FAQ opens the first question and keeps one question open at a time
    const group = `accordion-faq-${[...document.querySelectorAll('.accordion-faq')].indexOf(block)}`;
    [...items.children].forEach((details, i) => {
      details.name = group;
      if (i === 0) details.open = true;
    });
  }
}
