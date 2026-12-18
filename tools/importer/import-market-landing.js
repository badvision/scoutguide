/* eslint-disable */
/* global WebImporter */
// Import script for template "market-landing" (generated from tools/importer/page-templates.json).

import franchiseFormParser from './parsers/franchise-form.js';
import cardsMosaicParser from './parsers/cards-mosaic.js';
import columnsMediaParser from './parsers/columns-media.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import newsletterSignupParser from './parsers/newsletter-signup.js';
import columnsTextParser from './parsers/columns-text.js';
import heroBannerParser from './parsers/hero-banner.js';
import columnsEventDetailParser from './parsers/columns-event-detail.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "market-landing",
  "urls": [
    "https://thescoutguide.com/charleston/",
    "https://thescoutguide.com/cincinnatinky/",
    "https://thescoutguide.com/hunt-country/",
    "https://thescoutguide.com/huntsville/",
    "https://thescoutguide.com/jackson/",
    "https://thescoutguide.com/memphis/",
    "https://thescoutguide.com/oklahoma-city/",
    "https://thescoutguide.com/park-city/",
    "https://thescoutguide.com/round-top/",
    "https://thescoutguide.com/wellington/"
  ],
  "description": "Market (city guide) landing page: city hero, intro and teaser sections for the market's editorial, events and directory",
  "blocks": [
    {
      "name": "franchise-form",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/charleston/": [
          "#gform_wrapper_1"
        ],
        "https://thescoutguide.com/cincinnatinky/": [
          "#gform_wrapper_1"
        ],
        "https://thescoutguide.com/hunt-country/": [
          "#gform_wrapper_1"
        ],
        "https://thescoutguide.com/jackson/": [
          "#gform_wrapper_1"
        ],
        "https://thescoutguide.com/park-city/": [
          "#gform_wrapper_1"
        ],
        "https://thescoutguide.com/wellington/": [
          "#gform_wrapper_1"
        ]
      }
    },
    {
      "name": "cards-mosaic",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-ay2gj3h1lmb8",
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-t9vnxlgf87ob"
      ],
      "pageInstances": {
        "https://thescoutguide.com/huntsville/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-9xy6h5swnvtc.fl-row-default-height.fl-row-align-center.post-cards-row-markets > div > div > div.fl-col-group.fl-node-ay2gj3h1lmb8",
          "#market-homepage-v2-insider-guides > div > div > div.fl-col-group.fl-node-t9vnxlgf87ob"
        ],
        "https://thescoutguide.com/memphis/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-9xy6h5swnvtc.fl-row-default-height.fl-row-align-center.post-cards-row-markets > div > div > div.fl-col-group.fl-node-ay2gj3h1lmb8",
          "#market-homepage-v2-insider-guides > div > div > div.fl-col-group.fl-node-t9vnxlgf87ob"
        ],
        "https://thescoutguide.com/oklahoma-city/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-9xy6h5swnvtc.fl-row-default-height.fl-row-align-center.post-cards-row-markets > div > div > div.fl-col-group.fl-node-ay2gj3h1lmb8",
          "#market-homepage-v2-insider-guides > div > div > div.fl-col-group.fl-node-t9vnxlgf87ob"
        ],
        "https://thescoutguide.com/round-top/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-9xy6h5swnvtc.fl-row-default-height.fl-row-align-center.post-cards-row-markets > div > div > div.fl-col-group.fl-node-ay2gj3h1lmb8",
          "#market-homepage-v2-insider-guides > div > div > div.fl-col-group.fl-node-t9vnxlgf87ob"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-a5z8vb46dctp"
      ],
      "pageInstances": {
        "https://thescoutguide.com/huntsville/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-a5z8vb46dctp.fl-row-custom-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/memphis/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-a5z8vb46dctp.fl-row-custom-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/oklahoma-city/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-a5z8vb46dctp.fl-row-custom-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/round-top/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-a5z8vb46dctp.fl-row-custom-height.fl-row-align-center"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-ay54h26rmw80"
      ],
      "pageInstances": {
        "https://thescoutguide.com/huntsville/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-ay54h26rmw80.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/oklahoma-city/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-ay54h26rmw80.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/round-top/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-ay54h26rmw80.fl-row-default-height.fl-row-align-center"
        ]
      }
    },
    {
      "name": "newsletter-signup",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-zj4ymeuq50bw"
      ],
      "pageInstances": {
        "https://thescoutguide.com/huntsville/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-zj4ymeuq50bw.fl-row-custom-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/memphis/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-zj4ymeuq50bw.fl-row-custom-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/oklahoma-city/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-zj4ymeuq50bw.fl-row-custom-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/round-top/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-zj4ymeuq50bw.fl-row-custom-height.fl-row-align-center"
        ]
      }
    },
    {
      "name": "columns-text",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-txs8ckziqjn1"
      ],
      "pageInstances": {
        "https://thescoutguide.com/huntsville/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-d7n469m0a8ys.fl-row-custom-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-txs8ckziqjn1"
        ],
        "https://thescoutguide.com/memphis/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-d7n469m0a8ys.fl-row-custom-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-txs8ckziqjn1"
        ],
        "https://thescoutguide.com/oklahoma-city/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-d7n469m0a8ys.fl-row-custom-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-txs8ckziqjn1"
        ],
        "https://thescoutguide.com/round-top/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-d7n469m0a8ys.fl-row-custom-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-txs8ckziqjn1"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-ktz4loa9xig8"
      ],
      "pageInstances": {
        "https://thescoutguide.com/huntsville/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-ktz4loa9xig8.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/memphis/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-ktz4loa9xig8.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/oklahoma-city/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-ktz4loa9xig8.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/round-top/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-ktz4loa9xig8.fl-row-default-height.fl-row-align-center"
        ]
      }
    },
    {
      "name": "columns-event-detail",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/memphis/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-330730.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-ay54h26rmw80.fl-row-default-height.fl-row-align-center"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "row-1",
      "name": "row-1",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(1)",
        "#fl-main-content"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-2",
      "name": "row-2",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(2)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-3",
      "name": "row-3",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(3)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-4",
      "name": "row-4",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(4)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-5",
      "name": "row-5",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(5)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-6",
      "name": "row-6",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(6)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-7",
      "name": "row-7",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(7)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-8",
      "name": "row-8",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(8)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-9",
      "name": "row-9",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(9)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-10",
      "name": "row-10",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(10)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-11",
      "name": "row-11",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(11)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-12",
      "name": "row-12",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(12)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-13",
      "name": "row-13",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(13)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-14",
      "name": "row-14",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(14)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-15",
      "name": "row-15",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(15)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-16",
      "name": "row-16",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(16)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-17",
      "name": "row-17",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(17)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-18",
      "name": "row-18",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(18)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-19",
      "name": "row-19",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(19)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-20",
      "name": "row-20",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(20)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-21",
      "name": "row-21",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(21)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-22",
      "name": "row-22",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(22)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-23",
      "name": "row-23",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(23)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-24",
      "name": "row-24",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(24)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-25",
      "name": "row-25",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(25)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-26",
      "name": "row-26",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(26)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-27",
      "name": "row-27",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(27)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-28",
      "name": "row-28",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(28)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-29",
      "name": "row-29",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(29)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-30",
      "name": "row-30",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(30)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-31",
      "name": "row-31",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(31)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-32",
      "name": "row-32",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(32)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-33",
      "name": "row-33",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(33)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-34",
      "name": "row-34",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(34)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-35",
      "name": "row-35",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(35)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-36",
      "name": "row-36",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(36)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-37",
      "name": "row-37",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(37)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-38",
      "name": "row-38",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(38)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-39",
      "name": "row-39",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(39)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-40",
      "name": "row-40",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(40)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-41",
      "name": "row-41",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(41)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-42",
      "name": "row-42",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(42)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-43",
      "name": "row-43",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(43)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-44",
      "name": "row-44",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(44)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    },
    {
      "id": "row-45",
      "name": "row-45",
      "selector": [
        ":is(.fl-builder-content-primary, #fl-main-content > .fl-builder-content) > .fl-row:nth-child(45)"
      ],
      "style": null,
      "blocks": [
        "franchise-form",
        "cards-mosaic",
        "columns-media",
        "cards-teaser",
        "newsletter-signup",
        "columns-text",
        "hero-banner",
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button",
        ".fl-module-fl-post-content",
        ".fl-post-content"
      ]
    }
  ],
  "pageCleanup": {
    "https://thescoutguide.com/charleston/": [
      "#\\30 a66fa40-759d-43b4-95c0-882e3ef14e1c",
      "#\\33 818f7a8-b5f0-40c1-97aa-c6c3f532f7cd",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cincinnatinky/": [
      "#e2674ce8-d0cc-42a8-bcb4-158e2bdbcd51",
      "#b9def236-f0f6-4818-ac8b-05dbcc30a468",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hunt-country/": [
      "#db7cf89d-bf21-4049-86ef-68c251a52a29",
      "#\\38 f55efa7-6225-4a00-95a5-079b80f152b9",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/huntsville/": [
      "#dcc683f2-4079-4c77-98b0-db1f097bbd31",
      "#ff839577-8348-42c5-82b5-a3cf92e8d228",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jackson/": [
      "#\\36 d9976d7-a66f-4d48-8d44-58ad0c4e39f3",
      "#c0564248-c41e-4bb0-948e-681cc0aec4b9",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/memphis/": [
      "#\\38 6c425f6-ed36-4293-9870-4ea4a69bb945",
      "#ace88ffc-fb32-4cbf-8e22-dd3047f3bdcf",
      "body.wp-singular.market-template-default > div:nth-child(60) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/oklahoma-city/": [
      "#\\33 2b24ed4-d4ba-4f3c-8ba4-9c7a917d3715",
      "#d1b93692-c2b9-4ab0-9415-e07e2f2a6409",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/": [
      "#\\39 c2d5647-42a9-42c0-9c78-bb10fe941c73",
      "#bbb2c5da-59d9-420f-930a-3e7943635a16",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/round-top/": [
      "#\\34 cfad287-8dc8-4478-958e-7a213e9b0f66",
      "#\\37 db47c7d-539d-4537-a18c-c2e2f8613956",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/wellington/": [
      "#\\33 527e142-daab-4447-bb45-4f5a3390769a",
      "#\\33 5ef1661-47dc-4331-a6cf-4882a67eacdc",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'franchise-form': franchiseFormParser,
  'cards-mosaic': cardsMosaicParser,
  'columns-media': columnsMediaParser,
  'cards-teaser': cardsTeaserParser,
  'newsletter-signup': newsletterSignupParser,
  'columns-text': columnsTextParser,
  'hero-banner': heroBannerParser,
  'columns-event-detail': columnsEventDetailParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [scoutguideSectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [scoutguideCleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    // Page metadata: the importer's head-derived fields plus the template name (drives template
    // styling, e.g. the transparent homepage header).
    const meta = WebImporter.Blocks.getMetadata(document);
    meta.Template = PAGE_TEMPLATE.name;
    main.append(WebImporter.Blocks.getMetadataBlock(document, meta));
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    // Decode + NFKC so slugs written in Unicode "styled" letters (e.g. math bold) map to ASCII
    // instead of sanitizing to an empty segment (which would overwrite the parent page).
    let docPath = rawPath;
    try { docPath = decodeURIComponent(rawPath).normalize('NFKC'); } catch (e) { /* keep encoded */ }
    if (docPath.includes('%')) docPath = rawPath;
    const path = WebImporter.FileUtils.sanitizePath(docPath === '' ? '/index' : docPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
