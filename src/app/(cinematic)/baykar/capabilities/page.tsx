import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/baykar/ui/PageHeader";
import { cinematicBackdrops } from "@/data/media";
import { ClosingPlate } from "@/components/baykar/sections/ClosingBands";
import { getServicePillars } from "@/lib/cmsClient";

/**
 * The data layer writes CTAs for the editorial routes (`/products`, `/contact`,
 * `/academy-mro`). This version has its own equivalents, and pillar three's CTA
 * is an in-page anchor, so map them explicitly rather than prefixing blindly —
 * prefixing produced `/baykar/products`, which is a 404 in this edition.
 */
const CINEMATIC_CTA: Record<string, string> = {
  "/products": "/baykar/platforms",
  "/contact?intent=daas_rental": "/baykar/contact",
  "/services#pillar-03": "#pillar-03",
  "/academy-mro": "/baykar/academy",
};

export const metadata = {
  title: "Capabilities",
  description:
    "UAV research and manufacturing, Drone-as-a-Service operations, autonomy software and lifecycle support from a single supplier.",
};

export default async function CinematicCapabilitiesPage() {
  const pillars = await getServicePillars();

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.capabilities.url,
          alt: "",
        }}
        priority
        eyebrow="Capability file"
        title="Four divisions, one supplier, no gap between the aircraft and the service around it."
        description="Manufacturing, field operations, autonomy software and lifecycle support sit inside one company. A buyer can start with an airframe, an operations contract, a software integration or a training programme."
        crumbs={[{ label: "Capabilities" }]}
      />

      <section className="bg-paper">
        <div className="shell py-14 lg:py-24">
          {pillars.map((pillar, i) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="grid gap-8 border-t border-border py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
            >
              <div className="lg:col-span-3">
                <p className="font-display text-[clamp(2.2rem,1.6rem+1.6vw,3rem)] leading-none font-medium tracking-[-0.04em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="micro mt-4 text-[10px]">{pillar.division}</p>
              </div>

              <div className="lg:col-span-5">
                <h2 className="font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)] leading-[1.08] font-medium tracking-[-0.03em] text-ink">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-[14.5px] leading-[1.7] text-muted">{pillar.description}</p>

                <ul className="mt-7 border-t border-border">
                  {pillar.capabilities.map((capability) => (
                    <li key={capability.id} className="border-b border-border py-3">
                      <p className="text-[13px] text-ink">{capability.title}</p>
                      <p className="mt-1 font-display text-[9px] tracking-[0.14em] text-muted uppercase">
                        {capability.deliverables.slice(0, 3).join(" · ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
                  {pillar.stats.map((stat) => (
                    <div key={stat.label}>
                      <dd className="font-display text-[22px] leading-none font-medium tracking-[-0.025em] text-ink">
                        {stat.value}
                      </dd>
                      <dt className="mt-2 font-display text-[9px] tracking-[0.16em] text-muted uppercase">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 border-t border-border pt-4">
                  <p className="micro text-[9px]">Built for</p>
                  <p className="mt-2 text-[12.5px] leading-[1.6] text-muted">
                    {pillar.targetClients.join(" · ")}
                  </p>
                </div>

                <Link
                  href={CINEMATIC_CTA[pillar.cta.href] ?? "/baykar/capabilities"}
                  className="link-rule mt-6 inline-flex font-display text-[10px] tracking-[0.18em] text-muted uppercase hover:text-ink"
                >
                  {pillar.cta.label}
                  <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingPlate
        image={{ url: cinematicBackdrops.academy.url, alt: "" }}
        title="A requirement that spans two divisions still gets one programme lead."
        description="Tell us what the operation needs to achieve. We will tell you which mix of aircraft, service and software gets there, and who owns the delivery."
        primary={{ label: "Brief an engineer", href: "/baykar/contact?intent=hardware_rfq" }}
        secondary={{ label: "See platforms", href: "/baykar/platforms" }}
      />
    </>
  );
}
