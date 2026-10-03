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
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  timeline?: string;
  message?: string;
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xvkgedqw';
const CLIQ_WEBHOOK_URL = 'https://cliq.zoho.eu/api/v2/channelsbyname/leads/message?zapikey=1001.f21da5508d9109489f3a753cec4f7151.a1630799bda0248e87ea12b7fddf364b';

function formatCliqMessage(data: ContactPayload): string {
  const name = data.name?.trim() || 'Unknown';
  const email = data.email?.trim() || 'Not provided';
  const phone = data.phone?.trim() || 'N/A';
  const service = data.service?.trim() || 'General Inquiry';
  const timeline = data.timeline?.trim() || 'Standard Delivery';
  const message = data.message?.trim() || 'No specific notes provided.';

  return [
    '🔔 *New Blueprint Inquiry Received!*',
    '',
    `• *Client Name:* ${name}`,
    `• *Work Email:* ${email}`,
    `• *Phone / WhatsApp:* ${phone}`,
    `• *Engineering Focus:* ${service}`,
    `• *Target Timeline:* ${timeline}`,
    '',
    '*Project Scope / Requirements:*',
    message,
    '',
    '⚡ _Delivered via Levanta Cloudflare Pipeline_'
  ].join('\n');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Handle Contact API pipeline
    if (url.pathname === '/api/contact' && request.method === 'POST') {
      try {
        const payload = (await request.json()) as ContactPayload;

        if (!payload.email || !payload.name) {
          return new Response(JSON.stringify({ error: 'Name and email are required' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Dispatch to Formspree (for Email delivery) and Zoho Cliq (for instant team chat alert)
        const cliqMessage = formatCliqMessage(payload);

        await Promise.allSettled([
          // 1. Formspree Email
          fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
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
