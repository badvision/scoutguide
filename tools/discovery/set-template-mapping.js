// Writes one template's blocks[] and sections[] into tools/importer/page-templates.json.
// Usage: node set-template-mapping.js <mapping.json>
// mapping.json: { "template": "<name>", "blocks": [{ "name", "instances": [] }], "sections": [...] }
const fs = require('fs');

const repo = '/backups/badvision/scoutguide/repo';
const ptPath = `${repo}/tools/importer/page-templates.json`;
const projectType = JSON.parse(fs.readFileSync(`${repo}/.migration/project.json`, 'utf8')).type;
const mapping = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const pt = JSON.parse(fs.readFileSync(ptPath, 'utf8'));
pt.metadata = { ...(pt.metadata || {}), projectType };
const t = pt.templates.find((x) => x.name === mapping.template);
if (!t) throw new Error(`template ${mapping.template} not in page-templates.json`);
const keep = Object.fromEntries((t.blocks || []).map((b) => [b.name, b]));
t.blocks = mapping.blocks.map((b) => ({ ...(keep[b.name] || {}), name: b.name, instances: b.instances }));
t.sections = mapping.sections;
fs.writeFileSync(ptPath, JSON.stringify(pt, null, 2));
console.log(JSON.stringify({ template: t.name, blocks: t.blocks.map((b) => `${b.name}:${b.instances.length}`), sections: t.sections.length }));
