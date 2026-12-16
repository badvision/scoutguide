#!/bin/bash
# (Re)starts the local Playwright browser server (trusts the sandbox TLS proxy via
# --ignore-certificate-errors) and the catalog batch analyzer pointed at it.
# Needed because the analyzer's own Chromium rejects the proxy CA (ERR_CERT_AUTHORITY_INVALID).
REPO=/backups/badvision/scoutguide/repo
D=$REPO/migration-work/discovery
C=$REPO/catalog
P=$(jq -r .pluginRoot $C/.catalog-config.json)
S=$P/skills/excat-catalog-pages/scripts
mkdir -p $D/logs
if ! (exec 3<>/dev/tcp/127.0.0.1/3301) 2>/dev/null && ! (exec 3<>/dev/tcp/::1/3301) 2>/dev/null; then
  nohup node $S/node_modules/playwright/cli.js launch-server --browser chromium --config $REPO/tools/discovery/pw-server.json > $D/logs/pw-server.log 2>&1 &
  sleep 5
fi
echo "pw-server: $(cat $D/logs/pw-server.log 2>/dev/null | head -1)"
STATE=$(node --input-type=module -e "import { getBatchLockState } from '$S/catalog-batch-lock.js'; console.log(getBatchLockState(process.argv[1]));" "$C")
echo "batch lock: $STATE"
if [ "$STATE" = "running" ] || [ "$STATE" = "hung" ]; then exit 0; fi
pgrep -f renderer-watchdog.sh >/dev/null || nohup bash $REPO/tools/discovery/renderer-watchdog.sh 60 >/dev/null 2>&1 &
EXTRA=("$@")
env -u GO_FEATURE_FLAG_ENDPOINT PLAYWRIGHT_SERVER_URL=ws://localhost:3301/catalog nohup node "$S/catalog-batch-analyze.js" "$C" --resume-selection "${EXTRA[@]}" >> "$C/catalog.log" 2>&1 &
sleep 8
pgrep -f catalog-batch-analyze.js >/dev/null && echo "batch running" || echo "batch NOT running"
