# UFV Systems — Phase 1 Production Frontend

Marketing and inquiry frontend for **UFV Systems**, a Bangladesh-based unmanned aerial
vehicle R&D, manufacturing, Drone-as-a-Service, autonomy software and MRO enterprise.

Phase 1 delivers a complete, responsive, multi-page site with production copy and a
structured local data layer, architected so a headless CMS (Strapi / Sanity / Payload) and a
CRM API can be attached in Phase 2 **without touching a single UI component**.

---

## Two versions

The repository ships **two presentations of the same content**, as sibling route groups:

| Version | Routes | Look |
| --- | --- | --- |
| **Editorial** (primary) | \`/\` and all primary routes | Daylight paper canvas, hairline rules, Plus Jakarta Sans + Inter |
| **Cinematic** (alternate) | \`/baykar/**\` | Near-black canvas, Barlow, uppercase micro-labels, oversized numerals, full-bleed photography |

Both read from the same \`src/lib/cmsClient.ts\` getters and the same \`src/data/**\`, so content,
pricing, courses and compliance copy stay identical across them. Switching a version means
changing layout, tokens and section composition — never the data.

### How the split works

\`\`\`text
src/app/
├── (editorial)/          route group → supplies the root <html>/<body> for the primary site
│   ├── layout.tsx        fonts, metadata, Navbar/Footer, JSON-LD
│   ├── globals.css       design tokens + utilities shared by BOTH versions
│   └── page.tsx · services/ · products/ · …
└── (cinematic)/          route group → supplies its own root <html>/<body>
    ├── layout.tsx        imports ../\(editorial\)/globals.css, applies .theme-cinematic
    └── baykar/           page.tsx · platforms/ · capabilities/ · academy/ · …
\`\`\`

* One stylesheet serves both. The cinematic subtree re-points the same token names inside a
  scoped \`.theme-cinematic\` block (near-black surfaces, bone-white ink, larger display scale),
  so \`bg-paper\`, \`text-ink\`, \`border-border\` mean the right thing in each version.
* Each group declares its own root layout, which is why they are route groups rather than
  nested segments — nesting would render both shells at once.
* The navbar in each version carries a small **Cinematic** / **Editorial** switch.
* \`/baykar\` is marked \`robots: noindex\`; it is an alternate presentation, not a competing page.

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
npm run build:static  # static export to out/ (see Deployment)
```

---

## Deployment

### Live preview (GitHub Pages)

`.github/workflows/deploy-preview.yml` builds the site as a static export and publishes it to
GitHub Pages on every push to `main` or any `arena/**` branch. It also uploads the built site
as a `static-site` artifact on every run, so the exact deployable output can be downloaded from
the run page even before Pages is on.

The workflow needs GitHub Pages enabled once for the repository:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions**, then save.
2. Re-run the latest *Deploy preview to GitHub Pages* workflow (or push a commit).
3. The live URL is printed in the run summary under **✅ Preview deployed**:
   `https://<owner>.github.io/<repo>/`.

> **Important — set the Pages source to "GitHub Actions".**
> If *Settings → Pages → Source* is left on *Deploy from a branch*, GitHub also runs its own
> `pages-build-deployment` job on every push. That job runs Jekyll over the branch and
> publishes the rendered `README.md` at `/`, finishing ~35 s after this workflow deploys — so
> the site intermittently shows documentation instead of the app.
>
> The workflow defends itself: the deploy job waits for any in-flight branch deploy to finish,
> then fetches the published URL and fails loudly if it is not the app build. But the clean fix
> is the setting. Switching to *GitHub Actions* also removes the duplicate job entirely.

Project sites are served from `/<repo>/`, so the workflow sets
`NEXT_PUBLIC_BASE_PATH=/${{ github.event.repository.name }}`. `next.config.ts` applies it as
`basePath` + `assetPrefix`. Leave it unset for a custom domain or a user/org site, or to build
locally (`npm run build:static`).

### Node host (Vercel, Docker, VPS)

```bash
npm run build && npm start
```

This mode keeps `next/image` optimisation and the `POST /api/inquiries` route handler.
In the static export the API route is stashed by `scripts/export-static.mjs` and the form
falls back to client-side validation with the same routing/SLA receipt; point
`NEXT_PUBLIC_INQUIRY_ENDPOINT` at a hosted form endpoint or CRM webhook to collect real
submissions from the static build.

---

## Architecture

```text
src/
├── app/
│   ├── (editorial)/               Primary version — supplies the root layout
│   │   ├── layout.tsx             Sticky navbar, footer, fonts, metadata, Organization JSON-LD
│   │   ├── globals.css            Tokens for BOTH versions + shared utilities
│   │   ├── page.tsx               Home — 9 modular sections + FAQ hand-off
│   │   ├── services/page.tsx      4 pillars, procurement models, turnkey labs, object matrix
│   │   ├── products/page.tsx      Filterable catalogue (category, search, supply model, sort)
│   │   ├── products/[slug]/page.tsx  Detail: spec chart, payloads, documents, compliance
│   │   ├── academy-mro/page.tsx   Course browser, AMC tiers, lab packages, facilities
│   │   ├── partners/page.tsx      OEM/ODM, institutional JV, export & investor tracks
│   │   ├── compliance/page.tsx    CAAB / BTRC / MoD / NSDA / BEPZA / BIDA hub
│   │   ├── about/page.tsx         Story, roadmap, governance, leadership, careers
│   │   ├── contact/page.tsx       Smart multi-intent inquiry portal
│   │   ├── api/inquiries/route.ts POST endpoint (validation + mock CRM receipt)
│   │   └── not-found.tsx, sitemap.ts, robots.ts
│   ├── (cinematic)/               Alternate version — its own root layout + theme
│   │   ├── layout.tsx             Baykar-style shell, applies .theme-cinematic
│   │   └── baykar/                page.tsx · platforms/[slug] · capabilities · academy
│   │                              partners · compliance · about · contact
├── components/
│   ├── baykar/                    Cinematic version only (ui, layout, sections)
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
`reveal-item`, `tick-frame`) live in `globals.css`, alongside the cinematic set
(`micro`, `metric`, `media-frame`, `link-rule`, `drift`).

The **cinematic** version re-points the same token names inside `.theme-cinematic`:

| Token | Cinematic value | Use |
| --- | --- | --- |
| `--color-paper` | `#0A0B0D` | Canvas |
| `--color-surface` | `#111317` | Raised panels |
| `--color-stone` | `#191C21` | Media placeholders, hover rows |
| `--color-ink` | `#F4F5F7` | Type |
| `--color-muted` | `#A6ADB8` | Secondary copy |
| `--color-border` | `#262A31` | Hairlines |
| `--font-display` | Barlow 500/600/700 | Headlines, micro-labels, numerals |

Radii collapse to 0 and shadows are removed in that scope — the language is hard-edged.
Body copy stays Inter in both versions so paragraph metrics never shift.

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
- **Inquiries** are validated with the shared Zod schema and answered with the same routing
  and SLA receipt in both deployment modes: server-side via `POST /api/inquiries` (logged with
  a generated `UFV-YYDDD-XXX` reference, `dispatchToCrm()` is the single Phase 2 integration
  point) or, on the static export, client-side against `NEXT_PUBLIC_INQUIRY_ENDPOINT`.
- **Document links** (`/documents/*.pdf`) are placeholders for the CMS media library.
- **Content** is 100% production copy — no Lorem Ipsum. Specifications, academy curricula,
  AMC service levels, compliance obligations and pricing bands are structured as typed data
  so editors can revise them without touching components.
