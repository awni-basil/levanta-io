/**
 * Security, Rate Limiting & Input Hygiene (TypeScript)
 * Token-Bucket Throttling, Honeypot Bot-Trap & Input Sanitization
 */

export interface SecurityManagerOptions {
  maxTokens?: number;
  refillRateSeconds?: number;
}

export interface ConsumeResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds?: number;
}

export class SecurityManager {
  private maxTokens: number;
  private refillRateSeconds: number;
  private tokens: number;
  private lastRefill: number;

  constructor(options: SecurityManagerOptions = {}) {
    this.maxTokens = options.maxTokens || 3;
    this.refillRateSeconds = options.refillRateSeconds || 60; // 1 token per 60 seconds
    this.tokens = this.maxTokens;
    this.lastRefill = Date.now();
  }

  refill(): void {
    const now = Date.now();
    const elapsedSeconds = (now - this.lastRefill) / 1000;
    const tokensToAdd = elapsedSeconds / this.refillRateSeconds;

    if (tokensToAdd >= 1) {
      this.tokens = Math.min(this.maxTokens, this.tokens + Math.floor(tokensToAdd));
      this.lastRefill = now;
    }
  }

  tryConsume(): ConsumeResult {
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

  isHoneypotTriggered(formElement: HTMLFormElement): boolean {
    const honeypot = formElement.querySelector<HTMLInputElement>('[name="website_url_hp"]');
    return Boolean(honeypot && honeypot.value.trim().length > 0);
  }

  sanitizeString(str: unknown): string {
    if (typeof str !== 'string') return '';
    return str
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]+>/g, '')
      .trim();
  }

  validateEmail(email: string): boolean {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }
}
