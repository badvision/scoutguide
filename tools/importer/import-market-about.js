/* eslint-disable */
/* global WebImporter */
// Import script for template "market-about" (generated from tools/importer/page-templates.json).

import columnsEventDetailParser from './parsers/columns-event-detail.js';
import columnsMediaParser from './parsers/columns-media.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "market-about",
  "urls": [
    "https://thescoutguide.com/charleston/about/",
    "https://thescoutguide.com/cincinnatinky/about/",
    "https://thescoutguide.com/hunt-country/about/",
    "https://thescoutguide.com/huntsville/about/",
    "https://thescoutguide.com/jackson/about/",
    "https://thescoutguide.com/memphis/about/",
    "https://thescoutguide.com/oklahoma-city/about/",
    "https://thescoutguide.com/park-city/about/",
    "https://thescoutguide.com/round-top/about/",
    "https://thescoutguide.com/wellington/about/"
  ],
  "description": "Market about page: editor introduction and market details",
  "blocks": [
    {
      "name": "columns-event-detail",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-vqngi39r4wt7",
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-7yzxm4o6ducq",
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-h2uc0dp3bqvg"
      ],
      "pageInstances": {
        "https://thescoutguide.com/hunt-country/about/": [
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-vqngi39r4wt7",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-7yzxm4o6ducq",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-h2uc0dp3bqvg"
        ],
        "https://thescoutguide.com/jackson/about/": [
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-vqngi39r4wt7",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-7yzxm4o6ducq",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-h2uc0dp3bqvg"
        ],
        "https://thescoutguide.com/memphis/about/": [
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-vqngi39r4wt7",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-7yzxm4o6ducq",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-h2uc0dp3bqvg"
        ],
        "https://thescoutguide.com/wellington/about/": [
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-vqngi39r4wt7",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-7yzxm4o6ducq",
          "#reasons-visit > div > div > div > div > div > div.fl-module.fl-module-info-box.fl-node-h2uc0dp3bqvg"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-v6q8ykzfxsdb"
      ],
      "pageInstances": {
        "https://thescoutguide.com/memphis/about/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13853.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-v6q8ykzfxsdb.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/wellington/about/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13853.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-v6q8ykzfxsdb.fl-row-default-height.fl-row-align-center"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
        "columns-event-detail",
        "columns-media"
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
    "https://thescoutguide.com/charleston/about/": [
      "#\\31 ed99ab1-958a-4ed8-9ebf-672aaf27093d",
      "#\\38 6103523-ec13-4a38-9510-fcd27c384d6f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cincinnatinky/about/": [
      "#\\32 c0bdc0f-3fe2-4b50-ab96-9f4aab1b2914",
      "#a70a625b-71c6-4d7a-8982-89721011c70d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hunt-country/about/": [
      "#\\37 b4fbdb5-a620-4e4f-a06f-7d4fc40b8fef",
      "#\\32 16d5f70-4e09-4fce-80d2-ded575b5e7b1",
      "body.wp-singular.market-template-default > div:nth-child(57) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/huntsville/about/": [
      "#ffb18284-4a14-47c5-bbaa-ce07dfdf15b9",
      "#\\35 8675f4e-048a-4b70-925e-1bedd243bbd9",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jackson/about/": [
      "#\\31 cd5dc01-1625-41c9-9447-9334ca1626f2",
      "#cde4c4ef-9318-410f-b569-998da4865849",
      "body.wp-singular.market-template-default > div:nth-child(55) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/memphis/about/": [
      "#b95bc98a-e540-4900-905b-fefb0b3284ac",
      "#\\35 63818d0-1ad5-462f-89cb-f45209c88a7d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/oklahoma-city/about/": [
      "#a425be66-56de-459f-ae68-148ed47e2aaa",
      "#\\35 c91b9c3-aa0f-491a-9132-1f89f675dd8b",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/about/": [
      "#\\34 bb60a2d-fa8a-4f2b-826b-00b70e77060b",
      "#f595ff94-feed-4454-b26a-ec21ee99769a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/round-top/about/": [
      "#\\30 ca3edb1-7078-4e90-94cc-ae1f53c13cfa",
      "#\\32 846ec8c-0473-466d-a160-f39bc16ece81",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/wellington/about/": [
      "#\\36 3a4e308-7f97-412e-ac5b-c1d056215671",
      "#d8da185f-0edc-4887-8736-0bb427b3d181",
      "body.wp-singular.market-template-default > div:nth-child(55) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'columns-event-detail': columnsEventDetailParser,
  'columns-media': columnsMediaParser,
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
