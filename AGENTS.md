# Amtreol Web2026 — Project Memory

## What this is

Corporate website for **Amtreol Enterprise** — a Gujarat, India manufacturer of industrial
plastic films / packaging: liner bags, gusset liner bags, stretch film, shrink film, liner
tube, custom industrial films. ISO 9001:2015 certified. Premium "cinematic industrial luxury"
look with 3D visuals.

Tech stack: **Next.js 15 (App Router) + React 19 + TypeScript**, Three.js /
react-three-fiber / drei for 3D, Framer Motion, GSAP, Lenis smooth scroll. Fonts: Satoshi +
Inter. **Node server mode** (NOT static export) so `/api` routes + JSON-file database work.

## Routes

- `/` — full premium landing (3D hero, trust bar, products, material guide, certifications,
  industries, manufacturing journey, protection system, documentation, FAQ, CTA)
- `/products` — 3D product selector (6 product lines) + ItemList schema
- `/industries` — 10 industries + ItemList schema
- `/manufacturing-quality` — process flow, protection system, docs
- `/about-contact` — about, strengths, ISO/compliance, direct contact, quote form
- `/admin` — token-protected inquiry dashboard (client fetches `/api/leads`)
- API: `POST /api/contact`, `POST /api/newsletter`, `GET /api/leads?token=`, `GET /api/health`

## Backend & database

- `lib/db.ts` — lightweight JSON-file DB (default `./data/inquiries.json` +
  `./data/newsletter.json`). Swap point: change these helpers for Postgres/Vercel KV.
- `data/` is gitignored. `ADMIN_TOKEN` env var protects `/api/leads` (default
  `amtreol-admin-change-me` — CHANGE IT). See `.env.example`.
- QuoteForm posts to `/api/contact` then opens WhatsApp with prefilled message; shows
  success/error states.

## Data model — `lib/site.ts` (single source of truth)

- `CONTACT` — whatsapp (PLACEHOLDER `919999999999`), phone, email, address, hours — user will
  add real values here. Also `whatsappLink()`, `telLink()`, `mailLink()`.
- `COMPANY` — name, tagline, description, iso (`ISO 9001:2015`, scope, cert no placeholder)
- `CERTIFICATIONS`, `STATS` (verifiable only), `KEYWORDS`, `FAQS`, `TESTIMONIALS`
  (empty → section hidden), plus `PRODUCTS`, `INDUSTRIES`, `PROTECTION_SYSTEM`,
  `QUALITY_CHECKS`, `MANUFACTURING_STEPS`, `COMPANY_STRENGTHS`.

## SEO layer — `lib/seo.tsx`

- `SITE_URL` (update to production URL), `defaultMetadata`, JSON-LD builders:
  Organization (+ ISO credential, areaServed Worldwide, keywords), WebSite, FAQPage,
  ItemList (products/industries), BreadcrumbList, and a `JsonLd` render helper.
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`.
- Per-page metadata (title/description/keywords/OG) in each `page.tsx`.

## Design system — `app/globals.css`

- CSS variables: mist-white bg, graphite text, royal violet accent, ice blue glow, 8pt spacing.
- Includes styles for ALL home sections + new additions: `tjn` (journey navigator),
  hero badge/cta/micro-proof, trust-bar, certifications, FAQ accordion, testimonials,
  form success/error, whatsapp-float, direct-contact, sticky CTA, footer ISO badge, admin table.

## Components

Home page composes: HomeHero, TrustBar, CompanyOverview, ProductSelector, MaterialGuide,
Certifications, IndustriesPreview, ManufacturingJourney, ProtectionSystem,
QualityDocumentation, QuickProductionNotes, FaqSection, TestimonialsSection (empty-safe),
FinalCTA (uses QuoteForm). Global: Nav, Footer, Loader, SmoothScroll, TechnicalJourneyNavigator,
PremiumStickyCTA, WhatsAppFloat.

## Workflow / build

- `npm install`, `npm run dev`, `npm run build`, `npm start`. Build verified passing
  (all routes + 4 API routes, ~170 kB first-load JS home).
- Repo branch: `live-review`. IMPORTANT: `output: 'export'` was removed so API routes work —
  this needs a Node/Serverless-capable host (Vercel Node functions OK).

## Things to watch / likely next steps

1. **Contact details are placeholders** — user will fill `lib/site.ts` CONTACT/COMPANY
   (whatsapp `919999999999`, phone, address, ISO cert number, founding year).
2. **`ADMIN_TOKEN` must be changed** in production (`.env` / dashboard env).
3. **`SITE_URL`** in `lib/seo.tsx` must be set to the real production domain for sitemap/
   canonical/schema URLs.
4. **`TESTIMONIALS`** array in `lib/site.ts` — add real client reviews; section auto-appears.
5. **Unused old click-to-edit files** `app/instant-editor.tsx` + `app/live-editor.tsx` still
   exist (not routed/imported). Delete them for a clean codebase.
6. npm install reported 12 high-severity vulnerabilities — audit before production.
7. 3D scenes use placeholders/abstract forms; product photos could be added to `public/`.
