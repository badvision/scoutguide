/* eslint-disable */
/* global WebImporter */
// Import script for template "directory-listing" (generated from tools/importer/page-templates.json).

import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "directory-listing",
  "urls": [
    "https://thescoutguide.com/directory/aiyana-atelier-2/",
    "https://thescoutguide.com/directory/aja-30a/",
    "https://thescoutguide.com/directory/alden-rose/",
    "https://thescoutguide.com/directory/all-saints-episcopal-day-school/",
    "https://thescoutguide.com/directory/allabastro-designs-amidst-the-palms/",
    "https://thescoutguide.com/directory/bere-jewelers/",
    "https://thescoutguide.com/directory/bridges-trust/",
    "https://thescoutguide.com/directory/cellar-55/",
    "https://thescoutguide.com/directory/changes-health-fitness/",
    "https://thescoutguide.com/directory/chayse/",
    "https://thescoutguide.com/directory/cincysips-experience-co/",
    "https://thescoutguide.com/directory/deboersouth-pllc/",
    "https://thescoutguide.com/directory/embody-spa-sauna-shop/",
    "https://thescoutguide.com/directory/euphoria/",
    "https://thescoutguide.com/directory/friends-of-birmingham-botanical-gardens/",
    "https://thescoutguide.com/directory/front-porch-design-group/",
    "https://thescoutguide.com/directory/gladney/",
    "https://thescoutguide.com/directory/heritage-woodworks/",
    "https://thescoutguide.com/directory/hinsdale-chapter-of-the-infant-welfare-society/",
    "https://thescoutguide.com/directory/hw-home/",
    "https://thescoutguide.com/directory/ivory-on-campbell/",
    "https://thescoutguide.com/directory/j-alexandria-creative/",
    "https://thescoutguide.com/directory/kennedy-noel-florals/",
    "https://thescoutguide.com/directory/kerr-chief/",
    "https://thescoutguide.com/directory/loxicom/",
    "https://thescoutguide.com/directory/madison-mathews/",
    "https://thescoutguide.com/directory/market-30a/",
    "https://thescoutguide.com/directory/michaels-on-east/",
    "https://thescoutguide.com/directory/midland-mahj/",
    "https://thescoutguide.com/directory/mobile-iv-of-the-palm-beaches/",
    "https://thescoutguide.com/directory/monkees-of-biltmore-monkees-of-highlands/",
    "https://thescoutguide.com/directory/nashville-artist-collective/",
    "https://thescoutguide.com/directory/nathan-cadis-media/",
    "https://thescoutguide.com/directory/neat-method-charlotte/",
    "https://thescoutguide.com/directory/nicks-kids-foundation/",
    "https://thescoutguide.com/directory/nicole-gaitan-coaching/",
    "https://thescoutguide.com/directory/nicole-kessler-group/",
    "https://thescoutguide.com/directory/prep-my-lakehouse-4/",
    "https://thescoutguide.com/directory/reed-charitable-foundation/",
    "https://thescoutguide.com/directory/relish-food-hall-pickleball/",
    "https://thescoutguide.com/directory/renee-gaddis-interiors/",
    "https://thescoutguide.com/directory/room-for-the-new/",
    "https://thescoutguide.com/directory/sage-sothebys-international-real-estate-the-simon-group/",
    "https://thescoutguide.com/directory/saville-flowers-gifts/",
    "https://thescoutguide.com/directory/southlake-oral-surgery/",
    "https://thescoutguide.com/directory/sweet-blossom/",
    "https://thescoutguide.com/directory/swell-santa-barbara/",
    "https://thescoutguide.com/directory/the-aesthetic-firm/",
    "https://thescoutguide.com/directory/the-balloon-lab/",
    "https://thescoutguide.com/directory/the-beeauty-hive/",
    "https://thescoutguide.com/directory/the-med-spa/",
    "https://thescoutguide.com/directory/the-mind-center/",
    "https://thescoutguide.com/directory/the-sparks-group-crosscountry-mortgage/",
    "https://thescoutguide.com/directory/top-of-texas-orthopedics/",
    "https://thescoutguide.com/directory/vagabond-pizza/",
    "https://thescoutguide.com/directory/vea-newport-beach/",
    "https://thescoutguide.com/directory/wellington-national-golf-club/",
    "https://thescoutguide.com/directory/your-concierge-md/",
    "https://thescoutguide.com/directory/zenn-plastic-surgery/"
  ],
  "description": "Business directory listing profile: name, description, contact details and gallery in a main column with a right sidebar",
  "blocks": [],
  "sections": [
    {
      "id": "listing",
      "name": "listing",
      "selector": [
        ".fl-content",
        "#fl-main-content"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".fl-post-title",
        ".fl-post-meta",
        ".fl-post-content"
      ]
    }
  ],
  "pageCleanup": {
    "https://thescoutguide.com/directory/aiyana-atelier-2/": [
      "#\\39 20ec353-d0bb-42a7-8c7e-0b1e9d569cfd",
      "#\\33 a181949-d316-4bd1-8cac-1303a5fb9fa2",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/aja-30a/": [
      "#\\34 939cbaf-b642-426c-a37f-0e11265761ad",
      "#\\33 8014b27-b240-45d1-abac-e5009c5196b6",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/alden-rose/": [
      "#\\33 d593ed0-64e1-4bab-9f8a-e46828f31144",
      "#\\33 fc1a952-ec39-4772-a581-e33da6be38d9",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/all-saints-episcopal-day-school/": [
      "#\\37 ff7e953-8907-4143-83e4-6942a592e6af",
      "#f6307be1-6fee-426e-a25c-a16741c6b1f0",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/allabastro-designs-amidst-the-palms/": [
      "#\\35 856e716-f572-41a9-a3dd-bb44913ac817",
      "#\\39 c3b1168-0c2a-4439-b9ab-d90a7bb52de2",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/bere-jewelers/": [
      "#\\38 7ca4a1d-8746-4e27-b937-1cb41c8f71bc",
      "#cf9a3c63-3c3c-466a-82f4-fa994416af20",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/bridges-trust/": [
      "#a4bb4676-49f3-4e7f-8099-db5af4609964",
      "#\\34 708a42f-57f4-430a-a22e-517d47a32066",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/cellar-55/": [
      "#\\37 cc4ba55-b293-4459-9f91-267770743e19",
      "#da1a7164-3112-4ff6-90fe-45f925152fbc",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/changes-health-fitness/": [
      "#\\30 4a7fc6d-a9fb-4119-800a-0f6a60e63214",
      "#e7bbb233-4132-4ea9-801f-e8fb44568c3e",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/chayse/": [
      "#d24f2b1d-a99e-490b-ac09-4ab709b793ae",
      "#\\37 bc5c9aa-9b1b-4679-aab5-12995a881098",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/cincysips-experience-co/": [
      "#f2f4fb85-7b12-4128-a103-25ce39b53b2f",
      "#d7486459-9216-4eeb-bcf6-0d9675568ed9",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/deboersouth-pllc/": [
      "#c48df208-612a-4425-95fd-ffd4bcb5ac04",
      "#\\31 c8d7487-abe5-4bf9-afbc-4cbca7ffab38",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/embody-spa-sauna-shop/": [
      "#aa0f79df-8ff1-498c-bba3-ccbe56a2af31",
      "#a8abbf6c-1299-4492-8d0f-9b3599b8a39b",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/euphoria/": [
      "#\\35 9db0974-a500-4a71-a736-ac011ae46cb4",
      "#\\33 aaab4c5-a789-47bb-af67-589ebfddaa22",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/friends-of-birmingham-botanical-gardens/": [
      "#\\39 1e8046e-a97d-46ec-a5f1-966053bcb3b5",
      "#\\35 6640f45-c9fe-4390-826b-678f9d231526",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/front-porch-design-group/": [
      "#ce9d9c80-6ef2-4aff-9bb2-c2120247a38c",
      "#\\37 123512c-c176-46bf-ac60-1e5a77b39e21",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/gladney/": [
      "#\\36 fc9396d-cb6c-42e2-9c6a-df8d2db21b5b",
      "#\\32 d4e30d6-75ed-44cf-bd94-7bc9e4bec1d2",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/heritage-woodworks/": [
      "#c1ad5547-55a7-419d-9f10-b339c0746428",
      "#\\31 6780289-164c-4ee0-a905-6992caeb4ff4",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/hinsdale-chapter-of-the-infant-welfare-society/": [
      "#\\38 7b03226-3293-4e21-9a1f-3c2e38c2bfb0",
      "#e74bff96-12d8-4942-9661-598166d9d9d7",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/hw-home/": [
      "#f26be562-3b66-4a42-8432-c69251c59b32",
      "#\\33 3a086a1-6202-45ed-929f-77fe9c52adca",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/ivory-on-campbell/": [
      "#\\34 11235bd-0fa2-4521-81da-e9bcbbdd6062",
      "#\\31 eb8e243-3c43-4e10-8826-0087532df7a7",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/j-alexandria-creative/": [
      "#\\33 d186053-34c0-404b-8035-30167c1c706a",
      "#\\37 4ad239a-d2f9-4d1f-919c-c0b1d55f1358",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/kennedy-noel-florals/": [
      "#f2c10ed5-ca15-4af4-8f82-0418ef3f18bd",
      "#c99e95c1-4e72-4f3e-89d1-abc8f05edace",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/kerr-chief/": [
      "#d612343a-22e9-4e21-a170-f70aea8e3b1c",
      "#\\31 9e95e1b-4523-43f9-8789-78c528af4a25",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/loxicom/": [
      "#f06c8b69-63ed-499f-b4a8-b0a0a4e2b79f",
      "#d486b6b8-dc4a-4d87-96b5-3ae34a60d8ee",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/madison-mathews/": [
      "#af7eb17e-f9a5-4d65-8614-b53555e317ca",
      "#\\33 58920cd-138a-4411-b0cc-90cb1886ffa9",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/market-30a/": [
      "#\\30 786d43e-bbc0-4fba-910f-18edbc233eb6",
      "#\\38 28d89d6-c42e-4ff3-998b-a70f22c88f01",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/michaels-on-east/": [
      "#\\33 81707e2-8035-48db-86a4-3c4e1a69831e",
      "#\\38 b1137a2-9d8b-46aa-99a2-98bff9174dfd",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/midland-mahj/": [
      "#a708170a-ddbf-418c-9586-65269922955a",
      "#\\30 68182dd-81b3-4b58-86fc-fb1a0160c94b",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/mobile-iv-of-the-palm-beaches/": [
      "#\\31 7d2d810-dadb-45d4-9399-0c7f09e2f325",
      "#\\34 9afd904-f4f8-4443-927c-c602115b2edb",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/monkees-of-biltmore-monkees-of-highlands/": [
      "#\\39 6250835-f5ce-4a8c-837e-3ce7a3afb412",
      "#\\38 3bf8286-c7e1-4f03-8093-42e9c8ac9800",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/nashville-artist-collective/": [
      "#af38833a-1c61-452c-b9c7-648841f35ea2",
      "#\\31 99d8bc0-a5c6-4a14-8a0a-3727a8ec9174",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/nathan-cadis-media/": [
      "#d61d39ba-5ef7-4d63-9563-362a1c68cfbb",
      "#ccdf2c96-ed6a-4306-8c92-16f9a2914598",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/neat-method-charlotte/": [
      "#\\31 92273f8-fb36-4f65-90eb-9cdd4a017f88",
      "#e13626be-f1ef-4750-92b2-a8b063625a70",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/nicks-kids-foundation/": [
      "#f02b7236-3c3a-4c74-8ab3-a691a6380ad7",
      "#bc98a015-c082-49df-ad13-d94ee4d6d3d4",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/nicole-gaitan-coaching/": [
      "#ec4cffe0-839f-4c48-8ac4-aa22988f38a7",
      "#bac0dab8-d1c3-4562-bae7-405a3ce3494f",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/nicole-kessler-group/": [
      "#e64d870d-7f70-4bec-9bcb-64c034624cfd",
      "#ed4ddeca-f8a7-4a46-b361-4620e7f7eaf0",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/prep-my-lakehouse-4/": [
      "#a4842fec-6e33-4fda-a0a6-cfecfb25f8fc",
      "#\\32 041518a-738d-45d4-81e0-4c7f4a0b19a3",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/reed-charitable-foundation/": [
      "#\\36 e80a797-c2e9-4b34-881f-22b48b29db90",
      "#\\37 bff5f05-a3fc-4193-b78d-d7712ec51004",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/relish-food-hall-pickleball/": [
      "#\\35 e86283f-668a-4c2b-905e-054c51ff0379",
      "#d8a6303f-c1af-4fb3-a0b4-7236d3d254db",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/renee-gaddis-interiors/": [
      "#ee230fa5-bf4c-4033-b579-ff3631dfc925",
      "#\\30 b36ee60-c8d6-48af-bd53-9dc7f95f7e01",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/room-for-the-new/": [
      "#\\36 f06eb55-9d71-4442-a8ab-e94293287fa1",
      "#e9dd0b39-1f79-4dc9-b9b0-84d36d518a00",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/sage-sothebys-international-real-estate-the-simon-group/": [
      "#\\33 c2d0999-ec57-475f-a95d-b201b4158807",
      "#\\34 a459a87-b869-4139-83d0-aa65801794b5",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/saville-flowers-gifts/": [
      "#\\36 5af1a02-88c1-4983-b0bd-9e46e76ccf9d",
      "#\\34 d2bb850-dc1e-4815-b1d2-37af43df7112",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/southlake-oral-surgery/": [
      "#\\37 a8c1c81-f962-44fe-b67e-013787b5545d",
      "#bcb494cb-89e1-488b-9784-25ba0d4f399f",
      "body.wp-singular.directory-template-default > div:nth-child(54) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/sweet-blossom/": [
      "#\\31 251218c-f76f-419a-8f06-a9bec82baef4",
      "#a39db6c3-fa3c-4150-9c8b-47dcd4fccdeb",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/swell-santa-barbara/": [
      "#\\35 cab3607-1008-4092-bce5-6ba8956bbd70",
      "#e71063bc-b08f-4dd0-87bc-8e71d1990f94",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/the-aesthetic-firm/": [
      "#\\32 ea555cc-405c-4c97-8e9a-e28100998b1c",
      "#f9d4f82e-c9e6-44fd-8917-e078f747285c",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/the-balloon-lab/": [
      "#ffd9e574-78ab-4c41-b60e-2d0bd5139810",
      "#\\39 9156af5-4929-40d6-a705-12debd4c76a2",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/the-beeauty-hive/": [
      "#af5bed5c-cce1-44bb-a419-eb594fd9c0ac",
      "#e08c4efc-1acc-44ed-b107-506cd56c7da1",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/the-med-spa/": [
      "#\\39 ef14f20-fbc8-4727-bf2e-d74aedbba956",
      "#d40e93ae-6226-4a79-a645-c70a05a43aa3",
      "body.wp-singular.directory-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/the-mind-center/": [
      "#a1af9a40-ab77-475d-8822-984c16fd346d",
      "#f79dc922-2b10-417b-aaaf-34ecdff283e2",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/the-sparks-group-crosscountry-mortgage/": [
      "#\\33 8aa3a09-8ca9-408c-8ac2-c5b78d8f5a2b",
      "#\\30 0ed3b89-300b-426e-b5f1-72b903f76368",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/top-of-texas-orthopedics/": [
      "#afc652bb-8f8c-419b-aabd-8e05e7e96baf",
      "#f5f4feaf-17b1-45ac-ba0e-7d7993a13ded",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/vagabond-pizza/": [
      "#\\35 8c973ad-4a15-4534-af8c-81e35477a8ad",
      "#\\39 051b39e-8cd6-42f5-a4f6-f769e6f8c858",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/vea-newport-beach/": [
      "#\\34 7238995-82e8-471c-ba14-ad0f3c976326",
      "#\\37 0457e00-bd96-4ede-abe5-30d46e2db428",
      "body.wp-singular.directory-template-default > div:nth-child(54) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/wellington-national-golf-club/": [
      "#\\39 6251e62-838d-4bf1-8631-b6bc50ea043a",
      "#\\32 6da3bf8-d57c-4401-bfe9-a27f1694ace1",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/your-concierge-md/": [
      "#\\38 0513228-2148-4281-9a18-0475b7075cdb",
      "#\\30 5ec084f-ae48-4b9f-b28b-8df8d85dc0df",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/directory/zenn-plastic-surgery/": [
      "#\\37 4759f02-049e-424d-af78-82482a690947",
      "#\\37 d50f047-1808-44b9-974b-bae214bd972d",
      "span.fl-comments-popup-link",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {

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
