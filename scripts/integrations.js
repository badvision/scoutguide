/*
 * Third-party integrations for The Scout Guide (migrated from https://thescoutguide.com/).
 *
 * - Loaders run only on the live hosts below (never on localhost, *.aem.page or *.aem.live),
 *   except in local check mode: ?integrations=check on localhost / 127.0.0.1.
 * - Consent: the source uses Osano. Its account ID was not captured, so Osano is not wired yet;
 *   until it is, nothing grants consent and Google Consent Mode stays at "denied".
 * - Google Tag Manager loaded before consent on the source, so it loads here without waiting for
 *   consent (Consent Mode defaults are denied, so consent-aware tags in the container stay off).
 */
import { loadScript } from './aem.js';

// The one place to edit the live hostnames.
export const LIVE_HOSTS = ['thescoutguide.com', 'www.thescoutguide.com'];

const GTM_CONTAINER_ID = 'GTM-NQG5LGRG';

const params = new URLSearchParams(window.location.search);
const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const checkMode = isLocal && params.get('integrations') === 'check';
const active = LIVE_HOSTS.includes(window.location.hostname) || checkMode;

/* consent bus: the consent manager adapter calls grant()/withdraw() per category */
const granted = new Set();
const listeners = [];

export function onConsent(category, fn) {
  if (granted.has(category)) fn();
  else listeners.push({ category, fn });
}

export function grant(categories) {
  categories.forEach((category) => {
    if (granted.has(category)) return;
    granted.add(category);
    listeners.filter((l) => l.category === category).forEach((l) => l.fn());
  });
}

/* Google Consent Mode: denied until the consent manager grants */
window.dataLayer = window.dataLayer || [];
function gtag() {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function loadGtm() {
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  onConsent('analytics', () => gtag('consent', 'update', { analytics_storage: 'granted' }));
  onConsent('marketing', () => gtag('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
  }));
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`, { async: '' });
}

export default function loadIntegrations() {
  if (!active) return;
  if (checkMode) {
    window.excatIntegrations = { grantConsent: () => grant(['analytics', 'marketing', 'personalization']) };
  }
  loadGtm();
}
