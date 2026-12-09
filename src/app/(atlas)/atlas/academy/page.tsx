import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Wrench } from "lucide-react";
import { getCourses, getMroTiers } from "@/lib/cmsClient";
import { labPackages, trainingFacilities } from "@/data/academyMro";
import { Reveal } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader, AtlasSectionHead } from "@/components/atlas/ui/AtlasPageHeader";
import { MassEnvelope, ProcessSpine, RadialMeter } from "@/components/atlas/viz/Diagrams";

export const metadata: Metadata = {
  title: "Academy & MRO",
  description:
    "Operator and technician certification, university lab packages, and three maintenance tiers with published response times — all run from the Gazipur facility.",
};

const PATHWAY = [
  {
    title: "Assess",
    description:
      "Practical and theory assessment against the airframe the candidate will actually fly.",
  },
  {
    title: "Ground school",
    description:
      "Air law, BTRC spectrum rules, meteorology, mission planning and emergency procedure.",
  },
  {
    title: "Simulator hours",
    description: "A minimum of 12 hours on the type before a candidate touches a live airframe.",
  },
  {
    title: "Supervised flights",
    description: "Logged sorties under an instructor, including one deliberate fault injection.",
  },
  {
    title: "Certification",
    description:
      "CAAB-recognised certificate issued with the type rating and the logbook entry.",
  },
];

const MRO_METRICS = [
  { label: "Return to service", metric: 97, caption: "% within SLA" },
  { label: "Spares in stock", metric: 88, caption: "line-item availability" },
  { label: "First-time fix", metric: 91, caption: "no repeat visit" },
  { label: "Technician CE", metric: 100, caption: "annual recertification" },
];

