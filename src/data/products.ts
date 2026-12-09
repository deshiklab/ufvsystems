import type { CatalogCategory, DronePlatform, ProcurementModel } from "@/types/cms";

const U = (id: string, w = 1600, h = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

const IMG = {
  hero: "photo-1508614589041-895b88991e3e",
  agri: "photo-1586771107445-d3ca888129ff",
  vtol: "photo-1527977966376-1c8408f9f108",
  inspect: "photo-1473968512647-3e447244af8f",
  lab: "photo-1581092160562-40aa08e78837",
  terrace: "photo-1625246333195-78d9c38ad449",
  satellite: "photo-1451187580459-43490279c0fa",
  turbines: "photo-1466611653911-95081537e5b7",
  engineer: "photo-1581092918056-0c4c3acd3789",
  solar: "photo-1509391366360-2e959784a276",
  field: "photo-1500382017468-9049fed747ef",
  hills: "photo-1470071459604-3b5ec3a7fe05",
} as const;

export const catalogCategories: CatalogCategory[] = [
  { id: "cat-all", label: "All Platforms", value: "all" },
  { id: "cat-multi", label: "Multi-Rotor", value: "Multi-Rotor" },
  { id: "cat-vtol", label: "VTOL & Fixed-Wing", value: "VTOL & Fixed-Wing" },
  { id: "cat-agri", label: "Agricultural UAVs", value: "Agricultural UAVs" },
  { id: "cat-payload", label: "Payloads & GCS", value: "Payloads & GCS" },
];

/** Shared procurement models — referenced by the platform detail pages. */
export const procurementModels: ProcurementModel[] = [
  {
    id: "cbu",
    code: "CBU",
    name: "Completely Built-Up",
    expansion: "Completely Built-Up",
    description:
      "Flight-tested, calibrated and delivered ready to fly with firmware provisioned, sensor boresighting complete and a signed acceptance test report.",
    bestFor: "Operators who need capability in the field within weeks.",
    leadTime: "4–6 weeks",
    localization: "100% at Gazipur works",
    included: [
      "Factory acceptance test (FAT) report",
      "Two battery packs and charger",
      "Rugged transit case",
      "2-day operator handover",
    ],
    accent: "cobalt",
  },
  {
    id: "skd",
    code: "SKD",
    name: "Semi-Knocked Down",
    expansion: "Semi-Knocked Down",
    description:
      "Major assemblies ship pre-integrated — airframe arms, propulsion and avionics harnesses arrive as sub-assemblies for local final assembly and configuration.",
    bestFor: "Partners establishing a first local assembly line.",
    leadTime: "6–9 weeks",
    localization: "~55% local value-add",
    included: [
      "Pre-integrated airframe and propulsion",
      "Avionics harness and flight controller set",
      "Assembly jigs and torque specification pack",
      "On-site commissioning engineer",
    ],
    accent: "emerald",
  },
  {
    id: "ckd",
    code: "CKD",
    name: "Completely Knocked Down",
    expansion: "Completely Knocked Down",
    description:
      "Component-level kits with composite parts, PCB assemblies, motors, ESCs and fasteners — designed for partners building sovereign assembly capability.",
    bestFor: "National programs pursuing industrial localization.",
    leadTime: "8–14 weeks",
    localization: "~25% local value-add, 75% transferable",
    included: [
      "Component-level bill of materials",
      "Assembly drawings and process sheets",
      "Acceptance test fixtures and software",
      "Train-the-trainer assembly program",
    ],
    accent: "ink",
  },
  {
    id: "oem",
    code: "OEM/ODM",
    name: "OEM / ODM Manufacturing",
    expansion: "Original Equipment / Design Manufacturer",
    description:
      "White-label production against a partner's brand, or joint design of a new airframe using UFV composite and avionics IP under a technology-transfer schedule.",
    bestFor: "Global brands and institutional design programs.",
    leadTime: "12–20 weeks",
    localization: "Program-defined",
    included: [
      "Design for manufacture review",
      "Tooling and mould development",
      "Private-label firmware provisioning",
      "Export documentation and origin certification",
    ],
    accent: "amber",
  },
  {
    id: "daas",
    code: "DaaS",
    name: "Drone-as-a-Service",
    expansion: "Drone-as-a-Service",
    description:
      "Per-hectare, per-kilometre or per-mission pricing with pilots, airspace clearance, insurance and data processing included in a single operating line item.",
    bestFor: "Buyers who need outcomes, not assets.",
    leadTime: "10–14 days mobilisation",
    localization: "UFV-operated",
    included: [
      "Licensed remote pilot and visual observer",
      "CAAB flight permission handling",
      "Raw and processed data delivery",
      "Mission QA report",
    ],
    accent: "cobalt",
  },
  {
    id: "amc",
    code: "AMC",
    name: "Annual Maintenance Contract",
    expansion: "Annual Maintenance Contract",
    description:
      "Scheduled airframe and battery inspections, firmware updates, spare-pool access and guaranteed turnaround times across a defined fleet.",
    bestFor: "Fleet owners protecting availability and resale value.",
    leadTime: "Contract start within 15 days",
    localization: "UFV MRO + regional partner",
    included: [
      "Quarterly airframe and propulsion inspection",
      "Battery capacity and impedance audit",
      "Priority spare-part allocation",
      "Annual recalibration certificate",
    ],
    accent: "emerald",
  },
];

export const products: DronePlatform[] = [
  {
    id: "plat-ag25",
    slug: "ufv-ag25-pro",
    sku: "UFV-AG25",
    name: "UFV-AG25 Pro",
    category: "Agricultural UAVs",
    order: 1,
    status: "published",
    updatedAt: "2026-11-18",
    tagline: "25-litre heavy-lift sprayer built for delta paddy, tea and orchard terrain.",
    description:
      "A folding carbon-fibre agricultural platform with terrain-following radar, centrifugal atomised nozzles and an IP67 washable airframe — engineered for 14-hectare daily coverage in monsoon humidity.",
    overview:
      "Bangladesh farms average under one hectare, split by bunds, dykes and tree lines. The AG25 Pro was designed around that reality: a narrow 1.9-metre transport footprint, radar terrain following that holds nozzle height over transplanted paddy, and a spray system that can be flushed and refilled by a two-person crew in under four minutes. Twin 12-litre tanks let operators run two chemical mixes in one sortie, and the whole airframe rinses down with a hose after a day in the field.",
    procurementModels: ["CBU", "SKD", "CKD", "OEM/ODM"],
    keySpecs: {
      maxFlightTime: "22 min (full payload)",
      maxPayload: "25 kg liquid / 30 kg spread",
      controlRange: "3 km (5 km with relay)",
      windResistance: "8 m/s sustained",
      weatherRating: "IP67 airframe, light rain capable",
    },
    cardMetrics: [
      { label: "Tank capacity", value: "25 L" },
      { label: "Coverage", value: "14 ha/hr" },
      { label: "Rating", value: "IP67" },
    ],
    specGroups: [
      {
        id: "airframe",
        title: "Airframe & Propulsion",
        rows: [
          { label: "Configuration", value: "8-axis coaxial multi-rotor, folding arms" },
          { label: "Frame material", value: "3K carbon-fibre monocoque with alloy inserts" },
          { label: "Unfolded dimensions", value: "2,480 × 2,210 × 780 mm" },
          { label: "Folded transport", value: "1,090 × 720 × 640 mm" },
          { label: "MTOW", value: "68.5 kg", note: "including 25 kg spray payload" },
          { label: "Empty weight", value: "41.2 kg", note: "with battery" },
          { label: "Motors", value: "8 × 830 kV brushless, sealed bearings" },
          { label: "Propellers", value: "48 in carbon folding, quick-release hub" },
        ],
      },
      {
        id: "performance",
        title: "Performance",
        rows: [
          { label: "Hover endurance", value: "22 min at MTOW", note: "sea level, 30 °C" },
          { label: "Ferry endurance", value: "34 min without payload" },
          { label: "Spray coverage rate", value: "14 ha/hr at 5 m swath" },
          { label: "Spread coverage rate", value: "9 ha/hr" },
          { label: "Operating altitude", value: "2–8 m AGL terrain following" },
          { label: "Max service ceiling", value: "4,500 m AMSL" },
          { label: "Max wind resistance", value: "8 m/s sustained, 11 m/s gust" },
          { label: "Nozzle system", value: "8 × centrifugal atomised, 60–200 µm droplet" },
        ],
      },
      {
        id: "payload",
        title: "Spray & Sensing",
        rows: [
          { label: "Tank capacity", value: "2 × 12.5 L independent tanks" },
          { label: "Pump", value: "Dual brushless diaphragm, 4.2 L/min" },
          { label: "Flow control", value: "Closed-loop variable rate, 0.6–4.8 L/min" },
          { label: "Terrain radar", value: "Dual 24 GHz + 77 GHz down-looking" },
          { label: "Obstacle radar", value: "360° phased array, 30 m detection" },
          { label: "Optional camera", value: "48 MP RGB mapping pod" },
          { label: "Recommended retrofit", value: "UFV-S1 multispectral pod (NDVI/NDRE)" },
        ],
      },
      {
        id: "avionics",
        title: "Avionics & Data Link",
        rows: [
          { label: "Flight controller", value: "UFV FC-3 dual-core, triple IMU redundancy" },
          { label: "GNSS", value: "Dual-band RTK with base station or NTRIP" },
          { label: "Positioning accuracy", value: "± 2.5 cm horizontal, ± 5 cm vertical" },
          { label: "Control link", value: "2.4 / 5.8 GHz frequency-hopping, AES-256" },
          { label: "Control range", value: "3 km standard, 5 km with relay drone" },
          { label: "Failsafe", value: "Return-to-home, land-in-place, auto-continue" },
          { label: "Logging", value: "Onboard 64 GB + cloud telemetry sync" },
        ],
      },
      {
        id: "power",
        title: "Power",
        rows: [
          { label: "Battery", value: "14S 30,000 mAh smart LiPo" },
          { label: "Energy", value: "1,554 Wh" },
          { label: "BMS", value: "UFV smart BMS with cell-level logging" },
          { label: "Charge time", value: "28 min to 90% on 3,000 W charger" },
          { label: "Swap time", value: "35 seconds, tool-free tray" },
          { label: "Cycle life", value: "≥ 400 cycles to 80% capacity" },
        ],
      },
      {
        id: "environment",
        title: "Operating Environment",
        rows: [
          { label: "Ingress protection", value: "IP67 airframe and motor pods" },
          { label: "Operating temperature", value: "-5 °C to 50 °C" },
          { label: "Storage temperature", value: "-20 °C to 60 °C" },
          { label: "Humidity", value: "Up to 95% RH, condensing" },
          { label: "Post-flight wash", value: "Full hose-down, sealed electronics bay" },
        ],
      },
      {
        id: "supply",
        title: "Supply & Certification",
        rows: [
          { label: "Supply models", value: "CBU / SKD / CKD / OEM-ODM" },
          { label: "Warranty", value: "12 months airframe, 6 months battery" },
          { label: "Spares availability", value: "10 years from end of production" },
          { label: "Registration", value: "CAAB UAS registration support included" },
          { label: "Export", value: "BIDA export registration, HS 8806 documentation" },
        ],
      },
    ],
    applications: ["Paddy and wheat spraying", "Tea estate pest control", "Orchard canopy coverage", "Fertiliser spreading"],
    features: [
      {
        title: "Terrain-locked nozzle height",
        description:
          "Dual-band down-looking radar holds spray height within ±15 cm over bunds, irrigation channels and transplanted paddy rows.",
      },
      {
        title: "Two chemistry mixes per sortie",
        description:
          "Independent 12.5-litre tanks with separate pumps let a crew run herbicide and foliar feed back-to-back without draining the system.",
      },
      {
        title: "Crew-serviceable in the field",
        description:
          "Four bolts and one connector per arm. Spray lines are push-fit and a full flush takes under four minutes with a standard hose fitting.",
      },
    ],
    payloads: [
      {
        id: "pl-agri-tank",
        name: "AG25 spray kit",
        type: "Liquid application",
        description: "Twin 12.5 L tanks, dual diaphragm pumps, eight centrifugal nozzles.",
        compatibility: "AG25",
      },
      {
        id: "pl-spread",
        name: "AG-S30 spreader",
        type: "Granular application",
        description: "30 kg hopper with variable-rate auger, 2–12 m spread width.",
        compatibility: "AG25 · H30",
      },
      {
        id: "pl-ndvi",
        name: "UFV-S1 multispectral pod",
        type: "Crop analytics",
        description: "Five-band multispectral sensor with calibrated reflectance panel.",
        compatibility: "AG25 · M8 · V15",
      },
    ],
    image: { url: U(IMG.agri, 1400, 1000), alt: "UFV-AG25 Pro agricultural spraying drone above a rice field", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.agri, 1200, 800), alt: "AG25 Pro sprayer in field configuration", width: 1200, height: 800 },
      { url: U(IMG.terrace, 1200, 800), alt: "Agricultural terraces where the AG25 Pro operates", width: 1200, height: 800 },
      { url: U(IMG.field, 1200, 800), alt: "Crop rows mapped for variable-rate spraying", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-ag25-ds", title: "UFV-AG25 Pro datasheet", meta: "PDF · 3.8 MB", type: "datasheet", href: "/documents/ufv-ag25-datasheet.pdf" },
      { id: "doc-ag25-man", title: "Operation & maintenance manual", meta: "PDF · 12.4 MB", type: "manual", href: "/documents/ufv-ag25-manual.pdf" },
      { id: "doc-ag25-cat", title: "Agricultural platform catalog", meta: "PDF · 6.1 MB", type: "catalog", href: "/documents/ufv-agriculture-catalog.pdf" },
    ],
    relatedSlugs: ["ufv-h30-heavy-lift", "ufv-v15-surveyor", "ufv-s1-multispectral"],
    complianceNote:
      "Spray operations require CAAB agricultural UAS permission and Department of Agricultural Extension approval of the chemical mix. UFV Systems files both as part of DaaS engagements.",
    startingFrom: "US$ 24,600 · CBU, Dhaka ex-works",
    badge: "Best seller",
  },
  {
    id: "plat-v15",
    slug: "ufv-v15-surveyor",
    sku: "UFV-V15",
    name: "UFV-V15 Surveyor",
    category: "VTOL & Fixed-Wing",
    order: 2,
    status: "published",
    updatedAt: "2026-11-02",
    tagline: "150-minute hybrid VTOL mapping aircraft with PPK/RTK and swappable LiDAR bay.",
    description:
      "Runway-independent fixed-wing endurance for cadastral survey, river-basin morphology and corridor mapping — 1,800 hectares from a single battery set with 2 cm accuracy.",
    overview:
      "Bangladesh's delta rewrites its own map every monsoon. The V15 was built to re-survey it: a quad-lift VTOL that transitions to efficient fixed-wing cruise, launches from a village road or embankment crest, and lands itself inside a 30-metre box. The belly bay swaps between a 61 MP photogrammetry camera and a 1,550 nm LiDAR head without re-calibration, so one aircraft covers orthomosaic, point-cloud and terrain-modelling work in the same mobilisation.",
    procurementModels: ["CBU", "SKD", "CKD", "OEM/ODM"],
    keySpecs: {
      maxFlightTime: "150 min",
      maxPayload: "3.2 kg sensor bay",
      controlRange: "30 km (beyond-line-of-sight capable)",
      windResistance: "12 m/s cruise tolerance",
      weatherRating: "IP54, light rain tolerant",
    },
    cardMetrics: [
      { label: "Endurance", value: "150 min" },
      { label: "Accuracy", value: "< 2 cm" },
      { label: "Coverage", value: "1,800 ha" },
    ],
    specGroups: [
      {
        id: "airframe",
        title: "Airframe & Propulsion",
        rows: [
          { label: "Configuration", value: "Quad-lift VTOL with fixed-wing cruise" },
          { label: "Wingspan", value: "2,340 mm, detachable outer panels" },
          { label: "Fuselage length", value: "1,120 mm" },
          { label: "MTOW", value: "8.6 kg" },
          { label: "Empty weight", value: "5.4 kg" },
          { label: "Cruise motor", value: "1 × 480 kV pusher, folding prop" },
          { label: "Lift motors", value: "4 × 620 kV with 18 in props" },
          { label: "Assembly time", value: "6 minutes, tool-free" },
        ],
      },
      {
        id: "performance",
        title: "Performance",
        rows: [
          { label: "Endurance", value: "150 min", note: "61 MP payload, 12 m/s cruise" },
          { label: "Range", value: "108 km" },
          { label: "Cruise speed", value: "15 m/s (54 km/h)" },
          { label: "Max speed", value: "24 m/s" },
          { label: "Coverage per sortie", value: "1,800 ha at 2.5 cm GSD" },
          { label: "Max take-off altitude", value: "4,000 m AMSL" },
          { label: "Wind tolerance", value: "12 m/s cruise, 8 m/s launch/landing" },
          { label: "Transition", value: "Automatic, 18 s hover-to-cruise" },
        ],
      },
      {
        id: "payload",
        title: "Sensor Bay",
        rows: [
          { label: "Bay payload", value: "3.2 kg, quick-swap tray" },
          { label: "Photogrammetry option", value: "61 MP full-frame, 18 mm, mechanical shutter" },
          { label: "LiDAR option", value: "1,550 nm, 720,000 pts/s, 450 m range" },
          { label: "Multispectral option", value: "UFV-S1 five-band pod" },
          { label: "Thermal option", value: "640 × 512 radiometric, 13 mm" },
          { label: "Gimbal", value: "3-axis stabilised with nadir/oblique presets" },
          { label: "GNSS", value: "Dual-frequency PPK + RTK, 220-channel" },
          { label: "Accuracy", value: "± 1.8 cm horizontal, ± 2.5 cm vertical" },
        ],
      },
      {
        id: "avionics",
        title: "Avionics & Data Link",
        rows: [
          { label: "Flight controller", value: "UFV FC-3 FW build with VTOL transition manager" },
          { label: "Redundancy", value: "Triple IMU, dual GNSS, dual power bus" },
          { label: "Control link", value: "Microhard pMDDL 2.4 GHz, AES-256" },
          { label: "Control range", value: "30 km line-of-sight" },
          { label: "BVLOS", value: "UFV UTM gateway with detect-and-avoid uplink" },
          { label: "Data offload", value: "USB-C 3.2 + Wi-Fi 6 mission extract" },
          { label: "Flight planning", value: "UFV Skylink Mission Studio, KML import" },
        ],
      },
      {
        id: "power",
        title: "Power",
        rows: [
          { label: "Battery", value: "6S 22,000 mAh × 2 smart Li-ion" },
          { label: "Energy", value: "976 Wh total" },
          { label: "Hot swap", value: "Yes, field-swappable in 90 s" },
          { label: "Charge time", value: "45 min to 90%" },
          { label: "Cycle life", value: "≥ 500 cycles to 80% capacity" },
        ],
      },
      {
        id: "environment",
        title: "Operating Environment",
        rows: [
          { label: "Ingress protection", value: "IP54 airframe, sealed avionics bay" },
          { label: "Operating temperature", value: "-10 °C to 50 °C" },
          { label: "Launch surface", value: "Packed earth, gravel, paved road" },
          { label: "Landing footprint", value: "30 × 30 m automatic" },
          { label: "Recovery", value: "Belly landing on replaceable skid plate" },
        ],
      },
      {
        id: "supply",
        title: "Supply & Certification",
        rows: [
          { label: "Supply models", value: "CBU / SKD / CKD / OEM-ODM" },
          { label: "Warranty", value: "18 months airframe, 12 months avionics" },
          { label: "Training", value: "5-day survey pilot conversion included on CBU" },
          { label: "Registration", value: "CAAB experimental-to-standard type acceptance path" },
          { label: "Export", value: "Dual-use screening per MoD export guidance" },
        ],
      },
    ],
    applications: ["Cadastral land survey", "River erosion mapping", "Flood risk modelling", "Corridor and utility LiDAR"],
    features: [
      {
        title: "No runway, no problem",
        description:
          "Quad-lift take-off and landing removes the need for a strip — the operational constraint in delta districts is finding 30 clear metres, not 300.",
      },
      {
        title: "One airframe, three data products",
        description:
          "The belly tray accepts photogrammetry, LiDAR and multispectral heads with stored calibration files, so accuracy is maintained across swaps.",
      },
      {
        title: "BVLOS-ready avionics",
        description:
          "Uplink to the UFV UTM gateway supports electronic identification, geofence enforcement and detect-and-avoid logging for permitted corridors.",
      },
    ],
    payloads: [
      {
        id: "pl-61mp",
        name: "PH-61 photogrammetry head",
        type: "Imaging",
        description: "61 MP full-frame sensor with 18 mm lens and mechanical shutter.",
        compatibility: "V15",
      },
      {
        id: "pl-lidar",
        name: "LD-1550 LiDAR head",
        type: "Point cloud",
        description: "720,000 points per second, triple returns, 450 m range.",
        compatibility: "V15",
      },
      {
        id: "pl-s1",
        name: "UFV-S1 multispectral pod",
        type: "Crop and water analytics",
        description: "Five calibrated bands plus irradiance sensor.",
        compatibility: "V15 · M8 · AG25",
      },
    ],
    image: { url: U(IMG.vtol, 1400, 1000), alt: "UFV-V15 VTOL fixed-wing survey aircraft in flight", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.vtol, 1200, 800), alt: "V15 in fixed-wing cruise configuration", width: 1200, height: 800 },
      { url: U(IMG.hills, 1200, 800), alt: "River basin terrain typical of V15 survey missions", width: 1200, height: 800 },
      { url: U(IMG.satellite, 1200, 800), alt: "Orthomosaic data visualisation from aerial survey", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-v15-ds", title: "UFV-V15 Surveyor datasheet", meta: "PDF · 4.1 MB", type: "datasheet", href: "/documents/ufv-v15-datasheet.pdf" },
      { id: "doc-v15-survey", title: "Survey accuracy white paper", meta: "PDF · 2.2 MB", type: "manual", href: "/documents/ufv-v15-accuracy.pdf" },
    ],
    relatedSlugs: ["ufv-v15s-sentinel", "ufv-m8-inspector", "ufv-core-subsystems"],
    complianceNote:
      "Beyond-visual-line-of-sight survey missions require CAAB BVLOS approval and a filed UTM flight plan. UFV Systems prepares the submission and observer plan for lease and DaaS clients.",
    startingFrom: "US$ 41,900 · CBU, survey-ready",
    badge: "Flagship",
  },
  {
    id: "plat-m8",
    slug: "ufv-m8-inspector",
    sku: "UFV-M8",
    name: "UFV-M8 Inspector",
    category: "Multi-Rotor",
    order: 3,
    status: "published",
    updatedAt: "2026-10-27",
    tagline: "All-weather inspection quadcopter with radiometric thermal and 30× optical zoom.",
    description:
      "A weather-sealed enterprise quadcopter for transmission lines, solar plants, bridges and search-and-rescue — carrying a stabilised thermal-plus-zoom gimbal and encrypted 15 km telemetry.",
    overview:
      "The M8 exists because the hardest part of utility inspection is not the flying — it is holding a steady, correctly exposed frame next to energised hardware in 14 m/s crosswinds. A sealed, magnetically quiet airframe keeps the compass stable near 400 kV conductors, while the dual-sensor gimbal records radiometric thermal and 30× optical on synchronised timecode so defects can be verified across both streams.",
    procurementModels: ["CBU", "SKD", "CKD"],
    keySpecs: {
      maxFlightTime: "46 min",
      maxPayload: "2.7 kg gimbal payload",
      controlRange: "15 km encrypted",
      windResistance: "14 m/s",
      weatherRating: "IP55, -20 °C to 55 °C",
    },
    cardMetrics: [
      { label: "Flight time", value: "46 min" },
      { label: "Gimbal", value: "Thermal + 30×" },
      { label: "Datalink", value: "15 km AES" },
    ],
    specGroups: [
      {
        id: "airframe",
        title: "Airframe & Propulsion",
        rows: [
          { label: "Configuration", value: "Quad-rotor, weather-sealed monocoque" },
          { label: "Wheelbase", value: "895 mm" },
          { label: "MTOW", value: "9.8 kg" },
          { label: "Empty weight", value: "6.9 kg" },
          { label: "Folded dimensions", value: "420 × 420 × 320 mm" },
          { label: "Motors", value: "4 × 420 kV, IP55 sealed" },
          { label: "Propellers", value: "22 in folding polymer-composite" },
        ],
      },
      {
        id: "performance",
        title: "Performance",
        rows: [
          { label: "Max flight time", value: "46 min", note: "no payload, 25 °C" },
          { label: "Endurance with gimbal", value: "38 min" },
          { label: "Max speed", value: "21 m/s" },
          { label: "Service ceiling", value: "5,000 m AMSL" },
          { label: "Wind resistance", value: "14 m/s sustained, 17 m/s gust" },
          { label: "Positioning", value: "RTK ± 3 cm with NTRIP correction" },
          { label: "Operating temperature", value: "-20 °C to 55 °C" },
        ],
      },
      {
        id: "payload",
        title: "Sensor & Gimbal",
        rows: [
          { label: "Thermal sensor", value: "640 × 512 radiometric, ± 2 °C accuracy" },
          { label: "Thermal NETD", value: "< 40 mK" },
          { label: "Optical zoom", value: "30× hybrid, 8K still" },
          { label: "Laser rangefinder", value: "1,200 m, ± 1 m" },
          { label: "Gimbal", value: "3-axis, ± 0.005° stabilisation" },
          { label: "Recording", value: "Dual 4K/30 stream, synchronised timecode" },
          { label: "IP rating", value: "IP54 gimbal, hot-swappable" },
        ],
      },
      {
        id: "avionics",
        title: "Avionics & Data Link",
        rows: [
          { label: "Flight controller", value: "UFV FC-3 with triple IMU and barometer" },
          { label: "Obstacle sensing", value: "6-direction vision + 2 × 77 GHz radar" },
          { label: "Control link", value: "AES-256 encrypted, 15 km" },
          { label: "Video link", value: "Dual-band HD, 1080p60 low latency" },
          { label: "Network", value: "4G/5G failover for cloud telemetry" },
          { label: "Geofencing", value: "3D polygon upload, auto-RTH on breach" },
        ],
      },
      {
        id: "power",
        title: "Power",
        rows: [
          { label: "Battery", value: "12S 18,000 mAh smart LiPo" },
          { label: "Energy", value: "799 Wh" },
          { label: "Hot swap", value: "Yes, tool-free tray" },
          { label: "Charge time", value: "38 min to 90%" },
          { label: "Cold-weather package", value: "Self-heating cells to -20 °C" },
        ],
      },
      {
        id: "environment",
        title: "Operating Environment",
        rows: [
          { label: "Ingress protection", value: "IP55 airframe" },
          { label: "EMI", value: "Magnetic shielding rated near 400 kV conductors" },
          { label: "Operating humidity", value: "Up to 95% RH" },
          { label: "Night operations", value: "Anti-collision lighting, CAAB night permit" },
          { label: "Transport", value: "Hard case, 24 kg gross" },
        ],
      },
      {
        id: "supply",
        title: "Supply & Certification",
        rows: [
          { label: "Supply models", value: "CBU / SKD / CKD" },
          { label: "Warranty", value: "18 months airframe and avionics" },
          { label: "AMC", value: "Optional, three tiers from Essential to Mission Critical" },
          { label: "Registration", value: "CAAB UAS registration and remote ID" },
          { label: "Export", value: "HS 8806.21 documentation, BIDA registered" },
        ],
      },
    ],
    applications: ["Transmission line inspection", "Solar PV thermography", "Bridge and tower survey", "Search and rescue"],
    features: [
      {
        title: "Radiometric, not just thermal",
        description:
          "Every frame carries per-pixel temperature and emissivity metadata, so a hotspot becomes a quantified ΔT with an asset ID rather than a colour in a video file.",
      },
      {
        title: "Stable beside live conductors",
        description:
          "Magnetically shielded avionics and a high-current power path routed away from the compass module keep heading solution stable in high-EMI environments.",
      },
      {
        title: "Aircraft-to-cloud in one pass",
        description:
          "Mission data uploads over 4G/5G on landing and indexes into the UFV Fleet console, where AI flags insulators and clamps for human review.",
      },
    ],
    payloads: [
      {
        id: "pl-thermal",
        name: "TH-640 radiometric gimbal",
        type: "Thermal + optical",
        description: "640 × 512 radiometric thermal paired with 30× optical zoom and laser rangefinder.",
        compatibility: "M8",
      },
      {
        id: "pl-zoom",
        name: "EO-30 zoom gimbal",
        type: "Optical",
        description: "30× hybrid zoom with 8K stills for close structural inspection.",
        compatibility: "M8 · V15S",
      },
      {
        id: "pl-speaker",
        name: "PS-1 public address module",
        type: "Emergency response",
        description: "110 dB speaker and strobe for SAR and civil defence operations.",
        compatibility: "M8 · R4",
      },
    ],
    image: { url: U(IMG.inspect, 1400, 1000), alt: "UFV-M8 Inspector quadcopter during a utility inspection flight", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.inspect, 1200, 800), alt: "M8 Inspector holding position near infrastructure", width: 1200, height: 800 },
      { url: U(IMG.turbines, 1200, 800), alt: "Energy infrastructure inspected by the M8", width: 1200, height: 800 },
      { url: U(IMG.solar, 1200, 800), alt: "Solar array surveyed with thermal imaging", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-m8-ds", title: "UFV-M8 Inspector datasheet", meta: "PDF · 3.4 MB", type: "datasheet", href: "/documents/ufv-m8-datasheet.pdf" },
      { id: "doc-m8-therm", title: "Thermal inspection field guide", meta: "PDF · 5.0 MB", type: "manual", href: "/documents/ufv-m8-thermal-guide.pdf" },
    ],
    relatedSlugs: ["ufv-r4-rapid-response", "ufv-v15-surveyor", "ufv-gcs-7"],
    complianceNote:
      "Inspection flights over critical national infrastructure require asset-owner consent and CAAB operating permission within the relevant restricted zone. UFV Systems manages both for contract operations.",
    startingFrom: "US$ 33,400 · CBU, gimbal included",
  },
  {
    id: "plat-r4",
    slug: "ufv-r4-rapid-response",
    sku: "UFV-R4",
    name: "UFV-R4 Rapid Response",
    category: "Multi-Rotor",
    order: 4,
    status: "published",
    updatedAt: "2026-10-14",
    tagline: "Backpack-portable public safety aircraft that launches in 90 seconds.",
    description:
      "A 2.1 kg foldable quadcopter with thermal payload, 55-minute endurance and mesh networking — designed for flood rescue, embankment patrol and police aerial overwatch.",
    overview:
      "When a cyclone makes landfall, the first hour decides outcomes. The R4 folds into a 14-litre backpack, boots from cold in 30 seconds, and provides continuous thermal overwatch for 55 minutes per battery. Two aircraft can be paired over a mesh link so one relays while the other works beyond terrain masking — a common situation along embankments and river chars.",
    procurementModels: ["CBU", "SKD", "CKD"],
    keySpecs: {
      maxFlightTime: "55 min",
      maxPayload: "600 g modular payload",
      controlRange: "12 km mesh relay",
      windResistance: "12 m/s",
      weatherRating: "IP54, all-weather",
    },
    cardMetrics: [
      { label: "Endurance", value: "55 min" },
      { label: "Weight", value: "2.1 kg" },
      { label: "Deploy", value: "90 s" },
    ],
    specGroups: [
      {
        id: "airframe",
        title: "Airframe & Propulsion",
        rows: [
          { label: "Configuration", value: "Quad-rotor, rapid-fold arms" },
          { label: "Wheelbase", value: "468 mm" },
          { label: "MTOW", value: "2.1 kg" },
          { label: "Folded dimensions", value: "265 × 118 × 105 mm" },
          { label: "Propellers", value: "12 in quick-fold" },
          { label: "Deployment time", value: "90 seconds from pack to launch" },
        ],
      },
      {
        id: "performance",
        title: "Performance",
        rows: [
          { label: "Max flight time", value: "55 min", note: "no wind, 25 °C" },
          { label: "Endurance with thermal", value: "46 min" },
          { label: "Max speed", value: "23 m/s" },
          { label: "Wind resistance", value: "12 m/s" },
          { label: "Service ceiling", value: "5,000 m AMSL" },
          { label: "Transmission range", value: "12 km with mesh relay" },
        ],
      },
      {
        id: "payload",
        title: "Payload & Sensing",
        rows: [
          { label: "Payload capacity", value: "600 g modular nose bay" },
          { label: "Default sensor", value: "Dual thermal 640 × 512 + 48 MP zoom" },
          { label: "Spotlight", value: "Optional 1,200 lumen gimbal light" },
          { label: "Speaker", value: "Optional 110 dB PA module" },
          { label: "Mapping mode", value: "Nadir photogrammetry at 2 cm GSD" },
        ],
      },
      {
        id: "avionics",
        title: "Avionics & Data Link",
        rows: [
          { label: "Flight controller", value: "UFV FC-3 Lite" },
          { label: "Control link", value: "Mesh radio, 12 km, AES-256" },
          { label: "Multi-aircraft", value: "Up to 4 aircraft per mesh group" },
          { label: "Live share", value: "Encrypted stream to command post or mobile" },
          { label: "Offline maps", value: "Pre-cached 30,000 km² regional basemap" },
        ],
      },
      {
        id: "power",
        title: "Power",
        rows: [
          { label: "Battery", value: "6S 12,000 mAh smart Li-ion" },
          { label: "Energy", value: "266 Wh" },
          { label: "Swap time", value: "15 seconds" },
          { label: "Field charging", value: "12 V vehicle charger available" },
          { label: "Cold soak", value: "Operates after 24 h at -10 °C" },
        ],
      },
      {
        id: "environment",
        title: "Operating Environment",
        rows: [
          { label: "Ingress protection", value: "IP54" },
          { label: "Operating temperature", value: "-15 °C to 50 °C" },
          { label: "Rain tolerance", value: "Moderate rain, sealed motors" },
          { label: "Night operations", value: "IR illuminator and nav strobes" },
        ],
      },
      {
        id: "supply",
        title: "Supply & Certification",
        rows: [
          { label: "Supply models", value: "CBU / SKD / CKD" },
          { label: "Warranty", value: "12 months" },
          { label: "Institutional package", value: "6-aircraft kit with GCS and spares" },
          { label: "Registration", value: "CAAB registration and remote ID" },
        ],
      },
    ],
    applications: ["Flood search and rescue", "Embankment patrol", "Police aerial overwatch", "Fire and disaster assessment"],
    features: [
      {
        title: "Pack-portable by design",
        description:
          "A single responder carries the aircraft, two batteries, controller and a rugged tablet in a 14-litre pack under 8 kg total.",
      },
      {
        title: "Mesh, not line-of-sight",
        description:
          "Two or more R4 aircraft form a self-healing mesh, extending operational reach around tree lines, embankments and urban blocks.",
      },
      {
        title: "Cold-start reliability",
        description:
          "Pre-heated battery bay and low-temperature cells mean the aircraft boots and holds altitude in the 12 °C dawn window of a winter cyclone response.",
      },
    ],
    payloads: [
      {
        id: "pl-r4-thermal",
        name: "TH-320 thermal nose",
        type: "Thermal",
        description: "640 × 512 thermal with 25° FOV, 8× digital zoom.",
        compatibility: "R4",
      },
      {
        id: "pl-r4-light",
        name: "LT-1200 searchlight",
        type: "Illumination",
        description: "1,200 lumen gimballed spotlight with strobe mode.",
        compatibility: "R4",
      },
    ],
    image: { url: U(IMG.hero, 1400, 1000), alt: "UFV-R4 rapid response drone preparing for a public safety mission", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.hero, 1200, 800), alt: "R4 folded and ready for backpack transport", width: 1200, height: 800 },
      { url: U(IMG.hills, 1200, 800), alt: "Coastal terrain typical of disaster response missions", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-r4-ds", title: "UFV-R4 Rapid Response datasheet", meta: "PDF · 2.9 MB", type: "datasheet", href: "/documents/ufv-r4-datasheet.pdf" },
      { id: "doc-r4-sop", title: "Emergency deployment SOP", meta: "PDF · 1.8 MB", type: "manual", href: "/documents/ufv-r4-sop.pdf" },
    ],
    relatedSlugs: ["ufv-m8-inspector", "ufv-ag25-pro", "ufv-gcs-7"],
    complianceNote:
      "Emergency operations follow CAAB emergency flight notification procedures. Institutional buyers receive a standing-permission template and monthly airspace bulletin.",
    startingFrom: "US$ 11,850 · CBU, thermal included",
  },
  {
    id: "plat-h30",
    slug: "ufv-h30-heavy-lift",
    sku: "UFV-H30",
    name: "UFV-H30 Heavy Lift",
    category: "Multi-Rotor",
    order: 5,
    status: "published",
    updatedAt: "2026-09-30",
    tagline: "30 kg logistics and spreading platform for hard-to-reach terrain.",
    description:
      "A high-thrust hexacopter configured for granular spreading, medical logistics and construction payload delivery across riverine and hilly districts.",
    overview:
      "Some places a truck cannot go in the dry season and a boat cannot reach in the wet. The H30 carries 30 kg across 12 km and back, with a modular underside that accepts a spreader hopper, a cargo hook or a sealed medical case. It is used by agricultural cooperatives for fertiliser in chars, by construction contractors for line-stringing, and by health programmes for cold-chain delivery to island clinics.",
    procurementModels: ["CBU", "SKD", "CKD", "OEM/ODM"],
    keySpecs: {
      maxFlightTime: "28 min (full payload)",
      maxPayload: "30 kg",
      controlRange: "12 km",
      windResistance: "10 m/s",
      weatherRating: "IP54",
    },
    cardMetrics: [
      { label: "Payload", value: "30 kg" },
      { label: "Range", value: "12 km" },
      { label: "MTOW", value: "74 kg" },
    ],
    specGroups: [
      {
        id: "airframe",
        title: "Airframe & Propulsion",
        rows: [
          { label: "Configuration", value: "Hexacopter, quick-fold carbon booms" },
          { label: "Wheelbase", value: "1,860 mm" },
          { label: "MTOW", value: "74 kg" },
          { label: "Empty weight", value: "41 kg" },
          { label: "Motors", value: "6 × 380 kV high-torque" },
          { label: "Propellers", value: "34 in carbon folding" },
        ],
      },
      {
        id: "performance",
        title: "Performance",
        rows: [
          { label: "Endurance full payload", value: "28 min" },
          { label: "Ferry endurance", value: "48 min" },
          { label: "Delivery range", value: "12 km round trip at 30 kg" },
          { label: "Max speed", value: "15 m/s" },
          { label: "Spread width", value: "2–12 m variable" },
          { label: "Wind resistance", value: "10 m/s" },
        ],
      },
      {
        id: "payload",
        title: "Modular Underside",
        rows: [
          { label: "Spreader hopper", value: "30 kg, auger metered" },
          { label: "Cargo hook", value: "25 kg rated, auto-release" },
          { label: "Sealed cargo pod", value: "18 L, insulated, 2–8 °C hold" },
          { label: "Line-stringing rig", value: "Tension-controlled payout" },
          { label: "Change-over time", value: "4 minutes, tool-free" },
        ],
      },
      {
        id: "avionics",
        title: "Avionics & Data Link",
        rows: [
          { label: "Flight controller", value: "UFV FC-3 Heavy, redundant dual bus" },
          { label: "Payload feedback", value: "Load-cell telemetry and release confirmation" },
          { label: "Control range", value: "12 km" },
          { label: "Autonomy", value: "Waypoint delivery with wind compensation" },
        ],
      },
      {
        id: "power",
        title: "Power",
        rows: [
          { label: "Battery", value: "18S 44,000 mAh smart LiPo" },
          { label: "Energy", value: "2,930 Wh" },
          { label: "Swap time", value: "60 seconds, two-person" },
          { label: "Charge time", value: "55 min to 90% (dual charger)" },
        ],
      },
      {
        id: "environment",
        title: "Operating Environment",
        rows: [
          { label: "Ingress protection", value: "IP54" },
          { label: "Operating temperature", value: "-5 °C to 50 °C" },
          { label: "Humidity", value: "Up to 95% RH" },
          { label: "Site requirement", value: "12 × 12 m clear launch area" },
        ],
      },
      {
        id: "supply",
        title: "Supply & Certification",
        rows: [
          { label: "Supply models", value: "CBU / SKD / CKD / OEM-ODM" },
          { label: "Warranty", value: "12 months airframe" },
          { label: "Custom underside", value: "OEM design service available" },
          { label: "Registration", value: "CAAB heavy UAS category support" },
        ],
      },
    ],
    applications: ["Fertiliser spreading in chars", "Medical cold-chain delivery", "Construction line-stringing", "Relief logistics"],
    features: [
      {
        title: "Load-aware flight envelope",
        description:
          "Load cells report actual payload mass at arming, and the controller scales ascent rate, tilt limits and reserve accordingly.",
      },
      {
        title: "Four underside configurations",
        description:
          "Spreader, cargo hook, insulated pod and line-stringing rig swap in four minutes with captive fasteners and a single data connector.",
      },
      {
        title: "Delivery confirmation",
        description:
          "Release events are timestamped, geotagged and photographed, giving programme managers an auditable chain of custody.",
      },
    ],
    payloads: [
      {
        id: "pl-hopper",
        name: "AG-S30 spreader hopper",
        type: "Granular",
        description: "30 kg auger-metered hopper with 2–12 m spread control.",
        compatibility: "H30 · AG25",
      },
      {
        id: "pl-pod",
        name: "MD-18 medical pod",
        type: "Cold chain",
        description: "18 L insulated pod holding 2–8 °C for 90 minutes.",
        compatibility: "H30",
      },
      {
        id: "pl-hook",
        name: "CH-25 cargo hook",
        type: "Logistics",
        description: "25 kg rated auto-release hook with load telemetry.",
        compatibility: "H30",
      },
    ],
    image: { url: U(IMG.field, 1400, 1000), alt: "UFV-H30 heavy lift drone configured for agricultural spreading", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.field, 1200, 800), alt: "Aerial spreading across agricultural land", width: 1200, height: 800 },
      { url: U(IMG.terrace, 1200, 800), alt: "Terrain where ground logistics is difficult", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-h30-ds", title: "UFV-H30 Heavy Lift datasheet", meta: "PDF · 3.1 MB", type: "datasheet", href: "/documents/ufv-h30-datasheet.pdf" },
    ],
    relatedSlugs: ["ufv-ag25-pro", "ufv-m8-inspector", "ufv-core-subsystems"],
    complianceNote:
      "Payload-drop operations require a CAAB drop-zone permission and site-specific risk assessment. UFV Systems provides both for programme clients.",
    startingFrom: "US$ 29,700 · CBU, spreader configured",
  },
  {
    id: "plat-v15s",
    slug: "ufv-v15s-sentinel",
    category: "VTOL & Fixed-Wing",
    sku: "UFV-V15S",
    name: "UFV-V15S Sentinel",
    order: 6,
    status: "published",
    updatedAt: "2026-08-22",
    tagline: "Long-endurance surveillance VTOL for coastal and border patrol.",
    description:
      "An EO/IR fixed-wing VTOL with 4.5-hour endurance, 60 km control radius and encrypted dual-link redundancy, built for maritime and border monitoring under government authority.",
    overview:
      "The Sentinel is the V15 airframe re-engineered around a gimballed EO/IR payload and a hardened communications suite. Endurance is extended to 4.5 hours with the long-range battery set, and the aircraft carries both a directional encrypted link and an iridium backup for operations beyond terrestrial coverage. It is supplied only to authorised government and institutional buyers.",
    procurementModels: ["CBU", "CKD", "OEM/ODM"],
    keySpecs: {
      maxFlightTime: "270 min",
      maxPayload: "4.1 kg EO/IR turret",
      controlRange: "60 km",
      windResistance: "14 m/s",
      weatherRating: "IP55, salt-fog protected",
    },
    cardMetrics: [
      { label: "Endurance", value: "4.5 hr" },
      { label: "Radius", value: "60 km" },
      { label: "Payload", value: "EO/IR" },
    ],
    specGroups: [
      {
        id: "airframe",
        title: "Airframe & Propulsion",
        rows: [
          { label: "Configuration", value: "Quad-lift VTOL, fixed-wing cruise" },
          { label: "Wingspan", value: "2,780 mm" },
          { label: "MTOW", value: "11.4 kg" },
          { label: "Empty weight", value: "7.2 kg" },
          { label: "Salt-fog protection", value: "Conformal coating, sealed connectors" },
          { label: "Assembly time", value: "8 minutes" },
        ],
      },
      {
        id: "performance",
        title: "Performance",
        rows: [
          { label: "Endurance", value: "270 min", note: "long-range battery set" },
          { label: "Range", value: "310 km" },
          { label: "Cruise speed", value: "17 m/s" },
          { label: "Operating radius", value: "60 km with directional link" },
          { label: "Wind tolerance", value: "14 m/s" },
          { label: "Service ceiling", value: "5,500 m AMSL" },
        ],
      },
      {
        id: "payload",
        title: "Surveillance Payload",
        rows: [
          { label: "Turret", value: "Dual EO/IR, 4-axis stabilised" },
          { label: "EO sensor", value: "30× optical zoom, 4K" },
          { label: "IR sensor", value: "640 × 512 MWIR, cooled" },
          { label: "Laser designator", value: "Optional 1,064 nm, eye-safe class" },
          { label: "Metadata", value: "MISB ST 0601 KLV stream" },
        ],
      },
      {
        id: "avionics",
        title: "Avionics & Comms",
        rows: [
          { label: "Autopilot", value: "UFV FC-3S triple-redundant" },
          { label: "Primary link", value: "Directional encrypted, 60 km" },
          { label: "Backup link", value: "Satellite messaging, global" },
          { label: "Encryption", value: "AES-256 with key rotation" },
          { label: "Mission system", value: "Mission-encrypted removable storage" },
        ],
      },
      {
        id: "power",
        title: "Power",
        rows: [
          { label: "Battery", value: "6S 32,000 mAh × 2 smart Li-ion" },
          { label: "Energy", value: "1,420 Wh" },
          { label: "Swap time", value: "2 minutes" },
          { label: "Charge time", value: "70 min to 90%" },
        ],
      },
      {
        id: "environment",
        title: "Operating Environment",
        rows: [
          { label: "Ingress protection", value: "IP55" },
          { label: "Operating temperature", value: "-10 °C to 55 °C" },
          { label: "Salt fog", value: "ASTM B117 tested coating" },
          { label: "Launch", value: "Road, embankment, vessel deck (stabilised)" },
        ],
      },
      {
        id: "supply",
        title: "Supply & Authorization",
        rows: [
          { label: "Supply models", value: "CBU / CKD / OEM-ODM" },
          { label: "Eligibility", value: "Authorised government and institutional buyers only" },
          { label: "Clearances", value: "MoD end-user certificate and CAAB type acceptance" },
          { label: "Warranty", value: "24 months airframe" },
        ],
      },
    ],
    applications: ["Coastal surveillance", "Border monitoring", "Exclusive economic zone patrol", "Disaster damage assessment"],
    features: [
      {
        title: "Four and a half hours on station",
        description:
          "Long-range cells and a cruise-efficient airframe give a single sortie enough endurance to cover a full patrol shift without a landing.",
      },
      {
        title: "Dual-link assurance",
        description:
          "If the primary directional link degrades, the aircraft falls back to satellite messaging and continues the mission on pre-loaded waypoints.",
      },
      {
        title: "Controlled supply",
        description:
          "Supplied only under end-user certification with a documented technology-control plan. No commercial open-market sale.",
      },
    ],
    payloads: [
      {
        id: "pl-eoir",
        name: "EO/IR-4 turret",
        type: "Surveillance",
        description: "4-axis stabilised MWIR and 30× EO with KLV metadata.",
        compatibility: "V15S",
      },
      {
        id: "pl-sar",
        name: "MR-1 maritime radar",
        type: "Detection",
        description: "Lightweight X-band surface search radar for vessel detection.",
        compatibility: "V15S",
      },
    ],
    image: { url: U(IMG.satellite, 1400, 1000), alt: "UFV-V15S Sentinel surveillance aircraft over coastal water", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.satellite, 1200, 800), alt: "Coastal and delta terrain monitored by the Sentinel", width: 1200, height: 800 },
      { url: U(IMG.hills, 1200, 800), alt: "Border terrain surveyed during patrol operations", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-v15s-ds", title: "UFV-V15S Sentinel capability brief", meta: "PDF · 2.4 MB · restricted distribution", type: "datasheet", href: "/documents/ufv-v15s-brief.pdf" },
    ],
    relatedSlugs: ["ufv-v15-surveyor", "ufv-m8-inspector", "ufv-r4-rapid-response"],
    complianceNote:
      "Available to government, defence and authorised institutional buyers only. Supply is subject to Ministry of Defence end-user certification and a signed technology-control agreement.",
    startingFrom: "Price on institutional request",
    badge: "Controlled supply",
  },
  {
    id: "plat-s1",
    slug: "ufv-s1-multispectral",
    sku: "UFV-S1",
    name: "UFV-S1 Multispectral Pod",
    category: "Payloads & GCS",
    order: 7,
    status: "published",
    updatedAt: "2026-09-08",
    tagline: "Calibrated five-band crop and water analytics in a 380-gram pod.",
    description:
      "A five-band multispectral sensor with integrated irradiance sensing, factory radiometric calibration and a published NDVI/NDRE processing chain — cross-compatible across three UFV airframes.",
    overview:
      "Multispectral data is only useful if two flights a month apart are comparable. The S1 solves that with a downwelling irradiance sensor mounted on the airframe, per-unit radiometric calibration stored in firmware, and a published processing chain that produces reflectance-corrected orthomosaics. It mounts on the AG25, M8 and V15 without adapters.",
    procurementModels: ["CBU", "SKD", "OEM/ODM"],
    keySpecs: {
      maxFlightTime: "Airframe dependent",
      maxPayload: "380 g",
      controlRange: "Airframe dependent",
      windResistance: "Airframe dependent",
      weatherRating: "IP53",
    },
    cardMetrics: [
      { label: "Bands", value: "5" },
      { label: "Weight", value: "380 g" },
      { label: "GSD", value: "1.2 cm" },
    ],
    specGroups: [
      {
        id: "payload",
        title: "Sensor",
        rows: [
          { label: "Bands", value: "Blue 475, Green 560, Red 668, Red Edge 717, NIR 842 nm" },
          { label: "Resolution", value: "5 × 3.2 MP global shutter" },
          { label: "GSD at 60 m", value: "1.2 cm per pixel" },
          { label: "Radiometric calibration", value: "Factory per-unit, stored in firmware" },
          { label: "Irradiance sensor", value: "Integrated downwelling reference" },
          { label: "Frame rate", value: "1 fps continuous capture" },
        ],
      },
      {
        id: "mechanical",
        title: "Mechanical & Power",
        rows: [
          { label: "Weight", value: "380 g including mount" },
          { label: "Dimensions", value: "92 × 74 × 58 mm" },
          { label: "Mounts", value: "AG25 belly tray, M8 nose bay, V15 belly bay" },
          { label: "Power", value: "9–26 V airframe bus, 4.5 W" },
          { label: "Storage", value: "128 GB internal, USB-C offload" },
          { label: "Ingress", value: "IP53" },
        ],
      },
      {
        id: "software",
        title: "Processing Chain",
        rows: [
          { label: "Capture planning", value: "Skylink Mission Studio multispectral preset" },
          { label: "Calibration", value: "Reflectance panel or irradiance correction" },
          { label: "Outputs", value: "GeoTIFF reflectance, NDVI, NDRE, NDWI, VARI" },
          { label: "Integration", value: "QGIS, ArcGIS, Agisoft Metashape, Pix4D" },
          { label: "API", value: "REST ingest into UFV Fleet analytics" },
        ],
      },
    ],
    applications: ["Crop health mapping", "Nitrogen prescription", "Irrigation and water stress", "Tea and orchard vigour"],
    features: [
      {
        title: "Comparable across months",
        description:
          "Irradiance correction normalises for the hazy, high-humidity light of the monsoon, so a July and a November flight can be differenced.",
      },
      {
        title: "Three-airframe compatibility",
        description:
          "One pod fits the AG25 sprayer, the M8 inspector and the V15 surveyor without adapters or firmware changes.",
      },
      {
        title: "Published processing chain",
        description:
          "The calibration methodology is documented and versioned, so agronomists can reproduce results without UFV involvement.",
      },
    ],
    payloads: [],
    image: { url: U(IMG.terrace, 1400, 1000), alt: "Multispectral crop analysis over terraced farmland", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.terrace, 1200, 800), alt: "Crop vigour variation visible in multispectral data", width: 1200, height: 800 },
      { url: U(IMG.field, 1200, 800), alt: "Field blocks captured for NDVI analysis", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-s1-ds", title: "UFV-S1 datasheet", meta: "PDF · 1.9 MB", type: "datasheet", href: "/documents/ufv-s1-datasheet.pdf" },
      { id: "doc-s1-cal", title: "Calibration methodology note", meta: "PDF · 1.1 MB", type: "manual", href: "/documents/ufv-s1-calibration.pdf" },
    ],
    relatedSlugs: ["ufv-ag25-pro", "ufv-v15-surveyor", "ufv-m8-inspector"],
    complianceNote:
      "No airspace permission required beyond the host aircraft. Sensor export classification: EAR 6A003 not applicable, commercial imagery sensor.",
    startingFrom: "US$ 6,900 · CBU, calibrated",
  },
  {
    id: "plat-gcs7",
    slug: "ufv-gcs-7",
    sku: "UFV-GCS7",
    name: "UFV-GCS-7 Field Console",
    category: "Payloads & GCS",
    order: 8,
    status: "published",
    updatedAt: "2026-07-19",
    tagline: "Ruggedised ground control station with 7-hour hot-swap battery and dual link.",
    description:
      "A deployable ground control station combining a 1,200-nit display, encrypted dual-band telemetry, mission planning software and vehicle power input in a 6.8 kg case.",
    overview:
      "The GCS-7 is what a field crew actually wants: one box that holds aircraft control, video, mission planning and post-flight review; readable in direct sunlight; runs seven hours on internal batteries; and charges from a vehicle 12 V socket. It supports simultaneous control of up to four aircraft and relays mesh traffic for the R4 fleet.",
    procurementModels: ["CBU", "SKD", "CKD", "OEM/ODM"],
    keySpecs: {
      maxFlightTime: "7 hr internal battery",
      maxPayload: "Controls 4 aircraft",
      controlRange: "25 km with directional antenna",
      windResistance: "IP65 sealed case",
      weatherRating: "IP65, MIL-STD-810H drop tested",
    },
    cardMetrics: [
      { label: "Battery", value: "7 hr" },
      { label: "Brightness", value: "1,200 nit" },
      { label: "Rating", value: "IP65" },
    ],
    specGroups: [
      {
        id: "display",
        title: "Display & Compute",
        rows: [
          { label: "Screen", value: "15.6 in, 1,920 × 1,080, 1,200 nit" },
          { label: "Touch", value: "10-point capacitive, glove capable" },
          { label: "Processor", value: "8-core, 16 GB RAM, 1 TB NVMe" },
          { label: "GPU", value: "Discrete, on-board photogrammetry capable" },
          { label: "OS", value: "Hardened Linux with signed updates" },
        ],
      },
      {
        id: "comms",
        title: "Communications",
        rows: [
          { label: "Telemetry", value: "Dual-band 2.4/5.8 GHz, AES-256" },
          { label: "Range", value: "25 km with directional antenna" },
          { label: "Video", value: "HD downlink, 1080p60" },
          { label: "Cellular", value: "Dual SIM 4G/5G for cloud sync" },
          { label: "Mesh", value: "R4 mesh group relay, 4 aircraft" },
          { label: "Encryption", value: "Hardware keystore, remote wipe" },
        ],
      },
      {
        id: "power",
        title: "Power & Environment",
        rows: [
          { label: "Internal battery", value: "Dual hot-swap, 7 hr total" },
          { label: "External input", value: "9–32 V DC, vehicle socket" },
          { label: "Operating temperature", value: "-15 °C to 55 °C" },
          { label: "Ingress", value: "IP65 closed" },
          { label: "Drop rating", value: "MIL-STD-810H, 1.2 m" },
          { label: "Weight", value: "6.8 kg with batteries" },
        ],
      },
      {
        id: "software",
        title: "Software",
        rows: [
          { label: "Mission planning", value: "UFV Skylink Mission Studio" },
          { label: "Live ops", value: "Multi-aircraft map, telemetry, video tiles" },
          { label: "Airspace", value: "Offline CAAB zone layer, NOTAM cache" },
          { label: "Logs", value: "Auto-generated mission report and CSV export" },
          { label: "Fleet sync", value: "Encrypted upload to UFV Fleet console" },
        ],
      },
    ],
    applications: ["Multi-aircraft operations", "Survey mission planning", "Emergency command post", "Training academy instruction"],
    features: [
      {
        title: "Readable at noon",
        description:
          "A 1,200-nit bonded display with anti-reflective coating stays legible in the flat, high-glare light of a Bangladesh field at midday.",
      },
      {
        title: "Four aircraft, one operator",
        description:
          "Mission Studio tiles up to four live aircraft with independent video and shared geofence, with one-click handover between them.",
      },
      {
        title: "Field-serviceable",
        description:
          "Batteries, antenna and SSD are tool-free replaceable; the case lid carries a spare antenna set and a printed quick-reference card.",
      },
    ],
    payloads: [],
    image: { url: U(IMG.lab, 1400, 1000), alt: "UFV-GCS-7 rugged ground control station in an integration lab", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.lab, 1200, 800), alt: "Ground control station hardware on an assembly bench", width: 1200, height: 800 },
      { url: U(IMG.engineer, 1200, 800), alt: "Engineer commissioning avionics for a field console", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-gcs-ds", title: "UFV-GCS-7 datasheet", meta: "PDF · 2.6 MB", type: "datasheet", href: "/documents/ufv-gcs7-datasheet.pdf" },
      { id: "doc-gcs-man", title: "GCS-7 setup and field guide", meta: "PDF · 4.4 MB", type: "manual", href: "/documents/ufv-gcs7-manual.pdf" },
    ],
    relatedSlugs: ["ufv-core-subsystems", "ufv-m8-inspector", "ufv-r4-rapid-response"],
    complianceNote:
      "Radio equipment is type-approved for use in Bangladesh under BTRC licensing. Export variants are configured to destination-country spectrum rules.",
    startingFrom: "US$ 12,400 · CBU, software licence included",
  },
  {
    id: "plat-core",
    slug: "ufv-core-subsystems",
    sku: "UFV-CORE",
    name: "Airframes, Avionics & GCS Kits",
    category: "Payloads & GCS",
    order: 9,
    status: "published",
    updatedAt: "2026-06-11",
    tagline: "Carbon airframes, flight controllers, smart batteries and spares at kit level.",
    description:
      "The component catalog behind every UFV aircraft: 3K carbon airframe sets, FC-3 flight controllers, smart BMS packs, ESCs, telemetry radios and ground station hardware — supplied in bulk or to OEM specification.",
    overview:
      "Every airframe UFV flies is built from parts we also sell. That catalogue is available as individual line items or bundled assembly kits for partners building their own platforms: carbon plate and tube sets cut on our CNC, FC-3 flight controllers with UFV firmware, smart BMS packs with per-cell telemetry, and the harnesses and connectors that survive a monsoon season. Minimum order quantities start at single units for evaluation and scale to container-level for OEM programs.",
    procurementModels: ["CKD", "OEM/ODM"],
    keySpecs: {
      maxFlightTime: "Component dependent",
      maxPayload: "Component dependent",
      controlRange: "Up to 25 km with GCS-7",
      windResistance: "Component dependent",
      weatherRating: "IP54–IP67 by component",
    },
    cardMetrics: [
      { label: "Composites", value: "3K carbon" },
      { label: "Power packs", value: "Smart BMS" },
      { label: "Supply", value: "CKD / OEM" },
    ],
    specGroups: [
      {
        id: "airframes",
        title: "Airframe Components",
        rows: [
          { label: "Material", value: "3K woven carbon-fibre prepreg, 1.2 mm plate" },
          { label: "Tube sets", value: "16–40 mm roll-wrapped, alloy inserts" },
          { label: "Finish", value: "Matte clear coat or customer livery" },
          { label: "Tolerance", value: "± 0.15 mm CNC routed" },
          { label: "Custom design", value: "OEM airframe design service" },
          { label: "MOQ", value: "1 set evaluation, 25 sets production" },
        ],
      },
      {
        id: "avionics",
        title: "Avionics",
        rows: [
          { label: "Flight controller", value: "FC-3 (multi-rotor) / FC-3 FW (VTOL)" },
          { label: "Processor", value: "Dual-core 480 MHz, 2 MB flash" },
          { label: "Sensors", value: "Triple IMU, dual barometer, magnetometer" },
          { label: "Firmware", value: "UFV Ardupilot-derived, signed builds" },
          { label: "ESC", value: "80 A / 120 A FOC, sealed" },
          { label: "Telemetry", value: "900 MHz / 2.4 GHz / 4G modules" },
        ],
      },
      {
        id: "power",
        title: "Power Systems",
        rows: [
          { label: "Battery packs", value: "6S–18S LiPo and Li-ion, 12–44 Ah" },
          { label: "BMS", value: "Per-cell voltage, temperature, cycle logging" },
          { label: "Connectors", value: "AS150 / XT90 anti-spark" },
          { label: "Chargers", value: "1,000 W / 3,000 W parallel capable" },
          { label: "Certification", value: "UN38.3 transport test reports supplied" },
        ],
      },
      {
        id: "supply",
        title: "Commercial",
        rows: [
          { label: "Supply models", value: "CKD kits / OEM-ODM line supply" },
          { label: "Lead time", value: "2–4 weeks for catalog items" },
          { label: "Warranty", value: "6 months on electronics, 12 on airframes" },
          { label: "Documentation", value: "BOM, drawings, assembly and test sheets" },
          { label: "Export", value: "HS 8807 parts documentation available" },
        ],
      },
    ],
    applications: ["Partner assembly programs", "University lab kits", "OEM platform development", "Field spares and repairs"],
    features: [
      {
        title: "Single-source BOM",
        description:
          "Airframe, avionics, power and harness parts ship from one bill of materials with matched connectors and torque specifications.",
      },
      {
        title: "Documented and repeatable",
        description:
          "Every kit includes drawings, assembly sequence, test criteria and a serial-numbered traceability sheet.",
      },
      {
        title: "Evaluation to production",
        description:
          "Order a single evaluation set, then scale to 25-unit and container-level batches without requalification.",
      },
    ],
    payloads: [],
    image: { url: U(IMG.lab, 1400, 1000), alt: "Carbon fibre airframe components and avionics on an assembly bench", width: 1400, height: 1000 },
    gallery: [
      { url: U(IMG.lab, 1200, 800), alt: "Avionics integration bench at the Gazipur works", width: 1200, height: 800 },
      { url: U(IMG.engineer, 1200, 800), alt: "Technician assembling a flight controller harness", width: 1200, height: 800 },
    ],
    documents: [
      { id: "doc-core-cat", title: "Component catalogue 2026", meta: "PDF · 8.7 MB", type: "catalog", href: "/documents/ufv-component-catalogue.pdf" },
      { id: "doc-core-bom", title: "Sample aircraft BOM", meta: "XLSX · 240 KB", type: "catalog", href: "/documents/ufv-sample-bom.xlsx" },
    ],
    relatedSlugs: ["ufv-gcs-7", "ufv-h30-heavy-lift", "ufv-m8-inspector"],
    complianceNote:
      "Component exports follow HS 8807 documentation. Battery packs ship with UN38.3 test summaries and IATA-compliant packaging.",
    startingFrom: "US$ 460 · evaluation airframe set",
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const platformSlugs = products.map((p) => p.slug);

export const featuredPlatformSlugs = [
  "ufv-ag25-pro",
  "ufv-v15-surveyor",
  "ufv-m8-inspector",
  "ufv-core-subsystems",
];
