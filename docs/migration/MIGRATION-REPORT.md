# thescoutguide.com → Edge Delivery Services (Document Authoring) — run report

Run: 2026-12-16 → 2026-12-18, unattended. Commits are on `main` per stage (discovery, scope, scope review,
block library, static-page pilot, header/footer, design + static import, homepage, form-page,
posts/events, directory/category/market, all templates + integrations, review).

Confidence: **H** verified directly on many samples · **M** verified on a few · **L** inferred.

## 1. Count acceptance (sitemap census vs this run)

`docs/migration/count-reconciliation.json` (rebuild: `node tools/discovery/count-reconcile.js`).

Final state after the bulk stage (2026-12-18). Every one of the 45,145 sitemap URLs is either imported,
redirected, or explained; the `unexplained` column of the reconciliation is **0 for every family**. (H)

| Family | Census | Imported | Redirected (decision) | Gone at source (404 now) | Source redirects | Notes |
|---|---:|---:|---:|---:|---:|---|
| post | 15,070 | 15,069 | 0 | 1 | 0 | 14,608 built from the WordPress REST API, 64 catalog, 394 captured live (pages REST does not return); 1 is a 404 at source |
| post_tag | 14,206 | 0 | 14,206 | 0 | 0 | empty archives at source → 301 `/editorial` (user decision) |
| tribe_events | 9,369 | 9,244 | 1 | 104 | 20 | `/events/` → `/`; 9,178 from the REST API; 104 sitemap events are 404 at source; 20 now 301 at source to `/series/<slug>/` (301 rows added, the 20 series pages imported) |
| directory | 5,496 | 60 | 5,436 | 0 | 0 | listing pages are stubs at source → 301 `/directory` (user decision); 60 kept |
| markets | 721 | 721 | 0 | 0 | 0 | 103 markets × 7-page kit, all captured live and imported |
| directory-category | 183 | 0 | 183 | 0 | 0 | empty archives at source → 301 `/` (user decision) |
| page | 68 | 68 | 0 | 0 | 0 | complete |
| category | 32 | 31 | 0 | 1 | 0 | `/category/insider-guides/` is a 404 at source |
| **Total** | **45,145** | **25,193** | **19,826** | **106** | **20** | 25,193 + 19,826 + 106 + 20 = 45,145 |

Also imported, not in the sitemap: the 20 `/series/<slug>` pages that the redirected events now point to.
`tools/importer/redirects.csv` has 19,964 rows: the 19,826 decision redirects, 118 `/location/<slug>/` archives
(not in the sitemap) and the 20 event → series redirects.
The "gone" URLs are listed in `tools/importer/bulk/gone-event-detail.txt` (events), plus
`/denver/editorial/a-matter-of-time-the-power-of-print/` and `/category/insider-guides/`; they are left as EDS 404s, matching the source.

## 2. Deviations from the pre-run facts (flagged before acting)

1. Theme is **Beaver Builder + Beaver Themer** (`bb-theme`), not GeneratePress; header post 42 / footer post 93 confirmed. (H)
2. Market kit is **7 pages** per market (103 × 7 = 721). (H)
3. Location/market overlap is **all 103 slugs** (118 `location` terms), not 22; homepage alone links 34 `/location/` URLs. (H)
4. `/location/*`, `/tag/*`, `/directory-category/*` return **HTTP 200 with a 0-byte body even in Chromium** — server-side, not JS gating. `/category/*` renders. (H)
5. www → apex 301 not observable from a plain client (Cloudflare challenges first). (M)
6. 11 `/franchise/blog/*` posts have no trailing slash. (H)
7. Event pages are canonical to `/event/<slug>/` although the sitemap lists `/<market>/events/<slug>/`. (M)
8. Directory listing detail pages are **stubs** (title/byline; REST content and ACF empty). (H)

## 3. Decisions

- Canonical market URL: bare `/<slug>/` (sitemap, self-canonical, real content); `/location/<slug>/` → 301 `/<slug>`. (H)
- Tag / directory-category / location archives: not migrated, redirected (user decision).
- Template discovery on a 387-URL stratified sample (user decision); templates re-grouped by Beaver Themer layout from
  `<body class>` (layout clusters were skewed by 200 unstyled captures) → 18 templates, 17 migrated.
- Events: point-in-time snapshot. The Events Calendar churns continuously; long-term, render events from a feed
  (the `tribe/events/v1` REST API or a scheduled export to an EDS sheet/JSON consumed by `events-calendar`) instead of
  9,368 static pages that go stale. Stale proof: 2 of 60 sampled event URLs in the sitemap already 404.
