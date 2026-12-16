import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Turns a feature list item into an expandable <details> row.
 * The item's first text line (or <strong>) is the label; any nested list,
 * paragraphs or text after a line break is the expandable body.
 * @param {HTMLLIElement} li
 * @returns {HTMLElement}
 */
function buildFeature(li) {
  const summary = document.createElement('summary');
  summary.className = 'offering-columns-feature-label';
  const body = document.createElement('div');
  body.className = 'offering-columns-feature-body';

  const nodes = [...li.childNodes];
  let inBody = false;
  nodes.forEach((node) => {
    if (inBody) {
      body.append(node);
      return;
    }
    if (node.nodeName === 'BR') {
      inBody = true;
      node.remove();
      return;
    }
    if (node.nodeType === Node.ELEMENT_NODE && ['UL', 'OL', 'P', 'DIV'].includes(node.nodeName)) {
      inBody = true;
      body.append(node);
      return;
    }
    summary.append(node);
  });

  if (!body.textContent.trim() && !body.querySelector('picture, a')) {
    const item = document.createElement('div');
    item.className = 'offering-columns-feature offering-columns-feature-static';
    item.append(...summary.childNodes);
    return item;
  }
  const details = document.createElement('details');
  details.className = 'offering-columns-feature';
  details.append(summary, body);
  return details;
}

let groupCount = 0;

/**
 * Offering Columns
 * Each row is one offering column: [image] | content. Content holds a
 * heading and a list of features; each feature expands to reveal its
 * details (label on the first line, details below or in a nested list).
 * A single row with several cells is also accepted (one cell per column).
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  const columns = [];
  if (rows.length === 1 && rows[0].children.length > 2) {
    [...rows[0].children].forEach((cell) => columns.push([cell]));
  } else {
    rows.forEach((row) => columns.push([...row.children]));
  }

  const list = document.createElement('ul');
  list.className = 'offering-columns-list';
  columns.forEach((cells) => {
    const col = document.createElement('li');
    col.className = 'offering-columns-column';
    const media = document.createElement('div');
    media.className = 'offering-columns-media';
    const content = document.createElement('div');
    content.className = 'offering-columns-content';
    cells.forEach((cell) => {
      const pic = cell.querySelector('picture');
      if (pic && !cell.textContent.trim()) {
        media.append(pic);
        return;
      }
      // a picture leading a mixed cell still belongs to the media slot
      const leadPic = cell.firstElementChild?.querySelector(':scope > picture') || (cell.firstElementChild?.tagName === 'PICTURE' ? cell.firstElementChild : null);
      if (leadPic && !media.children.length) {
        const holder = leadPic.parentElement === cell ? null : leadPic.parentElement;
        media.append(leadPic);
        if (holder && !holder.textContent.trim()) holder.remove();
      }
      content.append(...cell.childNodes);
    });

    content.querySelectorAll(':scope > ul, :scope > ol').forEach((ul) => {
      const features = document.createElement('div');
      features.className = 'offering-columns-features';
      [...ul.children].forEach((li) => features.append(buildFeature(li)));
      // one accordion per column: first feature starts open, others close when one opens
      groupCount += 1;
      const groupName = `offering-columns-${groupCount}`;
      features.querySelectorAll(':scope > details').forEach((details, i) => {
        details.name = groupName;
        if (i === 0) details.open = true;
      });
      ul.replaceWith(features);
    });

    if (media.children.length) col.append(media);
    col.append(content);
    list.append(col);
  });

  list.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });

  block.replaceChildren(list);
}
