import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Clock, GraduationCap, MapPin, Users, Wrench, X } from "lucide-react";
import { PageHeader, FactGrid } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CtaSection } from "@/components/sections/CtaSection";
import { AcademyTabs } from "@/components/sections/AcademyTabs";
import {
  getCourses,
  getLabPackages,
  getMroCapabilities,
  getMroTiers,
  getSiteConfig,
  getTrainingFacilities,
} from "@/lib/cmsClient";

export const metadata: Metadata = {
  title: "Academy & MRO — pilot certification, technician training and AMC tiers",
  description:
    "CAAB-aligned remote pilot certification, assembly and MRO engineering courses, turnkey university robotics laboratories, and three Annual Maintenance Contract tiers with defined response times.",
  alternates: { canonical: "/academy-mro" },
};

export default async function AcademyMroPage() {
  const [courses, tiers, capabilities, labs, facilities, config] = await Promise.all([
    getCourses(),
    getMroTiers(),
    getMroCapabilities(),
    getLabPackages(),
    getTrainingFacilities(),
    getSiteConfig(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Academy & lifecycle support"
        title="Aircraft are only useful if the crew is certified and the fleet stays serviceable."
        description="The Academy trains pilots and technicians on the same benches and procedures used in production. The MRO workshop keeps those aircraft flying — with three AMC tiers that put a number against availability rather than a promise."
        crumbs={[{ label: "Academy & MRO" }]}
        aside={
          <FactGrid
            items={[
              { label: "Certified graduates", value: "480+" },
              { label: "Course tracks", value: `${courses.length} programs` },
              { label: "AMC tiers", value: "3 levels" },
              { label: "Labs installed", value: "17 sites" },
            ]}
          />
        }
      >
        <div className="flex flex-wrap gap-2">
          <a
            href="#academy"
            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-cobalt"
          >
            <GraduationCap className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Training academy
          </a>
          <a
            href="#mro"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-stone"
          >
            <Wrench className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            MRO &amp; AMC tiers
          </a>
          <a
            href="#labs"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-stone"
          >
            <MapPin className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Turnkey labs
          </a>
        </div>
      </PageHeader>

      {/* Academy */}
      <section id="academy" className="scroll-mt-28 border-b border-border bg-surface py-14 lg:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Training academy"
            title="Six programs, from first certificate to overhaul engineering"
            description="Ground school runs at Gulshan; practical work happens on the production floor at Gazipur and at the Bhola flight test range. Curricula are mapped to the CAAB framework, with technician pathways submitted for NSDA accreditation."
            measure="wide"
          />

          <div className="mt-8">
            <AcademyTabs courses={courses} />
          </div>

          {/* Facilities */}
          <div className="mt-12">
            <SectionHeader
              eyebrow="Where training happens"
              level={3}
              title="Three facilities, one standard of instruction"
            />
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {facilities.map((facility) => (
                <article key={facility.id} className="rounded-lg border border-border bg-paper p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13.5px] leading-snug font-bold text-ink">{facility.name}</h3>
                    <MapPin className="size-3.5 shrink-0 text-muted/45" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <p className="mt-1 font-mono text-[10.5px] text-muted">{facility.location}</p>
                  <p className="mt-2.5 text-[12px] leading-relaxed text-muted">{facility.description}</p>
                  <p className="mt-3 flex items-center gap-1.5 border-t border-border pt-2.5 text-[10.5px] text-muted/90">
                    <Users className="size-3" strokeWidth={2.2} aria-hidden="true" />
                    {facility.capacity}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1">
                    {facility.equipment.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MRO */}
      <section id="mro" className="scroll-mt-28 border-b border-border bg-paper py-14 lg:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Maintenance, repair & overhaul"
            title="Three AMC tiers, each with a number attached to availability"
            description="An AMC is only meaningful if it specifies what happens when an aircraft goes unserviceable. Ours state response time, repair turnaround and an annual uptime target — and we publish all three."
            measure="wide"
          />

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {tiers.map((tier, index) => {
              const featured = index === 1;
              return (
                <article
                  key={tier.id}
                  className={[
                    "relative flex flex-col rounded-lg border p-5",
                    featured ? "border-ink bg-ink text-white" : "border-border bg-surface",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={[
                          "font-mono text-[10.5px] font-medium tracking-[0.08em] uppercase",
                          featured ? "text-white/85" : "text-cobalt-ink",
                        ].join(" ")}
                      >
                        {tier.code}
                      </span>
                      <h3
                        className={[
                          "mt-1 font-display text-[17px] font-bold",
                          featured ? "text-white" : "text-ink",
                        ].join(" ")}
                      >
                        {tier.name}
                      </h3>
                    </div>
                    <StatusBadge
                      tone={featured ? "cobalt" : "outline"}
                      size="sm"
                      mono
                      className={featured ? "border-cobalt/40 bg-cobalt/15 !text-white/80" : ""}
                    >
                      {tier.responseTime}
                    </StatusBadge>
                  </div>

                  <p
                    className={[
                      "mt-1 text-[11.5px]",
                      featured ? "text-white/70" : "text-muted/90",
                    ].join(" ")}
                  >
                    {tier.positioning}
                  </p>
                  <p
                    className={[
                      "mt-3 text-[12.5px] leading-relaxed",
                      featured ? "text-white/70" : "text-muted",
                    ].join(" ")}
                  >
                    {tier.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {tier.inclusions.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <Check
                          className={[
                            "mt-0.5 size-3 shrink-0",
                            featured ? "text-cobalt" : "text-emerald",
                          ].join(" ")}
                          strokeWidth={2.8}
                          aria-hidden="true"
                        />
                        <span
                          className={[
                            "text-[11.5px] leading-snug",
                            featured ? "text-white/75" : "text-muted",
                          ].join(" ")}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <dl
                    className={[
                      "mt-4 grid grid-cols-3 gap-2 border-t pt-3",
                      featured ? "border-white/15" : "border-border",
                    ].join(" ")}
                  >
                    {tier.sla.map((item) => (
                      <div key={item.label}>
                        <dt
                          className={[
                            "text-[9px] leading-tight",
                            featured ? "text-white/60" : "text-muted",
                          ].join(" ")}
                        >
                          {item.label}
                        </dt>
                        <dd
                          className={[
                            "mt-0.5 font-mono text-[10.5px] font-medium",
                            featured ? "text-white" : "text-ink",
                          ].join(" ")}
                        >
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p
                    className={[
                      "mt-4 border-t pt-3 font-mono text-[11.5px]",
                      featured ? "border-white/15 text-white" : "border-border text-ink",
                    ].join(" ")}
                  >
                    {tier.price}
                  </p>
                  <p
                    className={[
                      "mt-1 text-[10.5px] leading-snug",
                      featured ? "text-white/65" : "text-muted",
                    ].join(" ")}
                  >
                    {tier.recommendedFor}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Exclusions note */}
          <div className="mt-5 grid gap-3 rounded-lg border border-border bg-surface p-4 sm:grid-cols-2">
            <div>
              <p className="spec mb-2 text-muted/90">Workshop capability</p>
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {capabilities.map((capability) => (
                  <li key={capability.id} className="flex items-start gap-1.5">
                    <Check
                      className="mt-0.5 size-3 shrink-0 text-emerald"
                      strokeWidth={2.8}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] leading-snug text-muted">
                      {capability.title}
                      <span className="ml-1 font-mono text-[9.5px] text-muted/90">
                        {capability.turnaround}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-border bg-paper p-3">
              <p className="spec mb-2 text-muted/90">Not covered by AMC</p>
              <ul className="space-y-1.5">
                {tiers[0]?.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <X
                      className="mt-0.5 size-3 shrink-0 text-muted"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] leading-snug text-muted">{item}</span>
                  </li>
                ))}
                <li className="flex items-start gap-1.5">
                  <X className="mt-0.5 size-3 shrink-0 text-muted" strokeWidth={2.6} aria-hidden="true" />
                  <span className="text-[11px] leading-snug text-muted">
                    Crash damage or loss — quoted per incident after assessment
                  </span>
                </li>
              </ul>
              <Link
                href="/contact?intent=mro_support"
                className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-cobalt hover:underline"
              >
                Open an MRO ticket
                <ArrowRight className="size-3" strokeWidth={2.4} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Turnkey labs */}
      <section id="labs" className="scroll-mt-28 border-b border-border bg-surface py-14 lg:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Turnkey laboratories"
            title="Three laboratory packages, specified against enrolment and research output"
            description="A television, a bench and a drone in a case is not a laboratory. Each package below is a complete installation: floor plan, hardware, test equipment, curriculum, instructor certification and a first-year support agreement."
            measure="wide"
          />

          <div className="mt-8 space-y-4">
            {labs.map((lab) => (
              <article
                key={lab.id}
                className="overflow-hidden rounded-lg border border-border bg-paper"
              >
                <div className="grid gap-0 lg:grid-cols-[1.4fr_1fr]">
                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10.5px] tracking-[0.08em] text-cobalt-ink uppercase">
                        {lab.code}
                      </span>
                      <span aria-hidden="true" className="h-3 w-px bg-border-strong" />
                      <span className="text-[11px] text-muted">{lab.audience}</span>
                    </div>
                    <h3 className="mt-2 font-display text-[16.5px] font-bold text-ink">{lab.name}</h3>
                    <p className="mt-2 max-w-2xl text-[12.5px] leading-relaxed text-muted">
                      {lab.description}
                    </p>

                    <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                      {lab.scope.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <Check
                            className="mt-0.5 size-3 shrink-0 text-emerald"
                            strokeWidth={2.8}
                            aria-hidden="true"
                          />
                          <span className="text-[11px] leading-snug text-muted">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3">
                      <span className="flex items-center gap-1.5 text-[11px] text-muted">
                        <Clock className="size-3" strokeWidth={2.2} aria-hidden="true" />
                        {lab.timeline}
                      </span>
                      <span className="font-mono text-[11.5px] font-medium text-ink">{lab.price}</span>
                      <Link
                        href="/contact?intent=training_lab"
                        className="ml-auto inline-flex items-center gap-1 text-[11.5px] font-semibold text-cobalt hover:underline"
                      >
                        Request a lab proposal
                        <ArrowRight className="size-3" strokeWidth={2.4} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="border-t border-border bg-stone/50 p-5 sm:p-6 lg:border-t-0 lg:border-l">
                    <p className="spec mb-2.5 text-muted/90">Equipment manifest</p>
                    <ul className="space-y-1.5">
                      {lab.equipment.map((item) => (
                        <li
                          key={item.item}
                          className="flex items-baseline justify-between gap-3 border-b border-border/70 pb-1.5 last:border-0 last:pb-0"
                        >
                          <span className="text-[11px] leading-snug text-muted">{item.item}</span>
                          <span className="shrink-0 font-mono text-[10.5px] font-medium text-ink">
                            ×{item.quantity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Enrolment & service"
        title="Book a cohort seat, or put your fleet under contract."
        description="Academy cohorts run six times a year for the professional tracks. AMC enrolment can start within fifteen days of contract signature, including onboarding inspection of your existing fleet."
        primary={{ label: "Academy admissions", href: "/contact?intent=training_lab" }}
        secondary={{ label: "MRO service desk", href: "/contact?intent=mro_support" }}
        contact={{ email: config.contact.generalEmail, phone: config.contact.phonePrimary }}
      />
    </>
  );
}
