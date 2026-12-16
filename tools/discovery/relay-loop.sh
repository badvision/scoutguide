#!/bin/bash
# Calls run-analysis-relay.js repeatedly (same env as the batch so a relaunch keeps the
# local browser server) for up to $1 seconds; stops early on exit 0/1 or a crash line.
C=/backups/badvision/scoutguide/repo/catalog
P=$(jq -r .pluginRoot $C/.catalog-config.json)
MAX=${1:-270}
START=$(date +%s)
while :; do
  OUT=$(env -u GO_FEATURE_FLAG_ENDPOINT PLAYWRIGHT_SERVER_URL=ws://localhost:3301/catalog node "$P/skills/excat-site-catalog/scripts/run-analysis-relay.js" "$C" 2>/dev/null)
  RC=$?
  CL=$(echo "$OUT" | jq -r '.crashLine // empty' 2>/dev/null)
  if [ -n "$CL" ]; then echo "CRASH: $CL"; fi
  if [ "$RC" -ne 2 ] || [ -n "$CL" ]; then break; fi
  if [ $(( $(date +%s) - START )) -ge "$MAX" ]; then break; fi
  sleep 10
done
echo "chatLine: $(echo "$OUT" | jq -r '.chatLine // empty' 2>/dev/null)"
echo "failureLine: $(echo "$OUT" | jq -r '.failureLine // empty' 2>/dev/null | cut -c1-200)"
echo "EXIT=$RC mem_now_MB=$(( $(cat /sys/fs/cgroup/memory.current) / 1048576 )) mem_peak_MB=$(( $(cat /sys/fs/cgroup/memory.peak) / 1048576 ))"
echo "$OUT" | jq -c '{kind, activeForm}' 2>/dev/null
jq -r '[.["analysis-urls-checklist"].pages[]?.status] | group_by(.) | map("\(.[0]) \(length)") | join(", ")' $C/urls-checklist.json
