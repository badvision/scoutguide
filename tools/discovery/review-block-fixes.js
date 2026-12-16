// Review fixes on catalog/block-catalog.json (autopilot scoping review), with undo log entries.
const fs = require('fs');

const catalog = '/backups/badvision/scoutguide/repo/catalog';
const bcPath = `${catalog}/block-catalog.json`;
const bc = JSON.parse(fs.readFileSync(bcPath, 'utf8'));
const V = bc['block-catalog'].blockVariants;
const undoPath = `${catalog}/review-undo.json`;
const undo = JSON.parse(fs.readFileSync(undoPath, 'utf8'));
const FIELDS = ['type', 'name', 'variant', 'placedBy', 'confidenceLevel', 'confidenceReason', 'confidenceSource'];
const snap = (id) => Object.fromEntries(FIELDS.map((f) => [f, V[id][f] === undefined ? null : V[id][f]]));

function fix(did, ids, apply) {
  const old = Object.fromEntries(ids.map((id) => [id, snap(id)]));
  ids.forEach((id) => apply(V[id]));
  const number = (undo.fixes.at(-1)?.number || 0) + 1;
  undo.fixes.push({ number, did, file: 'catalog/block-catalog.json', old, new: Object.fromEntries(ids.map((id) => [id, snap(id)])) });
}

// 1. Related-post / logo tile rows: linked image tiles that wrap -> cards, own block.
fix('Reclassified the linked image-tile rows (related posts, sponsor logos) from columns to cards, as their own block cards-teaser', ['v_9a767c706cd2'], (v) => {
  v.type = 'cards';
  v.name = 'cards-teaser';
  delete v.variant;
  v.placedBy = 'person';
  v.confidenceLevel = 'high';
  v.confidenceReason = 'Review checked crops on 3 templates: rows of linked image tiles, each linking to a detail page';
  v.confidenceSource = 'catalog';
});

// 2. Events-calendar widget fragments: one block, no meaningless colour classes.
const cal = Object.keys(V).filter((id) => V[id].name === 'events-calendar');
fix(`Combined ${cal.length} events-calendar fragments into the block's default (classes alt/blue/orange/orange-2/orange-light said nothing)`, cal, (v) => {
  delete v.variant;
  v.placedBy = 'person';
  if (v.confidenceLevel === 'low') {
    v.confidenceLevel = 'high';
    v.confidenceReason = 'Review: a piece of the same The Events Calendar widget, rebuilt as one feed-driven block';
    v.confidenceSource = 'catalog';
  }
});

fs.writeFileSync(undoPath, JSON.stringify(undo, null, 1));
fs.writeFileSync(bcPath, JSON.stringify(bc, null, 2));
console.log(JSON.stringify({ fixes: undo.fixes.map((f) => `${f.number}: ${f.did}`) }, null, 1));
