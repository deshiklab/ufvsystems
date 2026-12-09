import { PageHeader, FactStrip } from "@/components/baykar/ui/PageHeader";
import { cinematicBackdrops } from "@/data/media";
import { RoadmapBand, ClosingPlate } from "@/components/baykar/sections/ClosingBands";
import { getGovernanceItems, getLeadershipProfiles, getRoadmapPhases, getSiteConfig } from "@/lib/cmsClient";

export const metadata = {
  title: "About",
  description:
    "An aircraft company built around a river delta: indigenous design, export manufacturing and the industrial roadmap to sovereign production.",
};

export default async function CinematicAboutPage() {
  const [config, phases, governance, leadership] = await Promise.all([
    getSiteConfig(),
    getRoadmapPhases(),
    getGovernanceItems(),
    getLeadershipProfiles(),
  ]);

  const story = [
    "Bangladesh buys most of its unmanned aircraft from abroad. That works until it does not: lead times stretch, spares are priced in dollars, firmware updates arrive without local support, and an unserviceable airframe becomes a grounded fleet with no one to call.",
    "UFV Systems was formed to close that gap from the inside. We design airframes for this delta — humidity, monsoon, dust, small and irregular plots — and we manufacture them here, so a spare part is a courier away rather than a customs declaration.",
    "The company operates across four divisions because the customer does not buy an aircraft in isolation. They buy a mission, a crew to fly it, software that makes the data useful and a workshop that keeps it airworthy. Supplying one without the others is what creates the gap we exist to remove.",
  ];

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.about.url,
          alt: "",
        }}
        priority
        eyebrow="The company"
        title="An aircraft company built around a river delta."
        description={config.positioningStatement}
        crumbs={[{ label: "About" }]}
        aside={
          <FactStrip
            items={[
              { label: "Founded", value: String(config.foundedYear) },
              { label: "Headquarters", value: "Gulshan-2, Dhaka" },
              { label: "Integration works", value: "Gazipur" },
              { label: "Flight test", value: "Bhola range" },
            ]}
          />
        }
      />

      {/* Story */}
      <section className="border-b border-border bg-paper py-14 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="micro text-[10px]">Why we exist</p>
          </div>
          <div className="lg:col-span-8">
            <div className="space-y-5 border-t border-border pt-6">
              {story.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-[clamp(1.1rem,1rem+0.5vw,1.35rem)] leading-[1.55] text-ink"
                      : "text-[14.5px] leading-[1.75] text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <RoadmapBand phases={phases} />

      {/* Governance */}
      <section className="border-t border-border bg-paper py-14 lg:py-20">
        <div className="shell">
          <p className="micro text-[10px]">Governance</p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.4rem,1.2rem+1.2vw,2rem)] leading-[1.1] font-medium tracking-[-0.03em] text-ink">
            Controls are named, owned and reviewed — not implied.
          </h2>

          <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {governance.map((item) => (
              <div key={item.id} className="bg-paper pt-6 pr-5">
                <p className="micro text-[9px]">{item.owner}</p>
                <h3 className="mt-2 font-display text-[14px] leading-[1.3] font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.6] text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="border-t border-border bg-surface py-14 lg:py-20">
        <div className="shell">
          <p className="micro text-[10px]">Leadership</p>
          <h2 className="mt-3 font-display text-[clamp(1.4rem,1.2rem+1.2vw,2rem)] leading-[1.1] font-medium tracking-[-0.03em] text-ink">
            The people signing the acceptance reports.
          </h2>

          <div className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((person) => (
              <div key={person.id} className="bg-surface pt-6 pr-5">
                <p className="font-display text-[15px] font-medium text-ink">{person.name}</p>
                <p className="mt-1 font-display text-[9px] tracking-[0.16em] text-cobalt-ink uppercase">
                  {person.role}
                </p>
                <p className="mt-3 text-[12px] leading-[1.6] text-muted">{person.focus}</p>
                <p className="mt-2 text-[11.5px] leading-[1.55] text-muted/80">
                  {person.background}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingPlate
        image={{ url: cinematicBackdrops.platforms.url, alt: "" }}
        title="If you build unmanned systems, we should be talking."
        description="Whether you need an airframe, an operations partner, a manufacturing base or a training pipeline — the conversation starts in the same place."
        primary={{ label: "Start an inquiry", href: "/baykar/contact" }}
        secondary={{ label: "Capabilities", href: "/baykar/capabilities" }}
      />
    </>
  );
}
