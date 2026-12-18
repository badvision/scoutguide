#!/bin/bash
# Offline import of captured (snapshot-ready, not yet imported) pages for one bulk list.
# Usage: bash live-import.sh <list> [template=list]
LIST=$1; T=${2:-$1}
REPO=/backups/badvision/scoutguide/repo; cd $REPO || exit 1
S=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts
L=$REPO/migration-work/bulk-logs
node tools/discovery/ready-live.mjs $LIST
cp migration-work/ready-live-$LIST.txt $L/live-$LIST
[ -f tools/importer/import-$T.bundle.js ] || bash $S/aem-import-bundle.sh --importjs tools/importer/import-$T.js >/dev/null 2>&1
[ -f "$L/live-$LIST.log" ] && mv "$L/live-$LIST.log" "$L/live-$LIST.$(date +%H%M%S).log"
setsid nohup env -u GO_FEATURE_FLAG_ENDPOINT PLAYWRIGHT_SERVER_URL=ws://localhost:3301/catalog \
  node $S/run-bulk-import.js --import-script tools/importer/import-$T.bundle.js --urls $L/live-$LIST > $L/live-$LIST.log 2>&1 < /dev/null &
