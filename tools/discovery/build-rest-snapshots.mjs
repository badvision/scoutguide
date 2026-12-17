// Builds offline import snapshots for sitemap URLs from the public WordPress REST API data
// (tools/discovery/fetch-rest-par.sh). A real captured page of the same Beaver Themer layout is the
// shell: it is parsed ONCE (jsdom) to place placeholder tokens, then every page is produced by plain
// string substitution (per-page jsdom parses leak memory at this volume).
// Usage: node build-rest-snapshots.mjs <editorial-post|event-detail> [--urls file] [--tag suffix] [--limit N]
// Writes tools/importer/bd-snapshots/<host>/<path>.html, tools/importer/bulk/ready-<template><tag>.txt
// and tools/importer/bulk/unmatched-<template><tag>.txt (URLs with no API record: live fallback).
import fs from 'fs';
import path from 'path';
import { JSDOM, VirtualConsole } from '/home/node/.excat-marketplaces/excat-marketplace/excat/tools/excatops-mcp/node_modules/jsdom/lib/api.js';
import { resolveSavedHtmlPath } from '/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts/run-bulk-import.js';

const REPO = '/backups/badvision/scoutguide/repo';
const REST = process.env.REST_DIR || `${REPO}/migration-work/discovery/data/rest`;
const SNAP = `${REPO}/tools/importer/bd-snapshots`;
const DEFAULT_IMAGE = 'https://cdn2.thescoutguide.com/wp-content/uploads/2024/02/13142124/The-Scout-Guide-Rainbow.png';
const [template, ...rest] = process.argv.slice(2);
const opt = (k) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : null; };
const limit = Number(opt('--limit') || Infinity);
const tag = opt('--tag') || '';
const urlFile = opt('--urls') || `${REPO}/tools/importer/bulk/${template}.txt`;

const quiet = () => ({ virtualConsole: new VirtualConsole() });
const norm = (u) => { try { const x = new URL(u); return `${x.origin}${x.pathname.replace(/\/+$/, '')}`; } catch { return u; } };
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“' };
const decode = (s) => String(s || '').replace(/<[^>]*>/g, '')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shellFrom(pageUrlFragment) {
  const dir = fs.readdirSync(`${REPO}/catalog/.pages`).find((d) => d.includes(pageUrlFragment));
  // Inline <style>/<script> are dropped by the importer anyway.
  return fs.readFileSync(`${REPO}/catalog/.pages/${dir}/page.html`, 'utf8')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '');
}

function tokenHead(doc) {
  const head = doc.head;
  const meta = (attr, key, tok) => {
    let m = head.querySelector(`meta[${attr}="${key}"]`);
    if (!m) { m = doc.createElement('meta'); m.setAttribute(attr, key); head.append(m); }
    m.setAttribute('content', tok);
  };
  (head.querySelector('title') || head.appendChild(doc.createElement('title'))).textContent = '@@TITLE@@ - The Scout Guide';
  meta('name', 'description', '@@DESC@@');
  meta('property', 'og:title', '@@TITLE@@');
  meta('property', 'og:description', '@@DESC@@');
  meta('property', 'og:image', '@@IMAGE@@');
  meta('property', 'og:url', '@@URL@@');
  const c = head.querySelector('link[rel="canonical"]'); if (c) c.setAttribute('href', '@@URL@@');
  head.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"], meta[property^="article:"]').forEach((n) => n.remove());
}
// Wrap a node in comment markers so a page can cut it out by string.
const mark = (doc, node, id) => { node.before(doc.createComment(`@@${id}S@@`)); node.after(doc.createComment(`@@${id}E@@`)); };
const cut = (html, id) => html.replace(new RegExp(`<!--@@${id}S@@-->[\\s\\S]*?<!--@@${id}E@@-->`), '');
const keep = (html, id) => html.replace(`<!--@@${id}S@@-->`, '').replace(`<!--@@${id}E@@-->`, '');
const fill = (html, map) => html.replace(/@@([A-Z0-9_]+)@@/g, (m, k) => (k in map ? map[k] : m));

