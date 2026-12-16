import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Columns Event Detail
 * One row, two cells: event media | event details (title, date/time,
 * description, venue/links). The cell that holds only a picture is the media
 * column; the other is the detail column.
 * Option `light`: boxed poster image treatment.
 * @param {Element} block
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('columns-event-detail-row');
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic && !col.textContent.trim()) {
        col.className = 'columns-event-detail-media';
      } else {
        col.className = 'columns-event-detail-content';
        // first paragraph directly after the title is the date/time line
        const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
        const next = heading?.nextElementSibling;
        if (next && next.tagName === 'P' && next.textContent.trim().length < 120) {
          next.classList.add('columns-event-detail-date');
        }
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
  });
}
