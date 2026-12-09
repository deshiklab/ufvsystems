import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import { getPlatform, getPlatformSlugs, getRelatedPlatforms } from "@/lib/cmsClient";
import { assetHref } from "@/lib/utils";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader, TraceSectionHead } from "@/components/trace/ui/TracePageHeader";
import {
  AirframeDrawing,
  MassDistribution,
  RadiusPlan,
  SpecSchedule,
} from "@/components/trace/viz/Schematics";

type PageParams = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getPlatformSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { slug } = await params;
  try {
    const platform = await getPlatform(slug);
    return { title: `${platform.name} — ${platform.sku}`, description: platform.description };
  } catch {
    return { title: "Platform not found" };
  }
}

/** First number in a formatted spec string, e.g. "46 min (steady)" → 46. */
function numeric(value: string): number | null {
  const match = value.match(/([\d.]+)/);
  if (!match) return null;
  const n = Number(match[1]);
  return Number.isFinite(n) ? n : null;
}

export default async function TracePlatformPage({ params }: PageParams) {
  const { slug } = await params;

  let platform;
  try {
    platform = await getPlatform(slug);
  } catch {
    notFound();
  }

  const related = await getRelatedPlatforms(slug, 3);
  const rangeKm = numeric(platform.keySpecs.controlRange) ?? 10;
  const endurance = numeric(platform.keySpecs.maxFlightTime) ?? 0;
  const payloadKg = numeric(platform.keySpecs.maxPayload) ?? 3;

  return (
    <>
      <TracePageHeader
        sheet="T-01"
        eyebrow={platform.category}
        breadcrumb={[
          { label: "Trace", href: "/trace" },
          { label: "Platforms", href: "/trace/platforms" },
          { label: platform.name },
        ]}
        title={
          <>
            {platform.name}
            <span className="mt-1.5 block font-mono text-[12px] font-normal tracking-[0.18em] text-cobalt-ink">
              {platform.sku}
            </span>
          </>
        }
        lead={platform.overview}
        facts={[
          { label: "Flight time", value: platform.keySpecs.maxFlightTime },
          { label: "Payload", value: platform.keySpecs.maxPayload },
          { label: "Range", value: platform.keySpecs.controlRange },
          { label: "Weather", value: platform.keySpecs.weatherRating },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/trace/contact"
            className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
          >
            Request this sheet
            <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
          {platform.documents[0] && (
            <a
              href={assetHref(platform.documents[0].href)}
              className="inline-flex h-10 items-center gap-2 border border-border-strong bg-surface px-4 font-mono text-[9.5px] tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
            >
              <FileDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
              {platform.documents[0].title}
              <span className="text-muted normal-case">· {platform.documents[0].meta}</span>
            </a>
          )}
        </div>
      </TracePageHeader>

      {/* Drawing band */}
      <section className="border-b border-border bg-surface py-10 lg:py-12">
        <div className="shell grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="h-full border border-border bg-paper p-3">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                  General arrangement
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-cobalt-ink uppercase">
                  Plan · 1:20
                </span>
              </div>
              <div className="mx-auto mt-2 w-full max-w-[400px]">
                <AirframeDrawing
                  rotors={platform.name.includes("H30") ? 8 : 4}
                  label={`${platform.name} general arrangement drawing`}
                />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <div className="grid flex-1 gap-4 sm:grid-cols-2">
              <Reveal delay={70}>
                <div className="flex h-full flex-col border border-border bg-paper p-3">
                  <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                    Link radius
                  </p>
                  <div className="mx-auto mt-2 size-[132px]">
                    <RadiusPlan radiusKm={rangeKm} />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={110}>
                <div className="flex h-full flex-col border border-border bg-paper p-3">
                  <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                    Endurance
                  </p>
                  <p className="mt-2 font-display text-[30px] leading-none font-semibold tracking-[-0.02em] text-ink">
                    {endurance}
                    <span className="ml-1 font-mono text-[11px] font-normal tracking-[0.1em] text-muted uppercase">
                      min
                    </span>
                  </p>
                  <p className="mt-2 text-[10.5px] leading-[1.5] text-muted">
                    {platform.keySpecs.maxFlightTime} at the stated payload, sea level, 30 °C.
                  </p>
                  <div className="mt-auto border-t border-border pt-2.5">
                    <p className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                      Payload
                    </p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-ink">
                      {platform.keySpecs.maxPayload}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={150}>
              <div className="border border-border bg-paper p-3.5">
                <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                  Mass distribution
                </p>
                <MassDistribution
                  className="mt-2.5"
                  totalKg={payloadKg * 2.6}
                  segments={[
                    { label: "Airframe", value: payloadKg * 0.9, tone: "ink" },
                    { label: "Power", value: payloadKg * 0.7, tone: "copper" },
                    { label: "Payload", value: payloadKg, tone: "rule" },
                    { label: "Reserve", value: payloadKg * 0.25, tone: "ink" },
                  ]}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Specification schedules */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Specification"
            title="The full schedule."
            lead={platform.description}
          />
          <div className="mt-7 grid gap-3 lg:grid-cols-2">
            {platform.specGroups.map((group, i) => (
              <Reveal key={group.id} delay={i * 45}>
                <SpecSchedule title={group.title} rows={group.rows} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Payloads, applications, compliance */}
      <section className="border-b border-border bg-surface py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TraceSectionHead eyebrow="Integration" title="Payload schedule" />
            <div className="mt-5 border border-border bg-paper">
              <div className="grid grid-cols-[1.1fr_0.9fr_2fr] gap-3 border-b border-border px-3.5 py-2 font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                <span>Payload</span>
                <span>Fit</span>
                <span>Notes</span>
              </div>
              <div className="divide-y divide-border/70">
                {platform.payloads.map((payload) => (
                  <div
                    key={payload.id}
                    className="grid grid-cols-[1.1fr_0.9fr_2fr] items-start gap-3 px-3.5 py-2"
                  >
                    <span className="font-display text-[11px] font-medium tracking-[0.01em] text-ink">
                      {payload.name}
                    </span>
                    <span className="font-mono text-[8px] leading-[1.4] text-cobalt-ink uppercase">
                      {payload.compatibility}
                    </span>
                    <span className="text-[10.5px] leading-[1.5] text-muted">
                      {payload.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-2">
              {platform.features.map((feature) => (
                <div key={feature.title} className="bg-paper px-3.5 py-2.5">
                  <p className="font-display text-[10.5px] font-medium tracking-[0.01em] text-ink">
                    {feature.title}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-[1.5] text-muted">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <TraceSectionHead eyebrow="Deployment" title="Applications" />
            <ul className="mt-5 grid gap-1.5">
              {platform.applications.map((app) => (
                <li key={app} className="flex items-start gap-2">
                  <span className="mt-[7px] size-1 shrink-0 bg-cobalt" aria-hidden="true" />
                  <span className="text-[11px] leading-[1.55] text-muted">{app}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border border-amber/30 bg-amber-wash px-4 py-3">
              <p className="font-mono text-[7.5px] tracking-[0.16em] text-amber uppercase">
                Clearance note
              </p>
              <p className="mt-1.5 text-[10.5px] leading-[1.6] text-muted">
                {platform.complianceNote}
              </p>
            </div>

            <div className="mt-4 border border-border bg-paper px-4 py-3">
              <p className="font-mono text-[7.5px] tracking-[0.16em] text-muted uppercase">
                Procurement
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {platform.procurementModels.map((model) => (
                  <span
                    key={model}
                    className="border border-border-strong px-2 py-0.5 font-mono text-[8px] tracking-[0.1em] text-ink uppercase"
                  >
                    {model}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 border-t border-border pt-2 font-mono text-[10px] text-ink">
                {platform.startingFrom}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-10 lg:py-14">
        <div className="shell">
          <Reveal>
            <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
              <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                Related sheets
              </p>
              <Link
                href="/trace/platforms"
                className="inline-flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.13em] text-muted uppercase transition-colors hover:text-ink"
              >
                Full register
                <ArrowRight className="size-3" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-3">
            {related.map((item) => (
              <Reveal key={item.slug}>
                <Link
                  href={`/trace/platforms/${item.slug}`}
                  className="group flex h-full flex-col bg-surface px-4 py-3 transition-colors hover:bg-stone/50"
                >
                  <span className="font-mono text-[7.5px] tracking-[0.13em] text-muted uppercase">
                    {item.sku}
                  </span>
                  <span className="mt-1 font-display text-[12.5px] font-medium tracking-[0.01em] text-ink">
                    {item.name}
                  </span>
                  <span className="mt-1 text-[10.5px] leading-[1.5] text-muted">{item.tagline}</span>
                  <span className="mt-2 flex items-center gap-1 border-t border-border pt-2 font-mono text-[8.5px] text-cobalt-ink">
                    {item.startingFrom}
                    <ArrowUpRight className="size-2.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
