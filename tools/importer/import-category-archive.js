/* eslint-disable */
/* global WebImporter */
// Import script for template "category-archive" (generated from tools/importer/page-templates.json).

import categoryNavParser from './parsers/category-nav.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "category-archive",
  "urls": [
    "https://thescoutguide.com/category/architecture/",
    "https://thescoutguide.com/category/art/",
    "https://thescoutguide.com/category/business/",
    "https://thescoutguide.com/category/celebrations/",
    "https://thescoutguide.com/category/celebrations/events-celebrations/",
    "https://thescoutguide.com/category/design-and-decor/",
    "https://thescoutguide.com/category/design-decor/",
    "https://thescoutguide.com/category/entertaining/",
    "https://thescoutguide.com/category/entertaining/recipes/",
    "https://thescoutguide.com/category/entrepreneur/",
    "https://thescoutguide.com/category/exclusive-access/",
    "https://thescoutguide.com/category/franchise/",
    "https://thescoutguide.com/category/gardens-and-landscape/",
    "https://thescoutguide.com/category/gift-guides/",
    "https://thescoutguide.com/category/gift-guides/2021-gift-guides/",
    "https://thescoutguide.com/category/home-tours/",
    "https://thescoutguide.com/category/interior-design/",
    "https://thescoutguide.com/category/living/",
    "https://thescoutguide.com/category/living/real-estate/",
    "https://thescoutguide.com/category/living/the-scouting-lifestyle/",
    "https://thescoutguide.com/category/local-resources/",
    "https://thescoutguide.com/category/market-landing-page/",
    "https://thescoutguide.com/category/press/",
    "https://thescoutguide.com/category/round-up/",
    "https://thescoutguide.com/category/roundup/",
    "https://thescoutguide.com/category/startup/",
    "https://thescoutguide.com/category/style-beauty/",
    "https://thescoutguide.com/category/travel/",
    "https://thescoutguide.com/category/travel/city-cheat-sheet/",
    "https://thescoutguide.com/category/tsg-tip/",
    "https://thescoutguide.com/category/uncategorized/"
  ],
  "description": "Editorial category archive: centered category heading over a script-loaded (FacetWP) grid of post teasers",
  "blocks": [
    {
      "name": "category-nav",
      "instances": [
        ".fl-builder-content-1615"
      ],
      "pageInstances": {
        "https://thescoutguide.com/category/design-and-decor/": [
          "body > div.fl-page > div.fl-builder-content.fl-builder-content-1615.fl-builder-global-templates-locked"
        ],
        "https://thescoutguide.com/category/home-tours/": [
          "body > div.fl-page > div.fl-builder-content.fl-builder-content-1615.fl-builder-global-templates-locked"
        ],
        "https://thescoutguide.com/category/living/real-estate/": [
          "body > div.fl-page > div.fl-builder-content.fl-builder-content-1615.fl-builder-global-templates-locked"
        ],
        "https://thescoutguide.com/category/travel/": [
          "body > div.fl-page > div.fl-builder-content.fl-builder-content-1615.fl-builder-global-templates-locked"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .uabb-blog-posts.uabb-blog-posts-grid"
      ]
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
    "https://thescoutguide.com/category/architecture/": [
      "#e81afe61-4fa1-4971-b1bd-62cee2c3c577",
      "#b710221f-9eac-44e4-9267-8e1d499fa344",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/art/": [
      "#\\37 74218bc-a24e-4c88-8982-572162f5e240",
      "#\\36 d299e4d-c5d1-4c26-9d8d-85e69c39edef",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/business/": [
      "#\\38 d3178f6-8ff4-4373-975c-9a61d9c54be5",
      "#\\35 025bbb1-5b1d-4e69-aa5f-2093db5a6ae6",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/celebrations/": [
      "#\\30 06904a9-26de-480c-85ad-b1bafa8a419c",
      "#\\37 9eb4684-72cd-4882-90b4-c4bf1e2b32f4",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/celebrations/events-celebrations/": [
      "#ffe6404b-afc2-452f-b824-1239af9ed8c9",
      "#\\32 4dbb9b1-8ef6-420d-9472-3bda29927a86",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/design-and-decor/": [
      "#c4210e22-5a79-4dc1-ab22-082259ef6977",
      "#\\32 35f3b7f-d2f8-46dd-833f-5fd21128f9f8",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/design-decor/": [
      "#\\38 72eff8a-9d7c-4ed5-9855-5226802ec97a",
      "#b858f33e-c30a-43c0-816e-5dcccbd4e055",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/entertaining/": [
      "#\\36 e02575d-856c-4f4b-89af-d3819861454f",
      "#efb720e0-af29-4f13-b5c4-a497f288eab9",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/entertaining/recipes/": [
      "#\\32 cb9ccbc-90ca-4885-bb06-c6f912af47ca",
      "#cbfee70e-63bb-4a75-860c-8a3d7954401e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/entrepreneur/": [
      "#\\33 6173e21-0c60-4add-bdbe-d47a03f9c371",
      "#efde8204-b78d-4a63-ad99-e31bd4b0ca58",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/exclusive-access/": [
      "#\\30 ada98b6-7bb2-41ef-a6e9-e81db4616ac7",
      "#\\39 bc4d1c8-fcca-4788-a500-657e5f323210",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/franchise/": [
      "#a230261d-c204-488f-829a-556c0ccb5a85",
      "#\\31 702ba59-d48a-4de0-b08c-8d13981d0e8f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/gardens-and-landscape/": [
      "#a0917cfd-b579-4a62-b755-c90909e1e855",
      "#\\33 ee2e721-7697-4a01-b969-d2f8572d7a60",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/gift-guides/": [
      "#bac34fe2-74d0-454b-aa52-57a570c95eba",
      "#df40b374-88f8-4f10-9b07-c72c805f39a3",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/gift-guides/2021-gift-guides/": [
      "#\\31 d827f41-f681-449b-b858-eaa68a523b81",
      "#b150f8e3-22bb-446e-a14f-8e04fc506eb2",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/home-tours/": [
      "#ad3aef96-dd64-44d6-b5e3-7d1d081c3220",
      "#\\37 473e755-bc78-4565-ac37-a7ae4cb0894c",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/interior-design/": [
      "#\\39 06d4d2a-3e64-4b63-b36c-f0f6f333e212",
      "#fe1cef22-4804-4041-aca9-1e6d079e9dda",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/living/": [
      "#\\32 61b9e97-d0e7-4513-9dff-585c38c461db",
      "#\\38 cd5620d-17b8-4c9d-b3ea-0719fbbc5501",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/living/real-estate/": [
      "#\\37 c5c6641-b31c-4783-a915-19ee06fa26d7",
      "#c9a898ce-9de8-4daf-8b3b-4adfef98dbe4",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/living/the-scouting-lifestyle/": [
      "#\\30 4d25a07-e975-4814-9f20-0227957d8bee",
      "#\\36 b02a537-cd93-4c70-a767-2178501d2462",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/local-resources/": [
      "#\\34 93c9bb0-ed42-4202-bf74-0392b589e2cf",
      "#\\33 80359d2-625d-47e0-9e3c-21d9192d464d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/market-landing-page/": [
      "#\\32 d4f5efb-d403-4faf-8ccc-a76bdace6e79",
      "#\\37 f73d65b-fbe1-48b5-8ad1-19ad5c96e9eb",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/press/": [
      "#\\32 73607bb-906f-4bd2-b6b6-22c1b6203f5b",
      "#\\33 ba2fd8c-fa65-4e55-9f60-459cd5c6564b",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/round-up/": [
      "#\\30 e3a7f7d-3187-4f9f-9fe1-7c5dc30c49f9",
      "#\\39 f7c50b1-c685-4968-9e4d-ec013dc382a3",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/roundup/": [
      "#f51ae61f-2a15-4701-96b7-cf1863299d8a",
      "#bfd1c95d-780a-4bae-96a8-e7a5a0d2eb77",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/startup/": [
      "#\\33 fb99158-57bb-4ec3-a5a0-92d94ca764ad",
      "#f9595ca3-8a99-4e7d-88d8-3134211c1ffd",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/style-beauty/": [
      "#f0855afe-7c5c-4630-9f0c-1f31e081d62f",
      "#\\31 f2a6ae6-047d-4720-a5da-1a9f434e746a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/travel/": [
      "#\\30 786f710-eacf-492c-bc46-60045e95c249",
      "#\\37 490ad41-d4ec-41ab-b20d-18c5962c9e73",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/travel/city-cheat-sheet/": [
      "#\\34 ea65140-ebbf-4fe5-a8f1-e914d7c5ae3b",
      "#\\35 1433bd3-4b0d-402f-b3fe-748121af6d8a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/tsg-tip/": [
      "#\\34 fe11494-0554-469d-a433-52b31a9f37ec",
      "#e0abd6fe-34a7-48b8-9e76-a79aa2a7078f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/category/uncategorized/": [
      "#fc3264ea-edbd-4dc7-9daf-5fba69ff70e7",
      "#\\36 fbd2310-9664-4978-acc0-b4ae1c91adf3",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'category-nav': categoryNavParser,
  'cards-teaser': cardsTeaserParser,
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