// ---------- editorial posts ----------
function postSnapshots(urls) {
  const posts = fs.readdirSync(`${REST}/posts`).filter((f) => f.endsWith('.json')).flatMap((f) => JSON.parse(fs.readFileSync(`${REST}/posts/${f}`, 'utf8')).map((q) => ({
    id: q.id, link: q.link, date: q.date, title: decode(q.title?.rendered), content: q.content?.rendered || '',
    excerpt: decode(q.excerpt?.rendered).slice(0, 300), location: q.location || [], categories: q.categories || [],
    description: q.yoast_head_json?.description || '', image: q.yoast_head_json?.og_image?.[0]?.url || '',
  })));
  const byLink = new Map(posts.map((p) => [norm(p.link), p]));
  const newestFirst = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
  const byTerm = new Map();
  newestFirst.forEach((q) => [...q.location.map((t) => `l${t}`), ...q.categories.map((t) => `c${t}`)]
    .forEach((k) => (byTerm.get(k) || byTerm.set(k, []).get(k)).push(q)));
  const related = (p) => {
    const seen = new Set([p.id]); const out = [];
    for (const k of [...p.location.map((t) => `l${t}`), ...p.categories.map((t) => `c${t}`), null]) {
      for (const q of (k ? byTerm.get(k) || [] : newestFirst)) {
        if (!seen.has(q.id)) { seen.add(q.id); out.push(q); if (out.length === 4) return out; }
      }
    }
    return out;
  };

  // Tokenised shell (parsed once).
  const dom = new JSDOM(shellFrom('ann-arbor_editorial_the-best-home-resources'), quiet());
  const doc = dom.window.document;
  tokenHead(doc);
  doc.querySelector('#editorial-singular .fl-heading-text').textContent = '@@TITLE@@';
  doc.querySelector('.tsg-post-content .fl-module-content').innerHTML = '@@BODY@@';
  const ymal = doc.querySelector('#editorial-single-ymal');
  [...ymal.querySelectorAll('.uabb-post-wrapper')].slice(0, 4).forEach((item, i) => {
    item.querySelectorAll('a[href]').forEach((a) => { a.setAttribute('href', `@@R${i}_HREF@@`); if (a.getAttribute('title') && a.getAttribute('title') !== 'View Box Content') a.setAttribute('title', `@@R${i}_TITLE@@`); });
    const im = item.querySelector('img'); if (im) { im.setAttribute('src', `@@R${i}_IMG@@`); im.setAttribute('alt', `@@R${i}_TITLE@@`); im.removeAttribute('srcset'); im.removeAttribute('sizes'); }
    const h = item.querySelector('.uabb-post-heading a'); if (h) h.textContent = `@@R${i}_TITLE@@`;
    mark(doc, item, `R${i}`);
  });
  mark(doc, ymal, 'YMAL');
  const shell = dom.serialize();
  dom.window.close();

  const ready = []; const unmatched = [];
  for (const url of urls) {
    const p = byLink.get(norm(url));
    if (!p) { unmatched.push(url); continue; }
    let html = shell;
    const rel = related(p);
    for (let i = 0; i < 4; i += 1) html = rel[i] ? keep(html, `R${i}`) : cut(html, `R${i}`);
    html = rel.length ? keep(html, 'YMAL') : cut(html, 'YMAL');
    const map = { TITLE: esc(p.title), DESC: esc(p.description || p.excerpt), IMAGE: esc(p.image || DEFAULT_IMAGE), URL: esc(url) };
    rel.forEach((r, i) => { map[`R${i}_HREF`] = esc(r.link); map[`R${i}_TITLE`] = esc(r.title); map[`R${i}_IMG`] = esc(r.image || DEFAULT_IMAGE); });
    // BODY last and raw: its HTML must not be token-scanned.
    html = fill(html, map).replace('@@BODY@@', () => p.content);
    write(url, html); ready.push(url);
    if (ready.length >= limit) break;
  }
  return { ready, unmatched };
}

