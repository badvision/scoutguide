import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * cards-mosaic: each row is one card; a cell holding only a picture is the
 * card image, any other cell is the card body.
 * When the card body holds nothing but a single link, the whole card becomes
 * that link (li > a.cards-mosaic-card-link > image + body), so the tile is one
 * focusable target as on the source. Otherwise the image links to the single
 * body link, if any.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-mosaic-card';
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      const pic = div.querySelector('picture');
      const onlyPicture = pic && !div.textContent.trim();
      div.className = onlyPicture ? 'cards-mosaic-card-image' : 'cards-mosaic-card-body';
    });
    const body = li.querySelector('.cards-mosaic-card-body');
    const image = li.querySelector('.cards-mosaic-card-image');
    const links = body ? body.querySelectorAll('a[href]') : [];
    const onlyLink = links.length === 1
      && links[0].textContent.trim() === body.textContent.trim()
      && !(image && image.querySelector('a'));
    if (onlyLink) {
      const link = links[0];
      const a = document.createElement('a');
      a.href = link.href;
      a.className = 'cards-mosaic-card-link';
      if (link.target) a.target = link.target;
      if (link.rel) a.rel = link.rel;
      link.replaceWith(...link.childNodes);
      a.append(...li.children);
      li.append(a);
    } else if (image && links.length === 1 && !image.querySelector('a')) {
      const pic = image.querySelector('picture');
      const a = document.createElement('a');
      a.href = links[0].href;
      a.setAttribute('aria-hidden', 'true');
      a.tabIndex = -1;
      pic.replaceWith(a);
      a.append(pic);
    }
    if (li.children.length) ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
  block.replaceChildren(ul);
}
