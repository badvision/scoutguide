/* eslint-disable */
/* global WebImporter */
// Import script for template "market-virtual-guide" (generated from tools/importer/page-templates.json).

import embedIssuuParser from './parsers/embed-issuu.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "market-virtual-guide",
  "urls": [
    "https://thescoutguide.com/charleston/virtualguide/",
    "https://thescoutguide.com/cincinnatinky/virtualguide/",
    "https://thescoutguide.com/hunt-country/virtualguide/",
    "https://thescoutguide.com/huntsville/virtualguide/",
    "https://thescoutguide.com/jackson/virtualguide/",
    "https://thescoutguide.com/memphis/virtualguide/",
    "https://thescoutguide.com/oklahoma-city/virtualguide/",
    "https://thescoutguide.com/park-city/virtualguide/",
    "https://thescoutguide.com/round-top/virtualguide/",
    "https://thescoutguide.com/wellington/virtualguide/"
  ],
  "description": "Market virtual guide page: embedded flipbook (Issuu) of the printed guide",
  "blocks": [
    {
      "name": "embed-issuu",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-rtxpf745b1mc"
      ],
      "pageInstances": {
        "https://thescoutguide.com/charleston/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/cincinnatinky/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/hunt-country/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/huntsville/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/jackson/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/memphis/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/oklahoma-city/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/park-city/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/round-top/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
        ],
        "https://thescoutguide.com/wellington/virtualguide/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13857.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-m5ow621hrvid.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-rtxpf745b1mc"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
        "embed-issuu"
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
    "https://thescoutguide.com/charleston/virtualguide/": [
      "#\\38 6199b1b-0003-41d7-bbbf-ee7ca191bdfc",
      "#b5d93fe6-8c0d-4d9c-b8bd-33fa19f68f65",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cincinnatinky/virtualguide/": [
      "#\\34 a0f451a-9ad9-4294-91fb-8a5b3ac4a1d0",
      "#\\35 a4a833c-7d89-40c4-bf4c-e02d6f94a483",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hunt-country/virtualguide/": [
      "#\\31 15cb73f-2b9e-4129-b995-30fd994d95a1",
      "#d58cb3e9-bd1c-4afa-83fb-8bd441254654",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/huntsville/virtualguide/": [
      "#\\35 89c2f4f-e8bb-4c52-beed-a04f5a11ef72",
      "#\\39 6a33891-2262-4171-bc36-3b195005370a",
      "body.wp-singular.market-template-default > div:nth-child(58) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "#btg-popup",
      "#btg-popup-overlay",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jackson/virtualguide/": [
      "#\\32 b0ed891-9869-47db-974e-351ba53c8ee1",
      "#aca1ba4d-41b1-45ff-bf72-9ac04e8874da",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/memphis/virtualguide/": [
      "#\\30 fd844f1-dac3-4e03-a3bd-366075371694",
      "#c3bf091f-87e7-4329-a2ac-0fef4ec1153b",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/oklahoma-city/virtualguide/": [
      "#\\38 1e7af76-5fdd-48f1-9d9e-d783c7994a3a",
      "#\\34 ff5a821-cd67-4ff0-94e4-9385bc5fa3b4",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/virtualguide/": [
      "#\\35 6839971-57a5-4531-be59-5c911ce8f2e2",
      "#\\34 9ffb5b5-d6a2-4e5a-af81-bb24b98be3b1",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/round-top/virtualguide/": [
      "#\\37 babe162-9226-4968-a055-530bfaa8b6b8",
      "#d864ddab-7c20-4d1f-a05f-87316d57ad95",
      "#btg-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/wellington/virtualguide/": [
      "#\\30 3f7d784-e669-44f7-b098-8db1953c4e17",
      "#d1962278-cd79-4dc4-b837-31324b96008d",
      "#btg-popup",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'embed-issuu': embedIssuuParser,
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
