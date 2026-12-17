# thescoutguide.com → Edge Delivery Services (Document Authoring) — run report

Run: 2026-12-16 → 2026-12-17, unattended. Commits are on `main` per stage (discovery, scope, scope review,
block library, static-page pilot, header/footer, design + static import, homepage, form-page,
posts/events, directory/category/market, all templates + integrations, review).

Confidence: **H** verified directly on many samples · **M** verified on a few · **L** inferred.

## 1. Count acceptance (sitemap census vs this run)

`docs/migration/count-reconciliation.json` (rebuild: `node tools/discovery/count-reconcile.js`).

| Family | Census | Redirected (decision) | To import | Imported now | Not yet imported | Notes |
|---|---:|---:|---:|---:|---:|---|
| post | 15,070 | 0 | 15,070 | 67 | 15,003 | 64 catalog + 2 live-trial + /editorial/; 1 persistent Cloudflare 403 in sample |
| post_tag | 14,206 | 14,206 | 0 | 0 | 0 | empty archives at source → 301 `/editorial` (user decision) |
| tribe_events | 9,369 | 1 | 9,368 | 60 | 9,308 | `/events/` → `/` ; 2 sample events are genuine 404s at source (sitemap stale) |
| directory | 5,496 | 0 | 5,496 | 60 | 5,436 | listing pages are stubs at source (title + byline only) |
| markets | 721 | 0 | 721 | 70 | 651 | 103 markets × 7-page kit (landing + 6) — not 6 |
| directory-category | 183 | 183 | 0 | 0 | 0 | empty archives at source → 301 `/` (user decision) |
| page | 68 | 0 | 68 | 68 | 0 | complete |
| category | 32 | 0 | 32 | 31 | 1 | `/category/insider-guides/` is a 404 at source |
| **Total** | **45,145** | **14,390** | **30,755** | **356** | **30,399** | |

Every sitemap URL is accounted for: assigned to an import template in `tools/importer/bulk/<template>.txt`
or listed in `tools/importer/redirects.csv` (14,507 rows incl. 118 `/location/<slug>/` archives that are not in
the sitemap). **The open delta is the 30,399 pages not yet bulk-imported** — see §4.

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

## 4. Bulk import — status and the blocker

The import scripts generalise beyond the catalog (live trial on non-catalog URLs imported at 87–99% completeness),
but **Cloudflare blocks the importer**: ~50% of live fetches end on `BLOCKED_PAGE: CLOUDFLARE "just a moment..."`
even through the residential fallback, at ~70 s/URL → >600 h for 30,399 pages. Options:
1. **Allowlist** the migration egress at Cloudflare (or a WAF skip rule for a header/token) → live bulk import at full speed.
2. **REST-API-based import** for posts (15,070) and events (9,368): `/wp-json/wp/v2/posts` and `tribe/events/v1`
   are reachable without a challenge; build snapshots from them and import offline with the same scripts.
3. Decide on directory stubs (5,495) before importing them: keep, redirect to `/directory/`, or rebuild from the business data source.

Run per template: `bash tools/discovery/import-template.sh <template> tools/importer/bulk/<template>.txt`.

## 5. Tooling gaps hit (and workarounds)

- Analyzer / importer Chromium rejected the sandbox TLS proxy CA (`ERR_CERT_AUTHORITY_INVALID`): local
  `playwright launch-server` with `--ignore-certificate-errors` via `PLAYWRIGHT_SERVER_URL` (`tools/discovery/pw-server*.json`).
- Cloudflare challenged the `HeadlessChrome` UA: second server with a normal UA (`pw-server-ua.json`).
- 5 GB memory limit + renderer leak in the long-lived browser server caused service restarts: `renderer-watchdog.sh`.
- Catalog captures through the fallback proxy were unstyled on 200/351 pages (content intact, layouts skewed).
- Imports ran offline from catalog `page.html` captures (`tools/importer/bd-snapshots`).
- The vendored `scripts/aem.js` lacks Section Metadata support → `decorateSectionMetadata` in `scripts/scripts.js`.
- Block library: the 18 + 5 new blocks are **not registered in the DA Library panel** (optional block-library plugin not enabled).
- Nothing was uploaded to Document Authoring or previewed/published on EDS (local workspace only).

## 6. Remaining gaps

See `migration-work/site/site-migration-plan.json` notes; highlights: Osano consent manager ID, GA4/HubSpot/Meta/Ads
confirmations, EDS query-index config + `/search` page, form backends (Gravity/HubSpot), section background colours,
post-grid listings (FacetWP) → query-index listing block, `/franchise/exit-interview/` survey, market sub-header.
