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
      const hasText = !!col.textContent.trim();
      const isLinkOnly = (el) => el.tagName === 'P'
        && el.querySelectorAll('a[href]').length === 1
        && el.textContent.trim() === el.querySelector('a').textContent.trim();
      if (pic && !hasText) {
        col.className = 'columns-event-detail-media';
      } else if (!hasText && !col.querySelector('img, video, iframe')) {
        // authored spacer cell: nothing to show
        col.className = 'columns-event-detail-empty';
      } else if (col.children.length && [...col.children].every(isLinkOnly)) {
        // cell made only of standalone links: rendered as a centered button group
        col.className = 'columns-event-detail-content columns-event-detail-actions';
        // label span: the hover colors the label while the frame recolors on its own
        col.querySelectorAll('a:not(.button)').forEach((a) => {
          if (a.children.length) return;
          const label = document.createElement('span');
          label.className = 'columns-event-detail-action-label';
          label.textContent = a.textContent;
          a.replaceChildren(label);
        });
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
