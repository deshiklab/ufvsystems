import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, FactStrip } from "@/components/baykar/ui/PageHeader";
import { cinematicBackdrops } from "@/data/media";
import { ClosingPlate } from "@/components/baykar/sections/ClosingBands";
import { getPlatforms, getProcurementModels } from "@/lib/cmsClient";

export const metadata: Metadata = {
  title: "Platforms",
  description:
    "Agricultural sprayers, long-endurance VTOL survey aircraft, inspection quadcopters, heavy-lift logistics platforms and modular payloads.",
};

export default async function CinematicPlatformsPage() {
  const [platforms, models] = await Promise.all([getPlatforms(), getProcurementModels()]);

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.platforms.url,
          alt: "",
        }}
        priority
        eyebrow="Aircraft · payloads · kits"
        title="Nine airframes in production, and the supply chain behind all of them."
        description="Every platform here is in service or in qualified production. Each ships as a flight-tested unit, a semi-knocked-down kit or a component-level kit."
        crumbs={[{ label: "Platforms" }]}
        aside={
          <FactStrip
            items={[
              { label: "Platform models", value: `${platforms.length} in catalog` },
              { label: "Categories", value: "04 divisions" },
              { label: "Supply models", value: "CBU · SKD · CKD" },
              { label: "Custom engineering", value: "Available" },
            ]}
          />
        }
      />

      {/* Stacked full-width platform records */}
      <section className="bg-paper">
        <div className="shell py-14 lg:py-20">
          <div className="border-t border-border">
            {platforms.map((platform, i) => (
              <article
                key={platform.id}
                className="group border-b border-border py-10 lg:py-14"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
                  {/* Index + identity */}
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline justify-between lg:justify-start lg:gap-6">
                      <span className="font-display text-[11px] tracking-[0.2em] text-muted uppercase">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[9px] tracking-[0.2em] text-muted/70 uppercase">
                        {platform.category}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-[clamp(1.7rem,1.3rem+1.6vw,2.4rem)] leading-[1.02] font-medium tracking-[-0.035em] text-ink">
                      <Link
                        href={`/baykar/platforms/${platform.slug}`}
                        className="transition-colors hover:text-white"
                      >
                        {platform.name}
                      </Link>
                    </h2>
                    <p className="mt-1 font-display text-[10.5px] tracking-[0.2em] text-muted uppercase">
                      {platform.sku}
                    </p>
                    <p className="mt-4 max-w-sm text-[13.5px] leading-[1.65] text-muted">
                      {platform.tagline}
                    </p>

                    <Link
                      href={`/baykar/platforms/${platform.slug}`}
                      className="link-rule mt-6 inline-flex font-display text-[10px] tracking-[0.18em] text-muted uppercase group-hover:text-ink"
                    >
                      Platform file
                      <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Photograph */}
                  <div className="media-frame lg:col-span-5">
                    <Link
                      href={`/baykar/platforms/${platform.slug}`}
                      className="block aspect-[4/3] overflow-hidden"
                      aria-label={`${platform.name} platform file`}
                    >
                      <Image
                        src={platform.image.url}
                        alt={platform.image.alt}
                        width={platform.image.width}
                        height={platform.image.height}
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="drift size-full object-cover"
                      />
                    </Link>
                  </div>

                  {/* Metrics */}
                  <div className="lg:col-span-3">
                    <dl>
                      {platform.cardMetrics.map((metric) => (
                        <div key={metric.label} className="border-t border-border py-3 first:border-t-0 first:pt-0">
                          <dd className="font-display text-[19px] leading-none font-medium tracking-[-0.02em] text-ink">
                            {metric.value}
                          </dd>
                          <dt className="mt-1.5 font-display text-[9px] tracking-[0.16em] text-muted uppercase">
                            {metric.label}
                          </dt>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 border-t border-border pt-3 font-display text-[13px] text-ink">
                      {platform.startingFrom}
                    </p>
                    <p className="mt-2 font-display text-[9.5px] tracking-[0.14em] text-muted uppercase">
                      {platform.procurementModels.join(" · ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Supply models, compressed */}
          <div className="mt-14 grid gap-px bg-border md:grid-cols-3">
            {models
              .filter((m) => ["CBU", "SKD", "CKD"].includes(m.code))
              .map((model) => (
                <div key={model.id} className="bg-paper pt-6 pr-6">
                  <p className="font-display text-[15px] tracking-[0.06em] text-ink">
                    {model.code}
                  </p>
                  <p className="micro mt-1 text-[9px]">{model.expansion}</p>
                  <p className="mt-3 text-[12.5px] leading-[1.6] text-muted">
                    {model.leadTime} · {model.localization}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </section>

      <ClosingPlate
        image={{ url: cinematicBackdrops.configure.url, alt: "" }}
        title="Send the requirement and we will shortlist two platforms, not nine."
        description="Operating area, payload, endurance, sensor and environment are enough for our engineers to narrow the catalog and quote the supply model that fits."
        primary={{ label: "Request a recommendation", href: "/baykar/contact?intent=hardware_rfq" }}
        secondary={{ label: "Book a demo flight", href: "/baykar/contact?intent=daas_rental" }}
      />
    </>
  );
}
