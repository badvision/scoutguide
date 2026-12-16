#!/bin/bash
# mapping step: make mapping -> write page-templates.json entry -> selector check summary.
# Usage: bash map-and-check.sh <template> [overrides.json]
T=$1; OV=$2
cd /backups/badvision/scoutguide/repo || exit 1
CM=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-catalog-migration/scripts/catalog-migration.js
node tools/discovery/make-mapping.js "$T" $OV || exit 1
node tools/discovery/set-template-mapping.js tools/importer/mappings/$T.json || exit 1
node $CM selectors --template "$T" > migration-work/selectors-$T.json 2>&1
jq -c '{ok, blocking, pagesWithGaps, invalidSelectors}' migration-work/selectors-$T.json
R=migration-work/selector-check.json
jq -r '.pages[] | "\(.missing|length) \(.wrongBlock|length) \(.extra|length) \(.sections|length) \(.unresolved|length)"' $R | sort | uniq -c | sed 's/^/  missing wrong extra sections unresolved: /'
jq -c '[.pages[] | .missing[]?, .wrongBlock[]?] | .[0:3]' $R | cut -c1-400
