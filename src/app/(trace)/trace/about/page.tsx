import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteConfig, getMemorandumObjects } from "@/lib/cmsClient";
import { leadershipProfiles } from "@/data/partnersRoadmap";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader, TraceSectionHead } from "@/components/trace/ui/TracePageHeader";
import { DimensionSchedule, StepSchematic } from "@/components/trace/viz/Schematics";

export const metadata: Metadata = {
  title: "About",
  description:
    "A Bangladesh unmanned aviation enterprise documented in its own memorandum: facility, division structure, milestones and the people accountable for each.",
};

export default async function TraceAboutPage() {
  const [config, objects] = await Promise.all([getSiteConfig(), getMemorandumObjects()]);

  return (
    <>
      <TracePageHeader
        sheet="T-06"
        eyebrow="Company"
        breadcrumb={[{ label: "Trace", href: "/trace" }, { label: "About" }]}
        title={
          <>
            Designed here.
            <br />
            Certified for export.
          </>
        }
        lead={config.positioningStatement}
        facts={config.trustMetrics.slice(0, 4).map((m) => ({ label: m.label, value: m.value }))}
      />

      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TraceSectionHead
              eyebrow="Rationale"
              title="The delta does not get aircraft designed for Kansas."
            />
            <Reveal delay={60}>
              <div className="mt-5 space-y-3.5 text-[12.5px] leading-[1.75] text-muted">
                <p>
                  Bangladesh flies in humidity that corrodes exposed connectors, over terrain that
                  floods for a third of the year, inside a regulatory framework that asks for
                  permissions no imported platform ships with. Most unmanned aircraft sold here were
                  designed somewhere else, for somewhere else.
                </p>
                <p>
                  {config.shortName} closes that gap: airframes designed around monsoon conditions,
                  avionics sealed to IP67 as standard rather than as an option, and the CAAB, BTRC
                  and MoD paperwork handled by the same team that builds the aircraft. The{" "}
                  {config.headquarters} facility performs design, assembly, flight test, training and
                  maintenance under one roof.
                </p>
                <p>
                  The company operates to eleven objects set out in its memorandum — from research
                  and development through export manufacturing, aviation services and software.
                  Every division maps back to a specific object, which is how capital allocation and
                  audit both work here.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={90}>
              <DimensionSchedule
                caption="Company schedule"
                rows={[
                  { ref: "C1", label: "Incorporated", value: String(config.foundedYear) },
                  { ref: "C2", label: "Head office", value: config.headquarters },
                  { ref: "C3", label: "Facility", value: "Gazipur, 18,000 ft²" },
                  { ref: "C4", label: "Production model", value: "CBU · SKD · CKD" },
                  { ref: "C5", label: "Regulatory", value: "CAAB · BTRC · BEPZA" },
                ]}
              />
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-3 border border-border bg-surface">
                <p className="border-b border-border px-3.5 py-2 font-mono text-[7.5px] tracking-[0.16em] text-muted uppercase">
                  Facility schedule
                </p>
                <ul className="divide-y divide-border/60">
                  {[
                    "Assembly bays and avionics bench",
                    "Indoor hover test cage",
                    "Flight-test corridor, 5 km",
                    "Training classrooms and simulator room",
                    "Spares stores and MRO workshop",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 px-3.5 py-[6px] text-[10.5px] leading-[1.45] text-muted"
                    >
                      <span className="font-mono text-[7.5px] text-cobalt-ink">F{i + 1}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Memorandum */}
      <section className="border-b border-border bg-surface py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Memorandum"
            title="Eleven objects, published."
            lead="The memorandum is the company's constitutional document. These are the objects it commits the business to."
          />
          <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {objects.map((object, i) => (
              <Reveal key={object.number} delay={(i % 3) * 40}>
                <div className="h-full bg-paper px-3.5 py-3">
                  <span className="font-mono text-[8.5px] tracking-[0.16em] text-cobalt-ink">
                    {String(object.number).padStart(2, "0")}
                  </span>
                  <p className="mt-1.5 font-display text-[10.5px] leading-[1.3] font-medium tracking-[0.01em] text-ink">
                    {object.title}
                  </p>
                  <p className="mt-1 text-[10px] leading-[1.5] text-muted">{object.summary}</p>
                </div>
              </Reveal>
            ))}
            {/* The objects number eleven, which leaves one cell in a 3-up grid.
                Rather than a grey hole, that cell carries the filing reference. */}
            <div className="flex h-full flex-col justify-between bg-cobalt-wash px-3.5 py-3">
              <span className="font-mono text-[8.5px] tracking-[0.16em] text-cobalt-ink">
                C6
              </span>
              <div>
                <p className="mt-1.5 font-display text-[10.5px] leading-[1.3] font-medium tracking-[0.01em] text-ink">
                  Filing reference
                </p>
                <p className="mt-1 text-[10px] leading-[1.5] text-muted">
                  Objects 01–11 as filed with the Registrar of Joint Stock Companies; amended
                  objects are published with the next annual return.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TraceSectionHead eyebrow="Milestones" title="How the programme got here." />
            <div className="mt-6">
              <StepSchematic
                steps={[
                  {
                    title: `${config.foundedYear} — company incorporated`,
                    body: "Memorandum filed with eleven objects covering R&D, manufacturing, services and training.",
                  },
                  {
                    title: "First airframe certified for flight",
                    body: "Multi-rotor inspection platform cleared by CAAB and entered serial production.",
                  },
                  {
                    title: "Gazipur facility commissioned",
                    body: "18,000 ft² site with assembly, avionics bench, hover cage and simulator room.",
                  },
                  {
                    title: "BEPZA export licence issued",
                    body: "Export manufacturing opened for CBU, SKD and CKD configurations.",
                  },
                  {
                    title: "Training academy opened",
                    body: "CAAB-recognised operator certification with type ratings on delivered airframes.",
                  },
                ]}
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <TraceSectionHead eyebrow="Accountability" title="Who answers for what." />
            <div className="mt-6 divide-y divide-border border-y border-border">
              {leadershipProfiles.map((person) => (
                <div key={person.id} className="py-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-[11.5px] font-medium tracking-[0.01em] text-ink">
                      {person.name}
                    </p>
                    <p className="font-mono text-[7.5px] tracking-[0.12em] text-cobalt-ink uppercase">
                      {person.role}
                    </p>
                  </div>
                  <p className="mt-0.5 text-[10px] leading-[1.5] text-muted">{person.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-5 border border-border bg-surface px-5 py-5">
              <p className="max-w-lg text-[11.5px] leading-[1.65] text-muted">
                Want the full company profile, licences and facility audit report?
              </p>
              <div className="flex gap-2.5">
                <Link
                  href="/trace/contact"
                  className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
                >
                  Request profile
                  <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                </Link>
                <Link
                  href="/trace/compliance"
                  className="inline-flex h-10 items-center gap-2 border border-border-strong px-4 font-mono text-[9.5px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
                >
                  Compliance register
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
