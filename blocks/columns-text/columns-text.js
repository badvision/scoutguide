/**
 * Columns Text
 * One row with N text cells (eyebrow, heading, paragraph, optional link).
 * A short first paragraph that precedes the heading is marked as eyebrow.
 * @param {Element} block
 */
export default function decorate(block) {
  const cols = [...(block.firstElementChild?.children || [])];
  block.classList.add(`columns-text-${cols.length}-cols`);
  [...block.children].forEach((row) => {
    row.classList.add('columns-text-row');
    [...row.children].forEach((col) => {
      col.classList.add('columns-text-col');
      const first = col.firstElementChild;
      if (first && first.tagName === 'P' && first.nextElementSibling?.matches('h1, h2, h3, h4, h5, h6')) {
        first.classList.add('columns-text-eyebrow');
      }
    });
  });
}
