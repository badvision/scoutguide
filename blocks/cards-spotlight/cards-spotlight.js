import { createOptimizedPicture } from '../../scripts/aem.js';

// The source carousel advances one card at a time and loops; the interval is an assumption
// (slick default), the capture only records the 0.5s ease step.
const AUTOPLAY_INTERVAL = 3000;

/**
 * Auto-advance the rail one card at a time, like the source slick carousel.
 * Pauses on hover, keyboard focus, touch/drag, when off-screen or the tab is hidden,
 * and through a pause/play button (visible on keyboard focus).
 * Never runs under prefers-reduced-motion: reduce.
 * @param {Element} block
 * @param {HTMLUListElement} list
 */
function setupAutoplay(block, list) {
  const cards = [...list.children];
  if (cards.length < 2) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'cards-spotlight-toggle';
  block.prepend(button);

  const state = {
    stopped: false, // set by the pause button
    hovered: false,
    focused: false,
    touching: false,
    visible: false,
  };
  let timer;

  const updateButton = () => {
    const paused = state.stopped || reducedMotion.matches;
    button.textContent = paused ? 'Play carousel' : 'Pause carousel';
    button.setAttribute('aria-label', paused ? 'Play business carousel' : 'Pause business carousel');
    button.hidden = reducedMotion.matches;
  };

  const advance = () => {
    const start = parseFloat(getComputedStyle(list).paddingLeft) || 0;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    let left = 0;
    if (!atEnd) {
      const next = cards.find((card) => card.offsetLeft - start > list.scrollLeft + 2);
      left = next ? next.offsetLeft - start : 0;
    }
    list.scrollTo({ left, behavior: 'smooth' });
  };

  const sync = () => {
    const run = !reducedMotion.matches && !document.hidden && state.visible
      && !state.stopped && !state.hovered && !state.focused && !state.touching;
    if (run && !timer) timer = setInterval(advance, AUTOPLAY_INTERVAL);
    if (!run && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };

  button.addEventListener('click', () => {
    state.stopped = !state.stopped;
    updateButton();
    sync();
  });

  block.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') { state.hovered = true; sync(); }
  });
  block.addEventListener('pointerleave', () => { state.hovered = false; sync(); });
  block.addEventListener('focusin', () => { state.focused = true; sync(); });
  block.addEventListener('focusout', (e) => {
    if (!block.contains(e.relatedTarget)) { state.focused = false; sync(); }
  });
  // touch / pen drags: pause while the user handles the rail, resume afterwards
  list.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') { state.touching = true; sync(); }
  });
  const release = () => {
    if (state.touching) { state.touching = false; sync(); }
  };
  list.addEventListener('pointerup', release);
  list.addEventListener('pointercancel', release);
  window.addEventListener('blur', () => {
    state.hovered = false;
    release();
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', () => { updateButton(); sync(); });

  new IntersectionObserver((entries) => {
    state.visible = entries.some((entry) => entry.isIntersecting);
    sync();
  }).observe(block);

  updateButton();
}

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
  ul.className = 'cards-spotlight-list';
  block.replaceChildren(ul);
  setupAutoplay(block, ul);
}
