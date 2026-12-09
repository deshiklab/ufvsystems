import type { SiteConfig } from "@/types/cms";

/**
 * Global site configuration.
 * Phase 2: maps to the CMS "Global Settings" single-type document.
 */
export const siteConfig: SiteConfig = {
  legalName: "UFV Systems Limited",
  shortName: "UFV Systems",
  tagline: "Unmanned Aerial Vehicles · Engineering · Autonomous Solutions",
  positioningStatement:
    "Bangladesh's indigenous aerospace and unmanned systems enterprise — building airframes, autonomy software and aviation services for the delta and for export.",
  ticker: "Dhaka, Bangladesh — Indigenous UAV R&D, Assembly & Export Manufacturing",
  regulatoryLine: "Regulatory Alignment: CAAB · BTRC · BEPZA · BIDA",
  foundedYear: 2019,
  headquarters: "Gulshan-2, Dhaka 1212, Bangladesh",
  contact: {
    generalEmail: "hello@ufvsystems.com",
    salesEmail: "sales@ufvsystems.com",
    careersEmail: "careers@ufvsystems.com",
    phonePrimary: "+880 1700 480 220",
    phoneSecondary: "+880 9606 121 480",
  },
  offices: [
    {
      id: "office-hq",
      label: "Corporate Headquarters",
      addressLines: ["House 42, Road 11, Block C", "Gulshan-2"],
      city: "Dhaka 1212",
      country: "Bangladesh",
      phone: "+880 1700 480 220",
      email: "hello@ufvsystems.com",
      coordinates: { lat: 23.7806, lng: 90.4156 },
      hours: "Sunday–Thursday · 09:00–18:00 (GMT+6)",
    },
    {
      id: "office-works",
      label: "Integration & MRO Works",
      addressLines: ["Plot 118, BSCIC Industrial Area", "Shiharchar"],
      city: "Gazipur 1700",
      country: "Bangladesh",
      phone: "+880 9606 121 480",
      email: "works@ufvsystems.com",
      coordinates: { lat: 23.9999, lng: 90.4203 },
      hours: "Sunday–Saturday · 08:00–20:00 (shift rota)",
    },
    {
      id: "office-field",
      label: "Field Operations & Flight Test",
      addressLines: ["Char Fasson Flight Range", "Bhola Coastal Corridor"],
      city: "Bhola 8300",
      country: "Bangladesh",
      phone: "+880 1700 480 231",
      email: "operations@ufvsystems.com",
      coordinates: { lat: 22.1922, lng: 90.6417 },
      hours: "By CAAB-notified flight window only",
    },
  ],
  primaryNav: [
    {
      label: "Platforms",
      href: "/products",
      links: [
        {
          label: "Multi-Rotor",
          href: "/products?category=Multi-Rotor",
          description: "Industrial quadcopters for inspection, public safety and survey",
        },
        {
          label: "VTOL & Fixed-Wing",
          href: "/products?category=VTOL+%26+Fixed-Wing",
          description: "Runway-free long-endurance mapping aircraft",
        },
        {
          label: "Agricultural UAVs",
          href: "/products?category=Agricultural+UAVs",
          description: "Spray, spread and multispectral crop analytics",
        },
        {
          label: "Payloads & GCS",
          href: "/products?category=Payloads+%26+GCS",
          description: "Gimbals, LiDAR bays, smart batteries and control stations",
        },
      ],
    },
    {
      label: "Services",
      href: "/services",
      links: [
        {
          label: "UAV R&D & Manufacturing",
          href: "/services#pillar-01",
          description: "Airframes, avionics, CBU/SKD/CKD and OEM/ODM supply",
        },
        {
          label: "Commercial DaaS & Leasing",
          href: "/services#pillar-02",
          description: "Aerial operations without capital expenditure",
        },
        {
          label: "Autonomous Software & UTM",
          href: "/services#pillar-03",
          description: "Flight firmware, AI vision, cloud telemetry",
        },
        {
          label: "MRO, Academy & Labs",
          href: "/services#pillar-04",
          description: "Lifecycle support, pilot certification, turnkey labs",
        },
      ],
    },
    { label: "Industries", href: "/services#industries" },
    { label: "Academy & MRO", href: "/academy-mro" },
    { label: "Partners", href: "/partners" },
    { label: "Compliance", href: "/compliance" },
    { label: "About", href: "/about" },
  ],
  footerNav: [
    {
      title: "Platforms",
      links: [
        { label: "UFV-AG25 Pro Sprayer", href: "/products/ufv-ag25-pro" },
        { label: "UFV-V15 VTOL Surveyor", href: "/products/ufv-v15-surveyor" },
        { label: "UFV-M8 Inspector", href: "/products/ufv-m8-inspector" },
        { label: "UFV-R4 Rapid Response", href: "/products/ufv-r4-rapid-response" },
        { label: "Payloads & GCS", href: "/products/ufv-core-subsystems" },
        { label: "Full catalog", href: "/products" },
      ],
    },
    {
      title: "Divisions",
      links: [
        { label: "R&D & Manufacturing", href: "/services#pillar-01" },
        { label: "DaaS & Fleet Leasing", href: "/services#pillar-02" },
        { label: "AI, UTM & Telemetry", href: "/services#pillar-03" },
        { label: "MRO & AMC Tiers", href: "/academy-mro#mro" },
        { label: "Flight Academy", href: "/academy-mro#academy" },
        { label: "Turnkey Robotics Labs", href: "/academy-mro#labs" },
      ],
    },
    {
      title: "Institutional",
      links: [
        { label: "Government & Defense Supply", href: "/partners#institutional" },
        { label: "OEM / ODM & Technology Transfer", href: "/partners#oem" },
        { label: "Export & Investor Track", href: "/partners#investor" },
        { label: "Regulatory Hub", href: "/compliance" },
        { label: "Company & Roadmap", href: "/about" },
        { label: "Careers", href: "/about#careers" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Request a Proposal", href: "/contact" },
        { label: "Book a Flight Demo", href: "/contact?intent=daas_rental" },
        { label: "MRO Service Desk", href: "/contact?intent=mro_support" },
        { label: "Academy Admissions", href: "/contact?intent=training_lab" },
        { label: "Media & Press", href: "/contact?intent=jv_investor" },
      ],
    },
  ],
  trustMetrics: [
    {
      id: "trust-pillars",
      value: "04",
      label: "Integrated pillars",
      detail: "R&D, DaaS, autonomy software and MRO/Academy under one operating company.",
    },
    {
      id: "trust-procurement",
      value: "CBU · SKD · CKD",
      label: "Export supply models",
      detail: "Built-up units or progressive localization kits for regional partners.",
    },
    {
      id: "trust-compliance",
      value: "100%",
      label: "CAAB-aligned procedures",
      detail: "Every flight operation, import and export follows national clearance.",
    },
    {
      id: "trust-scale",
      value: "18,000 ft²",
      label: "Assembly & MRO floor",
      detail: "Gazipur integration works with composite, avionics and test bays.",
    },
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ufv-systems", external: true },
    { label: "YouTube", href: "https://www.youtube.com/@ufvsystems", external: true },
    { label: "X", href: "https://x.com/ufvsystems", external: true },
  ],
  seo: {
    title: "UFV Systems — UAV R&D, Manufacturing, DaaS & Autonomous Systems | Bangladesh",
    description:
      "UFV Systems designs, assembles and exports unmanned aerial vehicles from Bangladesh — multi-rotor and VTOL platforms, CBU/SKD/CKD supply, Drone-as-a-Service, AI/UTM software, certified MRO and pilot training.",
    keywords: [
      "UAV manufacturer Bangladesh",
      "drone assembly SKD CKD",
      "VTOL survey drone",
      "agricultural spraying drone",
      "drone as a service Bangladesh",
      "CAAB drone compliance",
      "MRO drone service",
      "UTM software",
    ],
  },
};

export type SiteConfigData = typeof siteConfig;
