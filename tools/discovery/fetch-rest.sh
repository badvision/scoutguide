#!/bin/bash
# Downloads posts (wp/v2) and events (tribe/events/v1) from the public WordPress REST API into
# migration-work/discovery/data/rest/{posts,events,users}/page-N.json (resumable: existing pages skipped).
D=/backups/badvision/scoutguide/repo/migration-work/discovery/data/rest
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
mkdir -p $D/posts $D/events $D/users
get() { # url out
  [ -s "$2" ] && jq -e . "$2" >/dev/null 2>&1 && return 0
  for i in 1 2 3 4; do
    curl -s -A "$UA" --max-time 120 "$1" -o "$2.tmp" && jq -e . "$2.tmp" >/dev/null 2>&1 && mv "$2.tmp" "$2" && return 0
    sleep $((i * 5))
  done
  echo "FAILED $1" >&2; rm -f "$2.tmp"; return 1
}
F='id,link,slug,date,modified,title,content,excerpt,author,categories,tags,location,yoast_head_json'
P=$(curl -s -A "$UA" -D - -o /dev/null "https://thescoutguide.com/wp-json/wp/v2/posts?per_page=100&_fields=id" | grep -i '^x-wp-totalpages' | tr -dc '0-9')
echo "posts pages: $P"
for n in $(seq 1 $P); do get "https://thescoutguide.com/wp-json/wp/v2/posts?per_page=100&page=$n&_fields=$F" $D/posts/page-$n.json; done
U=$(curl -s -A "$UA" -D - -o /dev/null "https://thescoutguide.com/wp-json/wp/v2/users?per_page=100&_fields=id" | grep -i '^x-wp-totalpages' | tr -dc '0-9')
for n in $(seq 1 ${U:-1}); do get "https://thescoutguide.com/wp-json/wp/v2/users?per_page=100&page=$n&_fields=id,name,slug" $D/users/page-$n.json; done
E=$(curl -s -A "$UA" "https://thescoutguide.com/wp-json/tribe/events/v1/events?per_page=50&start_date=1990-01-01&end_date=2035-12-31" | jq -r '.total_pages')
echo "event pages: $E"
for n in $(seq 1 $E); do get "https://thescoutguide.com/wp-json/tribe/events/v1/events?per_page=50&page=$n&start_date=1990-01-01&end_date=2035-12-31" $D/events/page-$n.json; done
echo "REST DONE $(date +%H:%M:%S)"
