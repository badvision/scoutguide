#!/bin/bash
# Downloads the Yoast sitemap index + 51 children (untrusted data, parsed with grep only)
# and writes per-family counts + one URL list per family.
D=/backups/badvision/scoutguide/repo/migration-work/discovery/data
OUT=$D/sitemaps
mkdir -p "$OUT" "$D/families"
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
curl -s -A "$UA" https://thescoutguide.com/sitemap_index.xml -o "$OUT/index.xml"
grep -o '<loc>[^<]*</loc>' "$OUT/index.xml" | sed -e 's#<loc>##' -e 's#</loc>##' > "$OUT/children.txt"
while read -r u; do
  f=$(basename "$u")
  [ -s "$OUT/$f" ] || curl -s -A "$UA" "$u" -o "$OUT/$f"
done < "$OUT/children.txt"
rm -f "$D"/families/*.txt
for f in $(xargs -n1 basename < "$OUT/children.txt"); do
  fam=$(echo "$f" | sed -E 's/-sitemap[0-9]*\.xml$//')
  grep -o '<loc>[^<]*</loc>' "$OUT/$f" | sed -e 's#<loc>##' -e 's#</loc>##' >> "$D/families/$fam.txt"
done
{
  echo "family,urls"
  for f in "$D"/families/*.txt; do echo "$(basename "$f" .txt),$(wc -l < "$f")"; done
  echo "TOTAL,$(cat "$D"/families/*.txt | wc -l)"
} > "$D/census.csv"
cat "$D/census.csv"
