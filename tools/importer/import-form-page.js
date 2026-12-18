/* eslint-disable */
/* global WebImporter */
// Import script for template "form-page" (generated from tools/importer/page-templates.json).

import cardsTeaserParser from './parsers/cards-teaser.js';
import franchiseFormParser from './parsers/franchise-form.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "form-page",
  "urls": [
    "https://thescoutguide.com/contact/",
    "https://thescoutguide.com/franchise/branding-yourself-and-business-form/",
    "https://thescoutguide.com/franchise/exit-interview/",
    "https://thescoutguide.com/franchise/hear-from-our-editors/",
    "https://thescoutguide.com/franchise/identity-inspired-business-building-form/",
    "https://thescoutguide.com/franchise/money-talks-form/",
    "https://thescoutguide.com/franchise/new-market-franchise-application/",
    "https://thescoutguide.com/franchise/podcasts/",
    "https://thescoutguide.com/franchise/resources/",
    "https://thescoutguide.com/franchise/small-talk-5-digital-marketing-essentials-you-didnt-know-you-needed/",
    "https://thescoutguide.com/franchise/watch-our-webinar/",
    "https://thescoutguide.com/franchise/womens-small-business-month-form/",
    "https://thescoutguide.com/market-monthly-status-report/",
    "https://thescoutguide.com/market-weekly-status-report/",
    "https://thescoutguide.com/subscribe/"
  ],
  "description": "Static page whose main content is an embedded form (franchise webinars and applications, contact, subscribe, surveys)",
  "blocks": [
    {
      "name": "cards-teaser",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/contact/": [
          "#fl-post-5408 > div > div.fl-builder-content.fl-builder-content-5408.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div > div.fl-col.fl-node-7phm1vj2kz3s.fl-col-bg-color.fl-col-small.fl-col-has-cols > div > div.fl-col-group.fl-node-tebvyjkhf516.fl-col-group-nested"
        ]
      }
    },
    {
      "name": "franchise-form",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-module-uabb-gravity-form",
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-module-gravity-form",
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-module-html:has(.hbspt-form)"
      ],
      "pageInstances": {
        "https://thescoutguide.com/contact/": [
          "#fl-post-5408 > div > div.fl-builder-content.fl-builder-content-5408.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div > div.fl-col.fl-node-u4c0kx65ahi1.fl-col-bg-color.fl-col-small"
        ],
        "https://thescoutguide.com/franchise/branding-yourself-and-business-form/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/exit-interview/": [
          "#gform_wrapper_50"
        ],
        "https://thescoutguide.com/franchise/hear-from-our-editors/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/identity-inspired-business-building-form/": [
          "#fl-post-144548 > div > div.fl-builder-content.fl-builder-content-144548.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-9uq58rxkjzfa.fl-row-default-height.fl-row-align-center",
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/money-talks-form/": [
          "#fl-post-218943 > div > div.fl-builder-content.fl-builder-content-218943.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-phzxc01k6qwa.fl-row-default-height.fl-row-align-center",
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/new-market-franchise-application/": [
          "#fl-main-content",
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/podcasts/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/resources/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/small-talk-5-digital-marketing-essentials-you-didnt-know-you-needed/": [
          "#fl-post-218935 > div > div.fl-builder-content.fl-builder-content-218935.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-8pi5ab04mhtu.fl-row-default-height.fl-row-align-center",
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/watch-our-webinar/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/womens-small-business-month-form/": [
          "#fl-post-218942 > div > div.fl-builder-content.fl-builder-content-218942.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-evhio2yprujl.fl-row-default-height.fl-row-align-center",
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/market-monthly-status-report/": [
          "#franchise-form > div > div > div > div > div > div.fl-module.fl-module-uabb-gravity-form.fl-node-zvg3scj1y5ri"
        ],
        "https://thescoutguide.com/market-weekly-status-report/": [
          "#fl-post-211553 > div > div.fl-builder-content.fl-builder-content-211553.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div > div > div > div.fl-module.fl-module-uabb-gravity-form.fl-node-gfmysz27ok4e"
        ],
        "https://thescoutguide.com/subscribe/": [
          "#fl-post-44478 > div > div.fl-builder-content.fl-builder-content-44478.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-boinypdwzk26.fl-row-default-height.fl-row-align-center"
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
        ".fl-builder-content-primary > .fl-row:nth-child(2)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(3)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(4)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(5)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(6)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(7)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(8)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(9)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(10)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(11)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(12)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(13)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(14)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(15)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(16)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(17)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(18)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(19)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(20)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(21)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(22)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(23)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(24)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(25)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(26)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(27)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(28)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(29)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(30)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(31)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(32)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(33)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(34)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(35)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(36)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(37)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(38)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(39)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(40)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(41)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(42)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(43)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(44)"
      ],
      "style": null,
      "blocks": [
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
        ".fl-builder-content-primary > .fl-row:nth-child(45)"
      ],
      "style": null,
      "blocks": [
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
    "https://thescoutguide.com/contact/": [
      "#\\35 4f7e722-7888-4e62-83ea-8307b1770a2a",
      "#cd52be87-bd35-41ea-a21b-cd822d9b32cf",
      "body.wp-singular.page-template-default > div:nth-child(58) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "body.wp-singular.page-template-default > div:nth-child(61)",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/branding-yourself-and-business-form/": [
      "#\\30 170a267-42b0-4ebb-8eca-db7dc4b26d74",
      "#d8875539-5f8c-4eca-942a-ead975fd1702",
      "body.wp-singular.page-template-default > div:nth-child(63) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(63) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/exit-interview/": [
      "#\\39 e7a8725-3385-4f32-9350-a2285752be69",
      "#\\38 3debf0b-8053-4745-8738-ae54d9369c76",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "body.wp-singular.page-template-default > div:nth-child(55) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "body.wp-singular.page-template-default > div:nth-child(58) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(58) > div:nth-child(1)",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/hear-from-our-editors/": [
      "#e80f5497-99a9-47f2-a768-039b6eeb1436",
      "#\\30 ae5ed6f-8f11-4566-9199-82db2f9fcb70",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/identity-inspired-business-building-form/": [
      "#\\33 3b4fedb-540a-4058-8f68-6648d0524800",
      "#\\31 559c58f-5440-4e97-b449-6f04cda04f30",
      "body.wp-singular.page-template-default > div:nth-child(58) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(58) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/money-talks-form/": [
      "#\\35 30ed82f-ece9-40b3-9f35-2315ebb70b23",
      "#f0931b96-f5c1-41a5-8f1f-3ff40aa435eb",
      "body.wp-singular.page-template-default > div:nth-child(58) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(58) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/new-market-franchise-application/": [
      "#f84aec09-e8ce-4f9d-9a4d-fefed5feb31e",
      "#\\31 3d85775-0d9b-464e-a04d-a2a833bbb3f6",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/podcasts/": [
      "#b9b101f3-9f5a-4c23-bc16-519734cfa052",
      "#b789cb91-346b-4cf2-bdd6-24f67bc42242",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/resources/": [
      "#\\33 2221e45-bd76-4117-aec8-fb70770f8feb",
      "#\\30 f02f860-22b7-4c75-bb50-3861e7160275",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/small-talk-5-digital-marketing-essentials-you-didnt-know-you-needed/": [
      "#\\36 8d12d4d-d512-472b-b90a-1987ce5a7171",
      "#ebb10028-c0dc-4ac8-971e-3a9d787b203b",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/watch-our-webinar/": [
      "#a02b2f3a-e25e-4260-aed4-2776e2356c8c",
      "#\\33 8b1cacc-f9e6-4f7e-b5f9-40f7028e0b79",
      "body.wp-singular.page-template-default > div:nth-child(55) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(55) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/womens-small-business-month-form/": [
      "#\\39 d8e9b0c-9e32-4c7a-a88a-7245fcbd8397",
      "#f98f7995-5bfd-47bb-aca7-e9ef703863ef",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/market-monthly-status-report/": [
      "#\\39 1af6fbb-6f2c-40c7-8a28-35d092d13205",
      "#e2f07f94-1aea-48c5-ac05-000cfdbd4402",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/market-weekly-status-report/": [
      "#\\37 968868b-cd24-41dd-86f9-4060ab25160f",
      "#aa779b96-21a3-4265-a06f-de53162ba870",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/subscribe/": [
      "#f01b5e01-b1cc-4e53-94af-a43fbc2c774c",
      "#\\34 55cb9c9-4828-4569-8405-b827fb5ee35a",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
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
