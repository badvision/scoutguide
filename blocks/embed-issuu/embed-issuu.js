/**
 * Builds the Issuu embed player URL from an authored Issuu link.
 * Accepts publication links (https://issuu.com/<user>/docs/<doc>) and
 * existing embed links (https://e.issuu.com/embed.html?d=...&u=...).
 * @param {string} href
 * @returns {string|null}
 */
export function getIssuuEmbedUrl(href) {
  let url;
  try {
    url = new URL(href);
  } catch (e) {
    return null;
  }
  // Other embeds the source places in the same layout (giveaway widgets, video players).
  if (/^(app\.viralsweep\.com|player\.vimeo\.com)$/i.test(url.hostname)) return url.href;
  if (!/(^|\.)issuu\.com$/i.test(url.hostname)) return null;
  if (url.hostname.startsWith('e.issuu.com')) return url.href;
  const parts = url.pathname.split('/').filter(Boolean);
  const docsIndex = parts.indexOf('docs');
  if (docsIndex < 1 || !parts[docsIndex + 1]) return null;
  const user = parts[docsIndex - 1];
  const doc = parts[docsIndex + 1];
  return `https://e.issuu.com/embed.html?d=${encodeURIComponent(doc)}&u=${encodeURIComponent(user)}`;
}

/**
 * Embed Issuu
 * One cell holding a link to an Issuu publication (the printed guide).
 * An optional picture in the block is used as the click-to-load placeholder.
 * The player iframe loads lazily once the block nears the viewport.
 * @param {Element} block
 */
export default function decorate(block) {
  const link = block.querySelector('a[href]');
  const embedUrl = link ? getIssuuEmbedUrl(link.href) : null;
  if (!embedUrl) return;

  const title = link.title || (link.textContent.trim() !== link.href ? link.textContent.trim() : '') || 'Issuu publication';
  const placeholder = block.querySelector('picture');
  const frame = document.createElement('div');
  frame.className = 'embed-issuu-frame';

  const load = () => {
    if (frame.querySelector('iframe')) return;
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.title = title;
    iframe.loading = 'lazy';
    iframe.allow = 'clipboard-write; fullscreen';
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
    block.classList.add('embed-issuu-loaded');
  };

  if (placeholder) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'embed-issuu-placeholder';
    button.setAttribute('aria-label', `Open ${title}`);
    button.append(placeholder);
    button.addEventListener('click', load);
    frame.append(button);
  } else {
    const fallback = document.createElement('a');
    fallback.href = link.href;
    fallback.textContent = title;
    frame.append(fallback);
  }

  block.replaceChildren(frame);

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      observer.disconnect();
      if (!placeholder) load();
    }
  }, { rootMargin: '200px' });
  observer.observe(block);
}
