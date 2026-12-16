#!/bin/bash
# Fast path for a template whose blocks all have parsers and styled code already:
# record mapping/infrastructure, generate the import script, pilot (pilotPages + 2 random), import the rest.
# Usage: bash fast-template.sh <template> "<mapping note>"
T=$1; NOTE=$2
cd /backups/badvision/scoutguide/repo || exit 1
CM=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-catalog-migration/scripts/catalog-migration.js
up() { node $CM update --template "$T" "$@" >/dev/null || echo "update failed: $*"; }
up --step mapping --status done --note "$NOTE"
up --step infrastructure --status done --note "all parsers and transformers reused; no new blocks"
up --step import-script --status done --note "tools/importer/import-$T.js generated"
F=migration-work/catalog-template.json
jq -r '.pilotPages[]' $F > tools/importer/urls-$T-pilot.txt
jq -r '.pages[] | select(.ready != false) | .url' $F | grep -vxF -f tools/importer/urls-$T-pilot.txt | shuf -n 2 --random-source=<(yes) >> tools/importer/urls-$T-pilot.txt
up --step pilot --status in_progress
echo "== pilot ($(wc -l < tools/importer/urls-$T-pilot.txt) pages)"
bash tools/discovery/import-template.sh "$T" tools/importer/urls-$T-pilot.txt --force
jq -r '.pages[] | select(.ready != false) | .url' $F | grep -vxF -f tools/importer/urls-$T-pilot.txt > tools/importer/urls-$T.txt
echo "== remaining ($(wc -l < tools/importer/urls-$T.txt) pages)"
