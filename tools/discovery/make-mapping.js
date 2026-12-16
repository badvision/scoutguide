// Builds tools/importer/mappings/<template>.json from migration-work/catalog-template.json:
// one blocks[] entry per catalog block (generalized instances from an optional overrides file,
// else [] so catalog pageInstances drive catalog pages), plus sections.
// Usage: node make-mapping.js <template> [overrides.json]
// overrides.json: { "instances": { "<block>": ["sel", ...] }, "sections": [...] (optional) }
const fs = require('fs');

const repo = '/backups/badvision/scoutguide/repo';
const [name, ovFile] = process.argv.slice(2);
const ct = JSON.parse(fs.readFileSync(`${repo}/migration-work/catalog-template.json`, 'utf8'));
if (ct.template !== name) throw new Error(`catalog-template.json is for ${ct.template}, not ${name}`);
const ov = ovFile ? JSON.parse(fs.readFileSync(ovFile, 'utf8')) : {};
const blocks = ct.blocks.map((b) => ({ name: b.name, instances: (ov.instances || {})[b.name] || [] }));
const all = blocks.map((b) => b.name);
const dc = ['.fl-module-rich-text', '.fl-module-heading', '.fl-module-photo', '.fl-module-button', '.fl-module-fl-post-content', '.fl-post-content'];
const sections = ov.sections || Array.from({ length: 45 }, (_, i) => ({
  id: `row-${i + 1}`,
  name: `row-${i + 1}`,
  selector: [`.fl-builder-content-primary > .fl-row:nth-child(${i + 1})`].concat(i === 0 ? ['#fl-main-content'] : []),
  style: null,
  blocks: all,
  defaultContent: dc,
}));
fs.mkdirSync(`${repo}/tools/importer/mappings`, { recursive: true });
fs.writeFileSync(`${repo}/tools/importer/mappings/${name}.json`, JSON.stringify({ template: name, blocks, sections }, null, 2));
console.log(JSON.stringify({ template: name, blocks: blocks.map((b) => `${b.name}:${b.instances.length}`), sections: sections.length }));
