/* eslint-disable */
/* global WebImporter */
// Import script for template "event-detail" (generated from tools/importer/page-templates.json).

import columnsEventDetailParser from './parsers/columns-event-detail.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "event-detail",
  "urls": [
    "https://thescoutguide.com/30a-destin/events/9th-annual-bloody-mary-festival/",
    "https://thescoutguide.com/30a-destin/events/city-of-destin-christmas-tree-lighting-2026/",
    "https://thescoutguide.com/asheville/events/provisions-mercantile-women-wine-makers/",
    "https://thescoutguide.com/asheville/events/sparked-with-love-moonshine-magnolias/",
    "https://thescoutguide.com/boise/events/idaho-america-pageants-gala/",
    "https://thescoutguide.com/charleston/events/southern-living-illumination-charleston/",
    "https://thescoutguide.com/dallas/events/official-independence-day-celebration-at-klyde-warren-park/",
    "https://thescoutguide.com/event/academy-of-the-holy-angels-second-annual-golf-outing/",
    "https://thescoutguide.com/event/arizona-theatre-company-dial-m-for-murder/2024-09-22/",
    "https://thescoutguide.com/event/be-medispa-sponsors-roller-derby/2025-06-07/",
    "https://thescoutguide.com/event/derby-day-izakaya-at-bourbon-barrell-foods/",
    "https://thescoutguide.com/event/dine-to-donate-at-distilled/",
    "https://thescoutguide.com/event/film-screening-george-dureau-new-orleans-artist/",
    "https://thescoutguide.com/event/fletcher-pilates-ron-and-romana-retreat-2025/",
    "https://thescoutguide.com/event/frozen-tea-at-the-kentucky-castle/2025-11-09/",
    "https://thescoutguide.com/event/hellow-kids-club-enjoy-a-night-out-kids-at-yellow-door-art-studio/",
    "https://thescoutguide.com/event/holiday-open-house-collective-in-zelienople/",
    "https://thescoutguide.com/event/isco-championship/",
    "https://thescoutguide.com/event/loop-presents-farm-to-feast-tasting-with-carolyn-pascale/",
    "https://thescoutguide.com/event/monica-rich-kosann-trunk-show-at-schiffmans-jewelers/",
    "https://thescoutguide.com/event/oro-valley-spring-festival-of-the-arts/",
    "https://thescoutguide.com/event/pints-and-poses/",
    "https://thescoutguide.com/event/sawmill-run-whiskey-dinner/",
    "https://thescoutguide.com/event/sip-scout-shop/",
    "https://thescoutguide.com/event/the-legends-series-at-kentucky-derby-museum/",
    "https://thescoutguide.com/event/tucson-festival-of-books-2/",
    "https://thescoutguide.com/event/yoga-in-the-garden-at-phipps-conservatory/",
    "https://thescoutguide.com/fort-collins/events/dating-safety-101-for-women-at-the-neighbor/",
    "https://thescoutguide.com/fort-collins/events/ginger-and-bakers-teaching-kitchen-greek-night/",
    "https://thescoutguide.com/fort-collins/events/live-music-with-billy-bower-at-sweet-heart-winery/",
    "https://thescoutguide.com/fort-collins/events/the-ranch-holiday-festival/",
    "https://thescoutguide.com/fort-collins/events/wine-dancing-at-sweetheart-winery-2/",
    "https://thescoutguide.com/fort-worth/events/amon-carter-museum-of-american-art-member-meet-greet/",
    "https://thescoutguide.com/fort-worth/events/derby-day-at-clay-pigeon/",
    "https://thescoutguide.com/fort-worth/events/sip-select/",
    "https://thescoutguide.com/fort-worth/events/the-backyard-unplugged-at-hotel-drover-mel-garsek/",
    "https://thescoutguide.com/hunt-country/events/thomas-jefferson-birthday-celebration-hosted-by-oak-spring-garden-foundation/",
    "https://thescoutguide.com/huntsville/events/scout-is-out-vol-6/",
    "https://thescoutguide.com/jackson-hole/events/grizzly-399-sculpture-unveiling/",
    "https://thescoutguide.com/knoxville/events/dogwood-arts-emerging-makers-tent-3/",
    "https://thescoutguide.com/knoxville/events/tennessee-theatre-knoxville-symphony-orchestra/",
    "https://thescoutguide.com/knoxville/events/tennessee-theatre-scott-bradlees-postmodern-jukebox-magic-moonlight-tour/",
    "https://thescoutguide.com/naples/events/new-years-celebration-at-the-ritz-carlton-naples-tiburon/",
    "https://thescoutguide.com/northwest-arkansas/events/bistro-16-wine-dinner-experience-2025/",
    "https://thescoutguide.com/orlando/events/succulent-pumpkin-centerpiece-workshop/",
    "https://thescoutguide.com/park-city/events/kamas-winterfest-2025/",
    "https://thescoutguide.com/park-city/events/make-your-own-drinking-chocolate-at-ritual-chocolate/",
    "https://thescoutguide.com/park-city/events/new-years-eve-dinner-at-powder/",
    "https://thescoutguide.com/park-city/events/park-city-brewing-st-pattys-bar-crawl/",
    "https://thescoutguide.com/park-city/events/the-owl-bar-turns-30/",
    "https://thescoutguide.com/park-city/events/valentines-day-at-hearth-and-hill/",
    "https://thescoutguide.com/plano-frisco/events/justin-till-contry-rock-concert/",
    "https://thescoutguide.com/plano-frisco/events/mckinney-st-patricks-day-beer-walk/",
    "https://thescoutguide.com/plano-frisco/events/shop-like-a-mother-sip-n-shop-at-barnhill-vineyards/"
  ],
  "description": "Single event (The Events Calendar, one Themer layout for /<market>/events/<slug>/ and /event/<slug>/): photo beside title, date, description and venue",
  "blocks": [
    {
      "name": "columns-event-detail",
      "instances": [
        "#tribe-events-content .fl-col-group-nested.fl-node-jld769gwo2qu"
      ],
      "pageInstances": {
        "https://thescoutguide.com/asheville/events/provisions-mercantile-women-wine-makers/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/boise/events/idaho-america-pageants-gala/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/academy-of-the-holy-angels-second-annual-golf-outing/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/arizona-theatre-company-dial-m-for-murder/2024-09-22/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/be-medispa-sponsors-roller-derby/2025-06-07/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/dine-to-donate-at-distilled/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/frozen-tea-at-the-kentucky-castle/2025-11-09/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/hellow-kids-club-enjoy-a-night-out-kids-at-yellow-door-art-studio/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/holiday-open-house-collective-in-zelienople/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/isco-championship/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/loop-presents-farm-to-feast-tasting-with-carolyn-pascale/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/monica-rich-kosann-trunk-show-at-schiffmans-jewelers/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/pints-and-poses/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/sawmill-run-whiskey-dinner/": [
          "#fl-main-content"
        ],
        "https://thescoutguide.com/event/sip-scout-shop/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/event/yoga-in-the-garden-at-phipps-conservatory/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/fort-collins/events/dating-safety-101-for-women-at-the-neighbor/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/fort-collins/events/ginger-and-bakers-teaching-kitchen-greek-night/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/fort-collins/events/live-music-with-billy-bower-at-sweet-heart-winery/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/fort-worth/events/amon-carter-museum-of-american-art-member-meet-greet/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/fort-worth/events/sip-select/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/fort-worth/events/the-backyard-unplugged-at-hotel-drover-mel-garsek/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/hunt-country/events/thomas-jefferson-birthday-celebration-hosted-by-oak-spring-garden-foundation/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/jackson-hole/events/grizzly-399-sculpture-unveiling/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/knoxville/events/dogwood-arts-emerging-makers-tent-3/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/knoxville/events/tennessee-theatre-knoxville-symphony-orchestra/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/knoxville/events/tennessee-theatre-scott-bradlees-postmodern-jukebox-magic-moonlight-tour/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/naples/events/new-years-celebration-at-the-ritz-carlton-naples-tiburon/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/northwest-arkansas/events/bistro-16-wine-dinner-experience-2025/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/park-city/events/make-your-own-drinking-chocolate-at-ritual-chocolate/": [
          "#fl-main-content"
        ],
        "https://thescoutguide.com/park-city/events/new-years-eve-dinner-at-powder/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/park-city/events/park-city-brewing-st-pattys-bar-crawl/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/park-city/events/the-owl-bar-turns-30/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/park-city/events/valentines-day-at-hearth-and-hill/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ],
        "https://thescoutguide.com/plano-frisco/events/justin-till-contry-rock-concert/": [
          "#tribe-events-content > div > div > div > div > div > div > div.fl-col-group.fl-node-jld769gwo2qu.fl-col-group-nested"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "event",
      "name": "event",
      "selector": [
        "#tribe-events-content",
        "#fl-main-content .fl-builder-content > .fl-row:nth-child(1)"
      ],
      "style": null,
      "blocks": [
        "columns-event-detail"
      ],
      "defaultContent": [
        ".fl-module-heading",
        ".fl-module-rich-text",
        ".tribe-events-schedule",
        ".tribe-events-single-event-description"
      ]
    },
    {
      "id": "event-more",
      "name": "event-more",
      "selector": [
        "#fl-main-content .fl-builder-content > .fl-row:nth-child(2)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".fl-module-heading",
        ".fl-module-rich-text"
      ]
    }
  ],
  "pageCleanup": {
    "https://thescoutguide.com/30a-destin/events/9th-annual-bloody-mary-festival/": [
      "#\\39 bec8bff-0c8a-4f1f-8903-90d432a32341",
      "#\\32 da01a7d-2873-4cce-95b8-02c6831da609",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/30a-destin/events/city-of-destin-christmas-tree-lighting-2026/": [
      "#\\36 23dabdd-a953-4a7c-bc88-679605859643",
      "#\\36 b3ffed8-2673-4953-8b76-d7021613442e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/asheville/events/provisions-mercantile-women-wine-makers/": [
      "#\\36 f7be5d9-4d8a-4706-b6f7-144a930e3e8e",
      "#\\30 fb94f05-27a7-48f5-a889-1a31948fab0a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/asheville/events/sparked-with-love-moonshine-magnolias/": [
      "#ff073109-f798-4313-a594-2d74d2027005",
      "#\\33 e5165da-0d5f-49d5-8e65-4a2b6141db62",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/boise/events/idaho-america-pageants-gala/": [
      "#d722787d-5e75-447d-ae18-e21a93cfe852",
      "#\\32 44e41d8-c063-4681-a5eb-818e9cf82410",
      "body.wp-singular.tribe_events-template-default > div:nth-child(96) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/charleston/events/southern-living-illumination-charleston/": [
      "#bcda1059-7dfa-456e-a157-542fa84c81e0",
      "#\\30 4433a11-c86d-4458-8ecd-a2614f514e93",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/dallas/events/official-independence-day-celebration-at-klyde-warren-park/": [
      "#ae832c5c-ef17-466b-b902-ffc614251d32",
      "#\\32 3a9818a-7ff8-4f6b-874d-3fc328242cee",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/academy-of-the-holy-angels-second-annual-golf-outing/": [
      "#b3c0f449-46f2-491f-a885-383f251f094c",
      "#d9d7c68c-aec5-42c9-aa20-bed4e6aa6527",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/arizona-theatre-company-dial-m-for-murder/2024-09-22/": [
      "#e9fa12f3-db25-4b32-8206-3ca5badfdbd2",
      "#d835b26c-e850-4236-a9fe-c7b9c01008f6",
      "body.wp-singular.tribe_events-template-default > div:nth-child(93) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/be-medispa-sponsors-roller-derby/2025-06-07/": [
      "#dc26a711-bd7b-4eab-8956-d538743edf8c",
      "#\\30 ddc155d-96b6-43a0-a2e8-50cd358a56c7",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/derby-day-izakaya-at-bourbon-barrell-foods/": [
      "#\\37 f707e2e-900a-4f4b-89d8-1822e974d67d",
      "#a9fa80f5-a714-400e-b36b-8506bc1c2033",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/dine-to-donate-at-distilled/": [
      "#\\33 209d72f-f2ca-422a-bd7e-4ab59a547f20",
      "#\\37 45fc93f-edfa-40c1-a88b-25e74967f70c",
      "body.wp-singular.tribe_events-template-default > div:nth-child(93) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/film-screening-george-dureau-new-orleans-artist/": [
      "#\\35 3e806c9-01c7-472e-afdc-473b5d3433d9",
      "#\\33 f1fbc17-a87d-4995-8e8c-c18eed0935df",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/fletcher-pilates-ron-and-romana-retreat-2025/": [
      "#\\32 cec44a5-a93c-4560-969c-172e286074ed",
      "#\\30 93d47cb-ac35-48bf-932c-715d8905c67b",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/frozen-tea-at-the-kentucky-castle/2025-11-09/": [
      "#\\36 b39538c-407d-4fe9-91ab-39530e28707a",
      "#\\34 54c1dd7-5b67-47f8-bad7-6784355e12c8",
      "body.wp-singular.tribe_events-template-default > div:nth-child(93) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/hellow-kids-club-enjoy-a-night-out-kids-at-yellow-door-art-studio/": [
      "#edfc8707-d319-4b0d-898d-8621f6b63635",
      "#\\31 eed76a6-a995-41b6-a8b1-400c1c975e06",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/holiday-open-house-collective-in-zelienople/": [
      "#c1f9054a-9c08-416b-9747-ab4564cbb5ce",
      "#f40a666a-e179-471e-831a-509f20e0f78a",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/isco-championship/": [
      "#\\33 096bdbf-7d76-4d4c-a0d7-c7ac215a2026",
      "#\\36 29aae31-85f4-4bf6-8164-fabdb264e15b",
      "body.wp-singular.tribe_events-template-default > div:nth-child(93) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/loop-presents-farm-to-feast-tasting-with-carolyn-pascale/": [
      "#aa85dc45-a391-4a38-b801-0300e0962999",
      "#\\30 b0aaa7a-1d2e-4d15-bbc2-62ff8d8588ac",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/monica-rich-kosann-trunk-show-at-schiffmans-jewelers/": [
      "#\\34 bf1326c-81df-4513-a862-506b77f65136",
      "#d641c470-5ddf-498f-a94c-1ec88935183e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/oro-valley-spring-festival-of-the-arts/": [
      "#\\35 5e29259-b314-4a38-8e59-76882f5d29ea",
      "#c5b7ac9d-cc3c-4a66-b887-b5b401543083",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/pints-and-poses/": [
      "#\\39 db07bbe-5e20-43d6-b243-f2686b1e838c",
      "#\\39 9655148-33c9-48c1-9c27-1a9237576b92",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/sawmill-run-whiskey-dinner/": [
      "#\\36 e3667ef-3efd-43d6-bf5d-cf475dcea088",
      "#f27bd070-3a67-45c5-8f8a-a7056aa0a694",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/sip-scout-shop/": [
      "#\\35 6d47334-9ffb-44ea-b9db-b5a0e978ab07",
      "#\\32 0a8542d-8230-46e7-ba46-88a3aac2db45",
      "body.wp-singular.tribe_events-template-default > div:nth-child(93) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/the-legends-series-at-kentucky-derby-museum/": [
      "#f8ca1d94-884a-4d6d-b2e3-580517e6b7c6",
      "#\\31 77c7f8c-9553-4f8e-b79b-f673d7d64536",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/tucson-festival-of-books-2/": [
      "#\\39 887bfcf-5df9-4c32-896d-bf541da03912",
      "#\\37 df0ad68-df82-4ada-bbb8-916f0e94c5a3",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/event/yoga-in-the-garden-at-phipps-conservatory/": [
      "#\\30 d2ee015-b983-4532-9985-d3ff16fe56a7",
      "#\\32 cdf21a2-2e8d-4397-9515-c8ec6f137096",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-collins/events/dating-safety-101-for-women-at-the-neighbor/": [
      "#\\31 6d0f206-b8bb-4bfc-b1d2-6ec19e0de3df",
      "#\\38 a5a60ab-3d9c-45c4-8069-6ec28bd794d5",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-collins/events/ginger-and-bakers-teaching-kitchen-greek-night/": [
      "#\\31 8ad9025-f5dd-4fcb-993c-22b48ab41896",
      "#\\32 6673677-c838-4094-bb5c-3da810cbd095",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-collins/events/live-music-with-billy-bower-at-sweet-heart-winery/": [
      "#\\33 c3d59ca-417e-4bb5-bb8f-e76ca7930e8e",
      "#\\38 b57519c-58b7-46a6-95ce-70b7a26daf28",
      "body.wp-singular.tribe_events-template-default > div:nth-child(94) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-collins/events/the-ranch-holiday-festival/": [
      "#\\37 6e7171b-8618-43c1-82d9-c82557783015",
      "#\\38 7c138bd-afc0-4d89-8c7d-9d00b915ea33",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-collins/events/wine-dancing-at-sweetheart-winery-2/": [
      "#\\38 5f5466d-589c-4ee9-ac6d-249243ad6b5e",
      "#\\35 8da729f-e2d9-461b-ad55-42396b6d502c",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-worth/events/amon-carter-museum-of-american-art-member-meet-greet/": [
      "#\\36 1f29ba1-e18a-4f68-b6a7-976c65a18a13",
      "#\\34 7aa9f53-87f7-4995-ae86-fd81436b9579",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-worth/events/derby-day-at-clay-pigeon/": [
      "#\\32 ecfbdc5-cd24-4799-8fb3-b71d4efcb748",
      "#\\32 420f887-9a9c-4a3c-b6ce-09742e4d5a28",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-worth/events/sip-select/": [
      "#e961eb13-950f-41de-8779-92210f67cad1",
      "#\\32 636d587-6c2c-4c86-8f4f-07c01395fdfb",
      "body.wp-singular.tribe_events-template-default > div:nth-child(94) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/fort-worth/events/the-backyard-unplugged-at-hotel-drover-mel-garsek/": [
      "#\\37 3246805-d2d4-4f9e-b271-d24b4ac393e0",
      "#\\38 af9037a-d440-4106-bf9b-fbcfca4aacaa",
      "body.wp-singular.tribe_events-template-default > div:nth-child(94) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hunt-country/events/thomas-jefferson-birthday-celebration-hosted-by-oak-spring-garden-foundation/": [
      "#\\37 8dd2d90-c337-4b56-af46-54c98a855da2",
      "#\\32 5edd9da-4964-412a-acb6-4e8197a98a7e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/huntsville/events/scout-is-out-vol-6/": [
      "#\\31 afd08fd-a39d-4d11-b818-d894a904e1e1",
      "#\\34 448d0f7-ae1e-4821-9f74-48d9471daca0",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/jackson-hole/events/grizzly-399-sculpture-unveiling/": [
      "#\\34 793230c-22ba-4b50-84bc-a5404afab95c",
      "#\\31 53515a6-8d0f-43d2-8f91-bead55a53290",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/knoxville/events/dogwood-arts-emerging-makers-tent-3/": [
      "#\\32 f4e8b9b-afbb-4a45-8c11-2efb96d796b7",
      "#\\37 9cca76f-ef35-4984-a4c8-0d6bc20b0f83",
      "body.wp-singular.tribe_events-template-default > div:nth-child(95) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/knoxville/events/tennessee-theatre-knoxville-symphony-orchestra/": [
      "#bbd0d436-e6b4-4f02-ae15-db4de4ad7d7d",
      "#f9aab831-4dd9-4737-a993-bb5a668ed677",
      "body.wp-singular.tribe_events-template-default > div:nth-child(94) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/knoxville/events/tennessee-theatre-scott-bradlees-postmodern-jukebox-magic-moonlight-tour/": [
      "#d2367699-2f23-469b-8592-75d880f29114",
      "#\\34 07b9de9-4fae-45e8-8760-8de256755335",
      "body.wp-singular.tribe_events-template-default > div:nth-child(94) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/naples/events/new-years-celebration-at-the-ritz-carlton-naples-tiburon/": [
      "#de4f201b-9a8d-49dd-be4f-bcf2bf13a2c0",
      "#\\30 575f974-8b3c-4ac8-8135-99a5266017b9",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/northwest-arkansas/events/bistro-16-wine-dinner-experience-2025/": [
      "#d4ffe0a5-3c58-4e63-b582-0c90143208dc",
      "#a6d3e6d5-c49f-4cf8-9895-9afce5a27502",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/orlando/events/succulent-pumpkin-centerpiece-workshop/": [
      "#\\34 9e5f654-54d6-451f-84a0-36984fb9e81a",
      "#de0c7913-07ff-464b-85ed-f93d6b2e3606",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/kamas-winterfest-2025/": [
      "#fb187d28-43c9-496c-917c-f9a9261d4012",
      "#\\32 a6ea43a-251b-41e8-af81-8d8d3bb4359b",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/make-your-own-drinking-chocolate-at-ritual-chocolate/": [
      "#\\35 5e2184e-4499-4d3d-82b9-d296399413af",
      "#\\32 a8ae599-a996-42c5-9198-aabf9e6637ae",
      "body.wp-singular.tribe_events-template-default > div:nth-child(94) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/new-years-eve-dinner-at-powder/": [
      "#\\38 49e9ef1-bdfa-46c7-880b-fa492ca74e33",
      "#\\34 e63e81b-942d-4fa9-8861-3e670ab3127f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/park-city-brewing-st-pattys-bar-crawl/": [
      "#\\36 ef62ee7-564d-4ab4-8bd4-f7c4a836a7a6",
      "#ab7187f3-6557-4ebe-9caa-9bd4e8632a47",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/the-owl-bar-turns-30/": [
      "#\\31 2538d8c-5d3c-432e-9f9b-5d08d0d6a3a9",
      "#\\34 78a76b1-e106-4a77-8bfc-b401a9af4e77",
      "body.wp-singular.tribe_events-template-default > div:nth-child(96) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/park-city/events/valentines-day-at-hearth-and-hill/": [
      "#d556ac55-7af7-4998-81cd-371100df5660",
      "#f799314c-200e-44c6-967a-463321d4d1a5",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/plano-frisco/events/justin-till-contry-rock-concert/": [
      "#\\38 cc7b4fe-928f-483d-a9f0-0f520bd8ef85",
      "#ac57b05f-20f4-449a-8e20-504bf609f528",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/plano-frisco/events/mckinney-st-patricks-day-beer-walk/": [
      "#\\32 72b68b7-c764-447c-b0ad-781daecce304",
      "#d807e328-93b1-4a89-b367-77a51552fcaf",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/plano-frisco/events/shop-like-a-mother-sip-n-shop-at-barnhill-vineyards/": [
      "#\\35 4152721-8fed-4df8-add3-d3f89869b7aa",
      "#\\34 67d1b1a-a4e0-492e-855a-7583d0bfc048",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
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
