import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, FileDown } from "lucide-react";
import { CtaLink } from "@/components/baykar/ui/Button";
import { assetHref } from "@/lib/utils";
import { getPlatform, getPlatformSlugs, getRelatedPlatforms } from "@/lib/cmsClient";

export async function generateStaticParams() {
  const slugs = await getPlatformSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const platform = await getPlatform(slug).catch(() => null);
  if (!platform) return { title: "Platform not found" };
  return {
    title: `${platform.name} — ${platform.category}`,
    description: platform.tagline,
  };
}

export default async function CinematicPlatformPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const platform = await getPlatform(slug).catch(() => null);
  if (!platform) notFound();

  const related = await getRelatedPlatforms(platform.slug, 3);
  const datasheet = platform.documents.find((d) => d.type === "datasheet") ?? platform.documents[0];

  return (
    <>
      {/* Full-bleed airframe opener */}
      <section className="relative isolate flex min-h-[70svh] flex-col justify-end overflow-hidden">
        <Image
          src={platform.image.url}
          alt={platform.image.alt}
          width={platform.image.width}
          height={platform.image.height}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 size-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgb(10 11 13 / 0.88) 0%, rgb(10 11 13 / 0.3) 42%, rgb(10 11 13 / 0.85) 82%, rgb(10 11 13 / 0.98) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="shell relative pt-40 pb-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 font-display text-[9.5px] tracking-[0.2em] uppercase">
              <li>
                <Link href="/baykar" className="text-white/55 hover:text-white">
                  Home
                </Link>
              </li>
              <li className="text-white/45">/</li>
              <li>
                <Link href="/baykar/platforms" className="text-white/55 hover:text-white">
                  Platforms
                </Link>
              </li>
              <li className="text-white/45">/</li>
              <li className="text-white">{platform.sku}</li>
            </ol>
          </nav>

          <p className="micro text-[10px] text-white/60">
            {platform.category}
            {platform.badge ? ` · ${platform.badge}` : ""}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,1.7rem+3.6vw,4.4rem)] leading-[0.98] font-medium tracking-[-0.045em] text-white">
            {platform.name}
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.65] text-white/75">
            {platform.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/baykar/contact?intent=hardware_rfq"
              className="inline-flex h-12 items-center gap-3 bg-white px-7 font-display text-[11px] font-medium tracking-[0.18em] text-[#0a0b0d] uppercase transition-colors hover:bg-[#d7dbe1]"
            >
              Request quote
              <span className="text-[15px] leading-none">→</span>
            </Link>
            {datasheet && (
              <a
                href={assetHref(datasheet.href)}
                download
                className="inline-flex h-12 items-center gap-2 border border-white/30 px-6 font-display text-[10.5px] tracking-[0.18em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
              >
                <FileDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
                Datasheet
              </a>
            )}
          </div>

          {/* Key specs across the baseline */}
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/20 pt-6 sm:grid-cols-4">
            {[
              { label: "Endurance", value: platform.keySpecs.maxFlightTime },
              { label: "Payload", value: platform.keySpecs.maxPayload },
              { label: "Control range", value: platform.keySpecs.controlRange },
              { label: "Weather rating", value: platform.keySpecs.weatherRating },
            ].map((spec) => (
              <div key={spec.label}>
                <dd className="font-display text-[clamp(1.2rem,1rem+0.8vw,1.6rem)] leading-none font-medium tracking-[-0.025em] text-white">
                  {spec.value}
                </dd>
                <dt className="mt-2 font-display text-[9px] tracking-[0.2em] text-white/55 uppercase">
                  {spec.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Overview + commercial */}
      <section className="border-b border-border bg-paper py-14 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="micro text-[10px]">Overview</p>
            <p className="mt-4 text-[15px] leading-[1.75] text-muted">{platform.overview}</p>

            <div className="mt-10 border-t border-border">
              {platform.features.slice(0, 3).map((feature, i) => (
                <div key={feature.title} className="grid gap-3 border-b border-border py-5 sm:grid-cols-12">
                  <p className="font-display text-[10px] tracking-[0.2em] text-muted uppercase sm:col-span-2">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="sm:col-span-10">
                    <h2 className="font-display text-[15px] font-medium text-ink">{feature.title}</h2>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-border bg-surface p-6">
              <p className="micro text-[10px]">Commercial</p>
              <p className="mt-3 font-display text-[22px] leading-none font-medium tracking-[-0.02em] text-ink">
                {platform.startingFrom}
              </p>
              <dl className="mt-6 space-y-4">
                <div className="border-t border-border pt-3">
                  <dt className="micro text-[9px]">Supply models</dt>
                  <dd className="mt-1.5 font-display text-[12.5px] tracking-[0.08em] text-ink uppercase">
                    {platform.procurementModels.join(" · ")}
                  </dd>
                </div>
                <div className="border-t border-border pt-3">
                  <dt className="micro text-[9px]">Applications</dt>
                  <dd className="mt-1.5 text-[12.5px] leading-[1.6] text-muted">
                    {platform.applications.slice(0, 4).join(" · ")}
                  </dd>
                </div>
                <div className="border-t border-border pt-3">
                  <dt className="micro text-[9px]">Regulatory</dt>
                  <dd className="mt-1.5 text-[12.5px] leading-[1.6] text-muted">
                    {platform.complianceNote}
                  </dd>
                </div>
              </dl>
              <Link
                href="/baykar/contact?intent=hardware_rfq"
                className="mt-6 flex h-11 items-center justify-center gap-2 bg-white font-display text-[10.5px] font-medium tracking-[0.16em] text-[#0a0b0d] uppercase transition-colors hover:bg-[#d7dbe1]"
              >
                Request quote
                <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
              </Link>
              {/* Most buyers arrive at a platform page and immediately ask for a
                  variant of it. The configurator answers that without a thread. */}
              <Link
                href="/baykar/configure"
                className="mt-3 flex h-11 items-center justify-center gap-2 border border-border-strong font-display text-[10.5px] font-medium tracking-[0.16em] text-ink uppercase transition-colors hover:border-white/40"
              >
                Configure a variant
                <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Specification charts */}
      <section className="bg-surface py-14 lg:py-20">
        <div className="shell">
          <p className="micro text-[10px]">Technical specification</p>
          <h2 className="mt-3 font-display text-[clamp(1.6rem,1.3rem+1.6vw,2.4rem)] leading-[1.05] font-medium tracking-[-0.035em] text-ink">
            Full specification chart
          </h2>
          <p className="mt-3 max-w-2xl text-[13.5px] leading-[1.65] text-muted">
            Figures are measured at sea level and 30 °C ambient unless noted.
          </p>

          <div className="mt-10 grid gap-px bg-border lg:grid-cols-2">
            {platform.specGroups.map((group) => (
              <div key={group.id} className="bg-surface p-6 lg:p-8">
                <div className="flex items-baseline justify-between border-b border-border pb-3">
                  <h3 className="font-display text-[12px] tracking-[0.16em] text-ink uppercase">
                    {group.title}
                  </h3>
                  <span className="font-display text-[9px] tracking-[0.16em] text-muted uppercase">
                    {group.rows.length} entries
                  </span>
                </div>
                <dl>
                  {group.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-6 border-b border-border py-2.5 last:border-b-0"
                    >
                      <dt className="text-[12.5px] text-muted">{row.label}</dt>
                      <dd className="text-right font-display text-[12.5px] font-medium text-ink">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payloads */}
      {platform.payloads.length > 0 && (
        <section className="border-t border-border bg-paper py-14 lg:py-20">
          <div className="shell">
            <p className="micro text-[10px]">Payload integration</p>
            <h2 className="mt-3 font-display text-[clamp(1.5rem,1.25rem+1.2vw,2rem)] leading-[1.1] font-medium tracking-[-0.03em] text-ink">
              Sensors and effectors qualified on this airframe
            </h2>
            <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
              {platform.payloads.map((payload) => (
                <div key={payload.id} className="bg-paper pt-5 pr-5">
                  <p className="font-display text-[11px] tracking-[0.16em] text-muted uppercase">
                    {payload.compatibility}
                  </p>
                  <h3 className="mt-2 font-display text-[15px] font-medium text-ink">
                    {payload.name}
                  </h3>
                  <p className="mt-1 font-display text-[9.5px] tracking-[0.14em] text-muted uppercase">
                    {payload.type}
                  </p>
                  <p className="mt-3 text-[12.5px] leading-[1.6] text-muted">
                    {payload.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-border bg-surface py-14 lg:py-20">
          <div className="shell">
            <div className="flex items-end justify-between border-b border-border pb-4">
              <p className="micro text-[10px]">Shortlisted alongside</p>
              <CtaLink href="/baykar/platforms" tone="muted">
                Full catalog
              </CtaLink>
            </div>
            <div className="mt-6 grid gap-px bg-border sm:grid-cols-3">
              {related.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  href={`/baykar/platforms/${item.slug}`}
                  className="group bg-surface pt-6 pr-6"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-stone">
                    <Image
                      src={item.image.url}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      sizes="(min-width: 640px) 30vw, 100vw"
                      className="drift size-full object-cover"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-[15px] font-medium text-ink transition-colors group-hover:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-display text-[9.5px] tracking-[0.16em] text-muted uppercase">
                    {item.category}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
