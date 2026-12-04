# Azhar Suhail Equipment Repairing — website

React 18 + Vite 5 business website for a motor rewinding, pump repair and
generator servicing workshop in Ras Al Khor Industrial Area, Dubai.

## Commands

```bash
npm ci          # clean install
npm run dev     # local development
npm run lint    # ESLint
npm run build   # client build + SSR build + static prerender
npm run preview # preview the built site
```

`npm run build` writes:

- `dist/index.html` — prerendered homepage
- `dist/<service>/index.html` — one prerendered HTML file per service page
- `dist/contact-us/index.html`
- `dist/404.html` — static not-found page
- `dist/robots.txt`
- `dist/sitemap.xml` — only when a production site URL is configured
- `dist-ssr/` — build artifact used for prerendering (gitignored)

Every route is rendered to HTML before deployment, so page-specific titles,
descriptions, H1 content and (when configured) canonical URLs are available
without JavaScript.

## Environment variables

Copy `.env.example` to `.env.local` for local development where needed. In
Vercel, add these under Project Settings → Environment Variables.

| Variable | Scope | Purpose |
| --- | --- | --- |
| `PUBLIC_SITE_URL` | Build | Production origin, for example `https://your-domain.com`. Enables canonical tags, Open Graph URLs and sitemap.xml. Leave empty until a domain is purchased. |
| `RESEND_API_KEY` | Server | Enables `/api/enquiry` email delivery. Never exposed to the browser. |
| `ENQUIRY_FROM_EMAIL` | Server | Verified sender address in Resend. |
| `ENQUIRY_TO_EMAIL` | Server | Recipient; defaults to `as.equiprepair@gmail.com`. |
| `VITE_GA_MEASUREMENT_ID` | Build (public) | Optional GA4 property. Analytics does not load unless this is set and the build is a production build. |

Vercel provides `VERCEL_PROJECT_PRODUCTION_URL` automatically. When no
`PUBLIC_SITE_URL` is set, production deployments use that real Vercel URL as a
fallback for canonical/sitemap. Preview deployments are always noindex.

## Lead form delivery

The contact form posts to `api/enquiry.js`. The endpoint:

- validates name, company, email, phone, service and message
- rejects honeypot and too-fast submissions
- applies a best-effort per-IP rate limit (5 requests / 15 minutes per
  serverless instance)
- returns `503 { configured: false }` while Resend credentials are absent

When email delivery is not configured, or delivery fails, the frontend opens a
pre-filled WhatsApp message and explains that email delivery did not complete.
It never displays a success message unless the API confirms delivery.

To enable email:

1. Create a Resend account and verify a sender domain.
2. Set `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL` in Vercel.
3. Keep `ENQUIRY_TO_EMAIL=as.equiprepair@gmail.com` (or change it).
4. Submit a test enquiry from the deployed site and confirm it arrives.

The in-memory rate limiter is not shared between serverless instances. For
stronger protection, add Vercel Firewall or a shared store such as Vercel KV.

## Domain and deployment

- Do not add a placeholder production domain to the code.
- After purchasing a domain, add it in Vercel, set `PUBLIC_SITE_URL` to the
  final origin, then redeploy. Canonical tags, `sitemap.xml` and absolute Open
  Graph URLs will be generated from it.
- Choose one hostname (www or non-www) in Vercel Domains and redirect the other.
  No redirect is configured until a domain is selected.
- `vercel.json` maps each prerendered route to its HTML file; unknown URLs are
  served `404.html` with a 404 status.
- Vercel preview deployments receive `noindex` meta tags and a disallow-all
  `robots.txt`.

## Content and facts requiring confirmation

The old site contained conflicting or unverified claims. These were removed or
centralised:

- **Years of experience** — `business.experienceYears` is `null` and no number is
  displayed. Confirm the correct figure before publishing.
- **Projects completed (1100+)** — removed; the counter now shows non-numeric
  facts.
- **Prices (AED 200), same-day repairs, discounts, loyalty rewards and
  maintenance packages** — removed until the business confirms them.
- **Opening hours** — `business.openingHours` is `null`; the contact page asks
  visitors to call or WhatsApp for current hours.
- **Service capabilities** — service page copy is intentionally conservative.
  Confirm collection/delivery availability, generator scope, and any equipment
  types or motor sizes that should be stated explicitly.
- **Photography** — industry images are existing stock-style images. Confirm
  licensing and replace with real workshop photos where possible. Images must
  not be described as customer projects unless they are.
- **Analytics** — provide `VITE_GA_MEASUREMENT_ID` only after analytics is
  approved.
- **Email domain** — a verified sender domain is required before the email form
  can deliver to the business inbox.

## Key files

- `src/config/business.js` — confirmed business details
- `src/config/routes.js` — page metadata and service page content
- `src/data/industries.js` — industry content and imagery
- `src/components/Location/Location.jsx` — enquiry form and map
- `api/enquiry.js` — server-side enquiry delivery
- `scripts/prerender.mjs` — static HTML, robots and sitemap generation
- `site.config.mjs` — production URL and noindex rules
- `vercel.json` — route rewrites, caching and security headers
