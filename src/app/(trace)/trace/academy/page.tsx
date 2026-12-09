import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCourses, getMroTiers } from "@/lib/cmsClient";
import { labPackages, trainingFacilities } from "@/data/academyMro";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader, TraceSectionHead } from "@/components/trace/ui/TracePageHeader";
import { DimensionSchedule, StepSchematic } from "@/components/trace/viz/Schematics";

export const metadata: Metadata = {
  title: "Academy & MRO",
  description:
    "Type-rated operator certification, technician training, university lab packages and three maintenance tiers with contractual response times.",
};

export default async function TraceAcademyPage() {
  const [courses, tiers] = await Promise.all([getCourses(), getMroTiers()]);

  return (
    <>
      <TracePageHeader
        sheet="T-03"
        eyebrow="Academy & MRO"
        breadcrumb={[{ label: "Trace", href: "/trace" }, { label: "Academy & MRO" }]}
        title={
          <>
            Certify the operator.
            <br />
            Sustain the fleet.
          </>
        }
        lead="A drone programme fails for two reasons: nobody is certified to fly it, or nobody can repair it. Both are documented here — type-rated training on one sheet, three maintenance tiers with published response times on the other."
        facts={[
          { label: "Course tracks", value: `${courses.length}` },
          { label: "MRO tiers", value: `${tiers.length}` },
          { label: "Facilities", value: `${trainingFacilities.length}` },
          { label: "Lab packages", value: `${labPackages.length}` },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/trace/contact"
            className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
          >
            Reserve a seat
            <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <Link
            href="#maintenance"
            className="inline-flex h-10 items-center gap-2 border border-border-strong bg-surface px-4 font-mono text-[9.5px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
          >
            Maintenance tiers
          </Link>
        </div>
      </TracePageHeader>

      {/* Course schedule */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Course schedule"
            title="Every course, listed as it is sold."
            lead="Duration, format, cohort size, prerequisites and fee — the same five columns for every track, so candidates and procurement officers read the same table."
          />

          <Reveal>
            <div className="mt-6 overflow-x-auto border border-border bg-surface">
              <table className="w-full min-w-[820px] border-collapse text-left">
                <caption className="sr-only">Course schedule with duration, format, cohort and fee</caption>
                <thead>
                  <tr className="border-b border-border-strong">
                    {["Ref", "Course", "Level", "Duration", "Format", "Cohort", "Fee"].map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-3 py-2.5 font-mono text-[7.5px] font-normal tracking-[0.14em] text-muted uppercase"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.code} className="border-b border-border/70 align-top">
                      <td className="px-3 py-3 font-mono text-[8.5px] text-cobalt-ink">
                        {course.code}
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-display text-[11.5px] font-medium tracking-[0.01em] text-ink">
                          {course.title}
                        </p>
                        <p className="mt-0.5 max-w-md text-[10px] leading-[1.5] text-muted">
                          {course.description}
                        </p>
                      </td>
                      <td className="px-3 py-3 font-mono text-[8.5px] text-muted">{course.level}</td>
                      <td className="px-3 py-3 font-mono text-[8.5px] text-muted">
                        {course.duration}
                      </td>
                      <td className="px-3 py-3 font-mono text-[8.5px] text-muted">{course.format}</td>
                      <td className="px-3 py-3 font-mono text-[8.5px] text-muted">
                        {course.cohortSize}
                      </td>
                      <td className="px-3 py-3 font-mono text-[9px] whitespace-nowrap text-ink">
                        {course.fee}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pathway + facilities */}
      <section className="border-b border-border bg-surface py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TraceSectionHead
              eyebrow="Procedure"
              title="Five stages to a type rating."
              lead="Every candidate flies the configuration they will operate. Simulator time on a different airframe does not count."
            />
            <div className="mt-6">
              <StepSchematic
                steps={[
                  {
                    title: "Assessment",
                    body: "Practical and theory assessment against the airframe the candidate will fly.",
                  },
                  {
                    title: "Ground school",
                    body: "Air law, BTRC spectrum rules, meteorology, mission planning and emergency procedure.",
                  },
                  {
                    title: "Simulator hours",
                    body: "A minimum of 12 hours on the type before a candidate touches a live airframe.",
                  },
                  {
                    title: "Supervised flights",
                    body: "Logged sorties under an instructor, including one deliberate fault injection.",
                  },
                  {
                    title: "Certification",
                    body: "CAAB-recognised certificate issued with the type rating and logbook entry.",
                  },
                ]}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <TraceSectionHead eyebrow="Facilities" title="Three spaces, published equipment." />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {trainingFacilities.map((facility, i) => (
                <Reveal key={facility.id} delay={i * 50}>
                  <div className="h-full border border-border bg-paper">
                    <div className="flex items-start justify-between gap-3 border-b border-border px-3.5 py-2.5">
                      <div>
                        <p className="font-display text-[11.5px] font-medium tracking-[0.01em] text-ink">
                          {facility.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[7.5px] tracking-[0.12em] text-cobalt-ink uppercase">
                          {facility.location}
                        </p>
                      </div>
                      <span className="shrink-0 border border-border px-1.5 py-0.5 font-mono text-[7.5px] text-muted">
                        {facility.capacity}
                      </span>
                    </div>
                    <ul className="divide-y divide-border/60">
                      {facility.equipment.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 px-3.5 py-[5px] font-mono text-[8.5px] leading-[1.45] text-muted"
                        >
                          <span className="mt-[6px] size-1 shrink-0 bg-cobalt" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MRO tiers */}
      <section id="maintenance" className="scroll-mt-24 border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Maintenance"
            title="Three tiers, contractual response times."
            lead="Response times are written into the agreement. Spares are held against each tier's fleet, and every inspection closes with a signed return-to-service entry."
          />

          <div className="mt-7 grid gap-3 lg:grid-cols-3">
            {tiers.map((tier, i) => (
              <Reveal key={tier.code} delay={i * 60}>
                <article
                  className={`flex h-full flex-col border bg-surface ${
                    i === 1 ? "border-ink" : "border-border"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                    <span className="font-mono text-[8.5px] tracking-[0.16em] text-cobalt-ink">
                      {tier.code}
                    </span>
                    <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                      {tier.responseTime}
                    </span>
                  </div>

                  <div className="px-4 py-3">
                    <h3 className="font-display text-[13px] font-medium tracking-[0.01em] text-ink">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-[10.5px] leading-[1.5] text-muted">
                      {tier.positioning}
                    </p>
                    <p className="mt-2.5 border-t border-border pt-2 font-display text-[15px] font-semibold tracking-[-0.01em] text-ink">
                      {tier.price}
                    </p>
                  </div>

                  <ul className="flex-1 divide-y divide-border/60 border-t border-border">
                    {tier.inclusions.slice(0, 5).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 px-4 py-[6px] text-[10px] leading-[1.5] text-muted"
                      >
                        <span className="mt-[6px] size-1 shrink-0 bg-cobalt" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-border px-4 py-2.5">
                    <Link
                      href="/trace/contact"
                      className="inline-flex h-8 w-full items-center justify-center gap-1.5 border border-border-strong font-mono text-[8.5px] tracking-[0.12em] text-ink uppercase transition-colors hover:border-ink"
                    >
                      Request {tier.code}
                      <ArrowRight className="size-3" strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lab packages */}
      <section className="py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TraceSectionHead
              eyebrow="For universities"
              title="A drone lab, itemised."
              lead="Equipment, curriculum and instructor certification packaged so a university can run its first cohort in a semester rather than a budget cycle."
            />
            <div className="mt-6 border border-border bg-surface">
              <div className="grid grid-cols-[0.5fr_1.4fr_1fr_0.8fr] gap-3 border-b border-border px-3.5 py-2 font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                <span>Ref</span>
                <span>Package</span>
                <span>Timeline</span>
                <span>Price</span>
              </div>
              <div className="divide-y divide-border/70">
                {labPackages.map((pkg) => (
                  <div
                    key={pkg.code}
                    className="grid grid-cols-[0.5fr_1.4fr_1fr_0.8fr] items-baseline gap-3 px-3.5 py-2.5"
                  >
                    <span className="font-mono text-[8px] text-cobalt-ink">{pkg.code}</span>
                    <span>
                      <span className="block font-display text-[11px] font-medium tracking-[0.01em] text-ink">
                        {pkg.name}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-muted">{pkg.audience}</span>
                    </span>
                    <span className="font-mono text-[8.5px] text-muted">{pkg.timeline}</span>
                    <span className="font-mono text-[9px] text-ink">{pkg.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal>
              <DimensionSchedule
                caption="MRO service levels"
                rows={[
                  { ref: "S1", label: "Return to service within SLA", value: "97%" },
                  { ref: "S2", label: "Spares line availability", value: "88%" },
                  { ref: "S3", label: "First-time fix rate", value: "91%" },
                  { ref: "S4", label: "Technician recertification", value: "100%" },
                  { ref: "S5", label: "AOG response", value: "4 h" },
                ]}
              />
            </Reveal>
            <Reveal delay={70}>
              <div className="mt-3 border border-border bg-surface px-4 py-3">
                <p className="font-mono text-[7.5px] tracking-[0.16em] text-muted uppercase">
                  Simulator load example
                </p>
                <p className="mt-1.5 text-[10.5px] leading-[1.6] text-muted">
                  The instructor console runs the same mass-and-balance model the catalogue is
                  specified against, so trainees see the consequence of a loading decision rather
                  than a rule.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
