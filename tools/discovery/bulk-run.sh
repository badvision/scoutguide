#!/bin/bash
# Sharded, resumable offline bulk import of snapshot-ready URLs for one template.
# Pages already in content/ are skipped (no --force), so a restart resumes where it stopped.
# Usage: bash bulk-run.sh <template> <ready-urls.txt> [shards=3]
T=$1; URLS=$2; N=${3:-3}
REPO=/backups/badvision/scoutguide/repo
cd $REPO || exit 1
S=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts
L=$REPO/migration-work/bulk-logs; mkdir -p $L
[ -f tools/importer/import-$T.bundle.js ] || bash $S/aem-import-bundle.sh --importjs tools/importer/import-$T.js >/dev/null 2>&1
split -n l/$N -d "$URLS" $L/$T-shard-
for f in $L/$T-shard-*; do
  [[ $f == *.log ]] && continue
  setsid nohup env -u GO_FEATURE_FLAG_ENDPOINT PLAYWRIGHT_SERVER_URL=ws://localhost:3301/catalog \
    node $S/run-bulk-import.js --import-script tools/importer/import-$T.bundle.js --urls $f > $f.log 2>&1 < /dev/null &
done
echo "started $N shards for $T ($(wc -l < $URLS) urls)"
