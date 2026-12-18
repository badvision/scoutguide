#!/bin/bash
# Relaunches the existing shards of one template (resumable: pages already saved are skipped).
# Usage: bash restart-shards.sh <template>
T=$1
REPO=/backups/badvision/scoutguide/repo
cd $REPO || exit 1
S=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts
L=$REPO/migration-work/bulk-logs
for f in $L/$T-shard-??; do
  [ -f "$f.log" ] && mv "$f.log" "$f.$(date +%H%M%S).log"
  setsid nohup env -u GO_FEATURE_FLAG_ENDPOINT PLAYWRIGHT_SERVER_URL=ws://localhost:3301/catalog \
    node $S/run-bulk-import.js --import-script tools/importer/import-$T.bundle.js --urls "$f" > "$f.log" 2>&1 < /dev/null &
done
echo "restarted $T shards"
