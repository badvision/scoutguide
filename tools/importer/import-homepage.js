/* eslint-disable */
/* global WebImporter */
// Import script for template "homepage" (generated from tools/importer/page-templates.json).

import heroBannerParser from './parsers/hero-banner.js';
import columnsTextParser from './parsers/columns-text.js';
import cardsSpotlightParser from './parsers/cards-spotlight.js';
import cardsMosaicParser from './parsers/cards-mosaic.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import columnsEventDetailParser from './parsers/columns-event-detail.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "homepage",
  "urls": [
    "https://thescoutguide.com/"
  ],
  "description": "Site homepage: full-width photo hero with text, market finder, editorial and directory teaser sections",
  "blocks": [
    {
      "name": "hero-banner",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/": [
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-1hl89dm7n3zt.fl-row-default-height.fl-row-align-center",
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-h6j4xtoqcuek.fl-row-default-height.fl-row-align-center",
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-6iwtc347eary.fl-row-default-height.fl-row-align-center"
        ]
      }
    },
    {
      "name": "columns-text",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/": [
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-uek82acqzi5b.fl-row-custom-height.fl-row-align-center > div > div > div > div > div > div.fl-col-group.fl-node-wc9jukmlpghe.fl-col-group-nested"
        ]
      }
    },
    {
      "name": "cards-spotlight",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/": [
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-vjen6tl71opa.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-lt5rc1op4ky3 > div > div > div.fl-module.fl-module-blog-posts.fl-node-yejcp3zgrimu"
        ]
      }
    },
    {
      "name": "cards-mosaic",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/": [
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-vmjq9g4pxhys.fl-row-default-height.fl-row-align-center.post-cards-row-markets > div > div > div.fl-col-group.fl-node-hm4utqyiw752 > div > div > div > div > div > div:nth-child(1)",
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-vmjq9g4pxhys.fl-row-default-height.fl-row-align-center.post-cards-row-markets > div > div > div.fl-col-group.fl-node-hm4utqyiw752 > div > div > div > div > div > div.homepage-block.reverse"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/": [
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-yv7085k9zgb4.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-z8h152ew74tu"
        ]
      }
    },
    {
      "name": "columns-event-detail",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/": [
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-yv7085k9zgb4.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-b6xogun08fl5",
          "#fl-post-36 > div > div.fl-builder-content.fl-builder-content-36.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-hgwe0a3mb2o7.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-ruzhw61d5qjv"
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
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(2)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(3)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(4)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(5)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(6)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(7)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(8)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(9)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(10)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(11)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(12)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(13)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(14)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(15)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(16)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(17)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(18)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(19)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(20)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(21)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(22)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(23)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(24)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(25)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(26)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(27)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(28)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(29)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(30)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(31)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(32)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(33)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(34)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(35)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(36)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(37)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(38)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(39)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(40)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(41)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(42)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(43)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(44)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
        ".fl-builder-content-primary > .fl-row:nth-child(45)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-text",
        "cards-spotlight",
        "cards-mosaic",
        "cards-teaser",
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
    "https://thescoutguide.com/": [
      "#eda74dcb-1125-4dc3-99bc-ac70ca81f1a0",
      "#cd4493c8-3205-40d8-8b03-4cfb230ca7bb",
      "body.home.wp-singular > div:nth-child(53) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
  'columns-text': columnsTextParser,
  'cards-spotlight': cardsSpotlightParser,
  'cards-mosaic': cardsMosaicParser,
  'cards-teaser': cardsTeaserParser,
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
