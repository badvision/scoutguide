/* eslint-disable */
/* global WebImporter */
// Import script for template "event-series" (generated from tools/importer/page-templates.json).

import eventsCalendarParser from './parsers/events-calendar.js';
import categoryNavParser from './parsers/category-nav.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "event-series",
  "urls": [
    "https://thescoutguide.com/charleston/events/popup-bagels-at-the-dunlin/",
    "https://thescoutguide.com/charlottesville/events/charlottesville-chamber-music-festival/",
    "https://thescoutguide.com/hunt-country/events/golden-hour-at-barrel-oak/",
    "https://thescoutguide.com/park-city/events/taste-of-montage-at-montage-deer-valley/"
  ],
  "description": "Recurring event series page (The Events Calendar series): series details and the list of its occurrences",
  "blocks": [
    {
      "name": "events-calendar",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/charleston/events/popup-bagels-at-the-dunlin/": [
          "#fl-post-353287 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-header__messages.tribe-events-c-messages.tribe-common-b2.tribe-events-header__messages--mobile",
          "#fl-post-353287 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-header__events-bar.tribe-events-c-events-bar",
          "#fl-post-353287 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-c-top-bar.tribe-events-header__top-bar"
        ],
        "https://thescoutguide.com/charlottesville/events/charlottesville-chamber-music-festival/": [
          "#fl-post-171051 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-header__messages.tribe-events-c-messages.tribe-common-b2.tribe-events-header__messages--mobile",
          "#fl-post-171051 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-header__events-bar.tribe-events-c-events-bar",
          "#fl-post-171051 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-c-top-bar.tribe-events-header__top-bar"
        ],
        "https://thescoutguide.com/hunt-country/events/golden-hour-at-barrel-oak/": [
          "#fl-post-333677 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-header__events-bar.tribe-events-c-events-bar > div > div > button",
          "#fl-post-333677 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-c-top-bar.tribe-events-header__top-bar"
        ],
        "https://thescoutguide.com/park-city/events/taste-of-montage-at-montage-deer-valley/": [
          "#fl-post-231626 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-header__messages.tribe-events-c-messages.tribe-common-b2.tribe-events-header__messages--mobile",
          "#fl-post-231626 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-header__events-bar.tribe-events-c-events-bar",
          "#fl-post-231626 > div.fl-post-content.clearfix > div > section > header > div.tribe-events-c-top-bar.tribe-events-header__top-bar"
        ]
      }
    },
    {
      "name": "category-nav",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/charleston/events/popup-bagels-at-the-dunlin/": [
          "#fl-post-353287 > div.fl-post-content.clearfix > div > section > nav"
        ],
        "https://thescoutguide.com/charlottesville/events/charlottesville-chamber-music-festival/": [
          "#fl-post-171051 > div.fl-post-content.clearfix > div > section > nav"
        ],
        "https://thescoutguide.com/hunt-country/events/golden-hour-at-barrel-oak/": [
          "#fl-post-333677 > div.fl-post-content.clearfix > div > section > nav"
        ],
        "https://thescoutguide.com/park-city/events/taste-of-montage-at-montage-deer-valley/": [
          "#fl-post-231626 > div.fl-post-content.clearfix > div > section > nav"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "row-1",
      "name": "row-1",
      "selector": [
        ".fl-builder-content-primary > .fl-row:nth-child(1)",
        "#fl-main-content"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(2)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(3)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(4)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(5)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(6)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(7)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(8)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(9)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(10)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(11)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(12)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(13)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(14)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(15)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(16)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(17)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(18)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(19)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(20)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(21)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(22)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(23)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(24)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(25)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(26)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(27)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(28)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(29)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(30)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(31)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(32)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(33)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(34)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(35)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(36)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(37)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(38)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(39)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(40)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(41)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(42)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(43)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(44)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
        ".fl-builder-content-primary > .fl-row:nth-child(45)"
      ],
      "style": null,
      "blocks": [
        "events-calendar",
        "category-nav"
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
    "https://thescoutguide.com/charleston/events/popup-bagels-at-the-dunlin/": [
      "#\\34 003e459-09c4-4470-b1ee-28dd6be6fcf4",
      "#\\33 339b072-f032-4d49-a5ac-03cb4df877a8",
      "body.wp-singular.tribe_event_series-template-default > div:nth-child(89) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/charlottesville/events/charlottesville-chamber-music-festival/": [
      "#a9792c58-1b83-468c-bd39-9567f0fc18c8",
      "#\\35 149b814-0247-4ea0-8980-cbc045bed0e8",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hunt-country/events/golden-hour-at-barrel-oak/": [
      "#\\31 1fd12bd-452c-4295-87b2-2e253aae385f",
      "#\\31 5e01208-d9c1-45c4-8ad8-7e32734e05f7",
      "body.wp-singular.tribe_event_series-template-default > div:nth-child(89) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/taste-of-montage-at-montage-deer-valley/": [
      "#b31f74cd-992c-4892-b98f-dbd6876c5a98",
      "#\\32 7fd3853-0ed0-4a21-8314-3c099cba272f",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'events-calendar': eventsCalendarParser,
  'category-nav': categoryNavParser,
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
