#!/bin/bash
# Imported-vs-census progress (from content/ files) + running shard count.
cd /backups/badvision/scoutguide/repo || exit 1
node tools/discovery/count-reconcile.js 2>/dev/null | jq -r '.families | "posts \(.post.imported)/\(.post.toImport)  events \(.tribe_events.imported)/\(.tribe_events.toImport)  markets \(.markets.imported)/\(.markets.toImport)"'
echo "shards running: $(pgrep -fc '[r]un-bulk-import.js')  anon MB: $(awk '/^anon /{print int($2/1048576)}' /sys/fs/cgroup/memory.stat)  $(date +%H:%M)"
