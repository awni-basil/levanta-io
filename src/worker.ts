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

const GOOGLE_SHEETS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxAklT7N2y_sKCsldAz4roA6gVoWU_Jh4mfFa6PSi72MbBH2-564bIUaSdc0Zdy-vEm/exec';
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
        const rawAny = payload as Record<string, any>;
        let firstName = (payload.first_name || rawAny['First Name'] || rawAny['first_name'] || '').trim();
        let lastName = (payload.last_name || rawAny['Last Name'] || rawAny['last_name'] || '').trim();
        const rawName = (payload.name || rawAny['Full Name'] || rawAny['full_name'] || '').trim();

        if (!firstName && rawName) {
          const parts = rawName.split(' ');
          firstName = parts[0] || 'Client';
          lastName = parts.slice(1).join(' ') || '';
        }

        const email = (payload.email || rawAny['Email'] || '').trim();
        const phone = (payload.phone || rawAny['phone_number'] || rawAny['Phone Number'] || rawAny['Phone'] || '').trim();
        const fullName = rawName || `${firstName} ${lastName}`.trim() || 'Meta Lead';
        const source = (payload.source || rawAny['source'] || 'Meta Ads (Instagram / Facebook)').trim();

        if (!email && !phone) {
          return new Response(JSON.stringify({ error: 'At least an email or phone is required' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        const normalizedPayload = {
          ...payload,
          first_name: firstName || 'Lead',
          last_name: lastName || '',
          name: fullName,
          email: email || 'N/A',
          phone: phone || 'N/A',
          source
        };

        // Dispatch to Google Sheets (CRM logging + email to all @levanta-io.com) and Zoho Cliq (instant team chat alert)
        const cliqMessage = formatCliqMessage(normalizedPayload);

        await Promise.allSettled([
          // 1. Google Sheets CRM + Multi-Email to all @levanta-io.com addresses
          fetch(GOOGLE_SHEETS_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(normalizedPayload),
            redirect: 'follow'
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
