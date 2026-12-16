// Builds a mapping overrides file whose general instances are the Beaver Builder node classes a
// block's pageInstances share across >= minPages catalog pages (kit-cloned layouts).
// Usage: node node-overrides.js <template> <out.json> [minPages=2] [extra.json]
const fs = require('fs');
const [t, out, minArg, extraFile] = process.argv.slice(2);
const min = Number(minArg || 2);
const tpl = JSON.parse(fs.readFileSync('/backups/badvision/scoutguide/repo/tools/importer/page-templates.json', 'utf8')).templates.find((x) => x.name === t);
const extra = extraFile ? JSON.parse(fs.readFileSync(extraFile, 'utf8')) : { instances: {} };
const instances = {};
for (const b of tpl.blocks) {
  const counts = {};
  Object.values(b.pageInstances || {}).flat().forEach((sel) => {
    const nodes = sel.match(/fl-node-[a-z0-9]+/g);
    if (nodes) { const n = nodes[nodes.length - 1]; counts[n] = (counts[n] || 0) + 1; }
  });
  const sels = Object.entries(counts).filter(([, c]) => c >= min).map(([n]) => `.fl-builder-content-primary .${n}`);
  instances[b.name] = [...new Set([...(extra.instances[b.name] || []), ...sels])];
}
fs.writeFileSync(out, JSON.stringify({ ...extra, instances }, null, 2));
console.log(JSON.stringify(instances));
