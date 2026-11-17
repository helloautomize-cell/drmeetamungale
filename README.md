# drmeetamungale

Marketing website for **Mungale Eye Hospital** — Dr. Meeta Mungale and
Dr. Sachin Mungale, ophthalmology in Kothi, Vadodara.
Live: <https://mungaleeyehospital.com>

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS 4** via `@tailwindcss/postcss`
- Content pages are statically generated (SSG); three small API routes run
  on Vercel (`/api/booking`, `/api/gone`, `/api/indexnow`)
- No database, no CMS runtime — every word of copy lives in `content/*.ts`
- Fonts via `next/font/google`; GA4 lazy-loaded after first interaction
  (`components/AnalyticsEvents.tsx`)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (prebuild script runs first)
npm run start      # serve the production build
npm run lint
```

No environment variables are required (`.env.example` explains why).

## Content model

`content/` is the single source of truth — edit copy there, not in
components:

| File | Owns |
|---|---|
| `content/site.ts` | Name, address, phones, WhatsApp number, hours, doctors, treatments, nav tree. **All `tel:`/`wa.me` links derive from here** — never type a number into a component |
| `content/contact.ts` | Contact-page data, consent labels, booking success copy |
| `content/doctors.ts` | Doctor profiles |
| `content/treatments.ts`, `content/treatment-pages.ts` | Treatment hub + detail pages |
| `content/blog/index.ts`, `content/blog-bodies.ts` | Legacy blog posts (metadata + bodies) |
| `content/blog-support/` | Support-article posts (`N-N.ts` meta + `bodies/N-N.ts` bodies) |
| `content/blog-seo-overrides.ts` | Title/meta-description overrides per post |
| `content/gallery.ts` | Gallery images + captions |
| `content/llms.ts` | `llms.txt` / `llms-full.txt` output |

Link builders live in `lib/contact-links.ts` (`telHref`, `waHref`, `e164`)
and `lib/booking-links.ts` (`bookingHref`).

## Booking via WhatsApp

Appointment requests from `/contact-us/` open WhatsApp with a prefilled
message to the hospital's WhatsApp number (`siteConfig.whatsapp` — the only
place the number lives). The website does not email or store requests: the
browser validates and builds the `wa.me` link itself (`lib/booking.ts`),
and `/api/booking` only re-validates and redirects no-JavaScript
submissions to the same link. No mail service is configured.

## Images

`scripts/build-home-images.ts` runs automatically before every build
(`prebuild`) and converts files placed in `image-sources/` (a local-only,
untracked directory) into optimised assets under `public/images/`; missing
sources are skipped with a warning, not an error.
`npm run process-images` runs the broader `scripts/process-images.ts`
pipeline manually.

## SEO and crawling

- `app/sitemap.ts` → `sitemap.xml` · `app/robots.ts` → `robots.txt`
- `app/llms.txt`, `app/llms-full.txt`, `app/humans.txt`, `manifest.webmanifest`
- `app/api/indexnow` — IndexNow URL-submission endpoint for search engines
- `next.config.ts`:
  - `trailingSlash: true` (preserves old WordPress URLs)
  - WordPress legacy paths (`/wp-*`, feeds, admin) → `/api/gone` (410)
  - `/category/*`, `/tag/*`, `/author/*`, `/page/*` → `/blog/` redirects
  - Security headers + CSP on every route
  - `X-Robots-Tag: noindex` on non-production deployments
    (`VERCEL_ENV` ≠ `production`)

## Scripts worth knowing

| Command | Purpose |
|---|---|
| `npx tsx scripts/check-contact-links.ts` | Asserts every `tel:`/`wa.me` builder output (9 assertions) |
| `npx tsx scripts/check-internal-links.ts` | Checks internal links |
| `python scripts/scan-banned.py` | Scans copy for banned claims/words (NMC rules) |
| `python scripts/scan-headings.py` | Audits heading structure |
| `python scripts/sentencecase.py` | Sentence-case checker with project allow-list |

## Repository layout

- `app/` — routes, layouts, API endpoints, sitemap/robots/llms
- `components/` — layout, sections (one per page band), UI primitives
- `content/` — all copy and site data (see above)
- `lib/` — link builders, booking, image manifest, misc helpers
- `scripts/` — build-time and maintenance scripts
- `docs/` — `ASSET_MANIFEST.json`, used by `scripts/process-images.ts`
- `seo-audit/`, `nmc-audit/`, `audit/` — point-in-time audit reports
- `public/` — images, icons, static assets

## Deployment

Deployed on Vercel. `main` → production. Preview deployments are
automatically `noindex`ed by the header rule above — do not remove it.
Booking needs no secrets or env vars in the host.

Built and marketed by Automize Media Labs - https://www.automizemedialabs.com/
