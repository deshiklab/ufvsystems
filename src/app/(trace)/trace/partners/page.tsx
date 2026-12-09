import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteConfig } from "@/lib/cmsClient";
import {
  partnerTracks,
  partnershipHighlights,
  roadmapPhases,
  governanceItems,
} from "@/data/partnersRoadmap";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader, TraceSectionHead } from "@/components/trace/ui/TracePageHeader";
import { StepSchematic } from "@/components/trace/viz/Schematics";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Three partnership tracks with published process, commercial terms and governance — OEM/ODM manufacturing, institutional joint venture, and an export and investor route.",
};

export default async function TracePartnersPage() {
  const config = await getSiteConfig();

  return (
    <>
      <TracePageHeader
        sheet="T-04"
        eyebrow="Partnership"
        breadcrumb={[{ label: "Trace", href: "/trace" }, { label: "Partners" }]}
        title={
          <>
            Three tracks.
            <br />
            One process, written down.
          </>
        }
        lead="Every partnership runs on the same three artefacts: a written scope, a governance calendar and a commercial model agreed before work starts. Which track you enter determines all three."
        facts={[
          { label: "Tracks", value: `${partnerTracks.length}` },
          { label: "Roadmap phases", value: `${roadmapPhases.length}` },
          { label: "Live partnerships", value: `${partnershipHighlights.length}` },
          { label: "Governance controls", value: `${governanceItems.length}` },
        ]}
      />

      {/* Track schedules */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Track schedule"
            title="Pick the relationship that matches what you bring."
            lead="Each track has its own audience, offerings and commercial structure. The process steps are the same order every time."
          />

          <div className="mt-8 space-y-3">
            {partnerTracks.map((track, i) => (
              <Reveal key={track.code} delay={i * 45}>
                <article className="border border-border bg-surface">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border px-4 py-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] tracking-[0.16em] text-cobalt-ink">
                        {track.code}
                      </span>
                      <h2 className="font-display text-[13.5px] font-medium tracking-[0.01em] text-ink">
                        {track.name}
                      </h2>
                    </div>
                    <span className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                      {track.eyebrow}
                    </span>
                  </div>

                  <div className="grid gap-px bg-border lg:grid-cols-12">
                    <div className="bg-surface px-4 py-3.5 lg:col-span-4">
                      <p className="text-[10.5px] leading-[1.6] text-muted">{track.positioning}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {track.audience.map((who) => (
                          <span
                            key={who}
                            className="border border-border px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.06em] text-muted"
                          >
                            {who}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-surface lg:col-span-4">
                      <div className="divide-y divide-border/70">
                        {track.offerings.map((offering) => (
                          <div key={offering.title} className="px-4 py-2.5">
                            <p className="font-display text-[10.5px] font-medium tracking-[0.01em] text-ink">
                              {offering.title}
                            </p>
                            <p className="mt-0.5 text-[10px] leading-[1.5] text-muted">
                              {offering.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-surface px-4 py-3.5 lg:col-span-4">
                      <StepSchematic
                        steps={track.process.map((step) => ({
                          title: step.title,
                          body: step.description,
                        }))}
                      />
                      <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-border pt-2.5">
                        {track.commercials.map((commercial) => (
                          <div key={commercial.label}>
                            <dt className="font-mono text-[7px] tracking-[0.1em] text-muted uppercase">
                              {commercial.label}
                            </dt>
                            <dd className="mt-0.5 text-[10px] leading-[1.4] text-ink">
                              {commercial.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-b border-border bg-surface py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Register"
            title="What is already running."
            lead="Named relationships with the contribution each party makes — the detail a due-diligence visit asks for."
          />
          <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {partnershipHighlights.map((highlight, i) => (
              <Reveal key={highlight.id} delay={i * 45}>
                <div className="h-full bg-paper px-4 py-3.5">
                  <p className="font-mono text-[7.5px] tracking-[0.14em] text-cobalt-ink uppercase">
                    {highlight.relationship}
                  </p>
                  <h3 className="mt-1.5 font-display text-[12px] font-medium tracking-[0.01em] text-ink">
                    {highlight.partner}
                  </h3>
                  <p className="mt-1.5 text-[10.5px] leading-[1.55] text-muted">
                    {highlight.description}
                  </p>
                  <ul className="mt-2.5 space-y-1 border-t border-border pt-2">
                    {highlight.contributions.slice(0, 3).map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-1.5 font-mono text-[8.5px] leading-[1.45] text-muted"
                      >
                        <span className="mt-[6px] size-1 shrink-0 bg-cobalt" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
            {/* Five highlights leave one cell in a 3-up grid; it carries the
                diligence note instead of empty stock. */}
            <div className="flex h-full flex-col justify-between bg-cobalt-wash px-4 py-3.5">
              <p className="font-mono text-[7.5px] tracking-[0.14em] text-cobalt-ink uppercase">
                Diligence
              </p>
              <div>
                <h3 className="mt-1.5 font-display text-[12px] font-medium tracking-[0.01em] text-ink">
                  Every relationship is documentable
                </h3>
                <p className="mt-1.5 text-[10.5px] leading-[1.55] text-muted">
                  Agreements, scopes and audit trails are shared under NDA on request; nothing in
                  this register rests on a verbal arrangement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap register */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Roadmap"
            title="What we are building next, and when."
            lead="Public commitments. A phase that slips is restated with a reason rather than quietly replaced."
          />

          <Reveal>
            <div className="mt-7 overflow-x-auto border border-border bg-surface">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <caption className="sr-only">Roadmap phases with timeframe and status</caption>
                <thead>
                  <tr className="border-b border-border-strong">
                    {["Phase", "Title", "Milestones", "Timeframe", "Status"].map((h) => (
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
                  {roadmapPhases.map((phase) => (
                    <tr key={phase.id} className="border-b border-border/70 align-top">
                      <td className="px-3 py-3 font-mono text-[8.5px] whitespace-nowrap text-cobalt-ink">
                        {phase.phase}
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-display text-[11px] font-medium tracking-[0.01em] text-ink">
                          {phase.title}
                        </p>
                        <p className="mt-0.5 max-w-md text-[10px] leading-[1.5] text-muted">
                          {phase.description}
                        </p>
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-mono text-[8px] leading-[1.6] text-muted">
                          {phase.milestones.slice(0, 3).join(" · ")}
                        </p>
                      </td>
                      <td className="px-3 py-3 font-mono text-[8.5px] whitespace-nowrap text-muted">
                        {phase.timeframe}
                      </td>
                      <td className="px-3 py-3">
                        <span className="inline-flex border border-border-strong px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.08em] text-ink uppercase">
                          {phase.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Governance */}
      <section className="border-b border-border bg-surface py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Governance"
            title="The controls written into every agreement."
            lead="Each item has an accountable owner and is reviewed at every programme gate."
          />
          <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {governanceItems.map((item, i) => (
              <Reveal key={item.id} delay={i * 40}>
                <div className="h-full bg-paper px-4 py-3.5">
                  <p className="font-mono text-[7.5px] tracking-[0.14em] text-cobalt-ink uppercase">
                    {item.owner}
                  </p>
                  <h3 className="mt-1.5 font-display text-[11px] font-medium tracking-[0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[10.5px] leading-[1.55] text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-10 lg:py-14">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-5 border border-border bg-surface px-5 py-5">
              <div className="max-w-xl">
                <p className="font-mono text-[8px] tracking-[0.18em] text-cobalt-ink uppercase">
                  Intake
                </p>
                <h2 className="mt-1.5 font-display text-[clamp(1.2rem,1.05rem+0.9vw,1.7rem)] font-semibold tracking-[-0.015em] text-ink">
                  {config.shortName} partner desk.
                </h2>
                <p className="mt-1.5 text-[11px] leading-[1.6] text-muted">
                  Tell us which track you are entering and what you bring. The form routes to the
                  partnership desk, not to general sales.
                </p>
              </div>
              <Link
                href="/trace/contact"
                className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
              >
                Open the partner form
                <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
