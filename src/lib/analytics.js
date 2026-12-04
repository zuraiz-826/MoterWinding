/**
 * Optional, privacy-friendly-by-default analytics.
 *
 * Nothing loads unless VITE_GA_MEASUREMENT_ID is configured at build time and
 * the business has approved a provider. No advertising features or remarketing
 * are enabled, and IP anonymisation is requested.
 */
const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

let clickTrackingAttached = false;

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

export function trackPageView(pathname) {
  trackEvent('page_view', {
    page_path: pathname,
  });
}

function handleTrackedClick(event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest('a[href]');
  if (!link) return;

  const href = link.getAttribute('href') || '';
  if (href.startsWith('tel:')) {
    trackEvent('contact_phone', { link_url: href });
  } else if (href.includes('wa.me/')) {
    trackEvent('contact_whatsapp', { link_url: href });
  }
}

export function initAnalytics() {
  if (typeof window === 'undefined' || !measurementId) return;
  if (typeof __NOINDEX__ !== 'undefined' && __NOINDEX__) return;
  if (window.__asAnalyticsInitialised) return;
  window.__asAnalyticsInitialised = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    send_page_view: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    measurementId,
  )}`;
  document.head.appendChild(script);

  // One delegated listener avoids duplicate events from per-button handlers.
  if (!clickTrackingAttached) {
    document.addEventListener('click', handleTrackedClick, true);
    clickTrackingAttached = true;
  }
}
