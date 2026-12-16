# thescoutguide.com — discovery findings (2026-12-16)

Confidence: **H** = verified directly, multiple samples; **M** = verified on a few samples; **L** = inferred.

## Census (sitemap) — matches the pre-run facts exactly (H)

`/sitemap.xml` → 301 → `/sitemap_index.xml`, 51 child sitemaps, 45,145 URLs, 0 duplicates.
See `docs/migration/census.csv` (rebuilt by `tools/discovery/census.sh`).

| Family | URLs | URL shapes |
|---|---:|---|
| post | 15,070 | 11,358 `/<market>/editorial/<slug>/`, 3,701 `/<slug>/`, 11 `/franchise/blog/<slug>` (**no trailing slash**) |
| post_tag | 14,206 | `/tag/<slug>/` |
| tribe_events | 9,369 | 8,903 `/<market>/events/<slug>/`, 465 `/event/<slug>/`, 1 `/events/` (redirects to `/`) |
| directory | 5,496 | `/directory/<slug>/` |
| markets | 721 | 103 `/<market>/` + 6 sub-pages each (about, events, virtualguide, advertise, editorial, insider-guides) = **7-page kit** |
| directory-category | 183 | `/directory-category/<slug>/` |
| page | 68 | statics incl. `/`, `/franchise/*`, `/member/*` |
| category | 32 | `/category/<slug>/` |

## Disagreements with the pre-run facts block

1. **Theme** (H): Beaver Builder theme (`bb-theme` + child) with Beaver Themer layouts, not GeneratePress. Global header post-id 42 and footer post-id 93 are confirmed (`fl-builder-content-42` / `-93`).
2. **Market kit size** (H): 7 pages per market (landing + 6), not 6. 103 × 7 = 721 — the family total is unchanged.
3. **Location/market overlap** (H): all 103 market slugs exist as `location` taxonomy terms (118 terms, all top-level), not 22. The homepage alone links 34 distinct `/location/<slug>/` URLs.
4. **www → apex 301** (M): could not be observed from a plain client — Cloudflare answers the www host with the 403 challenge before any redirect.
5. **Trailing slash** (H): holds for every URL except the 11 `/franchise/blog/*` posts.

## Fetch behaviour

- Plain HTTP clients: 403 + `cf-mitigated: challenge` on all HTML (H). Sitemaps, robots.txt and `/wp-json/` answer 200.
- Real Chromium passes Cloudflare (H), but under load ~1 in 4 page loads gets a 403 challenge; the analyzer retries those through its Bright Data fallback (M).
- **Empty archives** (H, 10/10 samples, real Chromium, 0-byte body with HTTP 200): `/tag/*`, `/directory-category/*`, `/location/*`. This is the server, not JS gating. `/category/*` archives render normally.
- **Event canonical mismatch** (M): sitemap lists `/<market>/events/<slug>/` but the page's `<link rel=canonical>` is `/event/<slug>/`.
- `wp-login.php` links appear in the rendered homepage (2 links) but in no sitemap (H). Excluded.

## Decisions

- **Market vocabulary**: bare `/<slug>/` is canonical (sitemap-listed, self-canonical, real content); `/location/<slug>/` returns an empty body → 301 to `/<slug>/`. Confidence H.
- **Archives** (user, 2026-12-16): don't migrate tag / directory-category / location archives; 301 `/location/<slug>/` → `/<slug>/`, `/tag/*` → `/blog/`, `/directory-category/*` → `/`. Migrate the 32 category archives as listing pages.
- **Template discovery scope** (user, 2026-12-16): stratified sample of 387 URLs (`docs/migration/sample-urls.txt`, built by `tools/discovery/build-sample.js`) instead of 45,145. Measured analyzer throughput was 4–8 pages/min (~6 days for the full site).
- **Events**: point-in-time snapshot at import time. The Events Calendar churns continuously, so a long-term answer is a live feed (an events JSON index or the `tribe/events/v1` REST API rendered by a block) instead of 9,369 static pages; to be confirmed with the site owner.

## Tooling gaps hit

- Catalog analyzer Chromium rejected the sandbox TLS proxy CA (`ERR_CERT_AUTHORITY_INVALID` on every page). Workaround: a local `playwright launch-server` with `--ignore-certificate-errors` (`tools/discovery/pw-server.json`, `tools/discovery/start-analysis.sh`), connected through the documented `PLAYWRIGHT_SERVER_URL` local-dev path. The stealth plugin isn't applied on that path.
- Service restarts kill background jobs and clear `/tmp`; helpers live in this folder and `start-analysis.sh` resumes the batch.
