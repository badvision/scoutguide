#!/bin/bash
# Re-imports every catalog page of every migrated template with the current shared transformers.
cd /backups/badvision/scoutguide/repo || exit 1
for T in static-page homepage form-page editorial-post event-detail event-series directory-listing category-archive market-landing market-about market-events market-virtual-guide market-advertise market-editorial-index market-insider-guides directory-index editorial-index; do
  jq -r --arg t "$T" '.templates[] | select(.name==$t) | .urls[]' catalog/template-catalog.json > tools/importer/urls-$T-all.txt
  echo "=== $T $(wc -l < tools/importer/urls-$T-all.txt) $(date +%H:%M:%S)"
  bash tools/discovery/import-template.sh "$T" tools/importer/urls-$T-all.txt --force 2>&1 | grep -E "Completed|pages="
done
echo "ALL DONE $(date +%H:%M:%S)"
