/**
 * Privacy & Analytics Manager (TypeScript)
 * GDPR-compliant consent state & zero-cookie telemetry dispatcher
 */

export class PrivacyManager {
  private consentKey: string;
  public consent: string | null;

  constructor() {
    this.consentKey = 'lv_telemetry_consent';
    this.consent = typeof window !== 'undefined' ? localStorage.getItem(this.consentKey) : null;
  }

  init(): void {
    if (typeof window === 'undefined') return;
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

  setConsent(status: 'granted' | 'declined'): void {
    this.consent = status;
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.consentKey, status);
    }
  }

  logEvent(eventName: string, params: Record<string, unknown> = {}): void {
    if (this.consent === 'declined') return;
    const payload = {
      event: eventName,
      timestamp: new Date().toISOString(),
      locale: (typeof document !== 'undefined' ? document.documentElement.lang : 'en') || 'en',
      ...params
    };
    console.info('[Levanta Analytics Dispatched]:', payload);
  }
}