export default async function AtlasAcademyPage() {
  const [courses, tiers] = await Promise.all([getCourses(), getMroTiers()]);

  return (
    <>
      <AtlasPageHeader
        eyebrow="Academy & MRO"
        breadcrumb={[{ label: "Atlas", href: "/atlas" }, { label: "Academy & MRO" }]}
        title={
          <>
            Certify the operator.
            <br />
            <span className="text-cobalt-ink">Sustain the fleet.</span>
          </>
        }
        lead="A drone programme fails for two reasons: nobody is certified to fly it, or nobody can repair it. Both are handled here — type-rated training on one side, three maintenance tiers with published response times on the other."
        metrics={[
          { label: "Course tracks", value: `${courses.length}` },
          { label: "MRO tiers", value: `${tiers.length}` },
          { label: "Facilities", value: `${trainingFacilities.length}` },
          { label: "Lab packages", value: `${labPackages.length}` },
        ]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/atlas/contact"
            className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[10.5px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
          >
            <GraduationCap className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Reserve a seat
          </Link>
          <Link
            href="#maintenance"
            className="inline-flex h-11 items-center gap-2 border border-border-strong px-5 text-[10.5px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-cobalt/60"
          >
            <Wrench className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Maintenance tiers
          </Link>
        </div>
      </AtlasPageHeader>

      {/* ---------------- Training pathway ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AtlasSectionHead
              eyebrow="The pathway"
              title="Five stages to a type rating."
              lead="Every candidate flies the configuration they will operate. Generic simulator time on a different airframe does not count."
            />
            <div className="mt-8">
              <ProcessSpine steps={PATHWAY} />
            </div>
            <Reveal delay={120}>
              <div className="mt-8 border border-border bg-surface p-4">
                <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">
                  Simulator load · live
                </p>
                <div className="mt-3">
                  <MassEnvelope massG={18400} mtowG={24500} payloadG={6200} />
                </div>
                <p className="mt-2 text-[10.5px] leading-[1.5] text-muted">
                  Instructor console shows the same mass-and-balance model the customiser uses,
                  so trainees see the consequence of loading decisions in real time.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {courses.map((course, i) => (
                <Reveal key={course.code} delay={i * 60}>
                  <article className="lift flex h-full flex-col border border-border bg-paper p-5">
                    <div className="flex items-start justify-between">
                      <span className="border border-cobalt/30 bg-cobalt/[0.07] px-1.5 py-0.5 font-mono text-[8px] tracking-[0.14em] text-cobalt-ink uppercase">
                        {course.code}
                      </span>
                      <span className="font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
                        {course.level}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[14px] leading-[1.2] font-medium text-ink">
                      {course.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[11.5px] leading-[1.6] text-muted">
                      {course.description}
                    </p>
                    <dl className="mt-4 space-y-1 border-t border-border pt-3">
                      {[
                        ["Duration", course.duration],
                        ["Format", course.format],
                        ["Cohort", course.cohortSize],
                        ["Fee", course.fee],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-3">
                          <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                            {k}
                          </dt>
                          <dd className="text-right font-mono text-[9.5px] text-ink">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {course.modules.slice(0, 3).map((module) => (
                        <span
                          key={module}
                          className="border border-border px-1.5 py-0.5 text-[7.5px] text-muted"
                        >
                          {module}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Facilities ---------------- */}
      <section className="border-b border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Facilities"
            title="Where the training happens."
            lead="Three spaces on one campus, each with the equipment list published rather than described."
          />
          <div className="mt-9 grid gap-4 lg:grid-cols-2">
            {trainingFacilities.map((facility, i) => (
              <Reveal key={facility.id} delay={i * 60}>
                <div className="flex h-full flex-col border border-border bg-paper p-5">
                  <div className="flex items-start justify-between gap-4 border-b border-border pb-3">
                    <div>
                      <h3 className="font-display text-[13.5px] font-medium text-ink">
                        {facility.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[8px] tracking-[0.16em] text-cobalt-ink uppercase">
                        {facility.location}
                      </p>
                    </div>
                    <span className="shrink-0 border border-border px-2 py-1 font-mono text-[8px] text-muted">
                      {facility.capacity}
                    </span>
                  </div>
                  <p className="mt-3 text-[11.5px] leading-[1.6] text-muted">{facility.description}</p>
                  <ul className="mt-3 grid gap-1 sm:grid-cols-2">
                    {facility.equipment.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-1.5 font-mono text-[9px] leading-[1.5] text-muted"
                      >
                        <span className="mt-1.5 size-1 shrink-0 bg-cobalt/60" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- MRO ---------------- */}
      <section id="maintenance" className="scroll-mt-24 border-b border-border py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Maintenance"
            title="Three tiers, one promise: an aircraft on the ground is a schedule problem."
            lead="Response times are contractual. Spares are held against each tier's fleet, and every inspection closes with a signed return-to-service entry."
          />

          {/* MRO operating metrics */}
          <div className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {MRO_METRICS.map((m, i) => (
              <Reveal key={m.label} delay={i * 60}>
                <div className="flex h-full flex-col items-center bg-paper px-4 py-5">
                  <RadialMeter value={m.metric} label={m.label} caption={m.caption} />
                </div>
              </Reveal>
            ))}
          </div>

          {/* Tier cards */}
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {tiers.map((tier, i) => (
              <Reveal key={tier.code} delay={i * 70}>
                <article
                  className={`flex h-full flex-col border bg-paper p-5 ${
                    i === 1 ? "border-cobalt/50" : "border-border"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8.5px] tracking-[0.18em] text-cobalt-ink uppercase">
                      {tier.code}
                    </span>
                    {i === 1 && (
                      <span className="border border-cobalt/40 px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.12em] text-cobalt-ink uppercase">
                        Most specified
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 font-display text-[15px] font-medium text-ink">{tier.name}</h3>
                  <p className="mt-1 text-[10.5px] leading-[1.5] text-muted">{tier.positioning}</p>

                  <p className="mt-4 font-display text-[19px] font-semibold text-ink">{tier.price}</p>
                  <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                    {tier.responseTime}
                  </p>

                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-border pt-3">
                    {tier.inclusions.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1 shrink-0 bg-cobalt" aria-hidden="true" />
                        <span className="text-[11px] leading-[1.5] text-muted">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/atlas/contact"
                    className="mt-4 inline-flex h-9 items-center justify-center gap-1.5 border border-border font-mono text-[9px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-cobalt/60"
                  >
                    Request {tier.code}
                    <ArrowUpRight className="size-3" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Lab packages ---------------- */}
      <section className="py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="For universities"
            title="A drone lab in one shipment."
            lead="Equipment, curriculum and instructor certification packaged so a university can run its first cohort in a semester rather than a budget cycle."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {labPackages.map((pkg, i) => (
              <Reveal key={pkg.code} delay={i * 60}>
                <div className="flex h-full flex-col border border-border bg-surface p-5">
                  <span className="font-mono text-[8px] tracking-[0.16em] text-cobalt-ink uppercase">
                    {pkg.code}
                  </span>
                  <h3 className="mt-2 font-display text-[13px] font-medium text-ink">{pkg.name}</h3>
                  <p className="mt-1 flex-1 text-[11px] leading-[1.55] text-muted">
                    {pkg.audience}
                  </p>
                  <p className="mt-3 border-t border-border pt-2 font-mono text-[9px] text-muted">
                    {pkg.equipment.length} line items · {pkg.timeline}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-ink">{pkg.price}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
