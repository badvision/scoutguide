#!/bin/bash
# prepare step for one template + a compact summary of what mapping needs.
# Usage: bash prep-template.sh <template>
T=$1
cd /backups/badvision/scoutguide/repo || exit 1
CM=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-catalog-migration/scripts/catalog-migration.js
node $CM update --template "$T" --step prepare --status in_progress >/dev/null
node $CM prepare --template "$T" > migration-work/prepare-$T.json 2>&1 || { tail -5 migration-work/prepare-$T.json; exit 1; }
node $CM update --template "$T" --step prepare --status done --note "prepared" >/dev/null
node $CM update --template "$T" --step mapping --status in_progress >/dev/null
F=migration-work/catalog-template.json
jq -c '{rep: .representativeUrl, pilot: .pilotPages, needsDecision, fromLearning: (.fromLearning|length?), pages: (.pages|length)}' $F
jq -r '.blocks[] | "  block \(.name) pages=\(.pages|length) variants=\([.variants[]? | (.variant // "default")] | join("|")) parser=\(if ([input_filename] | length) > 0 then "" else "" end)"' $F
for b in $(jq -r '.blocks[].name' $F); do [ -f tools/importer/parsers/$b.js ] && echo "  parser exists: $b" || echo "  parser MISSING: $b"; done
jq -r '[.pages[] | select(.contentBackends) | .contentBackends[].domain] | group_by(.) | map("\(.[0])x\(length)") | join(", ") | "  backends: " + .' $F
