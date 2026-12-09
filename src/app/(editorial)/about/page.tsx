import type { Metadata } from "next";
import Image from "next/image";
import { airframeMedia } from "@/data/media";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";
import { PageHeader, FactGrid } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DynamicIcon } from "@/components/ui/Icon";
import { Roadmap } from "@/components/sections/Roadmap";
import { CtaSection } from "@/components/sections/CtaSection";
import {
  getGovernanceItems,
  getLeadershipProfiles,
  getMemorandumObjects,
  getPartnershipHighlights,
  getRoadmapPhases,
  getServicePillars,
  getSiteConfig,
} from "@/lib/cmsClient";

export const metadata: Metadata = {
  title: "About — company, industrial roadmap and governance",
  description:
    "UFV Systems is a Bangladesh-based unmanned aviation enterprise: the story, the three-phase industrial roadmap, the BMTF-aligned manufacturing ecosystem, the leadership team and the governance framework.",
  alternates: { canonical: "/about" },
};

const story = [
  "UFV Systems started in 2019 with four engineers, a borrowed bench in Tejgaon and a question that kept coming up from agricultural estates: why does a country that loses crops to flooding and pests every year import every aircraft it flies?",
  "The first two years were spent on airframes — not the aircraft we wanted to build, but the ones the delta actually needed. A sprayer with enough clearance to work transplanted paddy. A survey aircraft that could launch from an embankment because there is no runway. An inspection quadcopter that would hold a compass solution beside a live conductor. Each of those became a product because a customer described the constraint first.",
  "The Gazipur integration works opened in 2022 and changed the company from a design studio into a manufacturer. Serial traceability, torque records, factory acceptance testing, a thrust bench — the unglamorous infrastructure that lets an aircraft be sold with a warranty. In 2024 the Academy opened on the same floor, because a technician trained elsewhere does not know your harnesses.",
  "Today the company runs four divisions, has certified over 480 pilots and technicians, installed seventeen laboratories, and logged close to three thousand flight hours. The next three years are about fabrication rather than assembly: composite moulding in-house, an export production line rated at 240 units a year, and a regional MRO hub. The roadmap below is the plan we are actually executing.",
];

