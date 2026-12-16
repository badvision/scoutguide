# hero-banner

Custom **hero** block. Purpose: full-bleed photo banner with headline, subline and CTA.

## Authoring (Document Authoring)

Model: `standalone`

Single block table. Content: background image | content (optional eyebrow, heading, subline, CTA link); image and content may be in one row or two.

## Supported variations

| Variation | Option class |
| --- | --- |
| Dark | `dark` |
| Boxed Text Right | `boxed-text-right` |

Without an option, a banner whose copy is longer than about 300 characters gets the `long-text` class from the block JS: a left-hand text column over the photo on desktop, plain text with the photo hidden on mobile. Short all-caps paragraphs (for example `PRINT BUILDS TRUST:`) get `hero-banner-label`; an `<hr>` in the copy renders as a half-width rule.

## Universal Editor fields

N/A (Document Authoring project)
