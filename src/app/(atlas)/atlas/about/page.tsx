import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSiteConfig, getMemorandumObjects } from "@/lib/cmsClient";
import { leadershipProfiles } from "@/data/partnersRoadmap";
import { Reveal, CountUp } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader, AtlasSectionHead } from "@/components/atlas/ui/AtlasPageHeader";
import { ProcessSpine } from "@/components/atlas/viz/Diagrams";

export const metadata: Metadata = {
  title: "About",
  description:
    "UFV Systems is a Bangladesh-based unmanned aviation enterprise: research, export manufacturing, aviation services, training and MRO, built to the eleven objects of its company memorandum.",
};

export default async function AtlasAboutPage() {
  const [config, objects] = await Promise.all([getSiteConfig(), getMemorandumObjects()]);

  return (
    <>
      <AtlasPageHeader
        eyebrow="Company"
        breadcrumb={[{ label: "Atlas", href: "/atlas" }, { label: "About" }]}
        title={
          <>
            Built in Bangladesh.
            <br />
            <span className="text-cobalt-ink">Certified for export.</span>
          </>
        }
        lead={config.positioningStatement}
        metrics={config.trustMetrics.slice(0, 4).map((m) => ({ label: m.label, value: m.value }))}
      />

      {/* ---------------- Narrative + facility ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                Why this exists
              </p>
              <h2 className="mt-3 font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
                The delta does not get aircraft designed for Kansas.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-5 space-y-4 text-[13px] leading-[1.8] text-muted">
                <p>
                  Bangladesh flies in humidity that corrodes exposed connectors, over terrain that
                  floods for a third of the year, inside a regulatory framework that asks for
                  permissions no imported platform ships with. Most unmanned aircraft sold here
                  were designed somewhere else, for somewhere else.
                </p>
                <p>
                  UFV Systems exists to close that gap: airframes designed around monsoon
                  conditions, avionics sealed to IP67 as standard rather than as an option, and
                  the CAAB, BTRC and MoD paperwork handled by the same team that builds the
                  aircraft. The {config.headquarters} facility performs design, assembly, flight
                  test, training and maintenance under one roof.
                </p>
                <p>
                  The company operates to eleven objects set out in its memorandum — from research
                  and development through export manufacturing, aviation services, training and
                  software. Every division on this site maps back to a specific object, which is
                  how capital allocation and audit both work here.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <dl className="grid grid-cols-2 gap-px border border-border bg-border">
                {[
                  ["Founded", String(config.foundedYear)],
                  ["Headquarters", config.headquarters],
                  ["Regulatory", "CAAB · BTRC · BEPZA"],
                  ["Production model", "CBU · SKD · CKD"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-paper p-4">
                    <dt className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                      {k}
                    </dt>
                    <dd className="mt-1.5 text-[12px] leading-[1.4] text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-4 border border-border bg-surface p-5">
                <p className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                  Site
                </p>
                <p className="mt-2 font-display text-[15px] font-medium text-white">
                  Gazipur production & flight-test facility
                </p>
                <ul className="mt-3 space-y-1.5">
                  {[
                    "Assembly bays and avionics bench",
                    "Indoor hover test cage",
                    "Flight-test corridor, 5 km",
                    "Training classrooms and simulator room",
                    "Spares stores and MRO workshop",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1 shrink-0 bg-cobalt" aria-hidden="true" />
                      <span className="text-[11.5px] leading-[1.5] text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Memorandum ---------------- */}
      <section className="border-b border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Company memorandum"
            title="Eleven objects, published."
            lead="The memorandum is the company's constitutional document. These are the objects it commits the business to, and the divisions that execute them."
          />

          <div className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {objects.map((object, i) => (
              <Reveal key={object.number} delay={(i % 3) * 45}>
                <div className="h-full bg-paper p-4">
                  <span className="font-mono text-[9px] tracking-[0.18em] text-cobalt">
                    {String(object.number).padStart(2, "0")}
                  </span>
                  <p className="mt-1.5 font-display text-[12px] leading-[1.3] font-medium text-ink">
                    {object.title}
                  </p>
                  <p className="mt-1.5 text-[10.5px] leading-[1.55] text-muted">{object.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Leadership ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Accountability"
            title="Who answers for what."
            lead="Named owners for each division, with the function they are accountable for rather than a job title alone."
          />
          <div className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {leadershipProfiles.map((person, i) => (
              <Reveal key={person.id} delay={i * 55}>
                <div className="h-full bg-paper p-5">
                  <p className="font-display text-[13px] font-medium text-ink">{person.name}</p>
                  <p className="mt-0.5 font-mono text-[8px] tracking-[0.14em] text-cobalt-ink uppercase">
                    {person.role}
                  </p>
                  <p className="mt-1 text-[10px] leading-[1.5] text-muted/80">{person.focus}</p>
                  <p className="mt-2 border-t border-border pt-2 text-[10.5px] leading-[1.55] text-muted">
                    {person.background}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Milestones ---------------- */}
      <section className="border-b border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AtlasSectionHead
              eyebrow="Milestones"
              title="How the programme got here."
              lead="Dated commitments that have already been met, in order."
            />
          </div>
          <div className="lg:col-span-7">
            <ProcessSpine
              steps={[
                {
                  title: `${config.foundedYear} — company incorporated`,
                  description:
                    "Memorandum filed with eleven objects covering R&D, manufacturing, services and training.",
                },
                {
                  title: "First airframe certified for flight",
                  description:
                    "Multi-rotor inspection platform cleared by CAAB and entered serial production.",
                },
                {
                  title: "Gazipur facility commissioned",
                  description:
                    "18,000 ft² site with assembly, avionics bench, hover cage and simulator room.",
                },
                {
                  title: "BEPZA export licence issued",
                  description: "Export manufacturing opened for CBU, SKD and CKD configurations.",
                },
                {
                  title: "Training academy opened",
                  description:
                    "CAAB-recognised operator certification with type ratings on delivered airframes.",
                },
                {
                  title: "Customiser released",
                  description:
                    "Public configuration tool with live mass, endurance, range and cost estimation.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ---------------- Numbers ---------------- */}
      <section className="py-14 lg:py-18">
        <div className="shell">
          <Reveal>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {config.trustMetrics.slice(0, 4).map((metric) => (
                <div key={metric.id} className="bg-paper p-6">
                  <p className="font-display text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-none font-semibold tracking-[-0.03em] text-white">
                    <CountUp value={metric.value} />
                  </p>
                  <p className="mt-2 font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                    {metric.label}
                  </p>
                  {metric.detail && (
                    <p className="mt-1.5 text-[10.5px] leading-[1.5] text-muted/80">
                      {metric.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-lg text-[12px] leading-[1.65] text-muted">
                Want the full company profile, licences and facility audit report?
              </p>
              <div className="flex gap-3">
                <Link
                  href="/atlas/contact"
                  className="inline-flex h-10 items-center gap-2 bg-cobalt px-4 text-[10px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
                >
                  Request profile
                </Link>
                <Link
                  href="/atlas/compliance"
                  className="inline-flex h-10 items-center gap-2 border border-border-strong px-4 text-[10px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-cobalt/60"
                >
                  Compliance register
                  <ArrowUpRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
