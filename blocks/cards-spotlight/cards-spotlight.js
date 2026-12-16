import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * cards-spotlight: each row is one card; a cell holding only a picture is the
 * card image, any other cell is the card body.
 * When the card body has a single link, the card image links to it too.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-spotlight-card';
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      const pic = div.querySelector('picture');
      const onlyPicture = pic && !div.textContent.trim();
      div.className = onlyPicture ? 'cards-spotlight-card-image' : 'cards-spotlight-card-body';
    });
    const body = li.querySelector('.cards-spotlight-card-body');
    const image = li.querySelector('.cards-spotlight-card-image');
    const links = body ? body.querySelectorAll('a[href]') : [];
    if (image && links.length === 1 && !image.querySelector('a')) {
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