export default async function AboutPage() {
  const [config, roadmap, governance, leadership, highlights, pillars, memorandum] =
    await Promise.all([
      getSiteConfig(),
      getRoadmapPhases(),
      getGovernanceItems(),
      getLeadershipProfiles(),
      getPartnershipHighlights(),
      getServicePillars(),
      getMemorandumObjects(),
    ]);

  const complete = roadmap.filter((p) => p.status === "Complete").length;

  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="An aircraft company built around a river delta."
        description="Bangladesh has the terrain, the agricultural economy and the industrial base to justify a domestic unmanned aviation industry. It did not have one. UFV Systems exists to build it — starting with the aircraft the country actually needs, and the factory, training and support infrastructure to sustain them."
        crumbs={[{ label: "About" }]}
        aside={
          <FactGrid
            items={[
              { label: "Founded", value: String(config.foundedYear) },
              { label: "Headquarters", value: "Gulshan, Dhaka" },
              { label: "Integration works", value: "Gazipur" },
              { label: "Roadmap phases", value: `${complete} of ${roadmap.length} complete` },
            ]}
          />
        }
      />

      {/* Story + image */}
      <section className="border-b border-border bg-surface py-14 lg:py-18">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeader eyebrow="Origin" title="From a borrowed bench to an export-grade works." />
            <div className="mt-5 space-y-3.5">
              {story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-[13.5px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <figure className="mt-7 rounded-lg border border-border bg-paper p-5">
              <Quote className="size-5 text-cobalt/40" strokeWidth={2} aria-hidden="true" />
              <blockquote className="mt-2 font-display text-[15px] leading-snug font-semibold text-ink">
                &ldquo;We did not set out to compete with imported aircraft. We set out to build the
                aircraft that imports could not solve — the ones that have to work in a monsoon, from
                a dirt road, at a price an estate can justify.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-[11px] text-muted">
                Md. Tanvir Ahmed · Chief Executive Officer
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5">
            <figure className="group overflow-hidden rounded-lg border border-border bg-stone">
              <Image
                src={airframeMedia.m8.url}
                alt="UFV-M8 Inspector on the apron, with its gimbal and avionics bay exposed for commissioning"
                width={airframeMedia.m8.width}
                height={airframeMedia.m8.height}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="media-zoom aspect-[4/5] w-full object-cover"
              />
              <figcaption className="border-t border-border bg-surface px-4 py-3 text-[11px] text-muted">
                Avionics integration bench, Gazipur works — where every airframe is commissioned and
                acceptance-tested before delivery.
              </figcaption>
            </figure>

            <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {[
                { label: "Team", value: "94 people" },
                { label: "Engineers", value: "38" },
                { label: "Flight hours", value: "2,900+" },
                { label: "Partner labs", value: "17" },
              ].map((item) => (
                <div key={item.label} className="bg-surface px-4 py-3">
                  <dt className="text-[10px] text-muted">{item.label}</dt>
                  <dd className="mt-0.5 font-mono text-[13px] font-medium text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="border-b border-border bg-paper py-14 lg:py-18">
        <div className="shell grid gap-4 md:grid-cols-2">
          <article className="rounded-lg border border-border bg-surface p-6">
            <p className="eyebrow-accent flex items-center gap-2.5">Mission</p>
            <h2 className="mt-3 font-display text-[1.35rem] leading-snug font-bold text-ink">
              Make unmanned aviation an indigenous industrial capability, not an import line item.
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              Design, manufacture, operate and sustain unmanned aircraft inside Bangladesh — with the
              local value-add, certification and support infrastructure that makes the capability
              durable rather than transactional.
            </p>
          </article>
          <article className="rounded-lg border border-border bg-surface p-6">
            <p className="eyebrow-accent flex items-center gap-2.5">Vision</p>
            <h2 className="mt-3 font-display text-[1.35rem] leading-snug font-bold text-ink">
              Bangladesh as a recognised hub for unmanned aerial engineering and export-grade robotics.
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              A national industry that supplies its own agriculture, utilities and institutions, then
              exports airframes, autonomy software and training to the region and beyond.
            </p>
          </article>
        </div>
      </section>

      {/* Roadmap */}
      <Roadmap />

      {/* Manufacturing ecosystem */}
      <section className="border-b border-border bg-paper py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Industrial ecosystem"
            title="The relationships that make the roadmap executable"
            description="Manufacturing scale in Bangladesh depends on access to heavy-industry infrastructure, export-zone frameworks and a trained workforce. Each of these is a standing relationship, not a letter of intent."
            measure="wide"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {highlights.map((highlight) => (
              <article key={highlight.id} className="rounded-lg border border-border bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[13.5px] leading-snug font-bold text-ink">
                    {highlight.partner}
                  </h3>
                  <StatusBadge tone="outline" size="sm">
                    {highlight.relationship}
                  </StatusBadge>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">{highlight.description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {highlight.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="rounded border border-border bg-paper px-2 py-0.5 text-[10px] text-muted"
                    >
                      {contribution}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Governance + memorandum matrix */}
      <section id="governance" className="scroll-mt-28 border-b border-border bg-surface py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Governance"
            title="Six controls, each with a named owner"
            description="A company that sells into ministries and defence programs is expected to evidence governance rather than describe it. These are the functions that carry that responsibility."
            measure="wide"
          />
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {governance.map((item) => (
              <article key={item.id} className="bg-paper p-5">
                <span className="grid size-8 place-items-center rounded border border-border bg-surface text-ink">
                  <DynamicIcon name={item.icon} className="size-3.5" />
                </span>
                <h3 className="mt-3 text-[12.5px] leading-snug font-bold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{item.description}</p>
                <p className="mt-3 border-t border-border pt-2 font-mono text-[9.5px] tracking-[0.06em] text-muted uppercase">
                  {item.owner}
                </p>
              </article>
            ))}
          </div>

          {/* Memorandum matrix */}
          <div className="mt-10">
            <h3 className="font-display text-[15px] font-bold text-ink">
              Memorandum object coverage
            </h3>
            <p className="mt-1.5 max-w-2xl text-[12px] leading-relaxed text-muted">
              The company&apos;s registered object list maps across four operating divisions. Institutional
              buyers often request this table during diligence.
            </p>
            <div className="mt-4 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
              {memorandum.map((object) => {
                const owner = pillars.find((p) => p.memorandumObjects.includes(object.number));
                return (
                  <div
                    key={object.number}
                    className="flex items-start justify-between gap-3 bg-surface px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="text-[11.5px] leading-snug font-semibold text-ink">
                        <span className="mr-1.5 font-mono text-[9.5px] text-muted/90">
                          {String(object.number).padStart(2, "0")}
                        </span>
                        {object.title}
                      </p>
                    </div>
                    <span className="shrink-0 rounded border border-border bg-paper px-1.5 py-0.5 font-mono text-[9px] text-muted">
                      Div {owner?.number ?? "—"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-b border-border bg-paper py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Leadership"
            title="Who is accountable"
            description="Four directors carry the operating functions. Technical depth sits with the founders rather than in a separate advisory layer."
            measure="wide"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((person) => (
              <article key={person.id} className="rounded-lg border border-border bg-surface p-5">
                <div className="grid size-10 place-items-center rounded-full border border-border bg-paper font-mono text-[12px] font-medium text-ink">
                  {person.name
                    .replace(/^(Md\.|Dr\.|Engr\.)\s*/, "")
                    .split(" ")
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="mt-3 text-[13px] leading-snug font-bold text-ink">{person.name}</h3>
                <p className="mt-0.5 text-[11px] font-medium text-cobalt">{person.role}</p>
                <p className="mt-2 text-[10.5px] leading-snug text-muted/90">{person.focus}</p>
                <p className="mt-2.5 border-t border-border pt-2.5 text-[10.5px] leading-relaxed text-muted">
                  {person.background}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="scroll-mt-28 border-b border-border bg-surface py-14 lg:py-18">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Careers"
              size="sm"
              title="We hire engineers who want to see the aircraft fly."
              description="Composite fabrication, avionics, embedded software, geomatics, field operations and technical instruction. Openings are posted as they arise; speculative applications from strong candidates are read."
            />
            <Link
              href="/contact?intent=jv_investor"
              className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-cobalt"
            >
              Send a speculative application
              <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
              {[
                { role: "Composite Fabrication Technician", team: "Manufacturing", type: "Full time · Gazipur" },
                { role: "Embedded Software Engineer (Autonomy)", team: "Digital & Autonomy", type: "Full time · Dhaka" },
                { role: "Avionics Integration Engineer", team: "Engineering", type: "Full time · Gazipur" },
                { role: "Geomatics Analyst", team: "Field Operations", type: "Full time · Dhaka" },
                { role: "Remote Pilot (Agricultural Ops)", team: "Field Operations", type: "Seasonal contract" },
                { role: "Flight Instructor", team: "Academy", type: "Full time · Dhaka" },
              ].map((job) => (
                <li key={job.role} className="bg-paper p-4">
                  <p className="text-[12px] leading-snug font-semibold text-ink">{job.role}</p>
                  <p className="mt-0.5 text-[10.5px] text-muted">{job.team}</p>
                  <p className="mt-1.5 font-mono text-[9.5px] tracking-[0.04em] text-muted uppercase">
                    {job.type}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Company profile"
        title="Request the corporate profile and capability pack."
        description="A single PDF covering company structure, facilities, platform line, certifications, past performance and the capital plan — the document most procurement teams ask for first."
        primary={{ label: "Request the corporate profile", href: "/contact?intent=jv_investor" }}
        secondary={{ label: "Partnership tracks", href: "/partners" }}
        contact={{ email: config.contact.generalEmail, phone: config.contact.phonePrimary }}
      />
    </>
  );
}
