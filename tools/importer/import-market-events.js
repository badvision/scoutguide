/* eslint-disable */
/* global WebImporter */
// Import script for template "market-events" (generated from tools/importer/page-templates.json).

import eventsCalendarParser from './parsers/events-calendar.js';
import cardsBoxedParser from './parsers/cards-boxed.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "market-events",
  "urls": [
    "https://thescoutguide.com/charleston/events/",
    "https://thescoutguide.com/cincinnatinky/events/",
    "https://thescoutguide.com/hunt-country/events/",
    "https://thescoutguide.com/huntsville/events/",
    "https://thescoutguide.com/jackson/events/",
    "https://thescoutguide.com/memphis/events/",
    "https://thescoutguide.com/oklahoma-city/events/",
    "https://thescoutguide.com/park-city/events/",
    "https://thescoutguide.com/round-top/events/",
    "https://thescoutguide.com/wellington/events/"
  ],
  "description": "Market events page: the market's events calendar listing",
  "blocks": [
    {
      "name": "events-calendar",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-57hd0qu21ltc"
      ],
      "pageInstances": {
        "https://thescoutguide.com/charleston/events/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-307942.fl-builder-global-templates-locked > div > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-57hd0qu21ltc"
        ],
        "https://thescoutguide.com/cincinnatinky/events/": [
          "#fl-main-content"
        ],
        "https://thescoutguide.com/hunt-country/events/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-307942.fl-builder-global-templates-locked > div > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-57hd0qu21ltc"
        ],
        "https://thescoutguide.com/jackson/events/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-307942.fl-builder-global-templates-locked > div > div > div > div > div > div > div > div > section > header > div.tribe-events-c-top-bar.tribe-events-header__top-bar.tsg-calendar-top-bar",
          "#fl-main-content > div.fl-builder-content.fl-builder-content-307942.fl-builder-global-templates-locked > div > div > div > div > div > div > div > div > section > table"
        ],
        "https://thescoutguide.com/park-city/events/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-307942.fl-builder-global-templates-locked > div > div > div > div > div > div > div.fl-module.fl-module-html.fl-html.fl-node-57hd0qu21ltc"
        ],
        "https://thescoutguide.com/round-top/events/": [
          "#fl-main-content"
        ]
      }
    },
    {
      "name": "cards-boxed",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/hunt-country/events/": [
          "#market-events-top3"
        ],
        "https://thescoutguide.com/park-city/events/": [
          "#market-events-top3"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
        "events-calendar",
        "cards-boxed"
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
    "https://thescoutguide.com/charleston/events/": [
      "#d81f767a-caf3-496b-8729-a2eefa532001",
      "#\\30 4c20bd6-568a-4523-9be8-26c1aceadd10",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cincinnatinky/events/": [
      "#\\35 0325ee0-eb2e-40de-97a0-5fdd35df68a6",
      "#\\30 e38e72a-30fd-4594-b3ec-a27ef666f128",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hunt-country/events/": [
      "#f8efda8c-291a-4e0d-86a1-0342d049a1f6",
      "#eb78de36-c97d-46d6-a82a-75b48e846ab2",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/huntsville/events/": [
      "#\\39 97bf3c3-344e-402a-badc-9b67db5ba268",
      "#\\35 6a2a691-f574-442e-8eb0-b91e74b401fc",
      "body.wp-singular.market-template-default > div:nth-child(97) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jackson/events/": [
      "#\\36 3028335-a0a7-4f7b-a5f4-f0ae32545bca",
      "#\\34 130cd48-56c0-466f-aff1-9e398e8e8c1c",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/memphis/events/": [
      "#\\39 0256b9f-8354-4bc4-8f60-78d9a926ef8c",
      "#\\36 4cf9ca5-22e3-4957-95f5-eddb58f678d1",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/oklahoma-city/events/": [
      "#fbde0d51-943d-4b9b-8872-8dcac7d47f56",
      "#\\32 282b84b-2ce4-49ec-a517-53081abdaba6",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/": [
      "#\\34 edf48d9-df28-4372-964b-60915bc5182b",
      "#\\37 25315e7-7aca-4097-b7a3-bc1d59479ee7",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/round-top/events/": [
      "#\\33 337e263-5762-48e9-ae3f-764d2e465ae3",
      "#cd1e7529-ddb8-4467-8088-e26b616aa4ab",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/wellington/events/": [
      "#\\33 a180e1a-2ea7-43a7-9bbc-0886639f7a9e",
      "#bbae90ad-d34c-4e78-91ec-2e6092b73862",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'events-calendar': eventsCalendarParser,
  'cards-boxed': cardsBoxedParser,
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
