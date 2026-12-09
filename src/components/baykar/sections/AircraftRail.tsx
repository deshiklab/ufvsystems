"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DronePlatform } from "@/types/cms";

/**
 * Aircraft rail.
 *
 * The reference site's defining device: a horizontal strip of product names,
 * one aircraft at a time filling the frame with its headline metrics printed
 * directly over the photograph. Clicking a name swaps the frame.
 */
export function AircraftRail({ platforms }: { platforms: DronePlatform[] }) {
  const [active, setActive] = useState(0);
  const platform = platforms[active];

  if (!platform) return null;

  return (
    <section className="border-t border-border bg-paper">
      {/* Name rail */}
      <div className="shell">
        <div className="rail -mx-5 flex gap-8 overflow-x-auto px-5 lg:mx-0 lg:gap-10 lg:px-0">
          {platforms.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={cn(
                "relative shrink-0 py-6 font-display text-[13px] font-medium tracking-[0.14em] uppercase transition-colors duration-300",
                i === active ? "text-ink" : "text-muted hover:text-ink/80",
              )}
            >
              {item.name.replace("UFV-", "")}
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-full origin-left bg-ink transition-transform duration-500",
                  i === active ? "scale-x-100" : "scale-x-0",
                )}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Frame */}
      <div className="relative mt-2 min-h-[620px] overflow-hidden bg-stone lg:min-h-[680px]">
        <Image
          key={platform.id}
          src={platform.image.url}
          alt={platform.image.alt}
          width={platform.image.width}
          height={platform.image.height}
          sizes="100vw"
          className="absolute inset-0 size-full object-cover brightness-[0.68] saturate-[0.85]"
        />
        {/* The studio apron shots are lit for a pale catalogue page. This rail is
            the one place they sit edge to edge on the dark canvas, so they are
            graded down here rather than in the shared asset. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgb(10 11 13 / 0.94) 0%, rgb(10 11 13 / 0.78) 34%, rgb(10 11 13 / 0.34) 62%, rgb(10 11 13 / 0.66) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/3"
          style={{
            background: "linear-gradient(to top, rgb(10 11 13 / 0.85) 0%, rgb(10 11 13 / 0) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="shell relative flex min-h-[620px] flex-col justify-between py-10 lg:min-h-[680px] lg:py-12">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="micro text-[10px] text-white/60">{platform.category}</p>
              <p className="mt-2 font-display text-[11px] tracking-[0.24em] text-white/60 uppercase">
                {platform.sku}
              </p>
            </div>
            <Link
              href={`/baykar/platforms/${platform.slug}`}
              className="group inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 font-display text-[10px] tracking-[0.2em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
            >
              Platform file
              <ArrowUpRight
                className="size-3 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
                strokeWidth={2}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2.2rem,1.6rem+3.6vw,4.2rem)] leading-[0.98] font-medium tracking-[-0.045em] text-white">
              {platform.name}
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-[1.65] text-white/75">
              {platform.tagline}
            </p>

            {/* Metrics printed straight over the photograph */}
            <dl className="mt-9 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/20 pt-6">
              {platform.cardMetrics.map((metric) => (
                <div key={metric.label}>
                  <dd className="font-display text-[clamp(1.4rem,1rem+1.2vw,2rem)] leading-none font-medium tracking-[-0.03em] text-white">
                    {metric.value}
                  </dd>
                  <dt className="mt-2 font-display text-[9px] tracking-[0.22em] text-white/55 uppercase">
                    {metric.label}
                  </dt>
                </div>
              ))}
              <div>
                <dd className="font-display text-[clamp(1.4rem,1rem+1.2vw,2rem)] leading-none font-medium tracking-[-0.03em] text-white">
                  {platform.startingFrom}
                </dd>
                <dt className="mt-2 font-display text-[9px] tracking-[0.22em] text-white/55 uppercase">
                  Starting from
                </dt>
              </div>
            </dl>
          </div>

          {/* Pager */}
          <div className="flex items-center justify-between border-t border-white/15 pt-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActive((i) => (i - 1 + platforms.length) % platforms.length)}
                aria-label="Previous platform"
                className="grid size-9 place-items-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setActive((i) => (i + 1) % platforms.length)}
                aria-label="Next platform"
                className="grid size-9 place-items-center border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                →
              </button>
            </div>
            <p className="font-display text-[10px] tracking-[0.24em] text-white/60 uppercase">
              {String(active + 1).padStart(2, "0")} / {String(platforms.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
