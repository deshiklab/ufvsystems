import type { Industry } from "@/types/cms";

const img = (id: string, w = 1400, h = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const industries: Industry[] = [
  {
    id: "ind-agri",
    slug: "precision-agriculture",
    key: "agri",
    name: "Precision Agriculture",
    shortName: "Agriculture",
    order: 1,
    status: "published",
    updatedAt: "2026-11-12",
    eyebrow: "Precision Agriculture",
    headline: "Crop protection at 14 hectares an hour, with 30% less chemical in the ground.",
    description:
      "Aerial spraying, granular spreading and multispectral crop analytics for paddy, tea, jute and orchard estates — with as-applied mapping and DAE-coordinated chemical handling.",
    body: [
      "Bangladesh applies more pesticide per hectare than almost any country in the region, and most of it is applied by knapsack sprayer on foot. Worker exposure is high, drift control is poor and coverage across a paddy block is uneven by the time the operator reaches the far bund. Aerial application changes all three variables at once: consistent droplet size, radar-locked nozzle height and a digital record of what was applied where.",
      "Our agricultural programme runs as an operating service rather than an equipment sale. Estate managers tell us the block, the crop stage and the treatment; we handle airspace permission, chemical mix review with the estate agronomist, flight operations and the as-applied report. For estates with their own crews, the same result comes from an AG25 Pro purchase with academy training and an AMC.",
      "The analytics layer is where the economics improve further. Multispectral capture at 1.2 cm ground resolution identifies nitrogen stress, waterlogging and pest pressure block by block, which converts a blanket spray decision into a variable-rate prescription. Estates running this cycle typically cut total active ingredient by a quarter to a third across a season without yield loss.",
    ],
    image: {
      url: img("photo-1625246333195-78d9c38ad449"),
      alt: "Rice terraces and farmland surveyed for precision agriculture operations",
      width: 1400,
      height: 1000,
    },
    metrics: [
      { label: "Coverage per aircraft-hour", value: "14 ha" },
      { label: "Chemical reduction", value: "25–35%" },
      { label: "Water saving vs. knapsack", value: "≈90%" },
    ],
    useCases: [
      {
        title: "Paddy block spraying",
        description:
          "Radar-locked 5-metre swaths over transplanted paddy, holding nozzle height within 15 cm across bunds and irrigation channels.",
      },
      {
        title: "Tea estate pest cycles",
        description:
          "Targeted application across steep, terraced tea sections where knapsack crews cannot maintain even coverage or safe intervals.",
      },
      {
        title: "Variable-rate fertiliser",
        description:
          "Granular spreading and prescription maps derived from multispectral stress indices, reducing blanket urea application.",
      },
      {
        title: "Crop health analytics",
        description:
          "Five-band reflectance capture producing NDVI, NDRE and NDWI layers for agronomist review within 24 hours of flight.",
      },
    ],
    deliverables: [
      "As-applied coverage map with rate log",
      "Multispectral orthomosaic and vegetation indices",
      "Chemical usage and disposal summary",
      "Block-level yield-risk observations",
    ],
    recommendedPlatformSlugs: ["ufv-ag25-pro", "ufv-s1-multispectral", "ufv-h30-heavy-lift"],
    serviceMode: ["DaaS per hectare", "Fleet lease with crew", "CBU purchase + training + AMC"],
  },
  {
    id: "ind-gis",
    slug: "surveying-gis-river-morphology",
    key: "gis",
    name: "Surveying, GIS & River Morphology",
    shortName: "Survey & GIS",
    order: 2,
    status: "published",
    updatedAt: "2026-11-06",
    eyebrow: "Surveying, GIS & River Morphology",
    headline: "Centimetre-accurate terrain models for a delta that redraws itself every monsoon.",
    description:
      "PPK/RTK photogrammetry and LiDAR survey for cadastral mapping, embankment monitoring, char accretion and flood-risk modelling — delivered as GIS-ready data, not just images.",
    body: [
      "Bangladesh's three great river systems move millions of tonnes of sediment each year. Embankments that protected a union in June may sit 40 metres from the channel by October. Traditional total-station survey cannot keep pace with that rate of change, and satellite imagery lacks the vertical accuracy needed for hydraulic modelling of a flood plain that slopes by centimetres per kilometre.",
      "A VTOL survey aircraft closes that gap. Launching from an embankment crest without a runway, the V15 covers 1,800 hectares in a single 150-minute sortie at 2.5 cm ground sampling distance, with PPK correction delivering vertical accuracy inside 2.5 cm. Repeat flights across a season produce a difference surface that quantifies erosion and accretion in cubic metres, reach by reach.",
      "Deliverables are built for the engineers and hydrologists who consume them: classified LAS point clouds, DSM and DTM rasters, contour sets at client-specified intervals, and cross-section profiles exported to the modelling software already in use. Everything carries the coordinate reference system and accuracy statement required for regulatory submission.",
    ],
    image: {
      url: img("photo-1470071459604-3b5ec3a7fe05"),
      alt: "River basin and delta terrain captured for aerial survey and GIS analysis",
      width: 1400,
      height: 1000,
    },
    metrics: [
      { label: "Vertical accuracy", value: "± 2.5 cm" },
      { label: "Coverage per sortie", value: "1,800 ha" },
      { label: "Point density (LiDAR)", value: "≥ 120 pts/m²" },
    ],
    useCases: [
      {
        title: "Cadastral and land records",
        description:
          "High-resolution orthomosaics and boundary extraction to support land record modernisation and dispute resolution.",
      },
      {
        title: "Embankment condition survey",
        description:
          "Cross-section comparison and crest-settlement detection across flood-control embankments before and after monsoon.",
      },
      {
        title: "River erosion monitoring",
        description:
          "Repeat-pass change detection quantifying bank-line retreat, char accretion and channel migration in cubic metres.",
      },
      {
        title: "Urban and infrastructure corridors",
        description:
          "Corridor mapping for highway, rail and utility route selection with existing-condition baseline for construction claims.",
      },
    ],
    deliverables: [
      "Orthomosaic GeoTIFF at 2.5 cm GSD",
      "Classified LAS / LAZ point cloud",
      "DSM, DTM and contour datasets",
      "Cross-section profiles and volume calculations",
    ],
    recommendedPlatformSlugs: ["ufv-v15-surveyor", "ufv-s1-multispectral", "ufv-gcs-7"],
    serviceMode: ["DaaS per km²", "Aircraft lease (dry or wet)", "CBU purchase + processing pipeline"],
  },
  {
    id: "ind-energy",
    slug: "energy-industrial-inspection",
    key: "energy",
    name: "Energy & Industrial Inspection",
    shortName: "Energy & Inspection",
    order: 3,
    status: "published",
    updatedAt: "2026-10-30",
    eyebrow: "Energy & Industrial Inspection",
    headline: "Six times faster than climbing crews, with a thermal record that survives audit.",
    description:
      "Radiometric thermal and optical inspection of transmission lines, solar plants, telecom towers, bridges and pipelines — asset-indexed, defect-classified and audit-ready.",
    body: [
      "A transmission tower inspection by climbing crew takes two to three hours, requires a shutdown window and puts a technician at height. The same tower takes nine minutes by aircraft, needs no outage, and produces a radiometric dataset that can be re-examined years later. Multiply that across a 400-kilometre line and the case makes itself.",
      "The technical challenge is not flight, it is data structure. A thermal video of 1,200 towers is not an inspection. We index every frame to an asset register — tower number, phase, fitting type, side — so a hotspot becomes a work order rather than a timestamp. AI pre-screening flags candidate defects with a confidence score, and a certified thermographer confirms or rejects each one before it reaches the client report.",
      "For solar assets the same pipeline works at module string level, identifying underperforming strings, bypass-diode failures and soiling patterns. For telecom and industrial sites we add structural close-in imaging of mounts, guying and corrosion, producing a condition grade per asset that feeds directly into maintenance planning.",
    ],
    image: {
      url: img("photo-1466611653911-95081537e5b7"),
      alt: "Power generation and transmission infrastructure inspected by UFV aircraft",
      width: 1400,
      height: 1000,
    },
    metrics: [
      { label: "Inspection speed", value: "6× climbing crew" },
      { label: "Thermal resolution", value: "< 40 mK NETD" },
      { label: "Assets per day", value: "180–240 towers" },
    ],
    useCases: [
      {
        title: "Transmission and distribution lines",
        description:
          "Insulator hotspots, clamp corrosion, conductor damage and vegetation encroachment indexed by tower and phase.",
      },
      {
        title: "Solar PV thermography",
        description:
          "String-level thermal mapping identifying hot spots, diode failures, soiling and string mismatch across utility-scale plants.",
      },
      {
        title: "Telecom tower condition",
        description: "Mount, guy-wire and antenna condition grading with structural close-in imaging at height.",
      },
      {
        title: "Bridge and pipeline survey",
        description:
          "Under-deck access without scaffolding or lane closure, delivering a condition baseline for asset-management systems.",
      },
    ],
    deliverables: [
      "Asset-indexed thermal and optical image set",
      "Defect register with severity classification",
      "Prioritised repair recommendation",
      "Condition grade per asset for maintenance planning",
    ],
    recommendedPlatformSlugs: ["ufv-m8-inspector", "ufv-v15s-sentinel", "ufv-gcs-7"],
    serviceMode: ["DaaS per asset", "Annual inspection retainer", "CBU purchase + analyst training"],
  },
  {
    id: "ind-public",
    slug: "public-safety-disaster-response",
    key: "public",
    name: "Public Safety & Disaster Response",
    shortName: "Public Safety",
    order: 4,
    status: "published",
    updatedAt: "2026-10-21",
    eyebrow: "Public Safety, Disaster & Defence",
    headline: "First aerial picture within the hour, not the day after the water recedes.",
    description:
      "Rapid-deployment mapping and thermal search capability for flood, cyclone, fire and civil-defence operations, with pre-cached basemaps and encrypted command-post streaming.",
    body: [
      "In a cyclone response the information bottleneck is almost never the aircraft — it is the time it takes to get eyes over a flooded union, and the time it takes to turn what those eyes see into an allocation decision. Our standby capability is built around that constraint: aircraft staged in the coastal corridor during the season, pre-cached basemaps covering the vulnerable districts, and a briefing pack that follows within hours of first light.",
      "For search and rescue, the R4's thermal payload and mesh networking matter more than raw endurance. Two aircraft form a relay so a search sector behind an embankment or tree line stays covered, and the live thermal feed streams encrypted to a command post tablet rather than being reviewed after landing.",
      "For damage assessment, the deliverable is deliberately simple: a georeferenced footprint of affected structures and standing water, updated daily, that a district officer can overlay on their own administrative boundaries. Where a full GIS team is unavailable, we provide the overlay as a PDF map series alongside the raw data.",
    ],
    image: {
      url: img("photo-1508614589041-895b88991e3e"),
      alt: "Public safety UAV prepared for rapid deployment in a coastal district",
      width: 1400,
      height: 1000,
    },
    metrics: [
      { label: "Mobilisation after event", value: "< 24 h" },
      { label: "Search sector per hour", value: "12 km²" },
      { label: "Live stream encryption", value: "AES-256" },
    ],
    useCases: [
      {
        title: "Flood extent mapping",
        description:
          "Daily georeferenced flood footprint overlaid on administrative boundaries for district-level response allocation.",
      },
      {
        title: "Cyclone damage assessment",
        description:
          "Structure-level damage classification within 36 hours of landfall to prioritise relief and shelter distribution.",
      },
      {
        title: "Thermal search and rescue",
        description:
          "Grid search with thermal payload and mesh relay, live-streamed to command post with sector bookkeeping.",
      },
      {
        title: "Fire and industrial incident",
        description:
          "Overwatch thermal imaging of fire fronts, hot spots and structural collapse risk from a safe standoff distance.",
      },
    ],
    deliverables: [
      "Daily affected-area footprint (GeoJSON + PDF)",
      "Structure damage classification",
      "Search sector imagery with coverage log",
      "Situation brief for command staff",
    ],
    recommendedPlatformSlugs: ["ufv-r4-rapid-response", "ufv-m8-inspector", "ufv-v15s-sentinel"],
    serviceMode: ["Seasonal standby retainer", "Emergency mobilisation", "Institutional fleet supply"],
  },
  {
    id: "ind-academic",
    slug: "academic-research-labs",
    key: "academic",
    name: "Academic Research & Labs",
    shortName: "Academia",
    order: 5,
    status: "published",
    updatedAt: "2026-09-25",
    eyebrow: "Training & Academic Labs",
    headline: "Labs that produce graduates who can build an airframe, not just fly one.",
    description:
      "Turnkey drone R&D and robotics laboratories for engineering universities, polytechnics and TVET institutes — equipment, curriculum, instructor training and a first-year support agreement.",
    body: [
      "A university that buys six drones gets a flight club. A university that installs a laboratory gets a research programme, an industry pipeline and a reason for accreditation bodies to take its aerospace curriculum seriously. The difference is not the aircraft — it is the bench, the instrumentation, the documented curriculum and the instructor who can teach from it.",
      "Our turnkey lab package is built from the same components the Gazipur works uses in production: carbon plate and tube sets, FC-3 flight controllers, a thrust test bench, a soldering and harness station, calibrated multispectral sensors and two GCS consoles. Alongside the hardware sits a 14-module curriculum mapped to a 12-week semester, lab manuals, assessment rubrics, and a week of instructor certification.",
      "Institutions that need research output rather than coursework start with the same lab and add a sponsored research track: a defined project scope, access to our flight-test range at Bhola, and co-authorship arrangements on any published results. That track has produced work on river-bank erosion detection and low-cost multispectral calibration.",
    ],
    image: {
      url: img("photo-1581092918056-0c4c3acd3789"),
      alt: "Engineering students and technicians working in a drone robotics laboratory",
      width: 1400,
      height: 1000,
    },
    metrics: [
      { label: "Lab installations", value: "17" },
      { label: "Curriculum modules", value: "14" },
      { label: "Instructor training", value: "5 days" },
    ],
    useCases: [
      {
        title: "Aerospace and ME departments",
        description:
          "Airframe design, composite fabrication and structural testing modules supported by a thrust bench and load rig.",
      },
      {
        title: "EEE and CSE programs",
        description:
          "Avionics, embedded flight control and computer-vision modules with hardware-in-the-loop simulation.",
      },
      {
        title: "TVET and polytechnic institutes",
        description:
          "Assembly, soldering to IPC standards and maintenance technician pathways with practical assessment records.",
      },
      {
        title: "Sponsored research",
        description:
          "Defined research projects with flight-test range access and co-authorship on published findings.",
      },
    ],
    deliverables: [
      "Lab layout, equipment and commissioning",
      "14-module curriculum and lab manuals",
      "Instructor certification for 4 staff",
      "First-year support and calibration service",
    ],
    recommendedPlatformSlugs: ["ufv-core-subsystems", "ufv-gcs-7", "ufv-s1-multispectral"],
    serviceMode: ["Turnkey lab package", "Equipment-only supply", "Sponsored research track"],
  },
];

export const industriesByKey = Object.fromEntries(industries.map((i) => [i.key, i]));
