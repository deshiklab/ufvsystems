import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import { getSiteConfig, getServicePillars } from "@/lib/cmsClient";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import { complianceAuthorities } from "@/data/partnersRoadmap";
import { Reveal, CountUp } from "@/components/atlas/motion/Motion";
import {
  AirframeDrawing,
  BarSchedule,
  DimensionSchedule,
  MassDistribution,
  RadiusPlan,
  StepSchematic,
} from "@/components/trace/viz/Schematics";

export const metadata = {
  title: "Engineering drawing set for an unmanned aircraft manufacturer",
  description:
    "UFV Systems, presented as a drawing set: dimensioned airframes, published specification schedules, procurement routes and the national clearance chain — drawn in Gazipur, Bangladesh.",
};

const SHEETS = [
  { ref: "T-01", label: "Platforms", detail: "9 airframes, full schedules", href: "/trace/platforms" },
  { ref: "T-02", label: "Capabilities", detail: "4 divisions, 11 objects", href: "/trace/capabilities" },
  { ref: "T-03", label: "Academy & MRO", detail: "6 courses, 3 tiers", href: "/trace/academy" },
  { ref: "T-04", label: "Partners", detail: "3 tracks, governance", href: "/trace/partners" },
  { ref: "T-05", label: "Compliance", detail: "6 authorities, 6 controls", href: "/trace/compliance" },
  { ref: "T-06", label: "About", detail: "Facility, memorandum", href: "/trace/about" },
];

