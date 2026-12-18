/* eslint-disable */
/* global WebImporter */
// Import script for template "editorial-post" (generated from tools/importer/page-templates.json).

import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import columnsEventDetailParser from './parsers/columns-event-detail.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "editorial-post",
  "urls": [
    "https://thescoutguide.com/7-things-our-evansville-editor-is-loving-right-now/",
    "https://thescoutguide.com/7-things-our-minneapolis-editor-is-loving-right-now/",
    "https://thescoutguide.com/a-king-street-gem-up-close-and-personal-with-rhett-outten-of-croghans-jewel-box/",
    "https://thescoutguide.com/ann-arbor/editorial/the-best-home-resources-in-ann-arbor/",
    "https://thescoutguide.com/asheville/editorial/18-baubles-fit-for-royalty-2/",
    "https://thescoutguide.com/aspen/editorial/national-flossing-day-new-volume-13-member-rivers-dentistry-tells-us-how-to-do-it/",
    "https://thescoutguide.com/baton-rouge/editorial/best-local-businesses-in-baton-rouge-volume-10-wishlist-the-scout-guide-baton-rouge/",
    "https://thescoutguide.com/central-arkansas/editorial/scouted-bridal-boutiques-you-should-know-about-2/",
    "https://thescoutguide.com/charlotte-moss-elevate-everyday-with-florals/",
    "https://thescoutguide.com/charlottesville/editorial/june-commercial-real-estate-listings/",
    "https://thescoutguide.com/charlottesville/editorial/october-scouted-events-in-charlottesville/",
    "https://thescoutguide.com/christ-the-king-spring-fling-may-20/",
    "https://thescoutguide.com/cincinnatinky/editorial/trihealth-cosmetic-surgery-rejuvenation-center-names-new-medical-director/",
    "https://thescoutguide.com/columbus/editorial/scout-is-out-explore-volume-8/",
    "https://thescoutguide.com/december-2018-calendar/",
    "https://thescoutguide.com/discover-the-history-of-your-home/",
    "https://thescoutguide.com/everyday-jewelry-maintenance/",
    "https://thescoutguide.com/five-firsts-with-jennifer-mueller-editor-of-the-scout-guide-lexington/",
    "https://thescoutguide.com/fort-collins/editorial/2026-color-of-the-year-kitchen-and-bath-design-trends/",
    "https://thescoutguide.com/fort-collins/editorial/comfort-will-cost-you-more-than-courage-ever-will/",
    "https://thescoutguide.com/franchise/blog/4-key-takeaways-from-the-scout-guides-women-who-lead-local-webinar",
    "https://thescoutguide.com/franchise/blog/are-you-really-ready-to-be-a-business-owner",
    "https://thescoutguide.com/franchise/blog/balancing-business-ownership-family",
    "https://thescoutguide.com/franchise/blog/design-the-life-you-want",
    "https://thescoutguide.com/franchise/blog/founders-note-on-family-business-and-balance",
    "https://thescoutguide.com/franchise/blog/grow-your-small-business-fast-with-these-five-marketing-essentials",
    "https://thescoutguide.com/franchise/blog/introducing-the-scout-guide-webinar-series",
    "https://thescoutguide.com/franchise/blog/is-2025-your-year-to-become-an-entrepreneur-key-signs-youre-ready-for-franchise-ownership",
    "https://thescoutguide.com/franchise/blog/principles-of-branding-2",
    "https://thescoutguide.com/franchise/blog/print-isnt-dead",
    "https://thescoutguide.com/greenville/editorial/muse-shoe-studio-greenville-boutique/",
    "https://thescoutguide.com/greenville/editorial/valentines-pop-up-at-hester-general-store/",
    "https://thescoutguide.com/hattiesburg/editorial/plastic-surgery-an-inside-look-with-hattiesburg-clinic/",
    "https://thescoutguide.com/home-fragrance-tips/",
    "https://thescoutguide.com/house-tour-designer-show-house-raleigh/",
    "https://thescoutguide.com/huntsville/editorial/huntsville-community-foundation-melissa-thompson/",
    "https://thescoutguide.com/interiors-report-furniture-trends-youll-see-everywhere/",
    "https://thescoutguide.com/jackson-hole/editorial/scouted-businesses-upcoming-volume-9/",
    "https://thescoutguide.com/jazz-on-the-porch-at-talon-winery/",
    "https://thescoutguide.com/luxury-vintage-pop-up-this-weekend/",
    "https://thescoutguide.com/meet-laurie-digiacomo-of-laurie-digiacomo-interiors/",
    "https://thescoutguide.com/nanny-tips-jess-way/",
    "https://thescoutguide.com/nates-coffee-coming-to-the-melodeon/",
    "https://thescoutguide.com/new-orleans/editorial/vrlxv5r15eo1b0eis90lfymaxo49si/",
    "https://thescoutguide.com/newport-beach/editorial/holiday-survival-guide-with-kelly-mccann-ma-lmft/",
    "https://thescoutguide.com/northwest-arkansas/editorial/the-weekly-edit-12/",
    "https://thescoutguide.com/northwest-arkansas/editorial/tsg-tips-wellness-and-tiny-habits/",
    "https://thescoutguide.com/northwest-arkansas/editorial/uniting-for-jdrf-fighting-type-1-diabetes-northwest-arkansas/",
    "https://thescoutguide.com/on-the-market-philadelphia-amp-main-line-june-2022-real-estate-listings/",
    "https://thescoutguide.com/palm-beach/editorial/scouted-p-b-boys-club/",
    "https://thescoutguide.com/park-city/editorial/2021-tsg-holiday-gift-guide-60-fun-and-functional-presents-that-are-perfect-for-filling-stockings-5/",
    "https://thescoutguide.com/phoenix-scottsdale/editorial/2025-phoenix-scottsdale-mothers-day-gift-guide/",
    "https://thescoutguide.com/phoenix-scottsdale/editorial/meet-volume-3/",
    "https://thescoutguide.com/phoenix-scottsdale/editorial/scouted-art-galleries-in-the-west-that-you-should-know-about/",
    "https://thescoutguide.com/qa-florence-browne/",
    "https://thescoutguide.com/richmond/editorial/on-our-radar-richmonds-scouted-picks-essentials-for-the-week-of-7-10-25/",
    "https://thescoutguide.com/saint-louis/editorial/st-patricks-day-in-saint-louis/",
    "https://thescoutguide.com/scouted-staycations-to-book-for-spring/",
    "https://thescoutguide.com/spring-2025-color-trends/",
    "https://thescoutguide.com/tampa-st-petersburg/editorial/on-our-radar-august-10-2026/",
    "https://thescoutguide.com/the-scouted-calendar-august-2016/",
    "https://thescoutguide.com/the-tsg-2020-mothers-day-gift-guide/",
    "https://thescoutguide.com/williamsburg/editorial/on-the-market-october-2026-williamsburg-the-chesapeake-bay-real-estate/",
    "https://thescoutguide.com/wine-fine-dining-and-art-at-21c-lexington-lockbox/"
  ],
  "description": "Editorial post (single post, one Themer layout for every URL shape): title, byline, long default-content body with images, related-posts teaser grid",
  "blocks": [
    {
      "name": "hero-banner",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/7-things-our-evansville-editor-is-loving-right-now/": [
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div.wp-block-columns.are-vertically-aligned-center.is-layout-flex.wp-container-core-columns-is-layout-8f761849.wp-block-columns-is-layout-flex"
        ],
        "https://thescoutguide.com/williamsburg/editorial/on-the-market-october-2026-williamsburg-the-chesapeake-bay-real-estate/": [
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div.wp-block-columns.are-vertically-aligned-center.is-layout-flex.wp-container-core-columns-is-layout-8f761849.wp-block-columns-is-layout-flex"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [
        "#editorial-single-ymal"
      ],
      "pageInstances": {
        "https://thescoutguide.com/ann-arbor/editorial/the-best-home-resources-in-ann-arbor/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/charlottesville/editorial/june-commercial-real-estate-listings/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/fort-collins/editorial/2026-color-of-the-year-kitchen-and-bath-design-trends/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/fort-collins/editorial/comfort-will-cost-you-more-than-courage-ever-will/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/franchise/blog/are-you-really-ready-to-be-a-business-owner": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/franchise/blog/design-the-life-you-want": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/greenville/editorial/muse-shoe-studio-greenville-boutique/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/greenville/editorial/valentines-pop-up-at-hester-general-store/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/house-tour-designer-show-house-raleigh/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/huntsville/editorial/huntsville-community-foundation-melissa-thompson/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/jazz-on-the-porch-at-talon-winery/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/new-orleans/editorial/vrlxv5r15eo1b0eis90lfymaxo49si/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/northwest-arkansas/editorial/the-weekly-edit-12/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/northwest-arkansas/editorial/tsg-tips-wellness-and-tiny-habits/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/northwest-arkansas/editorial/uniting-for-jdrf-fighting-type-1-diabetes-northwest-arkansas/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/palm-beach/editorial/scouted-p-b-boys-club/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/phoenix-scottsdale/editorial/2025-phoenix-scottsdale-mothers-day-gift-guide/": [
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(5)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(6)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(7)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(8)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(9)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(10)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(11)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(13)",
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/phoenix-scottsdale/editorial/meet-volume-3/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/qa-florence-browne/": [
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div",
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/spring-2025-color-trends/": [
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div.wp-block-group.alignfull.is-layout-flow.wp-block-group-is-layout-flow > div.wp-block-columns.is-layout-flex.wp-container-core-columns-is-layout-8f761849.wp-block-columns-is-layout-flex"
        ],
        "https://thescoutguide.com/tampa-st-petersburg/editorial/on-our-radar-august-10-2026/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/the-tsg-2020-mothers-day-gift-guide/": [
          "#editorial-single-ymal"
        ],
        "https://thescoutguide.com/williamsburg/editorial/on-the-market-october-2026-williamsburg-the-chesapeake-bay-real-estate/": [
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(4) > div.wp-block-group.has-global-padding.is-layout-constrained.wp-block-group-is-layout-constrained > div.wp-block-columns.is-not-stacked-on-mobile.is-layout-flex.wp-container-core-columns-is-layout-8f761849.wp-block-columns-is-layout-flex",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(5) > div.wp-block-group.has-global-padding.is-layout-constrained.wp-block-group-is-layout-constrained > div.wp-block-columns.is-not-stacked-on-mobile.is-layout-flex.wp-container-core-columns-is-layout-8f761849.wp-block-columns-is-layout-flex",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(6) > div.wp-block-group.has-global-padding.is-layout-constrained.wp-block-group-is-layout-constrained > div.wp-block-columns.is-not-stacked-on-mobile.is-layout-flex.wp-container-core-columns-is-layout-8f761849.wp-block-columns-is-layout-flex"
        ]
      }
    },
    {
      "name": "columns-event-detail",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/phoenix-scottsdale/editorial/2025-phoenix-scottsdale-mothers-day-gift-guide/": [
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(4)",
          "#editorial-singular > div > div > div > div > div > div > div > div > div.fl-module.fl-module-fl-post-content.fl-node-krho40d6c7sx.tsg-post-content > div > div:nth-child(12)"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "post",
      "name": "post",
      "selector": [
        "#editorial-singular",
        "#fl-main-content .fl-builder-content > .fl-row:nth-child(1)"
      ],
      "style": null,
      "blocks": [
        "hero-banner",
        "columns-event-detail",
        "cards-teaser"
      ],
      "defaultContent": [
        ".fl-module-heading",
        ".fl-module-fl-post-info",
        ".tsg-post-content",
        ".fl-module-fl-post-content"
      ]
    },
    {
      "id": "post-more",
      "name": "post-more",
      "selector": [
        "#fl-main-content .fl-builder-content > .fl-row:nth-child(2)"
      ],
      "style": null,
      "blocks": [
        "cards-teaser"
      ],
      "defaultContent": [
        ".fl-module-heading",
        ".fl-module-rich-text"
      ]
    }
  ],
  "pageCleanup": {
    "https://thescoutguide.com/7-things-our-evansville-editor-is-loving-right-now/": [
      "#ebfd3924-ce43-448d-89af-3097bb4d4d2d",
      "#da8f0121-6f08-4457-bfae-24b49bc9732e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/7-things-our-minneapolis-editor-is-loving-right-now/": [
      "#\\34 d0605f1-f0a1-4702-8306-35832c479539",
      "#a4e8be0d-f7f1-401a-89fe-99946e808893",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/a-king-street-gem-up-close-and-personal-with-rhett-outten-of-croghans-jewel-box/": [
      "#\\39 9d2087b-8e37-4c42-a205-793ff402e50b",
      "#\\36 469e7d2-f9c6-4722-b3b4-4205a06811ea",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/ann-arbor/editorial/the-best-home-resources-in-ann-arbor/": [
      "#\\37 0ecad91-3bf7-4c50-9963-ebaf8d36a582",
      "#b71c104f-b954-40fb-87fd-fc70bbe1a34e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/asheville/editorial/18-baubles-fit-for-royalty-2/": [
      "#\\34 207d437-83df-4a6e-b85a-75734f61df9e",
      "#aba69614-d932-406f-a499-264b86c3a797",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/aspen/editorial/national-flossing-day-new-volume-13-member-rivers-dentistry-tells-us-how-to-do-it/": [
      "#\\39 49382a0-1f38-4a8a-b510-8594c5bdc384",
      "#d02e9023-ce44-4ee7-b7e1-5fa2c9c87753",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/baton-rouge/editorial/best-local-businesses-in-baton-rouge-volume-10-wishlist-the-scout-guide-baton-rouge/": [
      "#b9f74aab-b2fc-498d-a0b9-60c407f26921",
      "#cbc86058-c284-4159-9454-e101334b41c5",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/central-arkansas/editorial/scouted-bridal-boutiques-you-should-know-about-2/": [
      "#\\33 74deee2-c83a-414c-ac63-a9bc13273e93",
      "#\\39 036886c-435e-41c3-ba1f-dbe13588884e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/charlotte-moss-elevate-everyday-with-florals/": [
      "#\\35 94342b5-1a3f-4e48-acbe-b2eac6823ea4",
      "#\\30 b3b53a1-59b9-48ea-ac6d-e83a1075193d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/charlottesville/editorial/june-commercial-real-estate-listings/": [
      "#\\39 d0f1123-d9f5-41d1-83bd-bb2297b2b901",
      "#\\34 8e04a46-c860-49b5-8687-9070c050853f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/charlottesville/editorial/october-scouted-events-in-charlottesville/": [
      "#\\32 b1803e8-5a49-42ed-ba0c-ebeb3c60ccc0",
      "#\\32 ef7e7b9-4211-41c5-bdc7-12c98fcf3c8f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/christ-the-king-spring-fling-may-20/": [
      "#f0af4f62-993f-43da-a031-d314f2b3f385",
      "#\\30 2e03ebc-9f42-4b05-8634-1134d4275bb0",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cincinnatinky/editorial/trihealth-cosmetic-surgery-rejuvenation-center-names-new-medical-director/": [
      "#bcef0a16-04cb-4fc0-a6a0-e208939dfa26",
      "#\\36 1a937de-112a-4548-ba66-9ff604ef565a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/columbus/editorial/scout-is-out-explore-volume-8/": [
      "#\\34 a663357-8761-40ae-a6f1-34532c060396",
      "#b779a3c6-9380-4068-a2da-a45822c5d8fd",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/december-2018-calendar/": [
      "#b8a25d81-fe85-4196-8d80-10070822cc60",
      "#\\38 38a27b2-963a-41da-a56d-cd9d6559c0cd",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/discover-the-history-of-your-home/": [
      "#f0fbd8f4-3a24-43f8-ad80-2136229cb746",
      "#daa77ccf-ba08-4497-8ac9-3d470e02e5f3",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/everyday-jewelry-maintenance/": [
      "#\\37 f33c3e5-0880-47e7-9257-7d0150949ce9",
      "#\\32 ad13840-4592-40e8-b144-edb3591fc294",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/five-firsts-with-jennifer-mueller-editor-of-the-scout-guide-lexington/": [
      "#b9d0ed52-2383-4649-8781-0d303c52503b",
      "#d83e13b0-f803-4f2d-8dec-144fe42583f8",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-collins/editorial/2026-color-of-the-year-kitchen-and-bath-design-trends/": [
      "#ad0808a4-0fb4-4a74-8e4e-1d229eded1b3",
      "#\\32 b7d3755-df65-4062-8a44-52f1cc1909a5",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-collins/editorial/comfort-will-cost-you-more-than-courage-ever-will/": [
      "#\\37 32e8fbe-b6f4-4570-b611-be3257ab9fbd",
      "#e1c07eed-1581-46eb-a58c-1f42dcf2570a",
      "body.wp-singular.post-template-default > div:nth-child(55) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/4-key-takeaways-from-the-scout-guides-women-who-lead-local-webinar": [
      "#\\30 a859026-887d-4149-9674-224c0d30cd7b",
      "#\\30 98467bf-2483-4fa6-813e-9d625b10aea4",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/are-you-really-ready-to-be-a-business-owner": [
      "#d418e681-1b3e-466b-a5f6-242f224b4483",
      "#c67c0f81-d8b4-4780-80e2-e967d7f89926",
      "body.wp-singular.post-template-default > div:nth-child(54) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/balancing-business-ownership-family": [
      "#\\31 aada303-8f02-4692-baea-a8e5cedd8514",
      "#f43088ad-c48c-4ce3-a633-4d26dc74ee15",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/design-the-life-you-want": [
      "#\\36 9bca0c8-5d5c-4611-b294-2624b08d1b6b",
      "#\\33 6744c8f-5231-4100-8aa3-f68251da8465",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/founders-note-on-family-business-and-balance": [
      "#d8f4f87f-ee54-4f1d-953a-2e6edfea4de4",
      "#\\34 cd2687a-cfdc-43c3-b234-e86b3cad16f1",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/grow-your-small-business-fast-with-these-five-marketing-essentials": [
      "#\\36 7dbfe66-a1c0-4d73-8fa5-f63e311b90ee",
      "#a56ffdf8-f3fd-46a4-b687-fee0d4df72e1",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/introducing-the-scout-guide-webinar-series": [
      "#fb693b51-5f35-4633-bfc0-047d2d2c84ba",
      "#c22429d6-8a0c-4cc0-82c3-55592749b9bf",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/is-2025-your-year-to-become-an-entrepreneur-key-signs-youre-ready-for-franchise-ownership": [
      "#\\36 105b27a-3a18-43a8-a2b9-f5eef339742a",
      "#e61b4246-1aff-40b7-b79f-331b6a7e0ebc",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/principles-of-branding-2": [
      "#\\37 495c71a-ee5e-497e-88ac-1a2a04a48016",
      "#d00e15ac-6d36-4d83-92f9-0a8de5f94a5e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/print-isnt-dead": [
      "#e746b01a-5978-4efa-bf44-3bb93bae397a",
      "#\\32 9dbb3f6-22f3-4a57-85c4-477507f5f554",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/greenville/editorial/muse-shoe-studio-greenville-boutique/": [
      "#\\33 7482ce3-bf94-4858-9691-76500af5fd64",
      "#\\36 1561bb4-40c1-44eb-887d-a2b4a7e6f12e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/greenville/editorial/valentines-pop-up-at-hester-general-store/": [
      "#\\36 39ac8d4-b764-4bb2-b2ba-dab2cfc22780",
      "#\\32 ceaf5ea-cb12-4c2b-9131-afd45ffcc332",
      "body.wp-singular.post-template-default > div:nth-child(57) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hattiesburg/editorial/plastic-surgery-an-inside-look-with-hattiesburg-clinic/": [
      "#\\30 51863fd-0dd7-498b-8266-83f40ba87eb7",
      "#\\34 307cb04-c90c-4988-870d-aaf1beae7ae8",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/home-fragrance-tips/": [
      "#dd329e61-ece0-4964-aef5-32bcc14b0df6",
      "#c0277e45-163e-4bbf-b169-86709b688f06",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/house-tour-designer-show-house-raleigh/": [
      "#f6b0cc7a-bb39-4887-8382-e98ac27001cc",
      "#\\34 83d1f75-d92a-4cb4-a96d-54ee9d1c4ea3",
      "body.wp-singular.post-template-default > div:nth-child(54) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/huntsville/editorial/huntsville-community-foundation-melissa-thompson/": [
      "#\\34 0c8c6fd-93ac-43d3-be4a-b44d0b1f8af6",
      "#b6529ac8-dfd8-4539-a5f3-8d0e0ee8035e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/interiors-report-furniture-trends-youll-see-everywhere/": [
      "#d3a88879-96be-4b52-9c82-a93a8d037f9c",
      "#f3e23330-db46-4855-8bf1-f6d498c4eb8a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jackson-hole/editorial/scouted-businesses-upcoming-volume-9/": [
      "#\\39 10fc7f3-bd61-4b1a-92c0-53de99e99a2b",
      "#\\31 40a2095-0982-454c-a5c2-f78e1cde62ae",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jazz-on-the-porch-at-talon-winery/": [
      "#c4f267fb-f036-488a-a543-4713e7e4903a",
      "#df93dc0c-74d5-413d-89f0-35ee190f71e0",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/luxury-vintage-pop-up-this-weekend/": [
      "#a593c2b8-4ad3-4ef0-93f4-13a0c2cc8015",
      "#\\39 c7344c2-15bd-41ee-8a75-16975a23fddd",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/meet-laurie-digiacomo-of-laurie-digiacomo-interiors/": [
      "#e2b7b533-7ff9-4b9e-aae5-fd26c3af732e",
      "#fdfac153-cabe-4ecc-b399-f382df988ff4",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/nanny-tips-jess-way/": [
      "#\\32 96ce106-a41e-406b-9328-d0d782907da7",
      "#c39bb810-8754-4e0e-b1d6-f08a91d607c8",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/nates-coffee-coming-to-the-melodeon/": [
      "#db0ceeef-e985-4a88-82e6-c7dcfbfee6c7",
      "#ee367f80-75c9-4fdd-a76c-b50eb8e36c55",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/new-orleans/editorial/vrlxv5r15eo1b0eis90lfymaxo49si/": [
      "#f465c57f-a046-40c5-b29f-8798c714f165",
      "#c9e29580-05a4-4eca-bd59-992c73107675",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/newport-beach/editorial/holiday-survival-guide-with-kelly-mccann-ma-lmft/": [
      "#f2f6fe21-6687-4cdb-a8f3-725fdcbc2ee6",
      "#\\35 8a08e98-b758-44bb-ba87-62f04b0125b8",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/northwest-arkansas/editorial/the-weekly-edit-12/": [
      "#\\30 7b44acf-6b20-4c2e-a774-48cb5d3cc6db",
      "#\\37 613587a-7408-43ca-a357-8d8db105d37b",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/northwest-arkansas/editorial/tsg-tips-wellness-and-tiny-habits/": [
      "#ad7ee336-2f0b-4440-915e-859bf758c492",
      "#\\38 42c617a-6b23-4969-94f5-b0e12b265eb2",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/northwest-arkansas/editorial/uniting-for-jdrf-fighting-type-1-diabetes-northwest-arkansas/": [
      "#\\38 7800737-50d2-4eb2-afa1-3aad12c9b0f1",
      "#\\31 4bc3d3b-9861-4a31-ad63-1a4a2464a632",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/on-the-market-philadelphia-amp-main-line-june-2022-real-estate-listings/": [
      "#b4d487f8-034a-475d-bc72-fda13d70623f",
      "#a030eea1-11fb-4626-88b7-80fb3a63cf62",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/palm-beach/editorial/scouted-p-b-boys-club/": [
      "#\\39 37d770b-8878-45f4-823f-56487265f63f",
      "#\\39 6dfa2d5-0207-4c42-abf9-a59827a41f74",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/editorial/2021-tsg-holiday-gift-guide-60-fun-and-functional-presents-that-are-perfect-for-filling-stockings-5/": [
      "#\\38 44d3ebc-d767-4ca2-bc0c-a053e0b6c438",
      "#\\30 e7475d9-307b-4418-a293-2050d67ea332",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/phoenix-scottsdale/editorial/2025-phoenix-scottsdale-mothers-day-gift-guide/": [
      "#\\34 1742c8e-fd87-43ef-bbb6-c83e6861e69c",
      "#\\38 daecea5-84f3-490f-a8a7-5c03102172bf",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/phoenix-scottsdale/editorial/meet-volume-3/": [
      "#\\33 024f37c-115c-4a0e-a1b7-5b40480183fc",
      "#\\36 48bc6ba-7270-4a02-9df6-eb620ac7fc3b",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/phoenix-scottsdale/editorial/scouted-art-galleries-in-the-west-that-you-should-know-about/": [
      "#\\30 8491cfc-bd16-4c76-887c-4fc4f03451e4",
      "#d972fa41-8859-446d-a0ea-451328067f70",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/qa-florence-browne/": [
      "#e11c7085-1174-452e-9a9f-67f5cce089db",
      "#\\39 4b4a43a-9e9e-4089-9bf0-ff8e27b8f5de",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/richmond/editorial/on-our-radar-richmonds-scouted-picks-essentials-for-the-week-of-7-10-25/": [
      "#\\31 cd803ed-2826-43aa-804b-ed63136f5470",
      "#\\36 af79090-d2b6-4e69-b175-cef9d8ddca9a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/saint-louis/editorial/st-patricks-day-in-saint-louis/": [
      "#\\31 6d8a920-3ff1-4e70-a4e2-10c5b14b4f47",
      "#\\39 6d36c05-d236-46cd-bfd2-b174b17b23f2",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/scouted-staycations-to-book-for-spring/": [
      "#\\35 a4c0991-234c-423e-be9a-f973ea64f1b6",
      "#\\34 d1a1ec0-37b4-46a9-8145-e35601f67e4f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/spring-2025-color-trends/": [
      "#\\39 419fc92-ea5f-40e5-b18b-a7b03a53d31f",
      "#\\35 7528ac2-8897-4166-8af1-60e3e665513d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/tampa-st-petersburg/editorial/on-our-radar-august-10-2026/": [
      "#d0f26214-c533-457c-a708-c69a8668d581",
      "#\\33 eb3cfe2-d417-484d-bdb2-52bf17fd3534",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/the-scouted-calendar-august-2016/": [
      "#\\32 68fe617-d2e2-4842-a56b-c0efcd0ccc6b",
      "#b83254e3-c25c-4d6d-9e5a-c54add4705cc",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/the-tsg-2020-mothers-day-gift-guide/": [
      "#fa2fc2bd-58e3-4447-b010-94e4788a7a57",
      "#c185482b-5a68-48a0-8cfd-83b770d44386",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/williamsburg/editorial/on-the-market-october-2026-williamsburg-the-chesapeake-bay-real-estate/": [
      "#\\32 c5897c8-09f0-4cd1-ad15-301a51e53c4d",
      "#b7473edb-79c7-4ef2-9d27-b6b4fe8fff6a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/wine-fine-dining-and-art-at-21c-lexington-lockbox/": [
      "#f78be6a8-aed9-4945-bf9f-48ce6c73d685",
      "#c4f132fb-3872-4e86-914e-f2568ddb433f",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'hero-banner': heroBannerParser,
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
