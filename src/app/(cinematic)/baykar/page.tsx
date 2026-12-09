import type { Metadata } from "next";
import { BaykarHero } from "@/components/baykar/sections/BaykarHero";
import { AircraftRail } from "@/components/baykar/sections/AircraftRail";
import { CapabilityBoard } from "@/components/baykar/sections/CapabilityBoard";
import { ApplicationsBand } from "@/components/baykar/sections/ApplicationsBand";
import { CommercialBand } from "@/components/baykar/sections/CommercialBand";
import { ComplianceBand, RoadmapBand, ClosingPlate } from "@/components/baykar/sections/ClosingBands";
import {
  getComplianceAuthorities,
  getHero,
  getIndustries,
  getPlatforms,
  getProcurementModels,
  getRoadmapPhases,
  getServicePillars,
  getStatBand,
} from "@/lib/cmsClient";

export const metadata: Metadata = {
  title: "Unmanned aircraft, autonomy and aviation services",
  description:
    "UFV Systems designs and manufactures multi-rotor and VTOL airframes, runs Drone-as-a-Service operations, builds autonomy software and sustains fleets through certified MRO and training.",
};

export default async function CinematicHomePage() {
  const [hero, stats, pillars, platforms, industries, models, authorities, phases] =
    await Promise.all([
      getHero(),
      getStatBand(),
      getServicePillars(),
      getPlatforms(),
      getIndustries(),
      getProcurementModels(),
      getComplianceAuthorities(),
      getRoadmapPhases(),
    ]);

  // Featured aircraft lead the rail; the rest follow in catalog order.
  const featured = platforms.filter((p) => p.badge).slice(0, 4);
  const rail = featured.length >= 3 ? featured : platforms.slice(0, 4);

  return (
    <>
      <BaykarHero hero={hero} stats={stats} />
      <AircraftRail platforms={rail} />
      <CapabilityBoard pillars={pillars} stats={stats} />
      <ApplicationsBand industries={industries} />
      <CommercialBand models={models} />
      <ComplianceBand authorities={authorities} />
      <RoadmapBand phases={phases} />
      <ClosingPlate
        title="Tell us the mission. We will tell you what it costs to fly it."
        description="Send the operating area, payload, endurance and environment. We respond with a platform recommendation, a supply model and a programme timeline — not a brochure."
        primary={{ label: "Start an inquiry", href: "/baykar/contact" }}
        secondary={{ label: "See the catalog", href: "/baykar/platforms" }}
      />
    </>
  );
}
