// Local receiver for page captures: POST /save?url=<page URL> with the page HTML as the body;
// writes it where the bulk importer looks for offline snapshots. Listens on 127.0.0.1:3355 only.
import http from 'http';
import fs from 'fs';
import path from 'path';
import { resolveSavedHtmlPath } from '/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts/run-bulk-import.js';

const SNAP = '/backups/badvision/scoutguide/repo/tools/importer/bd-snapshots';
const LOG = '/backups/badvision/scoutguide/repo/migration-work/discovery/logs/snapshot-receiver.log';
const QUEUE = '/backups/badvision/scoutguide/repo/migration-work/live-queue.txt';
const handedOut = new Map(); // url -> time handed out
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://127.0.0.1');
  // GET /next?n=20 -> next queued URLs with no snapshot yet (not handed out in the last 10 min)
  if (req.method === 'GET' && u.pathname === '/next') {
    const n = Math.min(Number(u.searchParams.get('n')) || 20, 100);
    const now = Date.now();
    const urls = fs.existsSync(QUEUE) ? fs.readFileSync(QUEUE, 'utf8').split('\n').filter(Boolean) : [];
    const todo = urls.filter((x) => !fs.existsSync(resolveSavedHtmlPath(x, SNAP)));
    const next = todo.filter((x) => !(now - (handedOut.get(x) || 0) < 600000)).slice(0, n);
    next.forEach((x) => handedOut.set(x, now));
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ remaining: todo.length, urls: next }));
    return;
  }
  // GET /list?name=<bulk list> -> URLs of tools/importer/bulk/<name>.txt
  const name = (u.searchParams.get('name') || '').replace(/[^a-z0-9-]/g, '');
  if (req.method === 'GET' && u.pathname === '/list' && name) {
    const f = `/backups/badvision/scoutguide/repo/tools/importer/bulk/${name}.txt`;
    const urls = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean) : [];
    res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(urls)); return;
  }
  // POST /result?name=x -> migration-work/live-<name>.json
  if (req.method === 'POST' && u.pathname === '/result' && name) {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      fs.writeFileSync(`/backups/badvision/scoutguide/repo/migration-work/live-${name}.json`, Buffer.concat(chunks));
      res.writeHead(200); res.end('ok');
    });
    return;
  }
  const target = u.searchParams.get('url') || '';
  if (req.method !== 'POST' || u.pathname !== '/save' || !/^https:\/\/(www\.)?thescoutguide\.com\//.test(target)) {
    res.writeHead(400); res.end('bad request'); return;
  }
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    const html = Buffer.concat(chunks).toString('utf8');
    const dest = resolveSavedHtmlPath(target, SNAP);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
    fs.appendFileSync(LOG, `${new Date().toISOString()} ${html.length} ${target}\n`);
    res.writeHead(200); res.end('ok');
  });
}).listen(3355, '127.0.0.1');
