/* eslint-disable */
/* global WebImporter */
// Import script for template "static-page" (generated from tools/importer/page-templates.json).

import embedIssuuParser from './parsers/embed-issuu.js';
import heroBannerParser from './parsers/hero-banner.js';
import cardsTeaserParser from './parsers/cards-teaser.js';
import columnsEventDetailParser from './parsers/columns-event-detail.js';
import columnsMediaParser from './parsers/columns-media.js';
import marqueeParser from './parsers/marquee.js';
import offeringColumnsParser from './parsers/offering-columns.js';
import cardsBoxedParser from './parsers/cards-boxed.js';
import accordionFaqParser from './parsers/accordion-faq.js';
import franchiseFormParser from './parsers/franchise-form.js';
import eventsCalendarParser from './parsers/events-calendar.js';
import scoutguideCleanupTransformer from './transformers/scoutguide-cleanup.js';
import scoutguideSectionsTransformer from './transformers/scoutguide-sections.js';

const PAGE_TEMPLATE = {
  "name": "static-page",
  "urls": [
    "https://thescoutguide.com/100-cities/",
    "https://thescoutguide.com/2024-naples-getaway-giveaway/",
    "https://thescoutguide.com/2025-alisal-ranch-giveaway/",
    "https://thescoutguide.com/2025-charleston-getaway-giveaway/",
    "https://thescoutguide.com/2026-virginia-historic-garden-week-giveaway/",
    "https://thescoutguide.com/2027-colorado-giveaway/",
    "https://thescoutguide.com/about/",
    "https://thescoutguide.com/advertise/",
    "https://thescoutguide.com/blog/",
    "https://thescoutguide.com/bolder-boulder/",
    "https://thescoutguide.com/careers/",
    "https://thescoutguide.com/cities/",
    "https://thescoutguide.com/cookie-policy/",
    "https://thescoutguide.com/denver-hello-page/",
    "https://thescoutguide.com/disclaimer/",
    "https://thescoutguide.com/enter-giveaway/",
    "https://thescoutguide.com/franchise-webinar-registration/",
    "https://thescoutguide.com/franchise/",
    "https://thescoutguide.com/franchise/blog/",
    "https://thescoutguide.com/franchise/franchise-ad/",
    "https://thescoutguide.com/franchise/franchise-webinars/",
    "https://thescoutguide.com/franchise/general-resources/",
    "https://thescoutguide.com/franchise/how-to-be-a-top-performer-at-tsg/",
    "https://thescoutguide.com/franchise/intention-setting-webinar-form/",
    "https://thescoutguide.com/franchise/multi-unit-business-ownership-form/",
    "https://thescoutguide.com/franchise/small-talk-if-the-shoe-fits-form/",
    "https://thescoutguide.com/franchise/small-talk-the-art-of-saying-no/",
    "https://thescoutguide.com/franchise/small-talk/",
    "https://thescoutguide.com/franchise/the-secret-life-of-a-small-business-owner-form/",
    "https://thescoutguide.com/getaway-giveaway-sarasota/",
    "https://thescoutguide.com/historic-garden-week/",
    "https://thescoutguide.com/hq-team/",
    "https://thescoutguide.com/leslie-heaney/",
    "https://thescoutguide.com/member/",
    "https://thescoutguide.com/member/creating-your-spread/",
    "https://thescoutguide.com/member/making-the-most-of-your-membership/",
    "https://thescoutguide.com/member/photography-standards/",
    "https://thescoutguide.com/member/spread-layouts-dimensions/",
    "https://thescoutguide.com/member/spread-look-book/",
    "https://thescoutguide.com/member/the-scout-guide-aesthetic-2/",
    "https://thescoutguide.com/member/the-scout-guide-aesthetic/",
    "https://thescoutguide.com/member/your-photoshoot/",
    "https://thescoutguide.com/multi-market-newsletter-sign-up/",
    "https://thescoutguide.com/necc-elevate/",
    "https://thescoutguide.com/owners/",
    "https://thescoutguide.com/privacy-policy/",
    "https://thescoutguide.com/refunds-and-return-policy/",
    "https://thescoutguide.com/terms-and-conditions/",
    "https://thescoutguide.com/thank-you/",
    "https://thescoutguide.com/travel-with-tsg/",
    "https://thescoutguide.com/womens-small-business-month-form/",
    "https://thescoutguide.com/your-town/"
  ],
  "description": "Free-form Beaver Builder static page (about, legal, franchise, member resources, giveaways): default content with optional columns, cards, hero and accordion sections",
  "blocks": [
    {
      "name": "embed-issuu",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) .fl-module-html:has(iframe[src*=\"issuu.com\"])"
      ],
      "pageInstances": {
        "https://thescoutguide.com/100-cities/": [
          "#fl-post-233611 > div > div.fl-builder-content.fl-builder-content-233611.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-2xow5dipt14v.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-html.fl-node-i8g6j2sa9kbw"
        ],
        "https://thescoutguide.com/2024-naples-getaway-giveaway/": [
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-2pqb9lrfgodw.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-fzuy250lsjv4"
        ],
        "https://thescoutguide.com/2025-alisal-ranch-giveaway/": [
          "#fl-post-267274 > div > div.fl-builder-content.fl-builder-content-267274.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-wnh3txpf14ev.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-g9n1tis8l3xj.fl-col-group-custom-width > div.fl-col.fl-node-w905fj4zbxhv.fl-col-bg-color > div > div.fl-module.fl-module-html.fl-html.fl-node-zm5sqjyif97w"
        ],
        "https://thescoutguide.com/2025-charleston-getaway-giveaway/": [
          "#fl-post-250628 > div > div.fl-builder-content.fl-builder-content-250628.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-eaprjuc12kld.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-37hgl8izsydk"
        ],
        "https://thescoutguide.com/2026-virginia-historic-garden-week-giveaway/": [
          "#fl-post-300967 > div > div.fl-builder-content.fl-builder-content-300967.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-9rocu87h5gt2.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-bdanyo7ktlwg > div.fl-col.fl-node-5pn7uz4cwfjm.fl-col-bg-color > div > div.fl-module.fl-module-html.fl-html.fl-node-d87htok5gfen"
        ],
        "https://thescoutguide.com/2027-colorado-giveaway/": [
          "#fl-post-361124 > div > div.fl-builder-content.fl-builder-content-361124.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div.fl-col-group.fl-node-7un60x1sl24i > div > div > div.fl-col-group.fl-node-pf6krvh0qe8n.fl-col-group-nested > div.fl-col.fl-node-qoa6b5exw1id.fl-col-bg-none.fl-col-small > div > div.fl-module.fl-module-html.fl-html.fl-node-oxjhpt2173sq"
        ],
        "https://thescoutguide.com/bolder-boulder/": [
          "#fl-post-154695 > div > div.fl-builder-content.fl-builder-content-154695.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div > div > div > div > div.fl-col.fl-node-9gwzyi3qfxju.fl-col-bg-color.fl-col-small > div > div.fl-module.fl-module-html.fl-node-el0ix1ns6rdz"
        ],
        "https://thescoutguide.com/franchise/how-to-be-a-top-performer-at-tsg/": [
          "#fl-post-285717 > div > div.fl-builder-content.fl-builder-content-285717.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/getaway-giveaway-sarasota/": [
          "#fl-post-282310 > div > div.fl-builder-content.fl-builder-content-282310.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-hszb39rd1wou.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/necc-elevate/": [
          "#fl-post-98438 > div > div.fl-builder-content.fl-builder-content-98438.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div > div > div > main"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/2024-naples-getaway-giveaway/": [
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-bi41hcfagq9z.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/2025-charleston-getaway-giveaway/": [
          "#fl-post-250628 > div > div.fl-builder-content.fl-builder-content-250628.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-5apjq4876ihg.fl-row-default-height.fl-row-align-center.fl-row-bg-overlay"
        ],
        "https://thescoutguide.com/about/": [
          "#fl-post-841 > div > div.fl-builder-content.fl-builder-content-841.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-9htzv0js8fli.fl-row-default-height.fl-row-align-center.fl-row-bg-overlay.fl-animation.fl-fade-in.fl-animated"
        ],
        "https://thescoutguide.com/advertise/": [
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-ju4hzwa09fxk.fl-row-default-height.fl-row-align-center",
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-wq1329km5cjt.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/careers/": [
          "#fl-post-1015 > div > div.fl-builder-content.fl-builder-content-1015.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-hf2y70ta9dgp.fl-row-default-height.fl-row-align-center.fl-row-bg-overlay"
        ],
        "https://thescoutguide.com/denver-hello-page/": [
          "#fl-post-378559 > div > div.fl-builder-content.fl-builder-content-378559.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-wkf76oa0zl19.fl-row-default-height.fl-row-align-center.fl-row-bg-overlay"
        ],
        "https://thescoutguide.com/member/spread-look-book/": [
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-9j76e3y0an1r.fl-row-default-height.fl-row-align-center.fl-row-bg-overlay.fl-animation.fl-fade-in.fl-animated"
        ]
      }
    },
    {
      "name": "cards-teaser",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/2024-naples-getaway-giveaway/": [
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-di6074ajcvbr.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-pklg2njxbdou > div > div > div.fl-col-group.fl-node-4bngrl0hq5e2.fl-col-group-nested",
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-di6074ajcvbr.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-nucp9v7kwyso > div > div > div.fl-module.fl-module-countdown.fl-node-nt0fkz4s1c7e",
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-di6074ajcvbr.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-oa7ptkf3q5xh",
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-di6074ajcvbr.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-jw1qntxgs39u"
        ],
        "https://thescoutguide.com/2025-charleston-getaway-giveaway/": [
          "#fl-post-250628 > div > div.fl-builder-content.fl-builder-content-250628.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-salf8k402em1.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-c7x2ztfa419n > div > div > div.fl-module.fl-module-countdown.fl-node-rcpz8vqm4ela",
          "#fl-post-250628 > div > div.fl-builder-content.fl-builder-content-250628.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-salf8k402em1.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-sjyz3arbpqug"
        ],
        "https://thescoutguide.com/about/": [
          "#fl-post-841 > div > div.fl-builder-content.fl-builder-content-841.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-rz986woy3xif.fl-row-default-height.fl-row-align-center",
          "#fl-post-841 > div > div.fl-builder-content.fl-builder-content-841.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-ah15y7gul8j0.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-g3nluvq1mofk"
        ],
        "https://thescoutguide.com/advertise/": [
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-4sntdckbe5ui.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-col-group.fl-node-2h5odmlisuab.fl-col-group-nested",
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-mujg4sofyz02.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-rm8vhcild452 > div > div > div.fl-module.fl-module-blog-posts.fl-node-h054irqwz9uj"
        ],
        "https://thescoutguide.com/careers/": [
          "#fl-post-1015 > div > div.fl-builder-content.fl-builder-content-1015.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-kseo6ml3wa92.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-b92cd0sz6l85"
        ],
        "https://thescoutguide.com/historic-garden-week/": [
          "#fl-post-211301 > div > div.fl-builder-content.fl-builder-content-211301.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-f4maubqdxy0s.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-jb2si6o7f5yq",
          "#fl-post-211301 > div > div.fl-builder-content.fl-builder-content-211301.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-27sxa84bzc5p.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/member/spread-look-book/": [
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-65o8s2ivln0f.fl-row-default-height.fl-row-align-center.fl-animation.fl-fade-in.fl-animated > div > div > div.fl-col-group.fl-node-3cjgz12os89e > div > div > div.fl-col-group.fl-node-t7u035z129ji.fl-col-group-nested",
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-65o8s2ivln0f.fl-row-default-height.fl-row-align-center.fl-animation.fl-fade-in.fl-animated > div > div > div.fl-col-group.fl-node-3cjgz12os89e > div > div > div.fl-col-group.fl-node-p28ojtgzsvix.fl-col-group-nested",
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-65o8s2ivln0f.fl-row-default-height.fl-row-align-center.fl-animation.fl-fade-in.fl-animated > div > div > div.fl-col-group.fl-node-3cjgz12os89e > div > div > div.fl-col-group.fl-node-dkoutzri46yh.fl-col-group-nested",
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-65o8s2ivln0f.fl-row-default-height.fl-row-align-center.fl-animation.fl-fade-in.fl-animated > div > div > div.fl-col-group.fl-node-23l9ycf7b4mo",
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-65o8s2ivln0f.fl-row-default-height.fl-row-align-center.fl-animation.fl-fade-in.fl-animated > div > div > div.fl-col-group.fl-node-8vslf35rbeiq > div > div > div.fl-col-group.fl-node-29qtazck8ybo.fl-col-group-nested",
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-65o8s2ivln0f.fl-row-default-height.fl-row-align-center.fl-animation.fl-fade-in.fl-animated > div > div > div.fl-col-group.fl-node-8vslf35rbeiq > div > div > div.fl-col-group.fl-node-cdfvg9wa6m7l.fl-col-group-nested"
        ]
      }
    },
    {
      "name": "columns-event-detail",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/2024-naples-getaway-giveaway/": [
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-di6074ajcvbr.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-pklg2njxbdou > div > div > div.fl-col-group.fl-node-dtor5yms81ph.fl-col-group-nested",
          "#fl-post-173728 > div > div.fl-builder-content.fl-builder-content-173728.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-di6074ajcvbr.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-pklg2njxbdou > div > div > div.fl-col-group.fl-node-j5l3qkfowt81.fl-col-group-nested"
        ],
        "https://thescoutguide.com/2025-charleston-getaway-giveaway/": [
          "#fl-post-250628 > div > div.fl-builder-content.fl-builder-content-250628.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-salf8k402em1.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-aw7un5p2yqhe > div > div > div.fl-col-group.fl-node-masvfqx4tlcz.fl-col-group-nested",
          "#fl-post-250628 > div > div.fl-builder-content.fl-builder-content-250628.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-salf8k402em1.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-aw7un5p2yqhe > div > div > div.fl-col-group.fl-node-9rsi8vn5y7ab.fl-col-group-nested"
        ],
        "https://thescoutguide.com/advertise/": [
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-yrvfl758zexn.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-button-group.fl-button-group.fl-button-group-buttons.fl-button-group-layout-horizontal.fl-button-group-width-.fl-node-2rcfivmtowbk"
        ],
        "https://thescoutguide.com/denver-hello-page/": [
          "#fl-post-378559 > div > div.fl-builder-content.fl-builder-content-378559.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-7xfrcv0ksznd.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-module.fl-module-button-group.fl-button-group.fl-button-group-buttons.fl-button-group-layout-horizontal.fl-button-group-width-.fl-node-zgiecst0y7rj"
        ],
        "https://thescoutguide.com/historic-garden-week/": [
          "#fl-post-211301 > div > div.fl-builder-content.fl-builder-content-211301.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-tvm30cdebhul.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/member/spread-look-book/": [
          "#fl-post-109853 > div > div.fl-builder-content.fl-builder-content-109853.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-65o8s2ivln0f.fl-row-default-height.fl-row-align-center.fl-animation.fl-fade-in.fl-animated > div > div > div.fl-col-group.fl-node-3cjgz12os89e > div > div > div.fl-col-group.fl-node-4u2a7y8zkvjn.fl-col-group-nested"
        ]
      }
    },
    {
      "name": "columns-media",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/about/": [
          "#fl-post-841 > div > div.fl-builder-content.fl-builder-content-841.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-hmi8nafl6jb2.fl-row-default-height.fl-row-align-center",
          "#fl-post-841 > div > div.fl-builder-content.fl-builder-content-841.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-pickz4s1ywju.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/advertise/": [
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-photo.fl-node-92lp7oqvtnyd.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-x0dp8eomfyla.fl-col-group-equal-height.fl-col-group-align-top.fl-col-group-custom-width"
        ],
        "https://thescoutguide.com/denver-hello-page/": [
          "#fl-post-378559 > div > div.fl-builder-content.fl-builder-content-378559.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-jm1b6a2rgqzu.fl-row-default-height.fl-row-align-center",
          "#fl-post-378559 > div > div.fl-builder-content.fl-builder-content-378559.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-none.fl-node-wgl8jioy072a.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/franchise/": [
          "#home-slider-tsg > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-0.fl-slide-text-left",
          "#home-slider-tsg > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-1.fl-slide-text-left",
          "#home-slider-tsg > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-2.fl-slide-text-left",
          "#home-slider-tsg > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-6.fl-slide-text-left",
          "#home-slider-tsg > div > div > div.fl-content-slider-wrapper > div.fl-slide.fl-slide-7.fl-slide-text-left"
        ]
      }
    },
    {
      "name": "marquee",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/advertise/": [
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-aum6ihonpbj4.fl-row-default-height.fl-row-align-center",
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-og0z61kinvlj.fl-row-default-height.fl-row-align-center"
        ]
      }
    },
    {
      "name": "offering-columns",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/advertise/": [
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-lqbvmsnr8fc3.fl-row-default-height.fl-row-align-center > div > div > div.fl-col-group.fl-node-fcn328q0tpkx.fl-col-group-equal-height.fl-col-group-align-top"
        ]
      }
    },
    {
      "name": "cards-boxed",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/advertise/": [
          "#fl-post-1010 > div > div.fl-builder-content.fl-builder-content-1010.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-full-width.fl-row-bg-color.fl-node-jl5t2cyosg8r.fl-row-default-height.fl-row-align-center > div > div > div > div > div > div.fl-col-group.fl-node-8makfgtoli01.fl-col-group-nested.fl-col-group-equal-height.fl-col-group-align-center"
        ]
      }
    },
    {
      "name": "accordion-faq",
      "instances": [
        ":is(.fl-builder-content-primary, #fl-main-content) div.accordions"
      ],
      "pageInstances": {
        "https://thescoutguide.com/advertise/": [
          "#faqs"
        ],
        "https://thescoutguide.com/cookie-policy/": [
          "#article_UkdKSGFEVXZOV1pCWm1vdmFXYzlQUT09 > div:nth-child(12)",
          "#article_UkdKSGFEVXZOV1pCWm1vdmFXYzlQUT09 > div:nth-child(15)"
        ],
        "https://thescoutguide.com/privacy-policy/": [
          "#article_WTJ4dFdHMXZNemN5VlhadFZVRTlQUT09 > div:nth-child(8)",
          "#article_WTJ4dFdHMXZNemN5VlhadFZVRTlQUT09 > div:nth-child(14)",
          "#article_WTJ4dFdHMXZNemN5VlhadFZVRTlQUT09 > div.table-responsive"
        ]
      }
    },
    {
      "name": "franchise-form",
      "instances": [
        "#franchise-form"
      ],
      "pageInstances": {
        "https://thescoutguide.com/careers/": [
          "#talent-form > div > div > div > div > div > div"
        ],
        "https://thescoutguide.com/franchise-webinar-registration/": [
          "#franchise-form"
        ],
        "https://thescoutguide.com/franchise/": [
          "#form > div > div > div > div.fl-col.fl-node-szr2uhoi9nmp.fl-col-bg-color",
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/blog/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/franchise-webinars/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/how-to-be-a-top-performer-at-tsg/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/intention-setting-webinar-form/": [
          "#fl-post-2469 > div > div.fl-builder-content.fl-builder-content-2469.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-0a9v3feoh6rx.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/franchise/multi-unit-business-ownership-form/": [
          "#fl-post-218939 > div > div.fl-builder-content.fl-builder-content-218939.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-4pm8q9k13tzc.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/franchise/small-talk-if-the-shoe-fits-form/": [
          "#fl-post-218936 > div > div.fl-builder-content.fl-builder-content-218936.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-rn80lk7529fu.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/franchise/small-talk-the-art-of-saying-no/": [
          "#fl-post-218937 > div > div.fl-builder-content.fl-builder-content-218937.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-75ap8x3zey1c.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/franchise/small-talk/": [
          "#offcanvas-s5a4c1f3kjgu > div > div.uabb-offcanvas-text.uabb-offcanvas-content-data"
        ],
        "https://thescoutguide.com/franchise/the-secret-life-of-a-small-business-owner-form/": [
          "#fl-post-2511 > div > div.fl-builder-content.fl-builder-content-2511.fl-builder-content-primary.fl-builder-global-templates-locked > div.fl-row.fl-row-fixed-width.fl-row-bg-photo.fl-node-9r5fd7zjpbu3.fl-row-default-height.fl-row-align-center"
        ],
        "https://thescoutguide.com/leslie-heaney/": [
          "#franchise-form > div > div > div > div > div > div.fl-module.fl-module-uabb-gravity-form.fl-node-lorynbaup5gi.cmf"
        ],
        "https://thescoutguide.com/multi-market-newsletter-sign-up/": [
          "#fl-post-221581 > div > div.fl-builder-content.fl-builder-content-221581.fl-builder-content-primary.fl-builder-global-templates-locked > div > div > div > div.fl-col-group.fl-node-kg7cf1i586dq"
        ]
      }
    },
    {
      "name": "events-calendar",
      "instances": [],
      "pageInstances": {
        "https://thescoutguide.com/franchise/": [
          "#faqs > div > div > div > div.fl-col.fl-node-tjd1pf53gyhm.fl-col-bg-color.fl-col-small > div > div.fl-module.fl-module-accordion.fl-node-2rtj7x689qvp"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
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
        "embed-issuu",
        "cards-teaser",
        "columns-event-detail",
        "columns-media",
        "marquee",
        "offering-columns",
        "cards-boxed",
        "accordion-faq",
        "franchise-form",
        "events-calendar"
      ],
      "defaultContent": [
        ".fl-module-rich-text",
        ".fl-module-heading",
        ".fl-module-photo",
        ".fl-module-button"
      ]
    }
  ],
  "pageCleanup": {
    "https://thescoutguide.com/100-cities/": [
      "#\\39 1efa9e8-a880-4c7d-a503-cd6ef1095989",
      "#d4ccecf4-d0a5-4c14-aca6-8cd7f1f0a0f6",
      "body.wp-singular.page-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/2024-naples-getaway-giveaway/": [
      "#\\38 02b8135-973c-402b-9931-02862a9b4a84",
      "#b3c04a1b-c6b6-47c2-ae9a-d79bd0f82faa",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/2025-alisal-ranch-giveaway/": [
      "#\\37 ef4e962-f22f-490b-8758-11b421f9b8ef",
      "#f4d9a0b1-d7a8-4e95-8c20-9ac470b4cd9d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/2025-charleston-getaway-giveaway/": [
      "#\\35 9f70980-7d97-4d9d-884d-d822ffb5de96",
      "#\\39 fe56f19-9c0f-4267-8ce4-809ee1899ea0",
      "body.wp-singular.page-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/2026-virginia-historic-garden-week-giveaway/": [
      "#b3a9ec2c-31e3-438e-a8af-4d8c65ff535f",
      "#e3c9269f-6db1-4a1d-a19f-961ef93d9128",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/2027-colorado-giveaway/": [
      "#a36e88f0-1211-4b1d-ac68-d2eb68f00adb",
      "#\\38 59ef606-f74e-4642-a2c2-3bfa96748f29",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/about/": [
      "#ad8b9a8f-ff84-414f-94ff-b7133dab60c1",
      "#\\37 1d145a0-4c72-4c93-8a18-6178afc9e52b",
      "body.wp-singular.page-template-default > div:nth-child(53) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/advertise/": [
      "#\\39 7c21e4d-c818-4d18-9084-82cac183cdb3",
      "#\\38 3f95ecc-03cd-4db4-8509-cfd266ea8608",
      "div.fl-col.fl-node-zvf98jbpm5xs > div:nth-child(1) > div:nth-child(2)",
      "div.fl-col.fl-node-xp0b1isjl7mg > div:nth-child(1) > div:nth-child(2)",
      "div.fl-module.fl-module-modal-popup",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/blog/": [
      "#a8aa1a61-b00a-4472-a1d6-26624823f42a",
      "#\\39 df4bc3d-4ad2-4b97-a56e-a5255080eae0",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/bolder-boulder/": [
      "#\\30 427d193-5a28-4777-afef-70e1451859e7",
      "#da01e079-4a5d-418e-8506-d93587467225",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/careers/": [
      "#\\35 a49c669-e84d-4a25-aa9a-d76da188b993",
      "#\\39 c0b98ad-c7dc-4089-b1da-93b5f12401b0",
      "body.wp-singular.page-template-default > div:nth-child(57) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cities/": [
      "#eb14aa9f-2cf1-466c-8c18-aa2126f900d1",
      "#\\30 be3b421-f340-40f4-9a92-90b7cd754a2f",
      "body.wp-singular.page-template-default > div:nth-child(53) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/cookie-policy/": [
      "#\\35 743e95c-dd47-4906-a433-9156535de57e",
      "#\\33 f61d574-1557-4497-aefc-9823699a78dc",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/denver-hello-page/": [
      "#aa384db5-8c76-4f91-8dc0-a09c9d3aac4d",
      "#\\31 6747807-91d0-4ee8-83b8-a45567db5dfd",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/disclaimer/": [
      "#\\34 eb85ded-8001-46ae-bff0-cfae5bb2138d",
      "#a28e4dab-f2ca-42d2-87ef-8858b4595ec4",
      "body.wp-singular.page-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/enter-giveaway/": [
      "#f89b789b-95b6-4d20-a4ed-d0d1d283f61b",
      "#\\31 d50a08a-fa98-4253-ad9c-de9a9c9d3f3e",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise-webinar-registration/": [
      "#\\38 61986dd-7740-4e78-892e-251a629c887a",
      "#\\37 572a0de-99ec-45d2-9a9d-20b0e2cc4815",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/": [
      "#ed0a6261-0b43-400c-bc38-b0bbc4e5504d",
      "#\\36 3056851-730f-4a9f-9299-5ccaec31348e",
      "body.wp-singular.page-template-default > div:nth-child(62) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(62) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(63) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(63) > div:nth-child(1)",
      "div.fl-col.fl-node-25waphb3i0qk > div:nth-child(1) > div:nth-child(2)",
      "div.fl-col.fl-node-8v3fwqprjmdk > div:nth-child(1) > div:nth-child(2)",
      "div.fl-module.fl-module-modal-popup",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/blog/": [
      "#\\32 96f6e40-4a75-4624-b30d-517196988325",
      "#\\33 03e5e1e-7659-453e-8f61-dcd8c72c8297",
      "body.wp-singular.page-template-default > div:nth-child(59) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(59) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/franchise-ad/": [
      "#\\34 76cb0f7-d1f0-4909-9c4c-f94ad16292cb",
      "#\\30 d925c4b-761b-4780-a001-4dee22627c60",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "body.wp-singular.page-template-default > div:nth-child(53) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/franchise-webinars/": [
      "#b3c46da6-6246-4b17-8291-fdd4d2c2da6e",
      "#\\34 f159959-6b59-4fcb-8de3-e498ac4bd35e",
      "body.wp-singular.page-template-default > div:nth-child(55) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(55) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/general-resources/": [
      "#\\34 357bab5-51c8-456b-9126-2458b6dd0070",
      "#\\31 150a2b4-8c3c-4781-9670-d41a1c523729",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/how-to-be-a-top-performer-at-tsg/": [
      "#\\34 42a750a-a58e-4672-b380-7965647ac51e",
      "#\\38 0d2230c-c54c-4c99-a213-9c68a4a54265",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/intention-setting-webinar-form/": [
      "#c4f92bcb-b066-453a-aa19-63c7dcf84cca",
      "#\\36 ac554aa-5f9c-4536-9945-64adaed5c981",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/multi-unit-business-ownership-form/": [
      "#ab065b25-e47f-4683-aa37-b0bef7c86128",
      "#f5ffb045-fbd6-491f-bd7f-a1c4fbd83b82",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/small-talk-if-the-shoe-fits-form/": [
      "#\\30 e3bb96b-40ce-4e83-bfcd-b874c0b56412",
      "#\\34 1dbe7d9-f261-4b3f-a8c0-2e47a413866f",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "body.wp-singular.page-template-default > div:nth-child(59) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(59) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(60)",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/small-talk-the-art-of-saying-no/": [
      "#\\34 26103b3-573b-4e9a-99c1-236c69c8f95d",
      "#\\39 172401f-4d1a-49bc-b0fc-5a2b3555f15e",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/franchise/small-talk/": [
      "#\\37 8ed9b7a-fbed-4cf4-81d8-0f4ae9bb94c4",
      "#ad9e6a44-77ca-4cec-bed0-5fbea6f7eed0",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1)",
      "body.wp-singular.page-template-default > div:nth-child(56) > div:nth-child(1)",
      "div.uabb-search-overlay",
      "div.uabb-offcanvas-overlay"
    ],
    "https://thescoutguide.com/franchise/the-secret-life-of-a-small-business-owner-form/": [
      "#\\37 16a5919-8e04-4d52-8905-030585658c4a",
      "#\\33 bb5cbb1-7b62-417b-a44e-3e79d2225f38",
      "#offcanvas-s5a4c1f3kjgu",
      "div.uabb-offcanvas-overlay",
      "body.wp-singular.page-template-default > div:nth-child(53) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/getaway-giveaway-sarasota/": [
      "#e5a51904-a77d-419a-b7b9-6b5e1377744c",
      "#\\36 eb66b23-b181-40d4-a3d3-611da6ecca84",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/historic-garden-week/": [
      "#\\39 b867526-0c6c-406a-85fd-3bb7f72f436e",
      "#a286d42a-fdf2-4536-9c73-06cd2d6aecd1",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/hq-team/": [
      "#aad12b8d-c8a5-4c6b-aeca-a6aad4f42aa7",
      "#\\31 d2aa0e5-113c-4e51-b21b-35d6114f7ef1",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/leslie-heaney/": [
      "#a2276971-4254-41c2-b18c-87b4575737c5",
      "#\\34 0e23aa9-97c5-466c-a54a-41087ea6218e",
      "body.wp-singular.page-template-default > div:nth-child(54) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/": [
      "#aef03510-88c6-4776-8541-30f36a4e123b",
      "#f805cd46-3977-4e14-8cff-6e378dcb38ca",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/creating-your-spread/": [
      "#f05be7cc-5ada-4f1a-ac2c-d519363cf4d5",
      "#\\32 566703c-a0da-4be5-8208-1af492f1f5d5",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/making-the-most-of-your-membership/": [
      "#\\30 8a60069-d90a-43ce-9b3a-975a285418cc",
      "#\\33 088177d-0a86-49b8-b081-f657164f920d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/photography-standards/": [
      "#\\34 5f245a2-8f29-46b8-8667-049b353eac76",
      "#d10b3047-79cc-480c-a10c-f0db267bccde",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/spread-layouts-dimensions/": [
      "#\\33 f9152c5-c150-483c-b20a-8ece16026646",
      "#dc125498-70fd-4dc9-85de-9deafbcf22b3",
      "body.wp-singular.page-template-default > div:nth-child(55) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/spread-look-book/": [
      "#\\38 d78514f-7de6-4310-8037-a9e8b837acfb",
      "#e5d6b8f3-b94d-4f55-aea4-669532d3dc27",
      "body.wp-singular.page-template-default > div:nth-child(53) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/the-scout-guide-aesthetic-2/": [
      "#b66895df-e62b-47eb-9494-f518f61ec430",
      "#b75a6a61-4535-486b-ba61-a2859bd81d1d",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/the-scout-guide-aesthetic/": [
      "#\\38 61ce3ec-ba00-433e-a543-cba75d5e0ab7",
      "#\\35 b777b5c-1da4-424a-9889-2c32dab6386f",
      "body.wp-singular.page-template-default > div:nth-child(53) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/member/your-photoshoot/": [
      "#\\36 17a4bcd-2b18-4f61-8fdc-8ce921b927c1",
      "#\\36 c5cf9d5-7596-455f-9285-58e3c9fe05a0",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/multi-market-newsletter-sign-up/": [
      "#\\38 87bf7dd-0381-4f30-b663-01ed48da4f40",
      "#\\36 e12393a-3b32-4983-a194-af4a81f2e251",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/necc-elevate/": [
      "#\\34 c058f65-8065-4d1a-accb-d2f2e24020e0",
      "#\\34 11e049c-e909-4672-b668-13d97c24b792",
      "body.wp-singular.page-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/owners/": [
      "#\\38 55f83e5-78d8-40a0-b341-1dd0678cbbb8",
      "#\\32 59362cc-f94a-4c0b-8ef8-932d90067410",
      "body.wp-singular.page-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/privacy-policy/": [
      "#\\30 53fe01c-64f2-4b8f-9ae5-8dd141c29cd2",
      "#c07d2da4-0e9e-465b-a329-c05ba2657065",
      "body.privacy-policy.wp-singular > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/refunds-and-return-policy/": [
      "#\\30 1104d2a-4a83-4254-9b97-f0b07c42d6ce",
      "#\\35 637c24c-0ad9-41d6-8afc-ffffbceedc7d",
      "div.wpembed-modal",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/terms-and-conditions/": [
      "#\\37 13b5420-d19a-4983-9003-8dbee710b0a2",
      "#\\36 08d5fe2-6b9b-4b3d-9667-a89c11e5002f",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/thank-you/": [
      "#\\36 ce252c1-8c66-413a-ac59-c59abccae9c3",
      "#dea8fee8-6408-4405-b3a7-7e9f43d568c9",
      "body.wp-singular.page-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/travel-with-tsg/": [
      "#f9dfc255-0f72-458a-bde7-94e6f971ff07",
      "#ab4d74b1-0990-404e-b7bf-1e42aef6ab06",
      "body.wp-singular.page-template-default > div:nth-child(52) > div:nth-child(1) > div:nth-child(1)",
      "div.uabb-off-canvas-menu.uabb-menu-left",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/womens-small-business-month-form/": [
      "#aeaead1e-275a-48e4-9f60-f017ee7a8110",
      "#\\32 f5324ae-86eb-4208-817d-7e015fb22913",
      "div.uabb-search-overlay"
    ],
    "https://thescoutguide.com/your-town/": [
      "#\\39 18dcb87-b46f-42cd-a552-c03255dec295",
      "#dbe6542e-7351-4bef-a8f1-33f0487d8e55",
      "div.uabb-search-overlay"
    ]
  }
};

const parsers = {
  'embed-issuu': embedIssuuParser,
  'hero-banner': heroBannerParser,
  'cards-teaser': cardsTeaserParser,
  'columns-event-detail': columnsEventDetailParser,
  'columns-media': columnsMediaParser,
  'marquee': marqueeParser,
  'offering-columns': offeringColumnsParser,
  'cards-boxed': cardsBoxedParser,
  'accordion-faq': accordionFaqParser,
  'franchise-form': franchiseFormParser,
  'events-calendar': eventsCalendarParser,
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
