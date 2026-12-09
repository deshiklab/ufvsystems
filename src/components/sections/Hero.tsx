import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { getHero, getHeroMediaStrip } from "@/lib/cmsClient";

/**
 * Editorial split hero. Warm paper canvas, oversized display type, and a
 * single high-resolution frame carrying a restrained technical caption —
 * no HUD overlays, no glow.
 */
export async function Hero() {
  const hero = await getHero();
  const strip = await getHeroMediaStrip();

  return (
    <section className="relative overflow-hidden border-b border-border bg-paper">
      {/* Faint engineering dot field, top-right only, so the canvas stays warm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[460px] w-[420px] opacity-[0.55] lg:block [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]"
        style={{
          backgroundImage: "radial-gradient(rgba(15,23,42,0.10) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="shell relative grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16 xl:py-20">
        {/* Copy column */}
        <div className="lg:col-span-6 xl:col-span-5">
          <p className="eyebrow-accent flex items-center gap-2.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt" />
            {hero.eyebrow}
          </p>

          <h1 className="mt-5 text-display-xl font-display font-extrabold tracking-[-0.032em] text-ink">
            {hero.headline}{" "}
            <span className="relative whitespace-pre-wrap text-cobalt">{hero.headlineAccent}</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15.5px] leading-[1.65] text-muted sm:text-base">
            {hero.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <ButtonLink
              href={hero.primaryCta.href}
              variant="secondary"
              size="lg"
              icon={<ArrowRight className="size-4" strokeWidth={2.2} aria-hidden="true" />}
            >
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="ghost" size="lg" className="bg-surface">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          {/* Trust row */}
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              { value: "CBU·SKD·CKD", label: "Export supply models" },
              { value: "04", label: "Integrated divisions" },
              { value: "CAAB", label: "Aligned operations" },
            ].map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-mono text-[13px] font-medium tracking-tight text-ink">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-[11.5px] leading-tight text-muted">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Media column */}
        <div className="lg:col-span-6 lg:col-start-7 xl:col-span-7">
          <figure className="group relative">
            <div className="relative aspect-[7/5] overflow-hidden rounded-xl border border-border bg-stone">
              <Image
                src={hero.media.url}
                alt={hero.media.alt}
                width={hero.media.width}
                height={hero.media.height}
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="media-zoom size-full object-cover"
              />
              {/* Caption band: solid ink scrim keeps white text legible over any photo */}
              <div className="absolute inset-x-0 bottom-0 bg-ink/92 px-4 py-3.5 backdrop-blur-[2px] sm:px-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <figcaption className="min-w-0">
                    <span className="spec block text-white/75">In field · survey mission</span>
                    <p className="mt-0.5 font-display text-[15px] font-semibold text-white">
                      UFV-V15 long-endurance mapping aircraft
                    </p>
                  </figcaption>
                  <button
                    type="button"
                    className="hidden items-center gap-2 rounded-md border border-white/30 bg-white/10 px-3 py-1.5 text-[11.5px] font-medium text-white transition-colors hover:bg-white/20 sm:flex"
                    aria-label="Play the 90-second capability film"
                  >
                    <Play className="size-3 fill-current" aria-hidden="true" />
                    90 sec film
                  </button>
                </div>
              </div>
            </div>

            {/* Telemetry strip: reads like a flight log, not a sci-fi HUD */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 rounded-md border border-border bg-surface px-3.5 py-2.5">
              {hero.telemetry.map((item, i) => (
                <span key={item.label} className="flex items-center gap-1.5">
                  {i > 0 && (
                    <span aria-hidden="true" className="mr-3.5 h-2.5 w-px bg-border" />
                  )}
                  <span className="spec text-muted/90">{item.label}</span>
                  <span className="font-mono text-[11px] font-medium text-ink">{item.value}</span>
                </span>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
              <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
                {strip.map((s) => (
                  <span key={s.id}>
                    {s.label} <span className="font-mono text-muted">{s.value}</span>
                  </span>
                ))}
              </span>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 font-medium text-cobalt hover:underline"
              >
                All platforms
                <ArrowUpRight className="size-3" strokeWidth={2.4} aria-hidden="true" />
              </Link>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
