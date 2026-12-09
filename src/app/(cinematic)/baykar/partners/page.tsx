import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, FactStrip } from "@/components/baykar/ui/PageHeader";
import { cinematicBackdrops } from "@/data/media";
import { ClosingPlate } from "@/components/baykar/sections/ClosingBands";
import { getPartnershipHighlights, getPartnerTracks } from "@/lib/cmsClient";

export const metadata = {
  title: "Partners",
  description:
    "OEM/ODM manufacturing, B2G institutional joint ventures and export or investor tracks, with the clearance chain documented.",
};

export default async function CinematicPartnersPage() {
  const [tracks, highlights] = await Promise.all([
    getPartnerTracks(),
    getPartnershipHighlights(),
  ]);

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.partners.url,
          alt: "",
        }}
        priority
        eyebrow="Partnership, JV & investment"
        title="Three ways to work with us, and the paperwork to prove each one is real."
        description="Manufacturing capacity, sovereign-clearance supply and capital partnerships are different conversations with different diligence needs. Each track states what we bring, what we need, and how many weeks it takes."
        crumbs={[{ label: "Partners" }]}
        aside={
          <FactStrip
            items={[
              { label: "Track structures", value: "03" },
              { label: "JV framework", value: "BMTF aligned" },
              { label: "Export registration", value: "BIDA registered" },
              { label: "Data room", value: "On NDA" },
            ]}
          />
        }
      />

      <section className="bg-paper">
        <div className="shell py-14 lg:py-20">
          {tracks.map((track) => (
            <article
              key={track.id}
              id={track.slug}
              className="border-t border-border py-12 lg:py-16"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-4">
                  <p className="micro text-[9px]">
                    {track.code} · {track.eyebrow}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(1.6rem,1.3rem+1.5vw,2.3rem)] leading-[1.05] font-medium tracking-[-0.035em] text-ink">
                    {track.name}
                  </h2>
                  <p className="mt-4 text-[14px] leading-[1.7] text-muted">{track.description}</p>

                  <p className="micro mt-7 text-[9px]">Written for</p>
                  <p className="mt-2 text-[12.5px] leading-[1.6] text-muted">
                    {track.audience.join(" · ")}
                  </p>

                  <Link
                    href={`/baykar/contact?intent=${track.cta.inquiryType}&track=${track.slug}`}
                    className="link-rule mt-7 inline-flex font-display text-[10px] tracking-[0.18em] text-muted uppercase hover:text-ink"
                  >
                    {track.cta.label}
                    <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-4">
                  <p className="micro border-b border-border pb-3 text-[9px]">What the structure covers</p>
                  <dl>
                    {track.offerings.map((offering) => (
                      <div key={offering.title} className="border-b border-border py-3.5">
                        <dt className="font-display text-[13px] font-medium text-ink">
                          {offering.title}
                        </dt>
                        <dd className="mt-1 text-[12.5px] leading-[1.6] text-muted">
                          {offering.description}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-4">
                  <p className="micro border-b border-border pb-3 text-[9px]">Commercial terms</p>
                  <dl className="mt-3 space-y-3">
                    {track.commercials.map((term) => (
                      <div key={term.label} className="flex items-baseline justify-between gap-4">
                        <dt className="text-[12.5px] text-muted">{term.label}</dt>
                        <dd className="text-right font-display text-[12.5px] font-medium text-ink">
                          {term.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ol className="mt-7 border-t border-border pt-4">
                    {track.process.map((step, i) => (
                      <li key={step.title} className="flex gap-4 py-2.5">
                        <span className="font-display text-[10px] tracking-[0.16em] text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="font-display text-[12.5px] font-medium text-ink">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-[11.5px] leading-[1.55] text-muted">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-14 lg:py-20">
        <div className="shell">
          <p className="micro text-[10px]">Ecosystem</p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.4rem,1.2rem+1.2vw,2rem)] leading-[1.1] font-medium tracking-[-0.03em] text-ink">
            The industrial relationships behind the manufacturing claim.
          </h2>
          <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.id} className="bg-surface pt-6 pr-5">
                <p className="micro text-[9px]">{item.relationship}</p>
                <h3 className="mt-2 font-display text-[14px] leading-[1.3] font-medium text-ink">
                  {item.partner}
                </h3>
                <p className="mt-2.5 text-[12px] leading-[1.6] text-muted line-clamp-4">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingPlate
        image={{ url: cinematicBackdrops.partners.url, alt: "" }}
        title="Data room access starts with an NDA, not a pitch."
        description="Tell us which track you are exploring and the diligence your committee needs. We will send the corporate profile, capability evidence and the financial model summary."
        primary={{ label: "Request data room access", href: "/baykar/contact?intent=jv_investor" }}
        secondary={{ label: "Institutional briefing", href: "/baykar/contact?intent=gov_institutional" }}
      />
    </>
  );
}
