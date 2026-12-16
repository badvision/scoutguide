#!/bin/bash
# Generate + bundle import-<template>.js, stage catalog snapshots for the URLs, run the bulk importer
# offline from those snapshots, and print a completeness summary.
# Usage: bash import-template.sh <template> <urls.txt> [--force]
T=$1; URLS=$2; FORCE=$3
cd /backups/badvision/scoutguide/repo || exit 1
S=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-content-import/scripts
node tools/discovery/gen-import-script.js "$T" || exit 1
node --check tools/importer/import-$T.js || exit 1
bash $S/aem-import-bundle.sh --importjs tools/importer/import-$T.js >/dev/null 2>&1 || { echo "bundle failed"; exit 1; }
node tools/discovery/stage-snapshots.mjs "$URLS"
LOG=migration-work/import-$T.log
timeout 3000 env -u GO_FEATURE_FLAG_ENDPOINT PLAYWRIGHT_SERVER_URL=ws://localhost:3301/catalog \
  node $S/run-bulk-import.js --import-script tools/importer/import-$T.bundle.js --urls "$URLS" $FORCE > $LOG 2>&1
echo "exit=$?"
grep -a -E "\[Bulk Import\] Completed" $LOG
grep -a -o "Content completeness [0-9.]*%" $LOG | awk '{v=$3+0; n++; s+=v; if(v>=90)a++; else if(v>=75)b++; else c++} END {printf "pages=%d avg=%.1f >=90:%d 75-90:%d <75:%d\n", n, (n?s/n:0), a+0, b+0, c+0}'
grep -a -E "Content completeness|✅ Saved|❌" $LOG | paste - - | sed -E 's/.*completeness ([0-9.]+)%.*Saved content\/([^ ]*)\.plain\.html.*/\1 \2/' | sort -n | head -5
