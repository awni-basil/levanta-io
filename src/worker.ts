/**
 * Levanta.io — Cloudflare Worker Pipeline
 * Handles static asset serving + /api/contact webhook pipeline (Formspree + Zoho Cliq)
 */

interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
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
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xvkgedqw';
const CLIQ_WEBHOOK_URL = 'https://cliq.zoho.eu/api/v2/channelsbyname/leads/message?zapikey=1001.f21da5508d9109489f3a753cec4f7151.a1630799bda0248e87ea12b7fddf364b';

function formatCliqMessage(data: ContactPayload): string {
  const firstName = data.first_name?.trim() || '';
  const lastName = data.last_name?.trim() || '';
  const fullName = data.name?.trim() || `${firstName} ${lastName}`.trim() || 'Unknown';
  const email = data.email?.trim() || 'Not provided';
  const phone = data.phone?.trim() || 'N/A';
  const service = data.service?.trim() || 'General Inquiry';
  const timeline = data.timeline?.trim() || 'Standard Delivery';
  const message = data.message?.trim() || 'No specific notes provided.';
  const source = data.source?.trim() || 'Website';

  return [
    '🔔 *New Blueprint Inquiry Received!*',
    '',
    `• *Source:* ${source}`,
    `• *Client Name:* ${fullName}`,
    `• *First Name:* ${firstName || 'N/A'}`,
    `• *Last Name:* ${lastName || 'N/A'}`,
    `• *Work Email:* ${email}`,
    `• *Phone / WhatsApp:* ${phone}`,
    `• *Engineering Focus:* ${service}`,
    `• *Target Timeline:* ${timeline}`,
    '',
    '*Project Scope / Requirements:*',
    message,
    '',
    '⚡ _Delivered via Levanta Pipeline_'
  ].join('\n');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Handle Contact API pipeline
    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        const payload = (await request.json()) as ContactPayload;

        const firstName = payload.first_name?.trim() || '';
        const lastName = payload.last_name?.trim() || '';
        const email = payload.email?.trim() || '';
        const phone = payload.phone?.trim() || '';
        const fullName = payload.name?.trim() || `${firstName} ${lastName}`.trim();

        if (!firstName || !lastName || !email || !phone) {
          return new Response(JSON.stringify({ error: 'First name, last name, email, and phone are required' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        const normalizedPayload = {
          ...payload,
          first_name: firstName,
          last_name: lastName,
          name: fullName,
          email,
          phone,
          source: payload.source?.trim() || 'Website'
        };

        // Extract real visitor IP and User-Agent for Formspree spam reputation
        const clientIp = request.headers.get('CF-Connecting-IP') || '';
        const userAgent = request.headers.get('User-Agent') || '';

        // Dispatch to Formspree (for Email delivery) and Zoho Cliq (for instant team chat alert)
        const cliqMessage = formatCliqMessage(normalizedPayload);

        await Promise.allSettled([
          // 1. Formspree Email (with real client headers)
          fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
              'X-Forwarded-For': clientIp,
              'User-Agent': userAgent
            },
            body: JSON.stringify(normalizedPayload)
          }),
          // 2. Zoho Cliq Alert
          fetch(CLIQ_WEBHOOK_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: cliqMessage })
          })
        ]);

        return new Response(JSON.stringify({ ok: true, status: 'dispatched' }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store'
          }
        });
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown server error';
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
