import { business } from '../src/config/business.js';
import { SERVICES } from '../src/config/routes.js';

/**
 * POST /api/enquiry
 *
 * Delivers website enquiries by email through Resend. Credentials are read
 * from Vercel environment variables only:
 *   RESEND_API_KEY       required to enable email delivery
 *   ENQUIRY_FROM_EMAIL   verified sender address in Resend
 *   ENQUIRY_TO_EMAIL     optional, defaults to as.equiprepair@gmail.com
 *
 * If email delivery is not configured the endpoint returns 503 with
 * { configured: false }, and the website offers a WhatsApp fallback instead.
 */

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_LENGTH = 12000;
const ALLOWED_SERVICES = new Set([
  ...SERVICES.map((service) => service.navLabel),
  'Other / general enquiry',
]);

// Best-effort in-memory protection. Serverless instances do not share memory,
// so this is a first line of defence rather than a global rate limiter.
const recentSubmissions = new Map();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+0-9 ()-]{7,20}$/;

const asCleanString = (value, maxLength) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getClientIp = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers['x-real-ip'] || 'unknown';
};

const isOriginAllowed = (req) => {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
};

const isRateLimited = (ip) => {
  const now = Date.now();
  const timestamps = (recentSubmissions.get(ip) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );
  timestamps.push(now);
  recentSubmissions.set(ip, timestamps);

  // Keep the map from growing without bound on a warm instance.
  if (recentSubmissions.size > 500) {
    for (const [key, times] of recentSubmissions.entries()) {
      if (!times.some((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)) {
        recentSubmissions.delete(key);
      }
    }
  }

  return timestamps.length > RATE_LIMIT_MAX;
};

const validate = (body) => {
  const name = asCleanString(body.name, 80);
  const company = asCleanString(body.company, 100);
  const email = asCleanString(body.email, 120);
  const phone = asCleanString(body.phone, 20);
  const service = asCleanString(body.service, 80);
  const message = asCleanString(body.message, 2000);
  const website = asCleanString(body.website, 200);

  if (website) {
    return { error: 'Spam protection rejected the submission.' };
  }

  if (
    typeof body.elapsedMs === 'number' &&
    body.elapsedMs >= 0 &&
    body.elapsedMs < 1200
  ) {
    return { error: 'Spam protection rejected the submission.' };
  }

  if (name.length < 2) {
    return { error: 'Please provide your name.' };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { error: 'Please provide a valid email address.' };
  }
  if (!PHONE_PATTERN.test(phone)) {
    return { error: 'Please provide a valid phone number.' };
  }
  if (!ALLOWED_SERVICES.has(service)) {
    return { error: 'Please choose a service.' };
  }
  if (message.length < 10) {
    return { error: 'Please add a few details about the repair.' };
  }

  return {
    data: { name, company, email, phone, service, message },
  };
};

const buildEmail = (data) => {
  const submittedAt = new Date().toISOString();
  const text = [
    'New website enquiry',
    '',
    `Name: ${data.name}`,
    `Company: ${data.company || 'Not provided'}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Service: ${data.service}`,
    '',
    'Message:',
    data.message,
    '',
    `Submitted: ${submittedAt}`,
  ].join('\n');

  const html = `
    <h2 style="font-family:Arial,sans-serif;color:#0072bc;">New website enquiry</h2>
    <table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse;">
      <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Name</td><td>${escapeHtml(data.name)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Company</td><td>${escapeHtml(data.company || 'Not provided')}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Email</td><td>${escapeHtml(data.email)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Phone</td><td>${escapeHtml(data.phone)}</td></tr>
      <tr><td style="padding:4px 12px 4px 0;font-weight:bold;">Service</td><td>${escapeHtml(data.service)}</td></tr>
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-line;">${escapeHtml(data.message)}</p>
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#6b7280;">Submitted ${escapeHtml(submittedAt)}</p>
  `;

  return {
    text,
    html,
    subject: `Website enquiry: ${data.service} — ${data.name}`.replace(
      /[\r\n]+/g,
      ' ',
    ),
  };
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  if (!isOriginAllowed(req)) {
    return res.status(403).json({ ok: false, error: 'Origin not allowed' });
  }

  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('application/json')) {
    return res.status(415).json({ ok: false, error: 'Unsupported media type' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid request' });
    }
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ ok: false, error: 'Invalid request' });
  }

  if (JSON.stringify(body).length > MAX_BODY_LENGTH) {
    return res.status(413).json({ ok: false, error: 'Request too large' });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many enquiries. Please try again later.',
    });
  }

  const validation = validate(body);
  if (validation.error) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || business.email;

  if (!apiKey || !fromEmail) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: 'Email delivery is not configured yet.',
    });
  }

  const email = buildEmail(validation.data);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: validation.data.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error('Resend delivery failed with status', response.status);
      return res.status(502).json({
        ok: false,
        error: 'The enquiry could not be delivered by email.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Resend delivery error', error?.name || 'unknown');
    return res.status(502).json({
      ok: false,
      error: 'The enquiry could not be delivered by email.',
    });
  }
}
