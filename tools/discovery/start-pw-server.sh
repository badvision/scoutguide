#!/bin/bash
# Starts only the local Playwright browser server (ws://localhost:3301/catalog) that trusts the
# sandbox TLS proxy (--ignore-certificate-errors). Use with:
#   env -u GO_FEATURE_FLAG_ENDPOINT PLAYWRIGHT_SERVER_URL=ws://localhost:3301/catalog node <script>
REPO=/backups/badvision/scoutguide/repo
S=/home/node/.excat-marketplaces/excat-marketplace/excat/skills/excat-catalog-pages/scripts
mkdir -p $REPO/migration-work/discovery/logs
if (exec 3<>/dev/tcp/127.0.0.1/3301) 2>/dev/null || (exec 3<>/dev/tcp/::1/3301) 2>/dev/null; then echo "already running"; exit 0; fi
nohup node $S/node_modules/playwright/cli.js launch-server --browser chromium --config $REPO/tools/discovery/pw-server.json > $REPO/migration-work/discovery/logs/pw-server.log 2>&1 &
sleep 5; cat $REPO/migration-work/discovery/logs/pw-server.log
