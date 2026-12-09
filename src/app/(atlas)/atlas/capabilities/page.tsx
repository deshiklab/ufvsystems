import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { getServicePillars, getSiteConfig } from "@/lib/cmsClient";
import { Reveal } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader, AtlasSectionHead } from "@/components/atlas/ui/AtlasPageHeader";
import {
  AirframePlan,
  FlightPath,
  ProcessSpine,
  RadialMeter,
  RangeRadar,
  SectorBars,
} from "@/components/atlas/viz/Diagrams";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Five operating divisions under one programme: airframe engineering, autonomy and avionics, serial production, field operations, and training and maintenance.",
};

const DIVISION_INDEX = [
  { code: "ENG", label: "Airframe & structures", metric: 92, caption: "in-house tooling" },
  { code: "AVN", label: "Autonomy & avionics", metric: 78, caption: "flight-test hours/wk" },
  { code: "PRD", label: "Serial production", metric: 64, caption: "line utilisation" },
  { code: "FLD", label: "Field operations", metric: 86, caption: "on-time sorties" },
  { code: "SUS", label: "Training & MRO", metric: 97, caption: "return to service" },
];

export default async function AtlasCapabilitiesPage() {
  const [pillars, config] = await Promise.all([getServicePillars(), getSiteConfig()]);

  return (
    <>
      <AtlasPageHeader
        eyebrow="Capability"
        breadcrumb={[{ label: "Atlas", href: "/atlas" }, { label: "Capabilities" }]}
        title={
          <>
            Five divisions.
            <br />
            <span className="text-cobalt-ink">One programme.</span>
          </>
        }
        lead="An airframe is not a product until it can be designed, certified, built, flown and sustained by the same organisation. Each division below owns a stage of that chain, and every stage is auditable."
        metrics={[
          { label: "Divisions", value: "5" },
          { label: "Memorandum objects", value: "11" },
          { label: "Facility", value: "18,000 ft²" },
          { label: "Export licences", value: "41 markets" },
        ]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/atlas/customizer"
            className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[10.5px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
          >
            Configure against these divisions
          </Link>
          <Link
            href="/atlas/contact"
            className="inline-flex h-11 items-center gap-2 border border-border-strong px-5 text-[10.5px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-cobalt/60"
          >
            Request a capability brief
            <ArrowUpRight className="size-3.5" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </AtlasPageHeader>

      {/* ---------------- Division dashboard ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Operating picture"
            title="Where the programme sits today."
            lead="Live operating figures from the Gazipur facility. These are the numbers division leads are measured on, not marketing claims."
          />

          <div className="mt-10 grid gap-px border border-border bg-border lg:grid-cols-5">
            {DIVISION_INDEX.map((division, i) => (
              <Reveal key={division.code} delay={i * 60}>
                <div className="flex h-full flex-col items-center bg-paper px-4 py-6">
                  <span className="font-mono text-[8px] tracking-[0.2em] text-cobalt">
                    {division.code}
                  </span>
                  <RadialMeter
                    className="mt-3"
                    value={division.metric}
                    label={division.label}
                    caption={division.caption}
                  />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Reveal delay={80}>
              <div className="border border-border bg-paper p-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Mission profile · survey division
                  </span>
                  <span className="font-mono text-[8.5px] text-cobalt-ink uppercase">VTOL</span>
                </div>
                <div className="mt-4">
                  <FlightPath label="Survey division mission profile: vertical take-off, transition, cruise, survey legs, recovery" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="grid h-full gap-4 sm:grid-cols-2">
                <div className="flex flex-col border border-border bg-paper p-4">
                  <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Link radius · standard
                  </p>
                  <div className="mx-auto mt-2 size-32">
                    <RangeRadar rangeKm={15} />
                  </div>
                </div>
                <div className="border border-border bg-paper p-4">
                  <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                    Sorties by division
                  </p>
                  <SectorBars
                    className="mt-3"
                    data={[
                      { label: "Field ops", value: 1240 },
                      { label: "Survey", value: 880 },
                      { label: "Inspection", value: 640 },
                      { label: "Training", value: 310 },
                    ]}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Pillars ---------------- */}
      <section className="border-b border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="The divisions"
            title="Each stage owns its own failure modes."
            lead="Capability statements are organised the way the work is: a division, the deliverables it signs off, and the clients it serves."
          />

          <div className="mt-10 space-y-px border border-border bg-border">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.slug} delay={i * 50}>
                <article
                  id={pillar.slug}
                  className="scroll-mt-28 bg-paper p-6 lg:p-8"
                >
                  <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left: index + title */}
                    <div className="lg:col-span-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-cobalt">
                          {pillar.number}
                        </span>
                        <span className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                          {pillar.division}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[clamp(1.15rem,1rem+0.5vw,1.45rem)] leading-[1.15] font-medium text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[12px] leading-[1.65] text-muted">
                        {pillar.shortTagline}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {pillar.targetClients.slice(0, 4).map((client) => (
                          <span
                            key={client}
                            className="border border-border px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-muted uppercase"
                          >
                            {client}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: capabilities with deliverable chips */}
                    <div className="lg:col-span-8">
                      <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
                        {pillar.capabilities.map((capability) => (
                          <div key={capability.id} className="bg-paper p-4">
                            <div className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 size-3 shrink-0 text-cobalt"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <div>
                                <p className="font-display text-[12px] font-medium text-ink">
                                  {capability.title}
                                </p>
                                <p className="mt-1 text-[11px] leading-[1.55] text-muted">
                                  {capability.description}
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1">
                                  {capability.deliverables.slice(0, 3).map((d) => (
                                    <span
                                      key={d}
                                      className="font-mono text-[7.5px] tracking-[0.08em] text-cobalt-ink/80 uppercase"
                                    >
                                      {d}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Engineering chain ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AtlasSectionHead
              eyebrow="How a build moves"
              title="Brief to handover in five gates."
              lead="Nothing skips a gate. A configuration that fails mass or clearance at gate three goes back to the customiser, not forward to production."
            />
            <div className="mt-8">
              <ProcessSpine
                steps={[
                  {
                    title: "Configuration & sizing",
                    description:
                      "The customiser output is checked against the mass envelope and mission profile by an engineer.",
                  },
                  {
                    title: "Design release",
                    description:
                      "Airframe and avionics drawings are released with a serial allocation and material call-off.",
                  },
                  {
                    title: "Compliance gate",
                    description:
                      "CAAB type file, BTRC spectrum and, where required, MoD end-user clearance are filed before build.",
                  },
                  {
                    title: "Production & acceptance",
                    description:
                      "Assembly, bench test, hover test and an acceptance flight with the customer present.",
                  },
                  {
                    title: "Handover & sustainment",
                    description:
                      "Operator certification, spares stocking and the AMC schedule start on the delivery date.",
                  },
                ]}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="border border-border bg-surface p-6">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Airframe · medium lift reference
                  </span>
                  <span className="font-mono text-[8.5px] text-cobalt-ink uppercase">
                    Plan
                  </span>
                </div>
                <div className="mx-auto mt-4 aspect-square max-w-[340px]">
                  <AirframePlan rotors={6} label="Medium lift airframe plan view, hexa configuration" />
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
                  {[
                    ["MTOW", "24.5 kg"],
                    ["Payload", "12 kg"],
                    ["Endurance", "38 min"],
                    ["Wind", "12 m/s"],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-paper p-3">
                      <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                        {k}
                      </dt>
                      <dd className="mt-1 font-mono text-[11px] text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-4 border border-cobalt/25 bg-cobalt-wash/40 p-5">
                <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                  Memorandum coverage
                </p>
                <p className="mt-2 text-[12px] leading-[1.7] text-muted">
                  These five divisions cover all eleven objects of the company memorandum, from
                  research and development through export manufacturing and aviation services.
                  {" "}
                  <Link
                    href="/atlas/about"
                    className="border-b border-cobalt/40 text-cobalt-ink transition-colors hover:border-cobalt"
                  >
                    Read the memorandum mapping
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="py-14 lg:py-18">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 border border-border bg-surface p-7">
              <div>
                <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                  Next step
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.3rem,1.1rem+1vw,1.9rem)] font-semibold tracking-[-0.03em] text-white">
                  Test a requirement against the envelope.
                </h2>
                <p className="mt-2 max-w-lg text-[12px] leading-[1.65] text-muted">
                  {config.tagline} Configure a build and the estimator will tell you, immediately,
                  whether the payload, range and endurance you need are physically available.
                </p>
              </div>
              <Link
                href="/atlas/customizer"
                className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[10.5px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
              >
                Open the customiser
                <ArrowUpRight className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
