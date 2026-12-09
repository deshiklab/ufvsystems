import Link from "next/link";
import { ArrowUpRight, ChevronRight, SlidersHorizontal } from "lucide-react";
import { getSiteConfig, getPlatforms, getServicePillars } from "@/lib/cmsClient";
import { products } from "@/data/products";
import { servicePillars } from "@/data/services";
import { industries } from "@/data/industries";
import { Reveal, CountUp } from "@/components/atlas/motion/Motion";
import { AirframePlan, FlightPath, RangeRadar, SectorBars } from "@/components/atlas/viz/Diagrams";

export const metadata = {
  title: "Instrumented systems for unmanned aviation",
  description:
    "UFV Systems designs, certifies and exports unmanned aircraft from Gazipur, Bangladesh — with a thirteen-step configurator that prices a build as you specify it.",
};

export default async function AtlasHomePage() {
  const [config, , pillars] = await Promise.all([
    getSiteConfig(),
    getPlatforms(),
    getServicePillars(),
  ]);
  const metrics = config.trustMetrics;
  // Four headline airframes; the catalogue page carries the full catalogue.
  const topPlatforms = products.slice(0, 4);
  const divisions = pillars.length ? pillars : servicePillars;

  return (
    <>
      {/* ==================================================================
          Hero — split instrument panel
          ================================================================== */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-field pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full opacity-[0.16] blur-[100px]"
          style={{ background: "radial-gradient(circle, var(--color-cobalt) 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="shell relative pt-28 pb-14 lg:pt-36 lg:pb-20">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 border border-cobalt/30 bg-cobalt/[0.07] px-3 py-1.5">
                  <span className="pulse-dot size-1.5 rounded-full bg-emerald text-emerald" aria-hidden="true" />
                  <span className="font-mono text-[9px] tracking-[0.22em] text-cobalt-ink uppercase">
                    Gazipur · Bangladesh · Export licensed
                  </span>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-6 font-display text-[var(--text-display-xl)] leading-[0.96] font-semibold tracking-[-0.045em] text-white">
                  Specify the
                  <br />
                  aircraft.
                  <span className="block text-cobalt-ink">See the physics.</span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-6 max-w-lg text-[14px] leading-[1.75] text-muted">
                  Thirteen configuration steps — range, payload, batteries, communications,
                  controllers, rotors, sensors, certifications, spares. Mass, endurance, link
                  budget and lead time recompute as you choose, so the quotation you receive is
                  the aircraft you actually asked for.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/atlas/customizer"
                    className="group inline-flex h-12 items-center gap-2.5 bg-cobalt px-6 text-[11px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
                  >
                    <SlidersHorizontal className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                    Build a configuration
                  </Link>
                  <Link
                    href="/atlas/platforms"
                    className="inline-flex h-12 items-center gap-2 border border-border-strong px-6 text-[11px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-cobalt/60"
                  >
                    Platform catalogue
                    <ArrowUpRight className="size-3.5" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>

              {/* Micro telemetry strip */}
              <Reveal delay={320}>
                <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-4">
                  {metrics.slice(0, 4).map((metric) => (
                    <div key={metric.id}>
                      <dd className="font-display text-[17px] font-semibold tracking-[-0.02em] text-white">
                        <CountUp value={metric.value} />
                      </dd>
                      <dt className="mt-1 font-mono text-[8px] leading-[1.5] tracking-[0.14em] text-muted uppercase">
                        {metric.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Right: airframe schematic + radar */}
            <div className="lg:col-span-5">
              <Reveal variant="rise" delay={200}>
                <div className="relative border border-border bg-surface/60 p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <span className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                      Plan view · medium lift
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="size-1 rounded-full bg-emerald" aria-hidden="true" />
                      <span className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                        Live
                      </span>
                    </span>
                  </div>

                  <div className="mx-auto mt-3 aspect-square max-w-[300px]">
                    <AirframePlan rotors={6} />
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-px border border-border bg-border">
                    {[
                      ["MTOW", "24.5 kg"],
                      ["Endurance", "38 min"],
                      ["Payload", "12 kg"],
                    ].map(([k, v]) => (
                      <div key={k} className="bg-surface p-2.5 text-center">
                        <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">{k}</p>
                        <p className="mt-1 font-mono text-[11px] text-ink">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          Configurator teaser — the thirteen steps as a visible contract
          ================================================================== */}
      <section className="border-b border-border bg-surface/40 py-16 lg:py-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                  The customiser
                </p>
                <h2 className="mt-2 max-w-xl font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
                  Thirteen decisions between a brief and a build sheet.
                </h2>
              </div>
              <Link
                href="/atlas/customizer"
                className="inline-flex items-center gap-1.5 border-b border-cobalt/40 pb-1 font-mono text-[9.5px] tracking-[0.16em] text-cobalt-ink uppercase transition-colors hover:border-cobalt"
              >
                Open the customiser
                <ChevronRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal variant="stagger" className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Flight range", "5 to 60 km link radius"],
              ["02", "Load capacity", "0.5 to 40 kg usable"],
              ["03", "Batteries", "Li-ion, LiPo, hot-swap, hybrid"],
              ["04", "Communications", "ISRC to SATCOM, AES-256"],
              ["05", "Controllers", "Handheld to twin console"],
              ["06", "Rotor types", "Folding to ducted, coaxial"],
              ["07", "Rotor count", "Quad through octo coaxial"],
              ["08", "Camera & sensors", "Thermal, multispectral, LiDAR"],
              ["09", "Attachments", "Cargo, tether, light, cradle"],
              ["10", "Custom features", "Avoidance, BVLOS, AI, swarm"],
              ["11", "Certifications", "CAAB, BTRC, MoD, ISO"],
              ["12", "Additional parts", "Spares pool and AMC"],
            ].map(([n, title, detail]) => (
              <div key={n} className="group bg-paper p-4 transition-colors hover:bg-stone/70">
                <span className="font-mono text-[9px] tracking-[0.18em] text-cobalt">{n}</span>
                <p className="mt-2 font-display text-[12.5px] font-medium text-ink">{title}</p>
                <p className="mt-1 text-[10.5px] leading-[1.5] text-muted">{detail}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ==================================================================
          Platforms — technical cards
          ================================================================== */}
      <section className="border-b border-border py-16 lg:py-20">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
              In production
            </p>
            <h2 className="mt-2 max-w-xl font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
              Four airframes, one supply chain.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topPlatforms.map((platform, i) => (
              <Reveal key={platform.slug} delay={i * 70}>
                <Link
                  href={`/atlas/platforms/${platform.slug}`}
                  className="lift group flex h-full flex-col border border-border bg-surface p-5"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                      {platform.category}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-muted transition-colors group-hover:text-cobalt-ink"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-[16px] leading-[1.15] font-medium text-ink">
                    {platform.name}
                  </h3>
                  <p className="mt-2 flex-1 text-[11.5px] leading-[1.6] text-muted">
                    {platform.tagline}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3">
                    <div>
                      <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                        Endurance
                      </dt>
                      <dd className="mt-0.5 font-mono text-[10.5px] text-ink">
                        {platform.keySpecs.maxFlightTime}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[7.5px] tracking-[0.12em] text-muted uppercase">
                        Payload
                      </dt>
                      <dd className="mt-0.5 font-mono text-[10.5px] text-ink">
                        {platform.keySpecs.maxPayload}
                      </dd>
                    </div>
                  </dl>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          Capability + range diagram
          ================================================================== */}
      <section className="border-b border-border bg-surface/40 py-16 lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                Capability
              </p>
              <h2 className="mt-2 font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
                Design, certify, manufacture, sustain.
              </h2>
              <p className="mt-4 max-w-md text-[13px] leading-[1.75] text-muted">
                Four divisions operate as one programme: airframe engineering and manufacturing,
                service delivery, autonomy software, and MRO with a flight academy. Nothing is
                subcontracted to a party we have not audited.
              </p>
            </Reveal>

            <div className="mt-8 space-y-px border border-border bg-border">
              {divisions.slice(0, 5).map((pillar, i) => (
                <Reveal key={pillar.slug} delay={i * 60}>
                  <Link
                    href={`/atlas/capabilities#${pillar.slug}`}
                    className="group flex items-center justify-between gap-4 bg-paper p-4 transition-colors hover:bg-stone/60"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[8.5px] text-cobalt">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[12.5px] font-medium text-ink">
                        {pillar.title}
                      </span>
                    </div>
                    <ChevronRight
                      className="size-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="border border-border bg-paper p-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Mission profile · VTOL survey
                  </span>
                  <span className="font-mono text-[8.5px] tracking-[0.16em] text-cobalt-ink uppercase">
                    150 min
                  </span>
                </div>
                <div className="mt-4">
                  <FlightPath />
                </div>
              </div>
            </Reveal>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Reveal delay={180}>
                <div className="flex h-full flex-col justify-between border border-border bg-paper p-5">
                  <p className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Link radius · M8 Inspector
                  </p>
                  <div className="mx-auto mt-3 size-40">
                    <RangeRadar rangeKm={15} />
                  </div>
                  <p className="mt-2 text-[11px] leading-[1.5] text-muted">
                    BVLOS extensions require BTRC spectrum authorisation; the customiser prices
                    that clearance into the build.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={240}>
                <div className="border border-border bg-paper p-5">
                  <p className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Deliveries by sector · FY25
                  </p>
                  <SectorBars
                    className="mt-4"
                    data={[
                      { label: "Agriculture", value: 412, unit: " units" },
                      { label: "Inspection", value: 286, unit: "" },
                      { label: "Public safety", value: 174, unit: "" },
                      { label: "Survey & GIS", value: 138, unit: "" },
                      { label: "Logistics", value: 62, unit: "" },
                    ]}
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================
          Sectors
          ================================================================== */}
      <section className="border-b border-border py-16 lg:py-20">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
              Deployed
            </p>
            <h2 className="mt-2 max-w-xl font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
              Where the fleet actually flies.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {industries.slice(0, 6).map((industry, i) => (
              <Reveal key={industry.key} delay={i * 60}>
                <div className="group h-full bg-paper p-5 transition-colors hover:bg-stone/60">
                  <div className="flex items-start justify-between">
                    <h3 className="font-display text-[13.5px] font-medium text-ink">
                      {industry.name}
                    </h3>
                    <span className="font-mono text-[8px] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-[11.5px] leading-[1.6] text-muted">
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          Closing CTA
          ================================================================== */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <div className="grid-field-fine pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <div className="border border-cobalt/30 bg-gradient-to-br from-cobalt-wash via-surface to-paper p-8 lg:p-14">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                    Start a programme
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.7rem,1.3rem+1.8vw,2.8rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
                    Configure it here. We will answer with a build sheet, not a brochure.
                  </h2>
                  <p className="mt-4 max-w-xl text-[13px] leading-[1.7] text-muted">
                    Every configuration returns with the mass envelope, endurance estimate, link
                    budget and a cost band. Sales engineering responds within one working day.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:justify-self-end">
                  <Link
                    href="/atlas/customizer"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 bg-cobalt px-7 text-[11px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90 sm:w-auto"
                  >
                    <SlidersHorizontal className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                    Open the customiser
                  </Link>
                  <p className="mt-3 text-center font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase sm:text-right">
                    13 steps · ~6 minutes
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
