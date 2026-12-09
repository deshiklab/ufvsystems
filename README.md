# UFV Systems — Phase 1 Production Frontend

Marketing and inquiry frontend for **UFV Systems**, a Bangladesh-based unmanned aerial
vehicle R&D, manufacturing, Drone-as-a-Service, autonomy software and MRO enterprise.

Phase 1 delivers a complete, responsive, multi-page site with production copy and a
structured local data layer, architected so a headless CMS (Strapi / Sanity / Payload) and a
CRM API can be attached in Phase 2 **without touching a single UI component**.

---

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/app/globals.css`) |
| Icons | `lucide-react` (resolved through a registry, see `ui/Icon.tsx`) |
| Forms | `react-hook-form` + `zod` + `@hookform/resolvers` |
| Fonts | Plus Jakarta Sans / Inter / JetBrains Mono, self-hosted via `next/font/local` |
| Motion | CSS + one shared `IntersectionObserver` — no animation library, no WebGL |

---

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all content routes prerendered)
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
```

---

## Architecture

```text
src/
├── app/
│   ├── layout.tsx                 Sticky navbar, footer, fonts, metadata, Organization JSON-LD
│   ├── page.tsx                   Home — 9 modular sections + FAQ hand-off
│   ├── services/page.tsx          4 pillars, procurement models, turnkey labs, object matrix
│   ├── products/page.tsx          Filterable catalogue (category, search, supply model, sort)
│   ├── products/[slug]/page.tsx   Platform detail: spec chart, payloads, documents, compliance
│   ├── academy-mro/page.tsx       Course browser, AMC tiers, lab packages, facilities
│   ├── partners/page.tsx          OEM/ODM, institutional JV, export & investor tracks, data room
│   ├── compliance/page.tsx        CAAB / BTRC / MoD / NSDA / BEPZA / BIDA hub + controls
│   ├── about/page.tsx             Story, roadmap, governance, leadership, careers
│   ├── contact/page.tsx           Smart multi-intent inquiry portal
│   ├── api/inquiries/route.ts     POST endpoint (validation + mock CRM receipt)
│   ├── not-found.tsx, sitemap.ts, robots.ts
├── components/
│   ├── layout/                    Navbar, NavDropdown, MobileMenu, Footer
│   ├── sections/                  Hero, StatBand, FourPillars, PlatformShowcase,
│   │                              ApplicationsSection + IndustryMatrix, CommercialDoors,
│   │                              EcosystemWorkflow, ComplianceStrip, StrategicSpotlight,
│   │                              Roadmap, CtaSection, ProductQuoteActions, ServiceSidebar,
│   │                              AcademyTabs
│   ├── ui/                        Button, StatusBadge, SectionHeader, PageHeader, SpecTable,
│   │                              PlatformCard, FilterBar, FaqAccordion, InquiryModal, Reveal,
│   │                              Logo, Icon
│   └── forms/                     SmartInquiryForm, fields registry
├── data/                          PHASE 1 DATA LAYER — mirrors CMS collections
│   ├── siteConfig.ts  services.ts  products.ts  industries.ts
│   ├── academyMro.ts  partnersRoadmap.ts  home.ts
├── types/cms.ts                   Strict interfaces = the future CMS schema
├── lib/
│   ├── cmsClient.ts               Async getters — the only content boundary
│   ├── api.ts                     Server-side submission handler (Zod + mock CRM)
│   ├── inquirySchema.ts           Shared schema (client + server, cannot drift)
│   ├── inquiryClient.ts           Browser fetch to /api/inquiries
│   ├── fonts.ts                   Self-hosted font definitions
│   └── utils.ts                   cn(), slugify(), formatDate(), chunk()
└── fonts/                         woff2 subsets committed for deterministic builds
```

### The content boundary

No component imports `src/data/**` directly. Every page reads through
`src/lib/cmsClient.ts`, which returns `Promise`s typed by `src/types/cms.ts`.

**Phase 2 swap procedure** (documented in the file header):

1. Replace each `return settle(<local>)` with a `fetch` to the CMS collection.
2. Add `next: { revalidate, tags }` per getter.
3. Keep throwing `ContentNotFoundError` so `notFound()` behaviour is unchanged.

The return types *are* the schema contract, so the UI cannot drift.

### The inquiry pipeline

```text
SmartInquiryForm (client)
  → shared Zod schema (src/lib/inquirySchema.ts)
  → POST /api/inquiries
      → src/lib/api.ts  (schema re-validation, intent-specific requirements,
                         reference generation, dispatchToCrm())
      → InquiryResponse { ok, reference, routedTo, slaHours, message }
```

Intent-specific requirements are enforced on **both** sides: the client form only renders the
fields an intent needs, and the server rejects a submission that omits them. Swap
`dispatchToCrm()` for the real CRM call in Phase 2 — nothing else changes.

---

## Design system

Daylight editorial aerospace: warm paper canvas, crisp 1px hairlines, no dark sci-fi chrome.

| Token | Value | Use |
| --- | --- | --- |
| `--color-paper` | `#FAF9F6` | Primary canvas |
| `--color-surface` | `#FFFFFF` | Cards |
| `--color-stone` | `#F3F4F6` | Muted section bands |
| `--color-ink` | `#0F172A` | Type and dark institutional blocks |
| `--color-muted` | `#475569` | Secondary copy |
| `--color-cobalt` | `#0057FF` | Primary accent |
| `--color-cobalt-ink` | `#0037B8` | Small cobalt labels (AA-safe) |
| `--color-emerald` | `#059669` | Compliance / verified status |
| `--color-border` | `#E2E8F0` | Hairlines |

Custom utilities (`shell`, `spec`, `eyebrow`, `card-hover`, `media-zoom`, `blueprint`,
`reveal-item`, `tick-frame`) live in `globals.css`.

**Accessibility:** verified against WCAG AA with a rasterised-contrast audit across all nine
pages — 0 failures at 4.5:1 (3:1 for large text). One `h1` per page, no heading-level skips,
every image carries descriptive alt text, every input has a programmatic label, focus states
are visible, and the mobile drawer traps Escape and restores focus.

---

## Phase 1 notes

- **Images** are remote Unsplash editorial placeholders with explicit dimensions and
  `next/image` sizing. In development they are served directly (`unoptimized`) so the dev
  server never proxies third-party assets; production keeps AVIF/WebP optimisation.
  Replace `src/data/**` `image.url` values with CMS media URLs in Phase 2.
- **Inquiries** are validated and logged server-side with a generated reference. No data
  leaves the deployment; `dispatchToCrm()` is the single Phase 2 integration point.
- **Document links** (`/documents/*.pdf`) are placeholders for the CMS media library.
- **Content** is 100% production copy — no Lorem Ipsum. Specifications, academy curricula,
  AMC service levels, compliance obligations and pricing bands are structured as typed data
  so editors can revise them without touching components.
