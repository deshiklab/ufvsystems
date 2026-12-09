import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PlatformCard } from "@/components/ui/PlatformCard";
import { Reveal } from "@/components/ui/Reveal";
import { getFeaturedPlatforms } from "@/lib/cmsClient";

/**
 * Featured platform band: one editorial lead card plus three catalog cards.
 * Shows the hardware line without pretending to be a full catalog page.
 */
export async function PlatformShowcase() {
  const platforms = await getFeaturedPlatforms();
  const [lead, ...rest] = platforms;

  if (!lead) return null;

  return (
    <section id="platforms" className="border-b border-border bg-paper py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          eyebrow="Aircraft & subsystems"
          title="Airframes engineered for export, assembly and field endurance"
          description="Every platform ships as a flight-tested complete unit, a semi-knocked-down kit for first-stage local assembly, or a component-level kit for partners building sovereign capability."
          aside={
            <Link
              href="/products"
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-stone"
            >
              Full catalog
              <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-9 grid gap-5 lg:grid-cols-12">
          {/* Lead platform — large editorial frame */}
          <Reveal as="article" className="group lg:col-span-5">
            <Link
              href={`/products/${lead.slug}`}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-shadow duration-300 hover:shadow-[0_24px_48px_-32px_rgba(15,23,42,0.28)]"
            >
              <div className="relative aspect-[5/4] max-h-[340px] overflow-hidden bg-stone">
                <Image
                  src={lead.image.url}
                  alt={lead.image.alt}
                  width={lead.image.width}
                  height={lead.image.height}
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="media-zoom size-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-4 pt-12">
                  <span className="spec text-white/65">{lead.category}</span>
                  <p className="mt-0.5 font-display text-lg font-bold text-white">{lead.name}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[13px] leading-relaxed text-muted">{lead.tagline}</p>
                <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border">
                  {[
                    { label: "Endurance", value: lead.keySpecs.maxFlightTime },
                    { label: "Payload", value: lead.keySpecs.maxPayload },
                    { label: "Control range", value: lead.keySpecs.controlRange },
                    { label: "Environment", value: lead.keySpecs.weatherRating },
                  ].map((spec) => (
                    <div key={spec.label}>
                      <dt className="spec text-muted/90">{spec.label}</dt>
                      <dd className="mt-1 font-mono text-[12px] leading-snug text-ink">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <span className="mt-auto flex items-center gap-1.5 pt-4 text-[12.5px] font-semibold text-cobalt">
                  Platform specification
                  <ArrowUpRight className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Secondary cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:content-start">
            {rest.map((platform, i) => (
              <Reveal key={platform.id} delay={i * 60}>
                <PlatformCard platform={platform} className="h-full" />
              </Reveal>
            ))}
            <Reveal delay={180} className="sm:col-span-2">
              <div className="flex flex-col justify-between gap-4 rounded-lg border border-dashed border-border-strong bg-stone/40 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    Custom airframe or payload requirement?
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    Our engineering team designs to an operational requirement — weight, endurance,
                    sensor, or the physical constraints of your site.
                  </p>
                </div>
                <Link
                  href="/contact?intent=hardware_rfq"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-ink px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-cobalt"
                >
                  Brief an engineer
                  <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
