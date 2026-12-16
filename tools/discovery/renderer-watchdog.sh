#!/bin/bash
# Memory guard for the local Playwright launch-server browser (5 GB container limit).
# Pages closed by the analyzer leave their renderer processes alive (~0.5-0.9 GB each);
# kill renderers of THIS browser only (descendants of the launch-server node process)
# that are older than MAX_AGE seconds. A single page analysis takes well under that.
MAX_AGE=${1:-150}
LOG=/backups/badvision/scoutguide/repo/migration-work/discovery/logs/watchdog.log
mkdir -p "$(dirname "$LOG")"
while :; do
  SERVER=$(pgrep -f "playwright/cli.js launch-server" | head -1)
  if [ -n "$SERVER" ]; then
    for BROWSER in $(pgrep -P "$SERVER"); do
      # renderers are grandchildren (browser -> zygote -> renderer)
      for Z in $(pgrep -P "$BROWSER"); do
        for R in $(pgrep -P "$Z"); do
          if ps -o cmd= -p "$R" | grep -q -- "--type=renderer"; then
            AGE=$(ps -o etimes= -p "$R" | tr -d ' ')
            if [ -n "$AGE" ] && [ "$AGE" -gt "$MAX_AGE" ]; then
              RSS=$(( $(ps -o rss= -p "$R" | tr -d ' ') / 1024 ))
              kill "$R" 2>/dev/null && echo "$(date '+%H:%M:%S') killed renderer $R age=${AGE}s rss=${RSS}MB mem=$(( $(cat /sys/fs/cgroup/memory.current) / 1048576 ))MB" >> "$LOG"
            fi
          fi
        done
      done
    done
  fi
  sleep 15
done
