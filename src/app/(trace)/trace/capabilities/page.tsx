import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServicePillars, getSiteConfig } from "@/lib/cmsClient";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader, TraceSectionHead } from "@/components/trace/ui/TracePageHeader";
import {
  AirframeDrawing,
  BarSchedule,
  DimensionSchedule,
  StepSchematic,
} from "@/components/trace/viz/Schematics";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Four divisions documented stage by stage: airframe engineering and manufacturing, drone-as-a-service, autonomy software, and MRO with a flight academy.",
};

export default async function TraceCapabilitiesPage() {
  const [pillars, config] = await Promise.all([getServicePillars(), getSiteConfig()]);

  return (
    <>
      <TracePageHeader
        sheet="T-02"
        eyebrow="Capabilities"
        breadcrumb={[{ label: "Trace", href: "/trace" }, { label: "Capabilities" }]}
        title={
          <>
            Four divisions,
            <br />
            documented stage by stage.
          </>
        }
        lead="An airframe is not a product until it can be designed, certified, built, flown and sustained by the same organisation. Each division below owns a stage of that chain, and every stage is written down."
        facts={[
          { label: "Divisions", value: "4" },
          { label: "Memorandum objects", value: "11" },
          { label: "Facility", value: "18,000 ft²" },
          { label: "Export licences", value: "41 markets" },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/trace/contact"
            className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
          >
            Request a capability brief
            <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <Link
            href="/trace/platforms"
            className="inline-flex h-10 items-center gap-2 border border-border-strong bg-surface px-4 font-mono text-[9.5px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
          >
            See the schedules
          </Link>
        </div>
      </TracePageHeader>

      {/* Division register */}
      <section className="border-b border-border bg-surface py-10 lg:py-12">
        <div className="shell grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                Register
              </p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">Division register with stage ownership and deliverables</caption>
                  <thead>
                    <tr className="border-y border-border-strong">
                      {["Ref", "Division", "Stage owned", "Sign-off"].map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="py-2 pr-4 font-mono text-[7.5px] font-normal tracking-[0.14em] text-muted uppercase"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {pillars.map((pillar) => (
                      <tr key={pillar.slug} className="border-b border-border align-top">
                        <td className="py-2.5 pr-4 font-mono text-[9px] text-cobalt-ink">
                          {pillar.number}
                        </td>
                        <td className="py-2.5 pr-4">
                          <Link
                            href={`#${pillar.slug}`}
                            className="font-display text-[11.5px] font-medium tracking-[0.01em] text-ink hover:text-cobalt-ink"
                          >
                            {pillar.title}
                          </Link>
                        </td>
                        <td className="py-2.5 pr-4 text-[10.5px] leading-[1.45] text-muted">
                          {pillar.division}
                        </td>
                        <td className="py-2.5 font-mono text-[8.5px] text-muted">
                          {pillar.capabilities.length} items
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={80}>
              <div className="border border-border bg-paper p-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                    Fig. 1 · Reference airframe
                  </span>
                  <span className="font-mono text-[8px] text-cobalt-ink uppercase">Plan</span>
                </div>
                <div className="mx-auto mt-2 w-full max-w-[330px]">
                  <AirframeDrawing rotors={6} label="Reference hexa airframe plan drawing" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Divisions in full */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Detail"
            title="What each division is accountable for."
            lead="Capability statements are organised the way the work is: a division, the specific capabilities it signs off, and the clients they serve."
          />

          <div className="mt-8 space-y-3">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.slug} delay={i * 45}>
                <article id={pillar.slug} className="scroll-mt-24 border border-border bg-surface">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border px-4 py-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] tracking-[0.16em] text-cobalt-ink">
                        {pillar.number}
                      </span>
                      <h3 className="font-display text-[14px] font-medium tracking-[0.01em] text-ink">
                        {pillar.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                      {pillar.division}
                    </span>
                  </div>

                  <div className="grid gap-px bg-border sm:grid-cols-2">
                    {pillar.capabilities.map((capability) => (
                      <div key={capability.id} className="bg-surface px-4 py-3">
                        <p className="font-display text-[11px] font-medium tracking-[0.01em] text-ink">
                          {capability.title}
                        </p>
                        <p className="mt-1 text-[10.5px] leading-[1.55] text-muted">
                          {capability.description}
                        </p>
                        <p className="mt-1.5 font-mono text-[7.5px] leading-[1.5] tracking-[0.06em] text-cobalt-ink uppercase">
                          {capability.deliverables.slice(0, 3).join(" · ")}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border px-4 py-2">
                    <span className="font-mono text-[7px] tracking-[0.14em] text-muted uppercase">
                      Serves
                    </span>
                    {pillar.targetClients.slice(0, 5).map((client) => (
                      <span
                        key={client}
                        className="font-mono text-[8px] tracking-[0.06em] text-muted"
                      >
                        {client}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gates and figures */}
      <section className="border-b border-border bg-surface py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <TraceSectionHead
              eyebrow="Procedure"
              title="How a build moves through the gates."
              lead="A configuration that fails mass or clearance at gate three returns to the sheet. It does not proceed to production."
            />
            <div className="mt-6">
              <StepSchematic
                steps={[
                  {
                    title: "Requirement sheet",
                    body: "Payload, radius, endurance, site and clearance path captured on one sheet.",
                  },
                  {
                    title: "Sizing check",
                    body: "Verified against the mass envelope and mission profile by an engineer.",
                  },
                  {
                    title: "Compliance gate",
                    body: "CAAB type file, BTRC spectrum and any MoD end-user clearance filed before build.",
                  },
                  {
                    title: "Production & acceptance",
                    body: "Assembly, bench test, hover test and an acceptance flight with the customer present.",
                  },
                  {
                    title: "Handover & sustainment",
                    body: "Operator certification, spares stocking and the maintenance schedule start on delivery.",
                  },
                ]}
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <div className="border border-border bg-paper p-4">
                <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                  Fig. 2 · Sorties by division · FY25
                </p>
                <BarSchedule
                  className="mt-4"
                  data={[
                    { label: "Field operations", value: 1240 },
                    { label: "Survey", value: 880 },
                    { label: "Inspection", value: 640 },
                    { label: "Training", value: 310 },
                  ]}
                />
              </div>
            </Reveal>

            <Reveal delay={70}>
              <DimensionSchedule
                className="mt-3"
                caption="Fig. 3 · Facility schedule"
                rows={[
                  { ref: "F1", label: "Assembly bays", value: "6" },
                  { ref: "F2", label: "Avionics bench", value: "2" },
                  { ref: "F3", label: "Hover test cage", value: "1" },
                  { ref: "F4", label: "Flight-test corridor", value: "5 km" },
                  { ref: "F5", label: "Spares stores", value: "420 m²" },
                ]}
              />
            </Reveal>

            <Reveal delay={110}>
              <div className="mt-3 border border-cobalt/30 bg-cobalt-wash px-4 py-3">
                <p className="font-mono text-[7.5px] tracking-[0.16em] text-cobalt-ink uppercase">
                  Memorandum coverage
                </p>
                <p className="mt-1.5 text-[10.5px] leading-[1.6] text-muted">
                  These divisions cover all eleven objects of the {config.shortName} memorandum,
                  from research through export manufacturing and aviation services.{" "}
                  <Link
                    href="/trace/about"
                    className="border-b border-cobalt/40 text-cobalt-ink hover:border-cobalt"
                  >
                    Read the mapping
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-10 lg:py-14">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-5 border border-border bg-surface px-5 py-5">
              <div>
                <p className="font-mono text-[8px] tracking-[0.18em] text-cobalt-ink uppercase">
                  Next sheet
                </p>
                <h2 className="mt-1.5 font-display text-[clamp(1.2rem,1.05rem+0.9vw,1.7rem)] font-semibold tracking-[-0.015em] text-ink">
                  Test a requirement against the envelope.
                </h2>
              </div>
              <Link
                href="/trace/contact"
                className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
              >
                Send a requirement
                <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
