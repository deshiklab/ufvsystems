import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileText, Lock } from "lucide-react";
import { PageHeader, FactGrid } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DynamicIcon } from "@/components/ui/Icon";
import { CtaSection } from "@/components/sections/CtaSection";
import { StrategicSpotlight } from "@/components/sections/StrategicSpotlight";
import {
  getPartnerTracks,
  getPartnershipHighlights,
  getSiteConfig,
} from "@/lib/cmsClient";

export const metadata: Metadata = {
  title: "Partners — OEM/ODM manufacturing, institutional JV and investor track",
  description:
    "Three partnership structures at UFV Systems: OEM/ODM manufacturing under your brand, B2G and institutional joint ventures with documented clearance chains, and regional distribution with data room access for investors.",
  alternates: { canonical: "/partners" },
};

const dataRoom = [
  "Corporate profile and capability statement",
  "Three-year financial model with assumptions",
  "Cap table summary and Phase II capital plan",
  "Technology roadmap and IP register summary",
  "Operations, safety and quality metrics",
  "Export and clearance history by market",
];

export default async function PartnersPage() {
  const [tracks, highlights, config] = await Promise.all([
    getPartnerTracks(),
    getPartnershipHighlights(),
    getSiteConfig(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Partnership, JV & investment"
        title="Three ways to work with us — and the paperwork to prove each one is real."
        description="Manufacturing capacity, sovereign-clearance supply and capital partnerships are different conversations with different diligence needs. Each track below states what we bring, what we need from you, and what the process looks like in weeks rather than adjectives."
        crumbs={[{ label: "Partners" }]}
        aside={
          <FactGrid
            items={[
              { label: "Partnership tracks", value: "03 structures" },
              { label: "JV framework", value: "BMTF aligned" },
              { label: "Export registration", value: "BIDA registered" },
              { label: "Data room", value: "On NDA" },
            ]}
          />
        }
      >
        <div className="flex flex-wrap gap-2">
          {tracks.map((track) => (
            <a
              key={track.id}
              href={`#${track.slug}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-stone"
            >
              <DynamicIcon name={track.icon} className="size-3.5" />
              {track.name}
            </a>
          ))}
        </div>
      </PageHeader>

      {/* Tracks */}
      <section className="border-b border-border bg-surface py-14 lg:py-18">
        <div className="shell space-y-12 lg:space-y-16">
          {tracks.map((track) => (
            <section key={track.id} id={track.slug} className="scroll-mt-28">
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid size-9 place-items-center rounded-md border border-border bg-paper text-ink">
                  <DynamicIcon name={track.icon} className="size-4" />
                </span>
                <span className="spec text-muted/90">
                  {track.code} · {track.eyebrow}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </div>

              <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <h2 className="font-display text-display-md font-bold text-ink">{track.name}</h2>
                  <p className="mt-2 font-display text-[15px] leading-snug font-semibold text-cobalt">
                    {track.positioning}
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{track.description}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {track.audience.map((audience) => (
                      <span
                        key={audience}
                        className="rounded-full border border-border bg-paper px-2.5 py-1 text-[10.5px] font-medium text-muted"
                      >
                        {audience}
                      </span>
                    ))}
                  </div>

                  <dl className="mt-6 space-y-2 border-t border-border pt-4">
                    {track.commercials.map((item) => (
                      <div key={item.label} className="flex items-baseline justify-between gap-3">
                        <dt className="text-[11.5px] text-muted">{item.label}</dt>
                        <dd className="text-right font-mono text-[11px] text-ink">{item.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href={`/contact?intent=${track.cta.inquiryType}&track=${track.slug}`}
                    className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-cobalt"
                  >
                    {track.cta.label}
                    <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-7">
                  <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                    {track.offerings.map((offering) => (
                      <div key={offering.title} className="bg-paper p-4">
                        <h3 className="flex items-start gap-1.5 text-[12.5px] leading-snug font-semibold text-ink">
                          <Check
                            className="mt-0.5 size-3 shrink-0 text-emerald"
                            strokeWidth={2.8}
                            aria-hidden="true"
                          />
                          {offering.title}
                        </h3>
                        <p className="mt-1.5 pl-4.5 text-[11.5px] leading-relaxed text-muted">
                          {offering.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-lg border border-border bg-stone/50 p-4">
                    <p className="spec mb-3 text-muted/90">Engagement process</p>
                    <ol className="space-y-2.5">
                      {track.process.map((step) => (
                        <li key={step.step} className="flex gap-3">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-border-strong bg-surface font-mono text-[9.5px] text-ink">
                            {step.step}
                          </span>
                          <div>
                            <p className="text-[11.5px] leading-snug font-semibold text-ink">
                              {step.title}
                            </p>
                            <p className="mt-0.5 text-[11px] leading-snug text-muted">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </section>

      {/* Industrial ecosystem */}
      <section className="border-b border-border bg-paper py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Ecosystem"
            title="The industrial relationships behind the manufacturing claim"
            description="A partnership proposal is only as credible as the infrastructure behind it. These are the four relationships that determine whether we can actually deliver at scale."
            measure="wide"
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {highlights.map((highlight) => (
              <article key={highlight.id} className="rounded-lg border border-border bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[14px] leading-snug font-bold text-ink">
                    {highlight.partner}
                  </h3>
                  <StatusBadge tone="outline" size="sm">
                    {highlight.relationship}
                  </StatusBadge>
                </div>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                  {highlight.description}
                </p>
                <ul className="mt-3 grid gap-1.5 border-t border-border pt-3 sm:grid-cols-2">
                  {highlight.contributions.map((contribution) => (
                    <li key={contribution} className="flex items-start gap-1.5">
                      <Check
                        className="mt-0.5 size-3 shrink-0 text-cobalt"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] leading-snug text-muted">{contribution}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StrategicSpotlight />

      {/* Data room */}
      <section className="border-b border-border bg-surface py-14 lg:py-18">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Investor data room"
              size="sm"
              title="What qualified investors and partners receive"
              description="Access is granted after a mutual NDA is countersigned. The pack is maintained quarterly and covers both the operating business and the Phase II capital plan."
            />
            <div className="mt-5 flex items-center gap-2 rounded-md border border-border bg-paper px-3.5 py-2.5">
              <Lock className="size-3.5 shrink-0 text-muted" strokeWidth={2.2} aria-hidden="true" />
              <p className="text-[11px] leading-snug text-muted">
                Documents are shared under NDA. Nothing commercially sensitive is sent before
                countersignature.
              </p>
            </div>
            <Link
              href="/contact?intent=jv_investor"
              className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-cobalt"
            >
              Request data room access
              <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
              {dataRoom.map((item, i) => (
                <li key={item} className="flex items-start gap-2.5 bg-paper p-4">
                  <FileText
                    className="mt-0.5 size-3.5 shrink-0 text-muted/45"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span className="text-[11.5px] leading-snug text-muted">
                    <span className="mr-1.5 font-mono text-[9.5px] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-3 gap-3 rounded-lg border border-border bg-paper p-4">
              {[
                { label: "Reporting cadence", value: "Quarterly" },
                { label: "Audit", value: "Annual statutory" },
                { label: "Board observer", value: "Available" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[9.5px] text-muted">{item.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-ink">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Partnership desk"
        title="Start with a 30-minute technical call, not a pitch deck."
        description="Tell us which track you are exploring and what you need to know. We will send the relevant pack and set up a call with the technical lead, not a salesperson."
        primary={{ label: "Open a partnership discussion", href: "/contact?intent=jv_investor" }}
        secondary={{ label: "Read the company profile", href: "/about" }}
        contact={{ email: config.contact.salesEmail, phone: config.contact.phonePrimary }}
      />
    </>
  );
}
