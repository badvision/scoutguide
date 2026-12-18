// For a bulk list, writes migration-work/ready-live-<list>.txt: URLs with a snapshot but no content file yet.
import fs from 'fs';
import { resolveSavedHtmlPath } from '/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts/run-bulk-import.js';
const SNAP = '/backups/badvision/scoutguide/repo/tools/importer/bd-snapshots';
const list = process.argv[2];
const contentPath = (u) => {
  let p = new URL(u).pathname.replace(/\/$/, '').replace(/^\/location\//, '/');
  if (p === '') p = '/index';
  return `content${p}.plain.html`;
};
const urls = fs.readFileSync(`tools/importer/bulk/${list}.txt`, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
const ready = urls.filter((u) => fs.existsSync(resolveSavedHtmlPath(u, SNAP)) && !fs.existsSync(contentPath(u)));
fs.writeFileSync(`migration-work/ready-live-${list}.txt`, ready.join('\n') + (ready.length ? '\n' : ''));
console.log(list, ready.length);
