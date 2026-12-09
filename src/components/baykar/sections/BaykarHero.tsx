import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { CtaLink } from "@/components/baykar/ui/Button";
import type { HeroContent, StatBandItem } from "@/types/cms";
import { cinematicBackdrops } from "@/data/media";

/**
 * Full-bleed cinematic hero.
 *
 * Structure borrowed from the reference: one photograph fills the viewport,
 * a small kicker sits above an oversized statement, and a single fact strip is
 * pinned to the bottom edge. There is no card, no shadow, no floating panel.
 */
export function BaykarHero({
  hero,
  stats,
}: {
  hero: HeroContent;
  stats: StatBandItem[];
}) {
  return (
    <section className="relative isolate min-h-[92svh] overflow-hidden bg-paper">
      {/* Blue-hour delta frame rather than the daylight editorial hero: this
          version's whole language is a dark frame with a lit subject, and the
          daytime photograph read as a different site. */}
      <Image
        src={cinematicBackdrops.hero.url}
        alt={hero.media.alt}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />
      {/* Two-stop scrim: readable type at the top, solid base for the fact strip */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgb(10 11 13 / 0.86) 0%, rgb(10 11 13 / 0.42) 38%, rgb(10 11 13 / 0.72) 74%, rgb(10 11 13 / 0.97) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="shell relative flex min-h-[92svh] flex-col justify-end pt-40 pb-10">
        <div className="max-w-4xl">
          <p className="micro mb-6 text-[10.5px] text-white/70">
            {hero.eyebrow}
          </p>

          <h1 className="font-display text-[clamp(2.4rem,1.6rem+4.6vw,5rem)] leading-[0.98] font-medium tracking-[-0.045em] text-white">
            {hero.headline}{" "}
            <span className="text-white/68">{hero.headlineAccent}</span>
          </h1>

          <p className="mt-7 max-w-xl text-[15px] leading-[1.7] text-white/75">
            {hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/baykar/platforms"
              className="group inline-flex h-12 items-center gap-3 bg-white px-7 font-display text-[11px] font-medium tracking-[0.18em] text-[#0a0b0d] uppercase transition-colors hover:bg-[#d7dbe1]"
            >
              Explore platforms
              <span className="text-[15px] leading-none">→</span>
            </Link>
            <CtaLink href="/baykar/contact" tone="ink" className="text-white/80 hover:text-white">
              Book an engineering call
            </CtaLink>
          </div>
        </div>

        {/* Baseline fact strip — the "1986 / 41 / 1,000+" treatment */}
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/20 pt-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-[clamp(1.7rem,1.2rem+1.8vw,2.5rem)] leading-none font-medium tracking-[-0.04em] text-white">
                {stat.value}
              </p>
              <p className="mt-2 font-display text-[9.5px] tracking-[0.24em] text-white/55 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-[9.5px] tracking-[0.26em] text-white/45 uppercase">
            {hero.telemetry[0]?.label} · {hero.telemetry[0]?.value}
          </p>
          <span className="inline-flex items-center gap-2 font-display text-[9.5px] tracking-[0.26em] text-white/55 uppercase">
            <span className="grid size-6 place-items-center rounded-full border border-white/35">
              <Play className="size-2.5 fill-current" strokeWidth={0} aria-hidden="true" />
            </span>
            90 sec film
          </span>
        </div>
      </div>
    </section>
  );
}
