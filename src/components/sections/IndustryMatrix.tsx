"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Industry } from "@/types/cms";

/**
 * Interactive application matrix. Tabs are real buttons with roving focus;
 * the panel is keyed so the image cross-fades on switch without layout shift.
 */
export function IndustryMatrix({ industries }: { industries: Industry[] }) {
  const [activeKey, setActiveKey] = useState(industries[0]?.key ?? "");
  const active = industries.find((i) => i.key === activeKey) ?? industries[0];

  if (!active) return null;

  return (
    <div>
      {/* Tab rail */}
      <div
        role="tablist"
        aria-label="Industry applications"
        className="rail -mx-1 flex gap-1 overflow-x-auto border-b border-border pb-px"
      >
        {industries.map((industry) => {
          const selected = industry.key === active.key;
          return (
            <button
              key={industry.key}
              role="tab"
              id={`tab-${industry.key}`}
              aria-selected={selected}
              aria-controls="industry-panel"
              onClick={() => setActiveKey(industry.key)}
              className={cn(
                "relative shrink-0 px-3.5 py-3 text-[13px] font-semibold whitespace-nowrap transition-colors sm:px-4",
                selected ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {industry.shortName}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-2 -bottom-px h-[2px] transition-colors duration-200",
                  selected ? "bg-cobalt" : "bg-transparent",
                )}
              />
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div
        role="tabpanel"
        id="industry-panel"
        aria-labelledby={`tab-${active.key}`}
        key={active.key}
        className="mt-8 grid animate-[fadeIn_0.4s_ease-out] items-stretch gap-8 lg:grid-cols-12 lg:gap-10"
      >
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="eyebrow-accent flex items-center gap-2.5">{active.eyebrow}</p>
            <h3 className="mt-3 text-display-sm font-display font-bold text-ink sm:text-[1.6rem]">
              {active.headline}
            </h3>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">{active.description}</p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {active.useCases.map((useCase) => (
                <li key={useCase.title} className="flex gap-2">
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-emerald"
                    strokeWidth={2.6}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[12.5px] leading-tight font-semibold text-ink">
                      {useCase.title}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-muted/90">
                      {useCase.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <dl className="grid grid-cols-3 gap-3 border-y border-border py-4">
              {active.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="text-[10.5px] leading-tight text-muted">{metric.label}</dt>
                  <dd className="mt-1 font-mono text-[13.5px] font-medium tracking-tight text-ink">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {active.serviceMode.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-full border border-border bg-surface px-2.5 py-1 text-[10.5px] font-medium text-muted"
                  >
                    {mode}
                  </span>
                ))}
              </div>
              <Link
                href={`/contact?intent=daas_rental&industry=${active.key}`}
                className="group/link inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-cobalt hover:text-cobalt-deep"
              >
                Discuss this {active.shortName.toLowerCase()} program
                <ArrowRight
                  className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="group relative h-full min-h-[260px] overflow-hidden rounded-lg border border-border bg-stone lg:min-h-[420px]">
            <Image
              src={active.image.url}
              alt={active.image.alt}
              width={active.image.width}
              height={active.image.height}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="media-zoom size-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/75 to-transparent p-4">
              <span className="spec text-white/80">{active.name}</span>
              <span className="font-mono text-[10.5px] text-white/60">
                {active.recommendedPlatformSlugs.length} platforms
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
