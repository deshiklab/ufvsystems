# UFV Systems — Phase 1 Production Frontend

Marketing and inquiry frontend for **UFV Systems**, a Bangladesh-based unmanned aerial
vehicle R&D, manufacturing, Drone-as-a-Service, autonomy software and MRO enterprise.

Phase 1 delivers a complete, responsive, multi-page site with production copy and a
structured local data layer, architected so a headless CMS (Strapi / Sanity / Payload) and a
CRM API can be attached in Phase 2 **without touching a single UI component**.

---

## Four versions

The repository ships **four presentations of the same content**, as sibling route groups:

| Version | Routes | Look | Theme |
| --- | --- | --- | --- |
| **Editorial** (primary) | `/` and all primary routes | Daylight paper canvas, hairline rules, Plus Jakarta Sans + Inter | light |
| **Cinematic** (alternate) | `/baykar/**` | Near-black canvas, Barlow, uppercase micro-labels, oversized numerals, full-bleed photography | dark |
| **Atlas** (alternate) | `/atlas/**` | Instrumented dark, cyan accents, engineering grids, SVG diagrams, scroll-driven reveals, and a 13-step drone customiser | dark |
| **Trace** (alternate) | `/trace/**` | Daylight blueprint: cool paper, navy ink, copper annotations, dimensioned drawings and specification schedules | light |

All four read from the same `src/lib/cmsClient.ts` getters and the same `src/data/**`, so
content, pricing, courses and compliance copy stay identical across them. Switching a version
means changing layout, tokens and section composition — never the data.

### How the split works

```text
src/app/
├── (editorial)/          route group → supplies the root <html>/<body> for the primary site
│   ├── layout.tsx        fonts, metadata, Navbar/Footer, JSON-LD
│   ├── globals.css       design tokens + utilities shared by ALL versions
│   └── page.tsx · services/ · products/ · …
├── (cinematic)/          route group → supplies its own root <html>/<body>
│   ├── layout.tsx        imports ../(editorial)/globals.css, applies .theme-cinematic
│   └── baykar/           page.tsx · platforms/ · capabilities/ · academy/ · …
├── (atlas)/              route group → own root layout, applies .theme-atlas
│   └── atlas/            page.tsx · platforms/ · customizer/ · capabilities/ · …
└── (trace)/              route group → own root layout, applies .theme-trace
    └── trace/            page.tsx · platforms/ · capabilities/ · academy/ · …
```

* One stylesheet serves all four. Each alternate subtree re-points the same token names inside a
  scoped block (`.theme-cinematic`, `.theme-atlas`, `.theme-trace`), so `bg-paper`, `text-ink`,
  `border-border` mean the right thing in each version. Neither the dark nor the blueprint values
  touch the editorial `@theme`.
* Each group declares its own root layout, which is why they are route groups rather than
  nested segments — nesting would render both shells at once.
* The navbar in each version carries switches to the other three.
* `/baykar`, `/atlas` and `/trace` are marked `robots: noindex`; they are alternate
  presentations, not competing pages.

---

## Atlas version — drone customiser and motion

`/atlas` adds two things the other versions do not have.

### 1. A drone customiser (`/atlas/customizer`)

A thirteen-step configuration form. The user's original list is respected with two
consolidations, both stated here because they change the brief:

| # | Step | Note |
| --- | --- | --- |
| 1 | Flight range | 5 → 60 km link radius |
| 2 | Load capacity | 0.5 → 40 kg usable payload |
| 3 | Batteries | chemistry, count, hot-swap dock, hybrid extender |
| 4 | Communications | ISRC, 5.8 GHz, LTE, AES-256 mesh, SATCOM |
| 5 | Controllers | ground station **and** autopilot choice |
| 6 | Rotor type | material and profile (folding, low-noise, ducted, coaxial) |
| 7 | Number of rotors | quad → octo coaxial, gated by the airframe |
| 8 | Camera & sensors | multi-select, with conflict rules |
| 9 | Attachments | cargo, tether, lights, case, cradle, swappable bay |
| 10 | Custom features | *merges "Custom Features" + "Other Features"* |
| 11 | Certifications | CAAB, BTRC, MoD, ISO, export file, operator block |
| 12 | Additional parts | spares pool and AMC |
| 13 | Airframe & review | *added:* the class the estimate is computed against |

Every option carries a price delta, a mass delta and an added lead time. The estimator in
`src/data/customizer.ts` computes, live:

* all-up mass against the airframe's MTOW, with the ceiling shown as a meter;
* endurance, degraded by the fraction of MTOW actually carried;
* link range as the smaller of the airframe's link and the comms option chosen;
* cost band (±8% / +18%), lead time, and **blockers** for builds that cannot be certified
  (payload above the class ceiling, unqualified rotor count, conflicting sensors).

