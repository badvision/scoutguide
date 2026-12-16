#!/bin/bash
# One-shot pipeline for a template whose parsers all exist: prepare -> node-class mapping ->
# selector check -> record mapping/infra/script -> pilot -> import the rest -> record.
# Usage: bash kit-template.sh <template> [extra-overrides.json]
T=$1; EXTRA=$2
cd /backups/badvision/scoutguide/repo || exit 1
CM=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-catalog-migration/scripts/catalog-migration.js
bash tools/discovery/prep-template.sh "$T" | head -3
bash tools/discovery/map-and-check.sh "$T" >/dev/null 2>&1   # projects blocks so node classes can be read
node tools/discovery/node-overrides.js "$T" tools/importer/mappings/$T.overrides.json 2 $EXTRA >/dev/null
bash tools/discovery/map-and-check.sh "$T" tools/importer/mappings/$T.overrides.json | tail -2
EXTRA_N=$(jq '[.pages[] | .extra[]?] | length' migration-work/selector-check.json)
echo "extra matches: $EXTRA_N"
bash tools/discovery/fast-template.sh "$T" "General instances: kit node classes shared by >=2 catalog pages ($EXTRA_N extra matches); positional row sections." | tail -3
node $CM update --template "$T" --step pilot --status done --reimports 0 --note "pilot imported from catalog snapshots" >/dev/null
node $CM update --template "$T" --step import --status in_progress >/dev/null
if [ -s tools/importer/urls-$T.txt ]; then
  bash tools/discovery/import-template.sh "$T" tools/importer/urls-$T.txt --force | tail -3
  node $CM update --template "$T" --step import --status done --note "remaining pages imported" >/dev/null
else
  node $CM update --template "$T" --step import --status skipped --note "all pages were in the pilot" >/dev/null
fi