export default async function TraceHomePage() {
  const [config, pillars] = await Promise.all([getSiteConfig(), getServicePillars()]);
  const hero = products[1]; // V15 Surveyor — the cleanest three-view subject

  return (
    <>
      {/* ==================================================================
          Main sheet — drawing left, title block right
          ================================================================== */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-paper pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

        <div className="shell relative">
          {/* Sheet strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border border-border bg-surface px-3 py-2">
            <span className="font-mono text-[8.5px] tracking-[0.16em] text-muted uppercase">
              T-00 · General arrangement · Rev C
            </span>
            <span className="font-mono text-[8.5px] tracking-[0.16em] text-cobalt-ink uppercase">
              Gazipur, Bangladesh · 23.9999° N, 90.4203° E
            </span>
          </div>

          <div className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
            {/* Left column — the drawing itself */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                  Unmanned aircraft · design to clearance
                </p>
                <p className="mt-1.5 font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                  {config.tagline}
                </p>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="mt-3 font-display text-[var(--text-display-xl)] leading-[1.0] font-semibold tracking-[-0.022em] text-ink">
                  Every claim,
                  <br />
                  drawn to scale.
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="mt-2.5 max-w-lg text-[13.5px] leading-[1.75] text-muted">
                  This edition is the drawing set: dimensioned airframes, specification schedules
                  you can quote line by line, procurement routes and the clearance chain that lets
                  the aircraft fly — nothing rounded up for a brochure.
                </p>
              </Reveal>

              {/* Fig. 1 gets the full column width: a drawing that cannot be read
                  is not a drawing. The two secondary figures sit beneath it. */}
              <Reveal delay={170}>
                <div className="mt-9 border border-border bg-surface p-3">
                  <div className="flex items-center justify-between border-b border-border pb-2">
                    <span className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                      Fig. 1 · {hero.sku} · general arrangement
                    </span>
                    <span className="font-mono text-[8px] tracking-[0.14em] text-cobalt-ink uppercase">
                      Plan
                    </span>
                  </div>
                  <div className="mx-auto mt-2 w-full max-w-[430px]">
                    <AirframeDrawing
                      rotors={4}
                      label={`${hero.name} orthographic plan drawing with motor positions and dimension lines`}
                    />
                  </div>
                </div>
              </Reveal>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Reveal delay={210}>
                  <div className="h-full border border-border bg-surface p-3">
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <span className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                        Fig. 2 · Link radius
                      </span>
                      <span className="font-mono text-[8px] text-cobalt-ink uppercase">15 km</span>
                    </div>
                    <div className="mx-auto mt-2 size-[148px]">
                      <RadiusPlan radiusKm={15} />
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={250}>
                  <div className="flex h-full flex-col justify-center border border-border bg-surface p-3.5">
                    <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                      Fig. 3 · Mass distribution · medium lift
                    </p>
                    <MassDistribution
                      className="mt-3"
                      totalKg={24.5}
                      segments={[
                        { label: "Airframe", value: 7.4, tone: "ink" },
                        { label: "Power", value: 5.6, tone: "copper" },
                        { label: "Payload", value: 9.5, tone: "rule" },
                        { label: "Reserve", value: 2.0, tone: "ink" },
                      ]}
                    />
                    <p className="mt-3 border-t border-border pt-2.5 text-[10.5px] leading-[1.55] text-muted">
                      Payload is quoted against all-up mass, not as a separate allowance — the
                      figure you are given is the figure that flies.
                    </p>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={300}>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/trace/platforms"
                    className="inline-flex h-11 items-center gap-2 bg-ink px-5 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
                  >
                    Open the catalogue
                    <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/trace/contact"
                    className="inline-flex h-11 items-center gap-2 border border-border-strong bg-surface px-5 font-mono text-[9.5px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
                  >
                    <FileDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
                    Request the drawing set
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right column — title block with the numbers */}
            <div className="lg:col-span-5">
              <Reveal delay={140}>
                <div className="border border-border bg-surface">
                  <div className="border-b border-border px-4 py-2.5">
                    <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">
                      Title block
                    </p>
                  </div>

                  <dl className="divide-y divide-border">
                    {[
                      ["Company", config.legalName],
                      ["Facility", config.headquarters],
                      ["Founded", String(config.foundedYear)],
                      ["Supply model", "CBU · SKD · CKD · OEM"],
                      ["Clearance", "CAAB · BTRC · MoD · BEPZA"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-baseline gap-4 px-4 py-[9px]">
                        <dt className="w-[38%] shrink-0 font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                          {k}
                        </dt>
                        <dd className="text-[11.5px] leading-[1.4] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="grid grid-cols-2 gap-px border-t border-border bg-border">
                    {config.trustMetrics.slice(0, 4).map((metric) => (
                      <div key={metric.id} className="bg-surface px-4 py-3.5">
                        <p className="font-display text-[19px] leading-none font-semibold tracking-[-0.02em] text-ink">
                          {/^\d/.test(metric.value) && !/^0\d/.test(metric.value) ? (
                            <CountUp value={metric.value} />
                          ) : (
                            metric.value
                          )}
                        </p>
                        <p className="mt-1.5 font-mono text-[7px] leading-[1.4] tracking-[0.13em] text-muted uppercase">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={180}>
                <div className="mt-3 border border-border bg-surface">
                  <p className="border-b border-border px-3.5 py-2 font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Fig. 4a · Payload interface
                  </p>
                  <dl className="divide-y divide-border/70">
                    {[
                      ["Bay", "Swappable, tool-free, 3.2 kg rated"],
                      ["Power", "12 V / 24 V regulated, 90 W budget"],
                      ["Data", "Ethernet + UART, PTP time sync"],
                      ["Integration", "Fitted, powered and calibrated in-house"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex gap-3 px-3.5 py-[7px]">
                        <dt className="w-[30%] shrink-0 font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                          {k}
                        </dt>
                        <dd className="flex-1 text-[10.5px] leading-[1.45] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <DimensionSchedule
                  className="mt-3"
                  caption="Fig. 4b · Key dimensions · V15 Surveyor"
                  rows={[
                    { ref: "D1", label: "Wingspan", value: "3,120 mm" },
                    { ref: "D2", label: "Fuselage length", value: "1,840 mm" },
                    { ref: "D3", label: "Max take-off mass", value: "21.0 kg" },
                    { ref: "D4", label: "Payload bay", value: "3.2 kg" },
                    { ref: "D5", label: "Endurance", value: "150 min" },
                  ]}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          Sheet index
          ================================================================== */}
      <section className="border-b border-border bg-surface py-12 lg:py-14">
        <div className="shell">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
              <p className="font-mono text-[8.5px] tracking-[0.22em] text-cobalt-ink uppercase">
                Sheet index
              </p>
              <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                {SHEETS.length} sheets + general arrangement
              </p>
            </div>
          </Reveal>

          <div className="mt-1 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {SHEETS.map((sheet, i) => (
              <Reveal key={sheet.ref} delay={i * 45}>
                <Link
                  href={sheet.href}
                  className="group flex h-full items-baseline gap-3.5 bg-surface px-4 py-3.5 transition-colors hover:bg-stone/60"
                >
                  <span className="font-mono text-[9px] tracking-[0.1em] text-cobalt-ink">
                    {sheet.ref}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[12.5px] font-medium tracking-[0.01em] text-ink">
                      {sheet.label}
                    </span>
                    <span className="mt-0.5 block text-[10.5px] text-muted">{sheet.detail}</span>
                  </span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 self-center text-muted transition-colors group-hover:text-cobalt-ink"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          Specification schedules — the signature table pattern
          ================================================================== */}
      <section className="border-b border-border py-12 lg:py-16">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-[8.5px] tracking-[0.22em] text-cobalt-ink uppercase">
                  Schedule 01
                </p>
                <h2 className="mt-2 font-display text-[var(--text-display-lg)] leading-[1.08] font-semibold tracking-[-0.015em] text-ink">
                  Specification, published line by line.
                </h2>
              </div>
              <Link
                href="/trace/platforms"
                className="inline-flex items-center gap-1.5 border-b border-border-strong pb-0.5 font-mono text-[9px] tracking-[0.13em] text-muted uppercase transition-colors hover:text-ink"
              >
                All schedules
                <ArrowRight className="size-3" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((platform, i) => (
              <Reveal key={platform.slug} delay={i * 50}>
                <Link
                  href={`/trace/platforms/${platform.slug}`}
                  className="group flex h-full flex-col border border-border bg-surface transition-colors hover:border-ink"
                >
                  <div className="border-b border-border px-3.5 py-2.5">
                    <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                      {platform.sku}
                    </p>
                    <p className="mt-1 font-display text-[13px] leading-[1.2] font-medium tracking-[0.01em] text-ink">
                      {platform.name}
                    </p>
                  </div>
                  <dl className="flex-1 divide-y divide-border/70">
                    {[
                      ["Flight time", platform.keySpecs.maxFlightTime],
                      ["Payload", platform.keySpecs.maxPayload],
                      ["Range", platform.keySpecs.controlRange],
                      ["Weather", platform.keySpecs.weatherRating],
                    ].map(([k, v]) => (
                      <div key={k} className="flex gap-2 px-3.5 py-[6px]">
                        <dt className="w-[38%] shrink-0 font-mono text-[7.5px] tracking-[0.08em] text-muted uppercase">
                          {k}
                        </dt>
                        <dd className="font-mono text-[9px] leading-[1.4] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex items-center justify-between border-t border-border px-3.5 py-2">
                    <span className="font-mono text-[9px] text-ink">{platform.startingFrom}</span>
                    <ArrowUpRight
                      className="size-3 text-muted transition-colors group-hover:text-cobalt-ink"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          Divisions + deployment
          ================================================================== */}
      <section className="border-b border-border bg-surface py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[8.5px] tracking-[0.22em] text-cobalt-ink uppercase">
                Schedule 02
              </p>
              <h2 className="mt-2 font-display text-[var(--text-display-lg)] leading-[1.08] font-semibold tracking-[-0.015em] text-ink">
                Four divisions, eleven objects.
              </h2>
              <p className="mt-3.5 max-w-md text-[12.5px] leading-[1.7] text-muted">
                Design and manufacture, service delivery, autonomy software, and training with
                maintenance. Each division signs off a stage of the chain, and every stage appears
                on a sheet.
              </p>
            </Reveal>

            <div className="mt-7 space-y-px border border-border bg-border">
              {pillars.map((pillar, i) => (
                <Reveal key={pillar.slug} delay={i * 50}>
                  <Link
                    href={`/trace/capabilities#${pillar.slug}`}
                    className="group flex items-center justify-between gap-4 bg-surface px-3.5 py-3 transition-colors hover:bg-stone/60"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[8.5px] text-cobalt-ink">{pillar.number}</span>
                      <span className="font-display text-[12px] font-medium tracking-[0.01em] text-ink">
                        {pillar.title}
                      </span>
                    </span>
                    <ArrowRight
                      className="size-3 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="border border-border bg-paper p-4">
                <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                  Fig. 5 · Delivery schedule by sector · FY25
                </p>
                <BarSchedule
                  className="mt-4"
                  unit=" u"
                  data={[
                    { label: "Agriculture", value: 412 },
                    { label: "Inspection", value: 286 },
                    { label: "Public safety", value: 174 },
                    { label: "Survey & GIS", value: 138 },
                    { label: "Logistics", value: 62 },
                  ]}
                />
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-3 border border-border bg-paper p-4">
                <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                  Fig. 6 · Deployment plan
                </p>
                <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {industries.slice(0, 6).map((industry) => (
                    <li key={industry.key} className="flex items-start gap-2">
                      <span className="mt-[7px] size-1 shrink-0 bg-cobalt" aria-hidden="true" />
                      <span className="text-[11px] leading-[1.5] text-muted">
                        {industry.shortName}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={170}>
              <div className="mt-3 border border-border bg-paper p-4">
                <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                  Fig. 7 · Clearance chain
                </p>
                <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2">
                  {complianceAuthorities.slice(0, 6).map((authority, i) => (
                    <li key={authority.id} className="flex items-center gap-2">
                      <span className="border border-border-strong px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-ink">
                        {authority.code}
                      </span>
                      {i < 5 && (
                        <ArrowRight className="size-3 text-muted" strokeWidth={2} aria-hidden="true" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ==================================================================
          How a build is issued
          ================================================================== */}
      <section className="border-b border-border py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[8.5px] tracking-[0.22em] text-cobalt-ink uppercase">
                Schedule 03
              </p>
              <h2 className="mt-2 font-display text-[var(--text-display-lg)] leading-[1.08] font-semibold tracking-[-0.015em] text-ink">
                How a build is issued.
              </h2>
              <p className="mt-3.5 max-w-md text-[12.5px] leading-[1.7] text-muted">
                Five gates between a requirement and a delivered aircraft. A build that fails mass
                or clearance at gate three goes back to the sheet, not forward to production.
              </p>
            </Reveal>

            <Reveal delay={90}>
              <Link
                href="/trace/contact"
                className="mt-6 inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
              >
                Start at gate one
                <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </Reveal>

            {/* Gate schedule: what each stage produces, so no gate is a conversation
                without a document on the other side of it. */}
            <Reveal delay={130}>
              <div className="mt-6 border border-border bg-surface">
                <div className="grid grid-cols-[0.34fr_1fr_0.86fr] gap-2 border-b border-border px-3 py-1.5 font-mono text-[7px] tracking-[0.12em] text-muted uppercase">
                  <span>Gate</span>
                  <span>Issues</span>
                  <span>Held by</span>
                </div>
                <div className="divide-y divide-border/60">
                  {[
                    { g: "01", issues: "Requirement sheet", by: "Customer + sales" },
                    { g: "02", issues: "Sizing note", by: "Airframe engineer" },
                    { g: "03", issues: "Route + cost sheet", by: "Procurement" },
                    { g: "04", issues: "Clearance file", by: "Compliance" },
                    { g: "05", issues: "Acceptance record", by: "Flight test" },
                  ].map((row) => (
                    <div
                      key={row.g}
                      className="grid grid-cols-[0.34fr_1fr_0.86fr] items-baseline gap-2 px-3 py-[7px] text-[10px]"
                    >
                      <span className="font-mono text-[8px] text-cobalt-ink">{row.g}</span>
                      <span className="text-ink">{row.issues}</span>
                      <span className="text-[9.5px] leading-[1.4] text-muted">{row.by}</span>
                    </div>
                  ))}
                </div>
                <p className="border-t border-border px-3 py-2 text-[9.5px] leading-[1.5] text-muted">
                  No gate advances on a verbal approval; each one closes with the document named
                  beside it.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <StepSchematic
              steps={[
                {
                  title: "Requirement sheet",
                  body: "Payload, radius, endurance, site and clearance path captured on one sheet before any price is discussed.",
                },
                {
                  title: "Sizing check",
                  body: "An engineer verifies the requirement against the airframe envelope and returns the closest feasible configuration.",
                },
                {
                  title: "Procurement route",
                  body: "CBU, SKD, CKD or OEM/ODM selected; localisation targets and material call-off agreed in writing.",
                },
                {
                  title: "Compliance filing",
                  body: "CAAB type file, BTRC spectrum and, where required, MoD end-user certificate filed before build.",
                },
                {
                  title: "Acceptance & handover",
                  body: "Hover test, acceptance flight with the customer present, operator certification and spares stocking.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ==================================================================
          Closing sheet
          ================================================================== */}
      <section className="py-12 lg:py-16">
        <div className="shell">
          <Reveal>
            <div className="grid gap-px border border-border bg-border lg:grid-cols-12">
              <div className="bg-surface px-6 py-7 lg:col-span-8 lg:px-8">
                <p className="font-mono text-[8.5px] tracking-[0.22em] text-cobalt-ink uppercase">
                  Next sheet
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(1.4rem,1.15rem+1.2vw,2.1rem)] leading-[1.1] font-semibold tracking-[-0.018em] text-ink">
                  Send a requirement. We will return a drawing, not a deck.
                </h2>
                <p className="mt-3 max-w-xl text-[12.5px] leading-[1.7] text-muted">
                  Every inquiry is answered with the specification schedule, the clearance steps
                  your configuration triggers, and a delivery date that accounts for all of them.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-2.5 bg-surface px-6 py-7 lg:col-span-4">
                <Link
                  href="/trace/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 bg-ink px-5 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
                >
                  Request a quotation
                  <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                </Link>
                <Link
                  href="/trace/platforms"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-border-strong px-5 font-mono text-[9.5px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
                >
                  Browse platforms
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
