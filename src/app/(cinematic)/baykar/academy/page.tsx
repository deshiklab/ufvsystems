import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader, FactStrip } from "@/components/baykar/ui/PageHeader";
import { cinematicBackdrops } from "@/data/media";
import { ClosingPlate } from "@/components/baykar/sections/ClosingBands";
import { getCourses, getMroTiers } from "@/lib/cmsClient";

export const metadata = {
  title: "Academy & MRO",
  description:
    "Remote pilot certification, technician training, turnkey labs and three AMC tiers with published uptime targets.",
};

export default async function CinematicAcademyPage() {
  const [courses, tiers] = await Promise.all([getCourses(), getMroTiers()]);

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.academy.url,
          alt: "",
        }}
        priority
        eyebrow="Academy & lifecycle support"
        title="An aircraft is only useful if the crew is certified and the fleet stays serviceable."
        description="Training runs on the same benches and procedures as production. The MRO workshop keeps those aircraft flying, with three AMC tiers that put a number against availability."
        crumbs={[{ label: "Academy & MRO" }]}
        aside={
          <FactStrip
            items={[
              { label: "Certified graduates", value: "480+" },
              { label: "Course tracks", value: `${courses.length} programmes` },
              { label: "AMC tiers", value: `${tiers.length} levels` },
              { label: "Labs installed", value: "17 sites" },
            ]}
          />
        }
      />

      {/* Course tracks */}
      <section className="bg-paper">
        <div className="shell py-14 lg:py-20">
          <div className="flex items-end justify-between border-b border-border pb-4">
            <div>
              <p className="micro text-[10px]">Training academy</p>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,1.25rem+1.3vw,2.1rem)] leading-[1.1] font-medium tracking-[-0.03em] text-ink">
                Six programmes, from first certificate to overhaul engineering
              </h2>
            </div>
            <Link
              href="/baykar/contact?intent=training_lab"
              className="link-rule hidden font-display text-[10px] tracking-[0.18em] text-muted uppercase hover:text-ink sm:inline-flex"
            >
              Apply
              <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-2">
            {courses.map((course) => (
              <article
                key={course.id}
                className="grid gap-5 border-b border-border py-7 lg:grid-cols-12 lg:gap-8"
              >
                <div className="lg:col-span-2">
                  <p className="font-display text-[12px] tracking-[0.14em] text-ink uppercase">
                    {course.code}
                  </p>
                  <p className="micro mt-1.5 text-[9px]">{course.level}</p>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="font-display text-[17px] leading-[1.2] font-medium tracking-[-0.015em] text-ink">
                    {course.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[13px] leading-[1.6] text-muted">
                    {course.description}
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-4 lg:col-span-3">
                  <div>
                    <dt className="micro text-[9px]">Duration</dt>
                    <dd className="mt-1.5 font-display text-[12.5px] text-ink">{course.duration}</dd>
                  </div>
                  <div>
                    <dt className="micro text-[9px]">Fee</dt>
                    <dd className="mt-1.5 font-display text-[12.5px] text-ink">{course.fee}</dd>
                  </div>
                </dl>

                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={`/baykar/contact?intent=training_lab&course=${course.code}`}
                    className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-ink"
                  >
                    Apply
                    <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AMC tiers */}
      <section className="border-t border-border bg-surface py-14 lg:py-20">
        <div className="shell">
          <p className="micro text-[10px]">Maintenance, repair & overhaul</p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.5rem,1.25rem+1.5vw,2.3rem)] leading-[1.08] font-medium tracking-[-0.035em] text-ink">
            Three AMC tiers, each with a number attached to availability.
          </h2>

          <div className="mt-10 grid gap-px bg-border lg:grid-cols-3">
            {tiers.map((tier) => (
              <div key={tier.id} className="flex flex-col bg-surface pt-7 pr-6">
                <div className="flex items-baseline justify-between">
                  <p className="font-display text-[12px] tracking-[0.16em] text-ink uppercase">
                    {tier.code}
                  </p>
                  <p className="micro text-[9px]">{tier.name}</p>
                </div>

                <p className="mt-5 font-display text-[clamp(1.5rem,1.2rem+1vw,1.9rem)] leading-none font-medium tracking-[-0.03em] text-ink">
                  {tier.responseTime}
                </p>
                <p className="mt-2 font-display text-[9px] tracking-[0.16em] text-muted uppercase">
                  Support response
                </p>

                <ul className="mt-6 space-y-2 border-t border-border pt-4">
                  {tier.inclusions.slice(0, 4).map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-[12.5px] leading-[1.55] text-muted">
                      <span className="mt-1.5 size-1 shrink-0 bg-border-strong" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <dl className="mt-auto pt-6">
                  <div className="flex items-baseline justify-between border-t border-border pt-3">
                    <dt className="micro text-[9px]">Uptime target</dt>
                    <dd className="font-display text-[13px] text-emerald">{tier.sla[0]?.value ?? "—"}</dd>
                  </div>
                  <p className="mt-4 font-display text-[13px] text-ink">{tier.price}</p>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingPlate
        image={{ url: cinematicBackdrops.configure.url, alt: "" }}
        title="Put a number on availability before the first aircraft arrives."
        description="Send the fleet size, the operating tempo and the criticality of an unserviceable airframe. We will propose the AMC tier and the spares holding that match."
        primary={{ label: "Open an MRO ticket", href: "/baykar/contact?intent=mro_support" }}
        secondary={{ label: "Course calendar", href: "/baykar/contact?intent=training_lab" }}
      />
    </>
  );
}
