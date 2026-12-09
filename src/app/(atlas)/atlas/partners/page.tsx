import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSiteConfig } from "@/lib/cmsClient";
import {
  partnerTracks,
  partnershipHighlights,
  roadmapPhases,
  governanceItems,
} from "@/data/partnersRoadmap";
import { Reveal } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader, AtlasSectionHead } from "@/components/atlas/ui/AtlasPageHeader";
import { ProcessSpine } from "@/components/atlas/viz/Diagrams";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Four structured partnership tracks — supply chain, institutional, research and licensing — with published process, commercial terms and governance.",
};

export default async function AtlasPartnersPage() {
  const config = await getSiteConfig();

  return (
    <>
      <AtlasPageHeader
        eyebrow="Partnership"
        breadcrumb={[{ label: "Atlas", href: "/atlas" }, { label: "Partners" }]}
        title={
          <>
            Four ways in.
            <br />
            <span className="text-cobalt-ink">No open-ended pilots.</span>
          </>
        }
        lead="Every partnership runs on the same three artefacts: a written scope, a governance calendar and a commercial model agreed before work starts. Which track you enter determines all three."
        metrics={[
          { label: "Tracks", value: `${partnerTracks.length}` },
          { label: "Roadmap phases", value: `${roadmapPhases.length}` },
          { label: "Live partnerships", value: `${partnershipHighlights.length}` },
          { label: "Governance controls", value: `${governanceItems.length}` },
        ]}
      />

      {/* ---------------- Tracks ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="The tracks"
            title="Pick the relationship that matches what you are bringing."
            lead="Each track has its own audience, offerings and commercial structure. The process steps are the same order every time."
          />

          <div className="mt-10 space-y-px border border-border bg-border">
            {partnerTracks.map((track, i) => (
              <Reveal key={track.code} delay={i * 50}>
                <article className="bg-paper p-6 lg:p-8">
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-cobalt">
                          {track.code}
                        </span>
                        <span className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                          {track.eyebrow}
                        </span>
                      </div>
                      <h2 className="mt-3 font-display text-[clamp(1.15rem,1rem+0.5vw,1.45rem)] leading-[1.15] font-medium text-ink">
                        {track.name}
                      </h2>
                      <p className="mt-2.5 text-[12px] leading-[1.65] text-muted">
                        {track.positioning}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {track.audience.map((who) => (
                          <span
                            key={who}
                            className="border border-border px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-muted uppercase"
                          >
                            {who}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4">
                      <div className="grid gap-px border border-border bg-border">
                        {track.offerings.map((offering) => (
                          <div key={offering.title} className="bg-paper p-3.5">
                            <p className="font-display text-[11.5px] font-medium text-ink">
                              {offering.title}
                            </p>
                            <p className="mt-1 text-[10.5px] leading-[1.55] text-muted">
                              {offering.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-4">
                      <ProcessSpine steps={track.process} />
                      <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3">
                        {track.commercials.map((c) => (
                          <div key={c.label}>
                            <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                              {c.label}
                            </dt>
                            <dd className="mt-0.5 text-[10.5px] text-ink">{c.value}</dd>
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

      {/* ---------------- Highlights ---------------- */}
      <section className="border-b border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="In place"
            title="What is already running."
            lead="Named relationships with the contribution each party makes — the kind of detail a due-diligence visit asks for."
          />
          <div className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {partnershipHighlights.map((highlight, i) => (
              <Reveal key={highlight.id} delay={i * 55}>
                <div className="h-full bg-paper p-5">
                  <p className="font-mono text-[8px] tracking-[0.16em] text-cobalt-ink uppercase">
                    {highlight.relationship}
                  </p>
                  <h3 className="mt-2 font-display text-[13.5px] font-medium text-ink">
                    {highlight.partner}
                  </h3>
                  <p className="mt-2 text-[11.5px] leading-[1.6] text-muted">
                    {highlight.description}
                  </p>
                  <ul className="mt-3 space-y-1 border-t border-border pt-2.5">
                    {highlight.contributions.slice(0, 3).map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-1.5 font-mono text-[9px] leading-[1.5] text-muted"
                      >
                        <span className="mt-1.5 size-1 shrink-0 bg-cobalt/60" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Roadmap ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Roadmap"
            title="What we are building next, and when."
            lead="Public commitments. A phase that slips is restated here with a reason, rather than quietly replaced."
          />

          <div className="mt-10 space-y-px border border-border bg-border">
            {roadmapPhases.map((phase, i) => (
              <Reveal key={phase.id} delay={i * 55}>
                <div className="bg-paper p-5 lg:p-6">
                  <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-3">
                      <span className="font-mono text-[9px] tracking-[0.18em] text-cobalt uppercase">
                        {phase.phase}
                      </span>
                      <p className="mt-1 font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
                        {phase.timeframe}
                      </p>
                    </div>
                    <div className="lg:col-span-6">
                      <h3 className="font-display text-[13.5px] font-medium text-ink">
                        {phase.title}
                      </h3>
                      <p className="mt-1.5 text-[11.5px] leading-[1.6] text-muted">
                        {phase.description}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {phase.milestones.slice(0, 3).map((m) => (
                          <span
                            key={m}
                            className="border border-border px-1.5 py-0.5 font-mono text-[7.5px] tracking-[0.08em] text-muted uppercase"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-3">
                      <span className="inline-flex border border-border px-2 py-1 font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
                        {phase.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Governance ---------------- */}
      <section className="border-b border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Governance"
            title="The rules we hold ourselves to."
            lead="Written into every agreement. Each item has an owner and a review cadence."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {governanceItems.map((item, i) => (
              <Reveal key={item.id} delay={i * 55}>
                <div className="h-full border border-border bg-paper p-5">
                  <p className="font-mono text-[8px] tracking-[0.18em] text-cobalt-ink uppercase">
                    Owned by {item.owner}
                  </p>
                  <h3 className="mt-2 font-display text-[12.5px] font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[11px] leading-[1.6] text-muted">{item.description}</p>
                  <p className="mt-3 border-t border-border pt-2 font-mono text-[8.5px] text-muted">
                    Reviewed at every programme gate
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="py-14 lg:py-18">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 border border-cobalt/25 bg-cobalt-wash/40 p-7">
              <div className="max-w-xl">
                <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                  Bring us a requirement
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.3rem,1.1rem+1vw,1.9rem)] font-semibold tracking-[-0.03em] text-white">
                  {config.shortName} partner intake.
                </h2>
                <p className="mt-2 text-[12px] leading-[1.65] text-muted">
                  Tell us which track you are entering and what you bring. The intake form routes
                  to the partnership desk, not to general sales.
                </p>
              </div>
              <Link
                href="/atlas/contact"
                className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[10.5px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
              >
                Open the partner form
                <ArrowUpRight className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
