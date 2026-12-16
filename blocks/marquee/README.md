# marquee

Custom **custom** block. Purpose: dark band of short stats scrolling as a ticker, or a static row of labelled links.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: a list of items (or one item per cell/paragraph); alt: a label item followed by links.

Default scrolls continuously at the source pace (12 items per 130s), pauses on hover/focus, and is a static scrollable row under `prefers-reduced-motion: reduce`. Alt renders the first unlinked item as a gold label; items stack on mobile and sit in a divided row from 900px.

## Supported variations

| Variation | Option class |
| --- | --- |
| Alt | `alt` |

## Universal Editor fields

N/A (Document Authoring project)
