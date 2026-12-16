import { createOptimizedPicture } from '../../scripts/aem.js';

const VIDEO_HOSTS = /(youtube\.com|youtu\.be|vimeo\.com)/i;

/**
 * Turns a YouTube/Vimeo page link into an embeddable player URL.
 * @param {URL} url
 * @returns {string|null}
 */
function toEmbedUrl(url) {
  const host = url.hostname;
  if (/youtu\.be$/i.test(host)) return `https://www.youtube.com/embed/${url.pathname.slice(1)}`;
  if (/youtube\.com$/i.test(host)) {
    if (url.pathname.startsWith('/embed/')) return url.href;
    const id = url.searchParams.get('v');
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }
  if (/vimeo\.com$/i.test(host)) {
    if (host.startsWith('player.')) return url.href;
    const id = url.pathname.split('/').filter(Boolean).pop();
    return id ? `https://player.vimeo.com/video/${id}` : null;
  }
  return null;
}

/**
 * Replaces a lone video link in a cell with a lazily loaded iframe.
 * @param {Element} col
 * @returns {boolean} true when the cell became a video column
 */
function decorateVideo(col) {
  const links = col.querySelectorAll('a[href]');
  if (links.length !== 1 || col.querySelector('picture')) return false;
  const link = links[0];
  if (!VIDEO_HOSTS.test(link.href)) return false;
  if (col.textContent.trim() !== link.textContent.trim()) return false;
  const src = toEmbedUrl(new URL(link.href));
  if (!src) return false;
  const wrapper = document.createElement('div');
  wrapper.className = 'columns-media-video';
  const load = () => {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = link.title || link.textContent.trim() || 'Video';
    iframe.loading = 'lazy';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    iframe.allowFullscreen = true;
    wrapper.replaceChildren(iframe);
  };
  wrapper.append(link);
  col.replaceChildren(wrapper);
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      observer.disconnect();
      load();
    }
  });
  observer.observe(wrapper);
  return true;
}

/**
 * Columns Media
 * One or more rows, each pairing a media cell (picture or video link) with a
 * text cell (heading, subline, copy, CTA). Media can sit on either side.
 * @param {Element} block
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('columns-media-row');
    [...row.children].forEach((col, i) => {
      const pic = col.querySelector('picture');
      if (pic && !col.textContent.trim()) {
        col.className = 'columns-media-media';
      } else if (decorateVideo(col)) {
        col.className = 'columns-media-media';
      } else {
        col.className = 'columns-media-content';
      }
      if (i === 0 && col.classList.contains('columns-media-media')) row.classList.add('media-first');
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '900' }]));
  });
}
