const UTM_STORAGE_KEY = 'jelly_utm_attribution';

export function captureUtmParams(searchString = '') {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(searchString || window.location.search);
    const utm = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((key) => {
      const val = params.get(key);
      if (val) utm[key] = val;
    });
    if (Object.keys(utm).length > 0) {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
      return utm;
    }
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function getStoredUtm() {
  if (typeof window === 'undefined') return {};
  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

/**
 * Push non-PII product/funnel events to window.dataLayer for GTM / GA4 / Meta / Ads integration.
 * Never pass names, phone numbers, emails, street addresses, or uploaded floor plan data.
 */
export function trackEvent(eventName, payload = {}) {
  if (typeof window === 'undefined') return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...payload,
      timestamp: new Date().toISOString(),
    });
  } catch {
    // Ignore analytics errors
  }
}