Errors are caught before submission, not in a quotation: a blocker disables the send button.
Submissions post `inquiryType: "hardware_rfq"` with the whole configuration in a new optional
`droneBuild` object on the shared inquiry contract (`inquirySchema` + `InquirySubmission`), so
the editorial and cinematic forms are untouched. Static builds fall back to the same local
receipt the other versions use (`UFV-YYDDD-XXX`).

### 2. Motion and diagrams

| Piece | Where | Notes |
| --- | --- | --- |
| `Reveal` / `Reveal stagger` / `Reveal path` | `src/components/atlas/motion/Motion.tsx` | `IntersectionObserver`, armed only after hydration; static HTML stays readable |
| `Parallax` | same | rAF-throttled scroll listener writing a CSS variable |
| `CountUp` | same | animates numerals once visible; renders the final value under reduced motion |
| `ScrollProgress` | layout | hairline read-position bar |
| `AirframePlan`, `RangeRadar`, `MassEnvelope`, `FlightPath`, `ClearanceRings`, `RadialMeter`, `ProcessSpine`, `SectorBars` | `src/components/atlas/viz/Diagrams.tsx` | inline SVG, theme-token coloured, `role="img"` + `<title>` |

Utilities live in the shared stylesheet: `rise`, `wipe`, `stagger`, `grid-field`,
`grid-field-fine`, `bracket`, `sweep`, `pulse-dot`, `path-draw`, `meter-fill`, `parallax`, `lift`.
All of it is disabled under `prefers-reduced-motion: reduce`, and no animation is required to
understand a page.

### Atlas routes

`/atlas` · `/atlas/platforms` · `/atlas/platforms/[slug]` · `/atlas/customizer` ·
`/atlas/capabilities` · `/atlas/academy` · `/atlas/partners` · `/atlas/compliance` ·
`/atlas/about` · `/atlas/contact`

### Verifying a version

```bash
npm run typecheck                 # tsc --noEmit
npm run build                     # every content route prerendered

# the deployed shape: static export under /ufvsystems
NEXT_PUBLIC_BASE_PATH=/ufvsystems node scripts/export-static.mjs
```

Audits run in a headless browser against the dev server (`:3000`) or the exported tree:
contrast ratios computed from rendered colours, one `h1` per page, no heading-level jumps,
alt text on every image, and horizontal overflow at 390 px.

---

## Trace version — the daylight drawing set

`/trace` is the second light version, and deliberately a different *kind* of light from the
editorial one. Where editorial is a magazine, Trace is a drawing set: ruled title blocks, sheet
references, dimension lines, and specification **schedules** (tables) instead of feature cards.

| Piece | Notes |
| --- | --- |
| Theme | `.theme-trace` — paper `#f4f6f9`, ink `#0d1626`, copper accent `#c2410c`; Barlow display face (already vendored for the cinematic version, so no extra font payload) |
| Utilities | `grid-paper`, `grid-paper-fine` (ink lines on light stock), `dim` (dimension line with end ticks), `annotation` |
| Diagrams | `src/components/trace/viz/Schematics.tsx` — `AirframeDrawing` (orthographic plan with construction grid and dimension lines), `RadiusPlan`, `MassDistribution`, `DimensionSchedule`, `StepSchematic`, `BarSchedule`, `SpecSchedule` |
| Motion | Reuses the Atlas primitives (`Reveal`, `Parallax`, `CountUp`, `ScrollProgress`) — presentation-neutral, still fully disabled under `prefers-reduced-motion` |
| Data tables | Course schedule, authority register, control register and roadmap are real `<table>` elements with `<caption>` and `<th scope>`, scrollable inside their own container so the page never overflows at 390 px |

### Trace routes

`/trace` · `/trace/platforms` · `/trace/platforms/[slug]` · `/trace/capabilities` ·
`/trace/academy` · `/trace/partners` · `/trace/compliance` · `/trace/about` · `/trace/contact`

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
│   ├── (atlas)/                   Atlas version — its own root layout + theme
│   │   ├── layout.tsx             Instrumented shell, applies .theme-atlas
│   │   └── atlas/                 page.tsx · platforms/[slug] · customizer · capabilities
│   │                              academy · partners · compliance · about · contact
├── components/
│   ├── atlas/                     Atlas version only:
│   │   ├── configurator/          DroneCustomizer — 13 steps, live estimator
│   │   ├── motion/                Reveal, Parallax, CountUp, ScrollProgress, MotionProvider
│   │   │                          (shared with Trace)
│   │   ├── viz/                   8 inline-SVG diagrams (plan, radar, envelope, path…)
│   │   ├── layout/                AtlasNav, AtlasFooter
│   │   └── ui/                    AtlasPageHeader, AtlasSectionHead
│   ├── trace/                     Trace version only:
│   │   ├── viz/                   Schematics — 7 drawing-set figures on light stock
│   │   ├── layout/                TraceNav, TraceFooter (title block)
│   │   └── ui/                    TracePageHeader, TraceSectionHead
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
│   ├── customizer.ts              Atlas: airframes, 13 steps, estimateBuild()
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
