const DEFAULT_INDEX = '/query-index.json';
const MIN_QUERY = 2;
const MAX_RESULTS = 50;

let indexCache;

/**
 * Loads the EDS query index once per page.
 * @param {string} source path or URL of the query-index JSON
 * @returns {Promise<object[]>}
 */
async function loadIndex(source) {
  if (indexCache) return indexCache;
  indexCache = (async () => {
    const rows = [];
    let offset = 0;
    // query-index is paginated (limit/offset/total)
    for (;;) {
      const url = new URL(source, window.location.href);
      url.searchParams.set('offset', offset);
      url.searchParams.set('limit', 500);
      // eslint-disable-next-line no-await-in-loop
      const resp = await fetch(url);
      if (!resp.ok) break;
      // eslint-disable-next-line no-await-in-loop
      const json = await resp.json();
      const data = json.data || [];
      rows.push(...data);
      offset += data.length;
      if (!data.length || offset >= (json.total || 0)) break;
    }
    return rows;
  })();
  return indexCache;
}

function highlight(text, terms) {
  const frag = document.createDocumentFragment();
  if (!text) return frag;
  const pattern = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const re = new RegExp(`(${pattern})`, 'gi');
  text.split(re).forEach((part) => {
    if (!part) return;
    if (terms.some((t) => t.toLowerCase() === part.toLowerCase())) {
      const mark = document.createElement('mark');
      mark.textContent = part;
      frag.append(mark);
    } else {
      frag.append(part);
    }
  });
  return frag;
}

/**
 * Scores and filters index rows: title matches rank above description.
 */
function search(rows, query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return rows
    .map((row) => {
      const title = (row.title || '').toLowerCase();
      const desc = (row.description || '').toLowerCase();
      const path = (row.path || '').toLowerCase();
      let score = 0;
      const all = terms.every((t) => {
        const inTitle = title.includes(t);
        const inDesc = desc.includes(t);
        const inPath = path.includes(t);
        score += (inTitle ? 3 : 0) + (inDesc ? 1 : 0) + (inPath ? 1 : 0);
        return inTitle || inDesc || inPath;
      });
      return { row, score: all ? score : 0 };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS)
    .map((r) => ({ ...r.row, terms }));
}

function renderResults(container, results, query) {
  container.replaceChildren();
  if (!query || query.length < MIN_QUERY) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  if (!results.length) {
    const none = document.createElement('p');
    none.className = 'search-site-no-results';
    none.textContent = `No results for “${query}”.`;
    container.append(none);
    return;
  }
  const ul = document.createElement('ul');
  results.forEach((r) => {
    const li = document.createElement('li');
    li.className = 'search-site-result';
    const a = document.createElement('a');
    a.href = r.path;
    const title = document.createElement('p');
    title.className = 'search-site-result-title';
    title.append(highlight(r.title || r.path, r.terms));
    a.append(title);
    if (r.description) {
      const desc = document.createElement('p');
      desc.className = 'search-site-result-description';
      desc.append(highlight(r.description, r.terms));
      a.append(desc);
    }
    li.append(a);
    ul.append(li);
  });
  container.append(ul);
}

/**
 * Search Site
 * Site search over the Edge Delivery Services query index.
 * Optional authored content: placeholder text (first paragraph) and a link
 * to an alternative query-index JSON (e.g. a market-specific index).
 * Reads and writes the `q` URL parameter so results are shareable.
 * @param {Element} block
 */
export default function decorate(block) {
  const link = block.querySelector('a[href$=".json"], a[href*=".json?"]');
  const source = link ? new URL(link.href).pathname : DEFAULT_INDEX;
  link?.closest('p')?.remove();
  const placeholder = block.textContent.trim() || 'Search';

  const form = document.createElement('form');
  form.className = 'search-site-form';
  form.setAttribute('role', 'search');
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.placeholder = placeholder;
  input.setAttribute('aria-label', placeholder);
  input.autocomplete = 'off';
  form.append(input);

  const results = document.createElement('div');
  results.className = 'search-site-results';
  results.hidden = true;
  results.setAttribute('aria-live', 'polite');

  let timer;
  const run = async (query) => {
    const q = query.trim();
    const url = new URL(window.location.href);
    if (q) url.searchParams.set('q', q);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url);
    if (q.length < MIN_QUERY) {
      renderResults(results, [], q);
      return;
    }
    const rows = await loadIndex(source);
    renderResults(results, search(rows, q), q);
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => run(input.value), 250);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      input.value = '';
      run('');
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run(input.value);
  });

  block.replaceChildren(form, results);

  const initial = new URL(window.location.href).searchParams.get('q');
  if (initial) {
    input.value = initial;
    run(initial);
  }
}
