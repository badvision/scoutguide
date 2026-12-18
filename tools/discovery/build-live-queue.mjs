// Writes migration-work/live-queue.txt: market + unmatched-post URLs that have no offline snapshot yet.
import fs from 'fs';
import { resolveSavedHtmlPath } from '/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts/run-bulk-import.js';
const SNAP = '/backups/badvision/scoutguide/repo/tools/importer/bd-snapshots';
const lists = ['market-landing','market-about','market-events','market-virtual-guide','market-advertise','market-editorial-index','market-insider-guides','unmatched-editorial-post'];
const out = []; const stats = {};
for (const l of lists) {
  const urls = fs.readFileSync(`tools/importer/bulk/${l}.txt`, 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
  const missing = urls.filter((u) => !fs.existsSync(resolveSavedHtmlPath(u, SNAP)));
  stats[l] = `${missing.length}/${urls.length}`; out.push(...missing);
}
fs.writeFileSync('migration-work/live-queue.txt', out.join('\n') + '\n');
console.log(JSON.stringify(stats), out.length);
