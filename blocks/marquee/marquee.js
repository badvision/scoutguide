/**
 * Collects marquee items from authored content: list items, or one item
 * per cell/paragraph when no list is authored.
 * @param {Element} block
 * @returns {Element[]}
 */
function collectItems(block) {
  const listItems = [...block.querySelectorAll('li')];
  if (listItems.length) {
    return listItems.map((li) => {
      const span = document.createElement('span');
      span.append(...li.childNodes);
      return span;
    });
  }
  const items = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const paragraphs = cell.querySelectorAll(':scope > p, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6');
    const sources = paragraphs.length ? [...paragraphs] : [cell];
    sources.forEach((src) => {
      if (!src.textContent.trim()) return;
      const span = document.createElement('span');
      span.append(...src.childNodes);
      items.push(span);
    });
  });
  return items;
}

/**
 * Marquee
 * Default: a band of short stats that scrolls continuously (ticker).
 * Option `alt`: a static centered row of items with dividers; an item
 * without a link (typically the first) is rendered as the row label.
 * Items come from a list, or one per cell/paragraph.
 * @param {Element} block
 */
export default function decorate(block) {
  const items = collectItems(block);
  const ul = document.createElement('ul');
  ul.className = 'marquee-items';
  items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'marquee-item';
    const link = item.querySelector('a[href]');
    if (link) {
      link.classList.remove('button', 'primary', 'secondary');
      link.closest('.button-container')?.classList.remove('button-container');
    } else if (block.classList.contains('alt')) {
      li.classList.add('marquee-label');
    }
    li.append(...item.childNodes);
    ul.append(li);
  });

  if (block.classList.contains('alt')) {
    block.replaceChildren(ul);
    return;
  }

  const track = document.createElement('div');
  track.className = 'marquee-track';
  const clone = ul.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('a').forEach((a) => { a.tabIndex = -1; });
  track.append(ul, clone);
  block.replaceChildren(track);

  // pause the ticker while it is hovered or focused
  block.addEventListener('mouseenter', () => block.classList.add('paused'));
  block.addEventListener('mouseleave', () => block.classList.remove('paused'));
  block.addEventListener('focusin', () => block.classList.add('paused'));
  block.addEventListener('focusout', () => block.classList.remove('paused'));
}
