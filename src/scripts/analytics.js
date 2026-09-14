/**
 * Privacy & Analytics Manager (Pillar 6)
 * GDPR-compliant consent state & zero-cookie telemetry dispatcher
 */

export class PrivacyManager {
  constructor() {
    this.consentKey = 'lv_telemetry_consent';
    this.consent = localStorage.getItem(this.consentKey);
  }

  init() {
    const banner = document.getElementById('cookie-consent-banner');
    if (!banner) return;

    if (!this.consent) {
      banner.style.display = 'block';
    } else {
      banner.style.display = 'none';
    }

    const acceptBtn = document.getElementById('consent-accept-btn');
    const declineBtn = document.getElementById('consent-decline-btn');

    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        this.setConsent('granted');
        banner.style.display = 'none';
      });
    }

    if (declineBtn) {
      declineBtn.addEventListener('click', () => {
        this.setConsent('declined');
        banner.style.display = 'none';
      });
    }
  }

  setConsent(status) {
    this.consent = status;
    localStorage.setItem(this.consentKey, status);
  }

  logEvent(eventName, params = {}) {
    if (this.consent === 'declined') return;
    const payload = {
      event: eventName,
      timestamp: new Date().toISOString(),
      locale: document.documentElement.lang || 'en',
      ...params
    };
    console.info('[Levanta Analytics Dispatched]:', payload);
  }
}
