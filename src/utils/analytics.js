/**
 * Lightweight conversion event tracker compatible with GA4 (gtag) & Meta Pixel (fbq).
 */
export function trackEvent(eventName, params = {}) {
  try {
    if (typeof window === 'undefined') return;

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }

    if (typeof window.fbq === 'function') {
      const fbEventMap = {
        whatsapp_click: 'Contact',
        call_click: 'Contact',
        email_click: 'Contact',
        form_submit: 'Lead',
      };
      window.fbq('track', fbEventMap[eventName] || 'CustomEvent', {
        action: eventName,
        ...params,
      });
    }

    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug(`[Kalaarth Analytics] ${eventName}`, params);
    }
  } catch {
    // Non-blocking
  }
}