// ---------- events ----------
const fmtDate = (s) => new Date(s.replace(' ', 'T')).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const fmtTime = (s) => new Date(s.replace(' ', 'T')).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
function when(e) {
  const sd = fmtDate(e.start_date); const ed = fmtDate(e.end_date);
  if (e.all_day) return sd === ed ? sd : `${sd} - ${ed}`;
  return sd === ed ? `${sd} @ ${fmtTime(e.start_date)} - ${fmtTime(e.end_date)}` : `${sd} @ ${fmtTime(e.start_date)} - ${ed} @ ${fmtTime(e.end_date)}`;
}
function eventSnapshots(urls) {
  const bySlug = new Map();
  fs.readdirSync(`${REST}/events`).filter((f) => f.endsWith('.json')).forEach((f) => {
    (JSON.parse(fs.readFileSync(`${REST}/events/${f}`, 'utf8')).events || []).forEach((e) => {
      const s = new URL(e.url).pathname.split('/').filter(Boolean);
      const slug = /^\d{4}-\d{2}-\d{2}$/.test(s.at(-1)) ? s.at(-2) : s.at(-1);
      const v = Array.isArray(e.venue) ? null : e.venue;
      const slim = {
        title: decode(e.title), start_date: e.start_date, end_date: e.end_date, all_day: e.all_day,
        description: e.description || '', excerpt: decode(e.excerpt).slice(0, 300), website: e.website || '',
        image: e.image?.url || '', imageAlt: e.image?.alt || '',
        venue: v?.venue ? decode(v.venue) : '', address: v ? [v.address, v.city, v.stateprovince || v.state, v.zip].filter(Boolean).join(', ') : '',
      };
      (bySlug.get(slug) || bySlug.set(slug, []).get(slug)).push(slim);
    });
  });

  const dom = new JSDOM(shellFrom('be-medispa-sponsors-roller-derby'), quiet());
  const doc = dom.window.document;
  tokenHead(doc);
  const grp = doc.querySelector('.fl-node-jld769gwo2qu');
  grp.querySelector('.fl-heading-text').textContent = '@@TITLE@@';
  const img = grp.querySelector('.fl-module-photo img');
  ['srcset', 'sizes', 'width', 'height', 'class'].forEach((a) => img.removeAttribute(a));
  img.setAttribute('class', 'fl-photo-img'); img.setAttribute('src', '@@EIMG@@'); img.setAttribute('alt', '@@EALT@@');
  mark(doc, img.closest('.fl-module'), 'PHOTO');
  doc.querySelector('.tsg-event-when__datetime').textContent = '@@WHEN@@';
  const where = doc.querySelector('.tsg-event-where');
  where.querySelector('.tsg-event-where__venue').textContent = '@@VENUE@@';
  where.querySelector('.tsg-event-where__address').textContent = '@@ADDRESS@@';
  mark(doc, where.closest('.fl-module'), 'WHERE');
  doc.querySelector('.tsg-event-series')?.closest('.fl-module')?.remove();
  (doc.querySelector('.fl-module-rich-text.fl-node-5n2umzc4ytq6') || grp.querySelector('.fl-module-rich-text')).innerHTML = '@@BODY@@';
  const shell = dom.serialize();
  dom.window.close();

  const ready = []; const unmatched = [];
  for (const url of urls) {
    const s = new URL(url).pathname.split('/').filter(Boolean);
    const dated = /^\d{4}-\d{2}-\d{2}$/.test(s.at(-1));
    const cands = bySlug.get(dated ? s.at(-2) : s.at(-1)) || [];
    const e = (dated && cands.find((c) => c.start_date.startsWith(s.at(-1)))) || cands[0];
    if (!e) { unmatched.push(url); continue; }
    let html = shell;
    html = e.image ? keep(html, 'PHOTO') : cut(html, 'PHOTO');
    html = e.venue ? keep(html, 'WHERE') : cut(html, 'WHERE');
    let body = e.description;
    if (e.website && !body.includes(e.website)) body += `<p><a href="${esc(e.website)}">Learn more</a></p>`;
    html = fill(html, {
      TITLE: esc(e.title), DESC: esc(e.excerpt || decode(e.description).slice(0, 160)), IMAGE: esc(e.image || DEFAULT_IMAGE), URL: esc(url),
      EIMG: esc(e.image), EALT: esc(e.imageAlt || e.title), WHEN: esc(when(e)), VENUE: esc(e.venue.toUpperCase()), ADDRESS: esc(e.address.toUpperCase()),
    }).replace('@@BODY@@', () => body);
    write(url, html); ready.push(url);
    if (ready.length >= limit) break;
  }
  return { ready, unmatched };
}

function write(url, html) {
  const dest = resolveSavedHtmlPath(url, SNAP);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

const urls = fs.readFileSync(urlFile, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
const { ready, unmatched } = template === 'editorial-post' ? postSnapshots(urls) : eventSnapshots(urls);
fs.writeFileSync(`${REPO}/tools/importer/bulk/ready-${template}${tag}.txt`, `${ready.join('\n')}\n`);
fs.writeFileSync(`${REPO}/tools/importer/bulk/unmatched-${template}${tag}.txt`, `${unmatched.join('\n')}\n`);
console.log(JSON.stringify({ template, urls: urls.length, ready: ready.length, unmatched: unmatched.length }));
