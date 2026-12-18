/* eslint-disable */
/* global WebImporter */
// Import script for template "market-advertise" (generated from tools/importer/page-templates.json).

import columnsMediaParser from './parsers/columns-media.js';
import embedIssuuParser from './parsers/embed-issuu.js';
import heroBannerParser from './parsers/hero-banner.js';
import columnsEventDetailParser from './parsers/columns-event-detail.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import franchiseFormParser from './parsers/franchise-form.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "market-advertise",
  "urls": [
    "https://thescoutguide.com/charleston/advertise/",
    "https://thescoutguide.com/cincinnatinky/advertise/",
    "https://thescoutguide.com/hunt-country/advertise/",
    "https://thescoutguide.com/huntsville/advertise/",
    "https://thescoutguide.com/jackson/advertise/",
    "https://thescoutguide.com/memphis/advertise/",
    "https://thescoutguide.com/oklahoma-city/advertise/",
    "https://thescoutguide.com/park-city/advertise/",
    "https://thescoutguide.com/round-top/advertise/",
    "https://thescoutguide.com/wellington/advertise/"
  ],
  "description": "Market advertise page: advertising pitch and inquiry form",
  "blocks": [
    {
      "name": "columns-media",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/charleston/advertise/": [
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-3.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-4.fl-slide-text-right"
        ],
        "https://thescoutguide.com/cincinnatinky/advertise/": [
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-3.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-4.fl-slide-text-right"
        ],
        "https://thescoutguide.com/hunt-country/advertise/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13855.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-91z40et3u2jy.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/jackson/advertise/": [
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-3.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-4.fl-slide-text-right"
        ],
        "https://thescoutguide.com/memphis/advertise/": [
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-3.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-4.fl-slide-text-right"
        ],
        "https://thescoutguide.com/oklahoma-city/advertise/": [
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-3.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-4.fl-slide-text-right"
        ],
        "https://thescoutguide.com/park-city/advertise/": [
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-3.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-4.fl-slide-text-right"
        ],
        "https://thescoutguide.com/round-top/advertise/": [
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-3.fl-slide-text-right",
          "#advertise > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-4.fl-slide-text-right"
        ]
      }
    },
    {
      "name": "embed-issuu",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/charleston/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/cincinnatinky/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/hunt-country/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/memphis/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/round-top/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-4m21pyd9zcst"
      ],
      "pageInstances": {
        "https://thescoutguide.com/hunt-country/advertise/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13855.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-4m21pyd9zcst.fl-row-default-height.fl-row-align-center.fl-row-bg-overlay"
        ],
        "https://thescoutguide.com/wellington/advertise/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13855.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-4m21pyd9zcst.fl-row-default-height.fl-row-align-center.fl-row-bg-overlay"
        ]
      }
    },
    {
      "name": "columns-event-detail",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-q3s9migto8ky"
      ],
      "pageInstances": {
        "https://thescoutguide.com/hunt-country/advertise/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13855.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-vo302kigsy4p.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-button-group.fl-button-group.fl-button-group-buttons.fl-button-group-layout-horizontal.fl-button-group-width-.fl-node-q3s9migto8ky"
        ],
        "https://thescoutguide.com/wellington/advertise/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13855.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-vo302kigsy4p.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-button-group.fl-button-group.fl-button-group-buttons.fl-button-group-layout-horizontal.fl-button-group-width-.fl-node-q3s9migto8ky"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-node-ud1n75z0ivwo"
      ],
      "pageInstances": {
        "https://thescoutguide.com/hunt-country/advertise/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13855.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-9b1dzny2ht5i.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-ud1n75z0ivwo.fl-col-group-equal-height.fl-col-group-align-top"
        ],
        "https://thescoutguide.com/wellington/advertise/": [
          "#fl-main-content > div.fl-builder-content.fl-builder-content-13855.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-9b1dzny2ht5i.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-ud1n75z0ivwo.fl-col-group-equal-height.fl-col-group-align-top"
        ]
      }
    },
    {
      "name": "franchise-form",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/huntsville/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/jackson/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/oklahoma-city/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/wellington/advertise/": [
          "#advertise-with-us > div > div > div > div > div > div"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
        "columns-media",
        "embed-issuu",
        "hero-banner",
        "columns-event-detail",
        "cards-teaser",
        "franchise-form"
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
    "https://thescoutguide.com/charleston/advertise/": [
      "#\\37 a7fc1af-6d18-4def-b416-611cb70f1ba8",
      "#cf48e4bb-3eee-4e4e-b938-d9febeb7349e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cincinnatinky/advertise/": [
      "#ee41f145-051f-4044-892c-a276d6779241",
      "#\\33 f460e2c-ddde-4100-bb92-d86a3da43395",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hunt-country/advertise/": [
      "#cbbb1566-7821-4bf9-a6d7-02d60d3af207",
      "#\\37 ead2b0d-4297-4a04-927b-d425a4de3bb5",
      "body.wp-singular.market-template-default > div:nth-child(56) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/huntsville/advertise/": [
      "#ef124404-0d29-4ddd-ac61-4ee88dd3ca69",
      "#\\34 8201f30-dcd8-4530-aeb0-369298955511",
      "body.wp-singular.market-template-default > div:nth-child(55) > div:nth-child(1)",
      "body.wp-singular.market-template-default > div:nth-child(55) > div:nth-child(1)",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jackson/advertise/": [
      "#\\38 13b7161-a40e-457f-964c-7b35a6a58245",
      "#\\36 7a12bf3-3768-46d0-b9fa-3acc9e773234",
      "body.wp-singular.market-template-default > div:nth-child(58) > div:nth-child(1)",
      "body.wp-singular.market-template-default > div:nth-child(58) > div:nth-child(1)",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/memphis/advertise/": [
      "#b08c95ff-bd34-4636-bdb3-2a8a5fc0f0e0",
      "#\\33 cf1d468-85d3-42ee-bcfd-f99a3f148127",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/oklahoma-city/advertise/": [
      "#\\38 9e7812b-a57e-452c-95c5-793746a963e4",
      "#\\38 863e1b0-7a7b-471d-b697-9eb78ed29b4f",
      "body.wp-singular.market-template-default > div:nth-child(58) > div:nth-child(1)",
      "body.wp-singular.market-template-default > div:nth-child(58) > div:nth-child(1)",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/advertise/": [
      "#\\34 daa3b1a-3a1a-4d4d-a348-62da9f4f46b5",
      "#\\39 48a7e00-fd2f-4f07-bccc-0696b47118d4",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/round-top/advertise/": [
      "#\\30 8141503-10f7-4e4d-8f40-d7a4a7adb935",
      "#\\31 f672c20-7f8a-43e8-8c1f-11922cd34bdc",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/wellington/advertise/": [
      "#\\32 d310c94-6920-462d-a7ab-488a9fbeec5b",
      "#f3b8e321-bbeb-4aa9-9ef1-debee86cfe31",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'columns-media': columnsMediaParser,
  'embed-issuu': embedIssuuParser,
  'hero-banner': heroBannerParser,
  'columns-event-detail': columnsEventDetailParser,
  'cards-teaser': cardsTeaserParser,
  'franchise-form': franchiseFormParser,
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