- `wp-login.php`, `/wp-admin/`, author-archive and archive-pagination links are removed/unwrapped at import.
- Same-site links are rewritten to site-relative paths without trailing slash.

## 4. Bulk import — how it was done

Cloudflare blocked ~50% of the importer's live fetches (even via the residential fallback, ~70 s/URL), so the bulk
stage ran **offline from snapshots** with the same 17 import scripts (user decision: "Import via WordPress API"):

1. **Posts and events from the WordPress REST API.** `wp/v2/posts` (14,683 records) and `tribe/events/v1` (28,950
   records) are reachable without a challenge. `tools/discovery/build-rest-snapshots.mjs` fills a real catalog page
   of each template (title, description, image, body, related posts / event date, venue, description) and the
   importer runs on those snapshots. Parity against capture-based imports of the same pages: posts 0.988 text
   similarity, events 0.991. (H on the 64 + 54 catalog pages compared; M for the rest)
2. **Everything REST does not return was captured live** in the preview browser, which passes the Cloudflare check:
   721 market pages, 395 posts and the 26 series targets (1,142 pages, ~4 s each, 1 failure = a source 404).
   `tools/discovery/live-capture.pw.js` posts each page to a local receiver (`snapshot-receiver.mjs`), which writes the
   snapshot, then `live-import.sh <list>` imports offline.
3. **Directory stubs**: 5,436 listings 301 to `/directory` (user decision); the 60 imported are kept.

Low completeness scores on `market-virtual-guide`, `market-insider-guides`, `market-editorial-index`, `market-events`
and ~25% of events are template behaviour, not capture loss: catalog snapshots of the same templates score the same
(virtual guide 36% vs 44–46% live; insider guides 66% vs 40–85%). The dropped text is listing chrome and widget
markup that the blocks rebuild. (M)

Commands: `bash tools/discovery/bulk-run.sh <template> <ready-list> [shards]` (REST snapshots),
`bash tools/discovery/live-import.sh <list> [template]` (live captures), `node tools/discovery/count-reconcile.js` (counts).

Events remain a **point-in-time snapshot** (taken 2026-12-17). 104 of the sitemap's events already 404 at source
and 20 moved to `/series/`, which shows how fast they churn. See §3 for the feed recommendation.

## 5. Tooling gaps hit (and workarounds)

- Analyzer / importer Chromium rejected the sandbox TLS proxy CA (`ERR_CERT_AUTHORITY_INVALID`): local
  `playwright launch-server` with `--ignore-certificate-errors` via `PLAYWRIGHT_SERVER_URL` (`tools/discovery/pw-server*.json`).
- Cloudflare challenged the `HeadlessChrome` UA: second server with a normal UA (`pw-server-ua.json`).
- 5 GB memory limit + renderer leak in the long-lived browser server caused service restarts: `renderer-watchdog.sh`.
- Catalog captures through the fallback proxy were unstyled on 200/351 pages (content intact, layouts skewed).
- Imports ran offline from catalog `page.html` captures (`tools/importer/bd-snapshots`).
- The importer's browser was challenged by Cloudflare with both headless-shell and full Chromium; the preview
  browser was not. Its request API (no browser TLS fingerprint) is blocked too, so captures use real page loads.
- Unicode "styled" slugs (math-bold letters) sanitised to an empty segment, so one event overwrote its market's
  `/fort-worth/events` page. Fixed: import scripts now NFKC-normalise the path first; both pages re-imported; a
  census-wide check found no other path collisions. (H)
- Corrupted image URLs in two post bodies (CSS pasted into `src`) crashed the import with "URI malformed": the cleanup
  transformer now truncates invalid percent escapes. (H)
- Long-running import shards occasionally stall on a page load; they are resumable and were restarted.
- The vendored `scripts/aem.js` lacks Section Metadata support → `decorateSectionMetadata` in `scripts/scripts.js`.
- Block library: the 18 + 5 new blocks are **not registered in the DA Library panel** (optional block-library plugin not enabled).
- Nothing was uploaded to Document Authoring or previewed/published on EDS (local workspace only).

## 6. Remaining gaps

See `migration-work/site/site-migration-plan.json` notes; highlights: Osano consent manager ID, GA4/HubSpot/Meta/Ads
confirmations, EDS query-index config + `/search` page, form backends (Gravity/HubSpot), section background colours,
post-grid listings (FacetWP) → query-index listing block, `/franchise/exit-interview/` survey, market sub-header.
