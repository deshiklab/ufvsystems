import type { HeroContent, StatBandItem } from "@/types/cms";
import { fieldMedia } from "@/data/media";

export const heroContent: HeroContent = {
  eyebrow: "Unmanned systems · engineered in Bangladesh",
  headline: "Aircraft, autonomy and aviation services",
  headlineAccent: "built for the delta and for export.",
  subheadline:
    "UFV Systems designs and manufactures multi-rotor and VTOL airframes, runs Drone-as-a-Service operations across agriculture and survey, builds the autonomy software that flies them, and keeps every fleet airworthy through certified MRO and training.",
  primaryCta: { label: "Explore platforms", href: "/products" },
  secondaryCta: { label: "Book an engineering call", href: "/contact" },
  media: {
    // The V15 over the delta: the hero shows the actual aircraft rather than a
    // generic stock frame, and the telemetry strip beneath it describes the same
    // sortie the photograph was taken on.
    ...fieldMedia.v15Flight,
    credit: "UFV Systems field operations",
  },
  telemetry: [
    { label: "Mission", value: "Survey · 1,420 ha" },
    { label: "Altitude", value: "118 m AGL" },
    { label: "Link", value: "AES-256 · 11.4 km" },
    { label: "Status", value: "Nominal" },
  ],
};

export const statBand: StatBandItem[] = [
  {
    value: "04",
    label: "Integrated divisions",
    detail: "Manufacturing, field operations, autonomy software and lifecycle support under one roof.",
  },
  {
    value: "CBU · SKD · CKD",
    label: "Supply configurations",
    detail: "From flight-tested complete units to component kits for sovereign assembly.",
  },
  {
    value: "2,900+",
    label: "Flight hours logged",
    detail: "Every hour recorded, reviewed and available to the regulator on request.",
  },
  {
    value: "17",
    label: "Laboratories installed",
    detail: "Turnkey training infrastructure running in universities and technical institutes.",
  },
];

export const heroMediaStrip = [
  { id: "strip-1", label: "Flight test, Bhola range", value: "22 Nov 2026" },
  { id: "strip-2", label: "Fleet availability", value: "97.4%" },
  { id: "strip-3", label: "Active platforms", value: "8" },
];
