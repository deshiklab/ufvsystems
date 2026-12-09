import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { KeySpecStrip, SpecTable } from "@/components/ui/SpecTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PlatformCard } from "@/components/ui/PlatformCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductQuoteActions } from "@/components/sections/ProductQuoteActions";
import { CtaSection } from "@/components/sections/CtaSection";
import { assetHref } from "@/lib/utils";
import {
  getInquiryDefinitions,
  getPlatform,
  getPlatformSlugs,
  getProcurementModels,
  getRelatedPlatforms,
} from "@/lib/cmsClient";
import { ContentNotFoundError } from "@/lib/cmsClient";

export const revalidate = 3600;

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
  try {
    const platform = await getPlatform(slug);
    return {
      title: `${platform.name} — ${platform.category}`,
      description: platform.description,
      alternates: { canonical: `/products/${platform.slug}` },
      openGraph: {
        title: `${platform.name} | UFV Systems`,
        description: platform.tagline,
        images: [{ url: platform.image.url, width: platform.image.width, height: platform.image.height }],
        url: `/products/${platform.slug}`,
      },
    };
  } catch {
    return { title: "Platform not found" };
  }
}

export default async function PlatformDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let platform;
  try {
    platform = await getPlatform(slug);
  } catch (error) {
    if (error instanceof ContentNotFoundError) notFound();
    throw error;
  }

  const [related, models, definitions] = await Promise.all([
    getRelatedPlatforms(slug),
    getProcurementModels(),
    getInquiryDefinitions(),
  ]);

  const applicableModels = models.filter((m) =>
    platform.procurementModels.some((code) => code === m.code),
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: platform.name,
    sku: platform.sku,
    description: platform.description,
    brand: { "@type": "Brand", name: "UFV Systems" },
    category: platform.category,
    image: platform.image.url,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      description: platform.startingFrom,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      {/* Breadcrumb + intro */}
      <section className="border-b border-border bg-paper">
        <div className="shell pt-6 pb-2">
          <nav aria-label="Breadcrumb">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              All platforms
            </Link>
          </nav>
        </div>

        <div className="shell grid gap-8 pb-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pb-14">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone="cobalt" size="sm" mono>
                {platform.category}
              </StatusBadge>
              {platform.badge && (
                <StatusBadge tone="amber" size="sm" mono>
                  {platform.badge}
                </StatusBadge>
              )}
              <span className="font-mono text-[10.5px] tracking-[0.06em] text-muted uppercase">
                SKU {platform.sku}
              </span>
            </div>

            <h1 className="mt-3 font-display text-display-lg font-extrabold tracking-[-0.03em] text-ink">
              {platform.name}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{platform.tagline}</p>

            <p className="mt-5 max-w-xl border-l-2 border-cobalt pl-4 text-[13.5px] leading-relaxed text-ink/85">
              {platform.overview}
            </p>

            <div className="mt-6">
              <ProductQuoteActions
                platformName={platform.name}
                documents={platform.documents}
                definitions={definitions}
              />
            </div>

            <p className="mt-4 font-mono text-[11.5px] text-muted">
              From {platform.startingFrom} · Lead time{" "}
              {models.find((m) => m.code === "CBU")?.leadTime ?? "8–14 weeks"}
            </p>

            <div className="mt-7 flex flex-wrap gap-1.5">
              {platform.procurementModels.map((code) => (
                <span
                  key={code}
                  className="rounded border border-border bg-surface px-2 py-1 font-mono text-[10.5px] font-medium tracking-[0.05em] text-muted uppercase"
                >
                  {code}
                </span>
              ))}
            </div>
          </div>

          {/* Image + gallery */}
          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-lg border border-border bg-stone">
              <Image
                src={platform.image.url}
                alt={platform.image.alt}
                width={platform.image.width}
                height={platform.image.height}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="absolute bottom-3 left-3 rounded bg-ink/80 px-2 py-1 font-mono text-[10px] tracking-[0.06em] text-white/85 uppercase backdrop-blur-sm">
                {platform.name} · {platform.sku}
              </figcaption>
            </figure>

            {platform.gallery.length > 1 && (
              <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                {platform.gallery.slice(0, 3).map((image, i) => (
                  <div
                    key={`${image.url}-${i}`}
                    className="relative overflow-hidden rounded border border-border bg-stone"
                  >
                    <Image
                      src={image.url}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="25vw"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Key specs */}
      <section className="border-b border-border bg-surface">
        <div className="shell py-6">
          <KeySpecStrip
            specs={[
              { label: "Max flight time", value: platform.keySpecs.maxFlightTime },
              { label: "Payload", value: platform.keySpecs.maxPayload },
              { label: "Control range", value: platform.keySpecs.controlRange },
              { label: "Environment", value: platform.keySpecs.weatherRating },
            ]}
          />
        </div>
      </section>

      {/* Spec chart + side rail */}
      <section className="border-b border-border bg-paper py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow="Technical specification"
              title="Full specification chart"
              description="Figures are measured at sea level and 30 °C ambient unless noted. Values marked with a note are qualification-test results, not datasheet targets."
            />
            <div className="mt-7 rounded-lg border border-border bg-surface p-5 sm:p-6">
              <SpecTable groups={platform.specGroups} />
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              {/* Applications */}
              <div className="rounded-lg border border-border bg-surface p-4">
                <p className="spec mb-2.5 text-muted/90">Primary applications</p>
                <ul className="space-y-1.5">
                  {platform.applications.map((application) => (
                    <li key={application} className="flex items-start gap-1.5">
                      <Check
                        className="mt-0.5 size-3 shrink-0 text-emerald"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span className="text-[12px] leading-snug text-muted">{application}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Procurement */}
              <div className="rounded-lg border border-border bg-surface p-4">
                <p className="spec mb-2.5 text-muted/90">Supply models available</p>
                <ul className="space-y-2">
                  {applicableModels.map((model) => (
                    <li key={model.id} className="border-b border-border pb-2 last:border-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-[12px] font-medium text-ink">{model.code}</span>
                        <span className="font-mono text-[10px] text-muted">{model.leadTime}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted">{model.bestFor}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Documents */}
              {platform.documents.length > 0 && (
                <div className="rounded-lg border border-border bg-surface p-4">
                  <p className="spec mb-2.5 text-muted/90">Documents</p>
                  <ul className="space-y-1.5">
                    {platform.documents.map((doc) => (
                      <li key={doc.id}>
                        <a
                          href={assetHref(doc.href)}
                          className="group flex items-start gap-2 py-1"
                          download
                        >
                          <FileText
                            className="mt-0.5 size-3.5 shrink-0 text-muted/45 group-hover:text-cobalt"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>
                            <span className="block text-[11.5px] leading-tight font-medium text-ink group-hover:text-cobalt">
                              {doc.title}
                            </span>
                            <span className="mt-0.5 block font-mono text-[10px] text-muted">
                              {doc.meta}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Compliance note */}
              <div className="rounded-lg border border-emerald/25 bg-emerald-wash/60 p-4">
                <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink">
                  <ShieldCheck className="size-3.5 text-emerald" strokeWidth={2.4} aria-hidden="true" />
                  Regulatory note
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{platform.complianceNote}</p>
              </div>

              {/* Controlled item warning */}
              {platform.badge === "Controlled supply" && (
                <div className="rounded-lg border border-amber/25 bg-amber-wash p-4">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink">
                    <AlertTriangle className="size-3.5 text-amber" strokeWidth={2.4} aria-hidden="true" />
                    Controlled supply
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                    Available only to authorised government and institutional buyers under Ministry
                    of Defence end-user certification.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-border bg-surface py-12 lg:py-16">
        <div className="shell">
          <SectionHeader
            eyebrow="Design intent"
            title="Three engineering decisions that shape how it flies"
            description="Every airframe is a set of trade-offs. These are the ones that matter most in operation."
          />
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
            {platform.features.map((feature, i) => (
              <article key={feature.title} className="bg-paper p-5">
                <span className="font-mono text-[10.5px] font-medium text-cobalt">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-[14px] leading-snug font-bold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Payloads */}
      {platform.payloads.length > 0 && (
        <section className="border-b border-border bg-paper py-12 lg:py-16">
          <div className="shell">
            <SectionHeader
              eyebrow="Payload integration"
              title="Sensors and effectors qualified on this airframe"
              description="Each payload is integrated, powered and calibrated by us rather than supplied as a bolt-on — which is what keeps the warranty valid."
            />
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {platform.payloads.map((payload) => (
                <article key={payload.id} className="rounded-lg border border-border bg-surface p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13px] leading-snug font-semibold text-ink">{payload.name}</h3>
                    <span className="shrink-0 rounded border border-border bg-paper px-1.5 py-0.5 font-mono text-[9.5px] text-muted">
                      {payload.compatibility}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted">{payload.type}</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">{payload.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-surface py-12 lg:py-16">
          <div className="shell">
            <SectionHeader
              eyebrow="Also consider"
              title="Platforms that often shortlist alongside this one"
              aside={
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 border-b border-ink/25 pb-1 text-[12.5px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  Full catalog
                  <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                </Link>
              }
            />
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PlatformCard key={item.id} platform={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        eyebrow="Platform inquiry"
        title={`Ask about the ${platform.name} — pricing, kits and lead times.`}
        description="Tell us the operating environment, the quantity and the supply model you are considering. We will respond with pricing, kit content and the export documentation set."
        primary={{ label: "Request platform pricing", href: "/contact?intent=hardware_rfq" }}
        secondary={{ label: "Book a demo flight", href: "/contact?intent=daas_rental" }}
      />
    </>
  );
}
