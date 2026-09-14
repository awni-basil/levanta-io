/**
 * Security, Rate Limiting & Input Hygiene (Pillar 4)
 * Token-Bucket Throttling, Honeypot Bot-Trap & Input Sanitization
 */

export class SecurityManager {
  constructor(options = {}) {
    this.maxTokens = options.maxTokens || 3;
    this.refillRateSeconds = options.refillRateSeconds || 60; // 1 token per 60 seconds
    this.tokens = this.maxTokens;
    this.lastRefill = Date.now();
  }

  /**
   * Refill token bucket based on elapsed time
   */
  refill() {
    const now = Date.now();
    const elapsedSeconds = (now - this.lastRefill) / 1000;
    const tokensToAdd = elapsedSeconds / this.refillRateSeconds;

    if (tokensToAdd >= 1) {
      this.tokens = Math.min(this.maxTokens, this.tokens + Math.floor(tokensToAdd));
      this.lastRefill = now;
    }
  }

  /**
   * Attempt token consumption. Returns true if allowed, false if rate limited.
   */
  tryConsume() {
    this.refill();
    if (this.tokens >= 1) {
      this.tokens -= 1;
      return { allowed: true, remaining: this.tokens };
    }
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(this.refillRateSeconds - ((Date.now() - this.lastRefill) / 1000))
    };
  }

  /**
   * Verify transparent honeypot field (Deflects spam bots)
   */
  isHoneypotTriggered(formElement) {
    const honeypot = formElement.querySelector('[name="website_url_hp"]');
    return honeypot && honeypot.value.trim().length > 0;
  }

  /**
   * Sanitize string input to prevent XSS / script injection
   */
  sanitizeString(str) {
    if (typeof str !== 'string') return '';
    return str
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]+>/g, '')
      .trim();
  }

  /**
   * Validate standard email RFC format
   */
  validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }
}
