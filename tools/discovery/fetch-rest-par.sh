#!/bin/bash
# Parallel, resumable REST download (posts, then events). Usage: bash fetch-rest-par.sh [parallel=4]
D=/backups/badvision/scoutguide/repo/migration-work/discovery/data/rest
export D UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
PAR=${1:-4}
mkdir -p $D/posts $D/events
get() {
  local url=$1 out=$2
  [ -s "$out" ] && jq -e . "$out" >/dev/null 2>&1 && return 0
  for i in 1 2 3 4; do
    curl -s -A "$UA" --max-time 180 "$url" -o "$out.tmp" && jq -e . "$out.tmp" >/dev/null 2>&1 && mv "$out.tmp" "$out" && return 0
    sleep $((i * 5))
  done
  echo "FAILED $url" >&2; rm -f "$out.tmp"
}
export -f get
F='id,link,slug,date,modified,title,content,excerpt,author,categories,tags,location,yoast_head_json'
for n in $(seq 1 147); do echo "https://thescoutguide.com/wp-json/wp/v2/posts?per_page=100&page=$n&_fields=$F $D/posts/page-$n.json"; done | xargs -P "$PAR" -L 1 bash -c 'get "$0" "$1"'
echo "posts done $(date +%H:%M:%S) $(ls $D/posts | grep -c 'json$')"
E=$(curl -s -A "$UA" "https://thescoutguide.com/wp-json/tribe/events/v1/events?per_page=50&start_date=1990-01-01&end_date=2035-12-31" | jq -r '.total_pages')
echo "event pages: $E"
for n in $(seq 1 "$E"); do echo "https://thescoutguide.com/wp-json/tribe/events/v1/events?per_page=50&page=$n&start_date=1990-01-01&end_date=2035-12-31 $D/events/page-$n.json"; done | xargs -P "$PAR" -L 1 bash -c 'get "$0" "$1"'
echo "REST DONE $(date +%H:%M:%S) events $(ls $D/events | grep -c 'json$')"
