/**
 * Levanta.io — Cloudflare Worker Pipeline
 * High-Security Endpoint for Website Blueprint Inquiries & Lead Ingestion
 *
 * Security Features:
 * 1. Bot Honeypot Trap: Silently drops automated spam bots without executing backend workflows.
 * 2. IP Rate Limiting: Maximum 5 submissions per 10 minutes per IP to prevent DoS & spam floods.
 * 3. Origin & Referer Verification: Rejects malicious cross-site POST attacks.
 * 4. Input Sanitization & Payload Caps: Enforces strict length limits and validates email formats.
 * 5. Zero Exposed API Keys: All CRM, Email, and Team Chat dispatches run via secure backend webhooks.
 */

interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
  GOOGLE_SHEETS_ENDPOINT?: string;
}

interface ContactPayload {
  first_name?: string;
  last_name?: string;
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  timeline?: string;
  message?: string;
  source?: string;
  _hp?: string; // Honeypot field (must be empty for human users)
}

const DEFAULT_GOOGLE_SHEETS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxAklT7N2y_sKCsldAz4roA6gVoWU_Jh4mfFa6PSi72MbBH2-564bIUaSdc0Zdy-vEm/exec';

// In-memory IP rate limiter per Cloudflare Worker edge instance (5 requests / 10 minutes)
const ipRateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000; // 10 minutes
  const maxRequests = 5;

  // Garbage collect stale records if map grows large
  if (ipRateMap.size > 2000) {
    for (const [key, value] of ipRateMap.entries()) {
      if (now > value.resetAt) {
        ipRateMap.delete(key);
      }
    }
  }

  const record = ipRateMap.get(ip);
  if (!record || now > record.resetAt) {
    ipRateMap.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (record.count >= maxRequests) {
    return true; // Rate limit exceeded!
  }

  record.count++;
  return false;
}

function sanitize(val: unknown, maxLen = 150): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const allowedHosts = ['levanta-io.com', 'www.levanta-io.com', 'localhost', '127.0.0.1'];

  const matches = (urlString: string | null): boolean => {
    if (!urlString) return false;
    try {
      const u = new URL(urlString);
      return allowedHosts.some(h => u.hostname === h || u.hostname.endsWith(`.${h}`));
    } catch {
      return false;
    }
  };

  if (origin && matches(origin)) return true;
  if (referer && matches(referer)) return true;
  
  // Allow direct server-to-server webhooks if origin is absent
  if (!origin && !referer) {
    return true;
  }

  return false;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Handle Contact API pipeline
    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        // 1. Origin & Referer Verification
        if (!isAllowedOrigin(request)) {
          return new Response(JSON.stringify({ error: 'Forbidden: Invalid request origin' }), {
            status: 403,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // 2. IP Rate Limiting
        const clientIp = request.headers.get('cf-connecting-ip') || request.headers.get('x-real-ip') || 'unknown-ip';
        if (isRateLimited(clientIp)) {
          return new Response(JSON.stringify({ error: 'Too many requests. Please try again in a few minutes.' }), {
            status: 429,
            headers: {
              'Content-Type': 'application/json',
              'Retry-After': '600'
            }
          });
        }

        // 3. Payload size guard (max 32KB to prevent memory exhaustion attacks)
        const contentLength = parseInt(request.headers.get('content-length') || '0', 10);
        if (contentLength > 32 * 1024) {
          return new Response(JSON.stringify({ error: 'Payload too large' }), {
            status: 413,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        const payload = (await request.json()) as ContactPayload;

        // 4. Honeypot Bot Trap: If hidden bot field is filled, silently return 200 without executing pipeline
        if (payload._hp && payload._hp.trim() !== '') {
          return new Response(JSON.stringify({ ok: true, status: 'dispatched' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // 5. Input Sanitization & Bounds Checking
        const rawAny = payload as Record<string, any>;
        let firstName = sanitize(payload.first_name || rawAny['First Name'] || rawAny['first_name'], 60);
        let lastName = sanitize(payload.last_name || rawAny['Last Name'] || rawAny['last_name'], 60);
        const rawName = sanitize(payload.name || rawAny['Full Name'] || rawAny['full_name'], 120);

        if (!firstName && rawName) {
          const parts = rawName.split(' ');
          firstName = parts[0] || 'Client';
          lastName = parts.slice(1).join(' ') || '';
        }

        const email = sanitize(payload.email || rawAny['Email'], 120);
        const phone = sanitize(payload.phone || rawAny['phone_number'] || rawAny['Phone Number'] || rawAny['Phone'], 50);
        const fullName = rawName || `${firstName} ${lastName}`.trim() || 'New Lead';
        const service = sanitize(payload.service || rawAny['service'], 100) || 'General Inquiry';
        const timeline = sanitize(payload.timeline || rawAny['timeline'], 100) || 'Standard Delivery';
        const message = sanitize(payload.message || rawAny['message'], 2500) || 'No specific notes provided.';
        const source = sanitize(payload.source || rawAny['source'], 80) || 'Website';

        // Validation check
        if (!email && !phone) {
          return new Response(JSON.stringify({ error: 'At least an email or phone number is required' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        if (email && !isValidEmail(email)) {
          return new Response(JSON.stringify({ error: 'Please provide a valid email address' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        const normalizedPayload = {
          first_name: firstName || 'Lead',
          last_name: lastName || '',
          name: fullName,
          email: email || 'N/A',
          phone: phone || 'N/A',
          service,
          timeline,
          message,
          source
        };

        // 6. Secure Backend Dispatch (Logs row to Google Sheets CRM, sends team emails, and pings Zoho Cliq)
        const sheetsEndpoint = env.GOOGLE_SHEETS_ENDPOINT || DEFAULT_GOOGLE_SHEETS_ENDPOINT;

        await fetch(sheetsEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(normalizedPayload),
          redirect: 'follow'
        });

        return new Response(JSON.stringify({ ok: true, status: 'dispatched' }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store'
          }
        });
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : 'Processing error';
        return new Response(JSON.stringify({ error: errorMsg }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    // Default: Serve static site assets
    return env.ASSETS.fetch(request);
  }
};
