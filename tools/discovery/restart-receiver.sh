#!/bin/bash
cd /backups/badvision/scoutguide/repo || exit 1
pkill -f 'discovery/[s]napshot-receiver'
sleep 1
setsid nohup node tools/discovery/snapshot-receiver.mjs > migration-work/discovery/logs/snapshot-receiver.out 2>&1 < /dev/null &
