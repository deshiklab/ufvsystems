import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, FileDown, SlidersHorizontal } from "lucide-react";
import {
  getPlatform,
  getPlatformSlugs,
  getRelatedPlatforms,
} from "@/lib/cmsClient";
import { assetHref } from "@/lib/utils";
import { Reveal } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader } from "@/components/atlas/ui/AtlasPageHeader";
import {
  AirframePlan,
  MassEnvelope,
  RadialMeter,
  RangeRadar,
} from "@/components/atlas/viz/Diagrams";

type PageParams = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getPlatformSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  try {
    const platform = await getPlatform(slug);
    return {
      title: `${platform.name} — ${platform.sku}`,
      description: platform.description,
    };
  } catch {
    return { title: "Platform not found" };
  }
}

/** Pull a numeric spec value out of a formatted string, e.g. "22 min" → 22. */
function numeric(value: string): number | null {
  const match = value.match(/([\d.]+)/);
  if (!match) return null;
  const n = Number(match[1]);
  return Number.isFinite(n) ? n : null;
}

export default async function AtlasPlatformPage({ params }: PageParams) {
  const { slug } = await params;

  let platform;
  try {
    platform = await getPlatform(slug);
  } catch {
    notFound();
  }

  const related = await getRelatedPlatforms(slug, 3);
  const endurance = numeric(platform.keySpecs.maxFlightTime) ?? 0;
  const rangeKm = numeric(platform.keySpecs.controlRange) ?? 10;

  return (
    <>
      <AtlasPageHeader
        eyebrow={platform.category}
        breadcrumb={[
          { label: "Atlas", href: "/atlas" },
          { label: "Platforms", href: "/atlas/platforms" },
          { label: platform.name },
        ]}
        title={
          <>
            {platform.name}
            <span className="mt-1 block font-mono text-[13px] font-normal tracking-[0.2em] text-cobalt-ink">
              {platform.sku}
            </span>
          </>
        }
        lead={platform.overview}
        metrics={[
          { label: "Flight time", value: platform.keySpecs.maxFlightTime },
          { label: "Payload", value: platform.keySpecs.maxPayload },
          { label: "Control range", value: platform.keySpecs.controlRange },
          { label: "Weather", value: platform.keySpecs.weatherRating },
        ]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/atlas/customizer"
            className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[10.5px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
          >
            <SlidersHorizontal className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
            Configure this airframe
          </Link>
          {platform.documents[0] && (
            <a
              href={assetHref(platform.documents[0].href)}
              className="inline-flex h-11 items-center gap-2 border border-border-strong px-5 text-[10.5px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-cobalt/60"
            >
              <FileDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
              {platform.documents[0].title}
              <span className="text-muted normal-case"> · {platform.documents[0].meta}</span>
            </a>
          )}
        </div>
      </AtlasPageHeader>

      {/* ---------------- Diagram band ---------------- */}
      <section className="border-b border-border bg-surface/40 py-12 lg:py-16">
        <div className="shell grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="border border-border bg-paper p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                  Airframe plan
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-cobalt-ink uppercase">
                  {platform.category}
                </span>
              </div>
              <div className="mx-auto mt-4 aspect-square max-w-[320px]">
                <AirframePlan
                  rotors={platform.name.includes("H30") ? 8 : platform.name.includes("V15") ? 4 : 4}
                  label={`${platform.name} plan view`}
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal delay={70}>
                <div className="flex h-full flex-col border border-border bg-paper p-5">
                  <p className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Control radius
                  </p>
                  <div className="mx-auto mt-3 size-36">
                    <RangeRadar rangeKm={rangeKm} />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="flex h-full flex-col gap-4 border border-border bg-paper p-5">
                  <div>
                    <p className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                      Endurance
                    </p>
                    <div className="mt-2 flex items-center gap-4">
                      <RadialMeter value={endurance} label="minutes" />
                      <p className="text-[11px] leading-[1.55] text-muted">
                        {platform.keySpecs.maxFlightTime} at the payload stated below, sea level,
                        30 °C.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-border pt-3">
                    <MassEnvelope
                      massG={numeric(platform.keySpecs.maxPayload) ?? 6000}
                      mtowG={(numeric(platform.keySpecs.maxPayload) ?? 6000) * 2.4}
                      payloadG={numeric(platform.keySpecs.maxPayload) ?? 6000}
                    />
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={160}>
              <div className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-3">
                {platform.cardMetrics.map((metric) => (
                  <div key={metric.label} className="bg-paper p-4">
                    <p className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1 font-display text-[15px] font-semibold text-ink">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Spec groups ---------------- */}
      <section className="border-b border-border py-12 lg:py-16">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
              Specification
            </p>
            <h2 className="mt-2 font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
              Full published specification.
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-4 lg:grid-cols-2">
            {platform.specGroups.map((group, i) => (
              <Reveal key={group.id} delay={i * 55}>
                <div className="h-full border border-border bg-paper">
                  <h3 className="border-b border-border px-4 py-2.5 font-mono text-[8.5px] tracking-[0.18em] text-cobalt-ink uppercase">
                    {group.title}
                  </h3>
                  <dl className="divide-y divide-border/70">
                    {group.rows.map((row) => (
                      <div key={row.label} className="flex gap-3 px-4 py-2">
                        <dt className="w-[38%] shrink-0 text-[10.5px] leading-[1.45] text-muted">
                          {row.label}
                        </dt>
                        <dd className="flex-1">
                          <span className="font-mono text-[10.5px] leading-[1.45] text-ink">
                            {row.value}
                          </span>
                          {row.note && (
                            <span className="mt-0.5 block font-mono text-[8px] text-muted/80">
                              {row.note}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Payloads, applications, features ---------------- */}
      <section className="border-b border-border bg-surface/40 py-12 lg:py-16">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                Integration
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.4rem,1.2rem+1vw,2rem)] font-semibold tracking-[-0.03em] text-white">
                Payloads & applications.
              </h2>
              <p className="mt-3 text-[12px] leading-[1.7] text-muted">{platform.description}</p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {platform.applications.map((app) => (
                  <span
                    key={app}
                    className="border border-border px-2 py-1 font-mono text-[8px] tracking-[0.08em] text-muted uppercase"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-6 border border-amber/25 bg-amber-wash/30 p-4">
                <p className="font-mono text-[8px] tracking-[0.18em] text-amber uppercase">
                  Regulatory note
                </p>
                <p className="mt-1.5 text-[11px] leading-[1.6] text-muted">
                  {platform.complianceNote}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-px border border-border bg-border">
              {platform.payloads.map((payload, i) => (
                <Reveal key={payload.id} delay={i * 50}>
                  <div className="bg-paper p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-[12px] font-medium text-ink">{payload.name}</p>
                      <span className="font-mono text-[8px] tracking-[0.12em] text-cobalt-ink uppercase">
                        {payload.type} · {payload.compatibility}
                      </span>
                    </div>
                    <p className="mt-1 text-[10.5px] leading-[1.55] text-muted">
                      {payload.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-2">
              {platform.features.map((feature, i) => (
                <Reveal key={feature.title} delay={i * 45}>
                  <div className="h-full bg-paper p-3.5">
                    <p className="font-display text-[11px] font-medium text-ink">{feature.title}</p>
                    <p className="mt-1 text-[10px] leading-[1.5] text-muted">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Related ---------------- */}
      <section className="py-12 lg:py-16">
        <div className="shell">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                Related platforms
              </p>
              <Link
                href="/atlas/platforms"
                className="inline-flex items-center gap-1.5 border-b border-border pb-0.5 font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-cobalt-ink"
              >
                All platforms
                <ArrowUpRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 60}>
                <Link
                  href={`/atlas/platforms/${item.slug}`}
                  className="lift group block h-full border border-border bg-paper p-4"
                >
                  <p className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                    {item.category}
                  </p>
                  <p className="mt-1.5 font-display text-[13px] font-medium text-ink">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[10.5px] leading-[1.5] text-muted">{item.tagline}</p>
                  <p className="mt-2.5 flex items-center gap-1 font-mono text-[8.5px] text-cobalt-ink">
                    {item.startingFrom}
                    <ArrowUpRight className="size-2.5" strokeWidth={2.5} aria-hidden="true" />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
