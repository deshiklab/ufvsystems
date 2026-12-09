"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/baykar/ui/SectionHeader";
import type { Industry } from "@/types/cms";

/**
 * Applications band.
 *
 * Sector names run as a text rail; selecting one replaces a full-width
 * photograph and a short operational paragraph. The whole band is one image,
 * not a grid of cards — closer to a film still than a product listing.
 */
export function ApplicationsBand({ industries }: { industries: Industry[] }) {
  const [active, setActive] = useState(industries[0]?.key ?? "");
  const current = industries.find((i) => i.key === active) ?? industries[0];

  if (!current) return null;

  return (
    <section className="border-t border-border bg-paper py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          label="Where it flies"
          title="Built for the conditions this country actually has."
          description="Paddy that floods twice a season, rivers that move their banks, a grid that runs to the last village. Platforms and crews are specified against those realities — not a laboratory."
          action={
            <Link
              href="/baykar/capabilities"
              className="link-rule font-display text-[10.5px] tracking-[0.18em] text-muted uppercase hover:text-ink"
            >
              All industries
              <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
            </Link>
          }
        />

        {/* Sector rail */}
        <div
          role="tablist"
          aria-label="Industry applications"
          className="rail mt-10 -mx-5 flex gap-6 overflow-x-auto border-y border-border px-5 py-0 lg:mx-0 lg:px-0"
        >
          {industries.map((industry) => {
            const selected = industry.key === current.key;
            return (
              <button
                key={industry.key}
                role="tab"
                aria-selected={selected}
                aria-controls={`industry-panel-${industry.key}`}
                id={`industry-tab-${industry.key}`}
                onClick={() => setActive(industry.key)}
                className={cn(
                  "-mb-px shrink-0 border-b py-4 font-display text-[11px] tracking-[0.16em] uppercase transition-colors duration-300",
                  selected
                    ? "border-ink text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                {industry.shortName}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`industry-panel-${current.key}`}
        role="tabpanel"
        aria-labelledby={`industry-tab-${current.key}`}
        className="relative mt-10 h-[420px] overflow-hidden bg-stone lg:h-[560px]"
      >
        <Image
          key={current.key}
          src={current.image.url}
          alt={current.image.alt}
          width={current.image.width}
          height={current.image.height}
          sizes="100vw"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgb(10 11 13 / 0.94) 0%, rgb(10 11 13 / 0.5) 45%, rgb(10 11 13 / 0.2) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="shell relative flex h-full items-end pb-10">
          <div className="grid w-full gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="micro text-[10px] text-white/60">{current.eyebrow}</p>
              <h3 className="mt-3 max-w-2xl font-display text-[clamp(1.5rem,1.2rem+1.6vw,2.3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-white">
                {current.headline}
              </h3>
              <p className="mt-4 max-w-xl text-[14px] leading-[1.65] text-white/70">
                {current.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid grid-cols-3 gap-4 border-t border-white/20 pt-5">
                {current.metrics.slice(0, 3).map((metric) => (
                  <div key={metric.label}>
                    <dd className="font-display text-[19px] leading-none font-medium tracking-[-0.02em] text-white">
                      {metric.value}
                    </dd>
                    <dt className="mt-2 font-display text-[8.5px] tracking-[0.18em] text-white/55 uppercase">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
              <Link
                href={`/baykar/contact?intent=daas_rental&industry=${current.key}`}
                className="mt-5 inline-flex items-center gap-2 font-display text-[10px] tracking-[0.18em] text-white uppercase transition-colors hover:text-white/70"
              >
                Scope this mission
                <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
