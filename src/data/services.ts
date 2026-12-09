import type { MemorandumObject, ServicePillar } from "@/types/cms";

/**
 * The full eleven-object memorandum, retained verbatim in structure so the
 * site can prove complete coverage without exposing the legal text to visitors.
 * Phase 2: CMS "Memorandum Object" collection.
 */
export const memorandumObjects: MemorandumObject[] = [
  {
    number: 1,
    title: "UAV research, design and manufacturing",
    summary:
      "Research, design and development of unmanned aerial vehicles, airframes, avionics, propulsion and battery systems, together with assembly plants in EPZ and Hi-Tech Park facilities.",
  },
  {
    number: 2,
    title: "Platform, subsystem and parts trade",
    summary:
      "Import, export, purchase and sale of complete drones, custom platforms, sensors, ground control stations and spare parts in CBU, CKD and SKD configurations.",
  },
  {
    number: 3,
    title: "After-sales service, diagnostics and MRO",
    summary:
      "After-sales support, diagnostic laboratories, maintenance, repair and overhaul, annual maintenance contracts and authorised regional service partnership.",
  },
  {
    number: 4,
    title: "Training institute and certification",
    summary:
      "Operation of a drone training institute offering remote pilot certification and engineering courses in assembly, maintenance and overhaul.",
  },
  {
    number: 5,
    title: "Commercial aerial service operations",
    summary:
      "Precision agriculture, cadastral and LiDAR surveying, river erosion and flood mapping, infrastructure inspection and disaster response services.",
  },
  {
    number: 6,
    title: "Autonomous software, AI and UTM",
    summary:
      "Flight-control firmware, AI and computer-vision analytics, unmanned traffic management, cloud telemetry, GIS and IoT system integration.",
  },
  {
    number: 7,
    title: "Equipment leasing and subscription access",
    summary:
      "Leasing, rental and subscription-based access to drones, payloads and associated ground equipment with or without operating crew.",
  },
  {
    number: 8,
    title: "Institutional, government and defence supply",
    summary:
      "Supply of surveillance, emergency response and airspace safety systems to government, defence and institutional buyers under applicable clearances.",
  },
  {
    number: 9,
    title: "Turnkey laboratories and technical consultancy",
    summary:
      "Establishment of turnkey R&D and academic robotics laboratories, plus feasibility, regulatory and technical consultancy engagements.",
  },
  {
    number: 10,
    title: "OEM/ODM partnerships, technology transfer and IP",
    summary:
      "Original equipment and design manufacturing partnerships, technology transfer arrangements, licensing and intellectual property development.",
  },
  {
    number: 11,
    title: "Joint ventures, investment and industrial collaboration",
    summary:
      "Formation of joint ventures, participation in strategic industrial collaboration and engagement with equity investors and export partners.",
  },
];

const img = (id: string, w = 1400, h = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const servicePillars: ServicePillar[] = [
  {
    id: "pillar-01",
    slug: "uav-engineering-manufacturing",
    number: "01",
    title: "UAV R&D, Custom Engineering & Manufacturing",
    shortTitle: "R&D & Manufacturing",
    shortTagline: "Airframes, avionics and export-ready assembly",
    division: "Engineering & Manufacturing",
    order: 1,
    status: "published",
    updatedAt: "2026-11-20",
    memorandumObjects: [1, 2, 10],
    description:
      "Indigenous design and precision fabrication of multi-rotor, fixed-wing and VTOL platforms. We engineer carbon-fibre airframes, avionics, smart battery packs and custom payloads — supplying CBU units, SKD/CKD kits and OEM/ODM manufacturing for domestic and export markets.",
    capabilities: [
      {
        id: "cap-airframes",
        title: "Airframe design & composite fabrication",
        description:
          "CAD-to-flight airframe development in 3K carbon prepreg, with in-house CNC routing, roll-wrapped booms, bonding jigs and static load testing to 2.5× design limit load.",
        deliverables: ["Structural design package", "Tooling and moulds", "Static and vibration test report"],
      },
      {
        id: "cap-avionics",
        title: "Avionics integration & flight firmware",
        description:
          "Flight controller hardware selection, harness fabrication, sensor boresighting and firmware configuration against the mission profile — including redundant IMU and dual-GNSS architectures.",
        deliverables: ["Harness drawings", "Configured firmware build", "Boresight calibration record"],
      },
      {
        id: "cap-batteries",
        title: "Smart battery packs & power systems",
        description:
          "Custom LiPo and Li-ion pack assembly with per-cell BMS telemetry, thermal modelling for 45 °C ambient operation, UN38.3 transport certification and cycle-life validation.",
        deliverables: ["Pack design and BMS firmware", "UN38.3 test summary", "Cycle-life dataset"],
      },
      {
        id: "cap-payloads",
        title: "Custom payload engineering",
        description:
          "Integration of third-party and bespoke sensors — multispectral, LiDAR, thermal, gas detection and cargo mechanisms — with power, data and stabilisation engineering.",
        deliverables: ["Payload interface spec", "Power budget", "Integration test report"],
      },
      {
        id: "cap-assembly",
        title: "Assembly lines: CBU, SKD and CKD",
        description:
          "Gazipur integration floor running parallel CBU, SKD and CKD lines with serialised traceability, torque-recorded fastening and stage-gate quality inspection.",
        deliverables: ["Factory acceptance test", "Serial traceability sheet", "Packing and export documentation"],
      },
      {
        id: "cap-oem",
        title: "OEM/ODM & technology transfer",
        description:
          "Private-label manufacturing and joint design programs, including tooling development, firmware provisioning under partner brand and structured technology-transfer schedules.",
        deliverables: ["Program schedule", "Technology transfer plan", "Localisation roadmap"],
      },
    ],
    deliverables: [
      "Design and analysis packages",
      "Flight-tested CBU platforms",
      "SKD / CKD assembly kits",
      "OEM / ODM production runs",
      "Serialised quality records",
    ],
    targetClients: [
      "Export distributors and regional OEMs",
      "Government procurement agencies",
      "Enterprise fleet operators",
      "Defence and security programs",
      "Universities and research institutes",
    ],
    icon: "Factory",
    image: {
      url: img("photo-1581092160562-40aa08e78837"),
      alt: "Carbon-fibre airframe assembly at the UFV Systems integration works",
      width: 1400,
      height: 1000,
    },
    stats: [
      { label: "Local value-add (SKD)", value: "≈55%" },
      { label: "Assembly floor", value: "18,000 ft²" },
    ],
    cta: { label: "Review manufacturing capability", href: "/products" },
  },
  {
    id: "pillar-02",
    slug: "commercial-daas-leasing",
    number: "02",
    title: "Commercial Drone-as-a-Service (DaaS) & Fleet Leasing",
    shortTitle: "DaaS & Fleet Leasing",
    shortTagline: "Aerial operations without capital expenditure",
    division: "Field Operations",
    order: 2,
    status: "published",
    updatedAt: "2026-11-09",
    memorandumObjects: [5, 7],
    description:
      "Turnkey aerial operations and flexible equipment leasing without CapEx overhead. Serving precision agriculture, 3D LiDAR topographic mapping, river erosion monitoring, powerline inspection and disaster response.",
    capabilities: [
      {
        id: "cap-agri-ops",
        title: "Precision agriculture operations",
        description:
          "Per-hectare spray and spread programmes with licensed pilots, chemical-mix advisory, CAAB agricultural permission and DAE coordination, reported by field block.",
        deliverables: ["Application map and as-applied log", "Coverage QA report", "Chemical usage summary"],
      },
      {
        id: "cap-survey",
        title: "Survey, LiDAR and cadastral mapping",
        description:
          "PPK/RTK aerial survey delivering orthomosaics, digital surface and terrain models, classified point clouds and cadastral-grade boundary extraction to ±2 cm.",
        deliverables: ["Orthomosaic GeoTIFF", "Classified LAS point cloud", "DSM / DTM and contour set"],
      },
      {
        id: "cap-river",
        title: "River morphology and flood modelling",
        description:
          "Repeat-pass capture of embankments, chars and flood plains to quantify erosion, accretion and bank-line movement across a monsoon cycle for engineers and hydrologists.",
        deliverables: ["Change-detection layers", "Bank-line movement dataset", "Cross-section profiles"],
      },
      {
        id: "cap-inspection",
        title: "Infrastructure and utility inspection",
        description:
          "Transmission line, solar plant, telecom tower, bridge and pipeline inspection with radiometric thermography, defect indexing and AI-assisted anomaly flagging.",
        deliverables: ["Asset-indexed image set", "Thermal defect register", "Priority repair list"],
      },
      {
        id: "cap-disaster",
        title: "Disaster response and rapid mapping",
        description:
          "Standby mobilisation within 24 hours of a cyclone or flood event, with pre-cached basemaps, thermal search grids and daily damage-assessment products.",
        deliverables: ["Rapid damage footprint", "Search-sector imagery", "Situation brief"],
      },
      {
        id: "cap-lease",
        title: "Equipment leasing and subscription fleets",
        description:
          "Monthly or seasonal access to aircraft, payloads and ground stations with maintenance, insurance and firmware updates bundled into a single operating cost.",
        deliverables: ["Fleet allocation schedule", "Included maintenance cover", "Replacement pool"],
      },
    ],
    deliverables: [
      "Per-hectare and per-kilometre pricing",
      "Licensed pilot and observer crew",
      "CAAB clearance handling",
      "Processed GIS and inspection data",
      "Monthly operations reporting",
    ],
    targetClients: [
      "Agro-estates and cooperatives",
      "Survey and engineering consultancies",
      "Power utilities and telecom operators",
      "Development agencies and NGOs",
      "Government disaster authorities",
    ],
    icon: "Compass",
    image: {
      url: img("photo-1500382017468-9049fed747ef"),
      alt: "Aerial view of agricultural land surveyed during a DaaS mapping mission",
      width: 1400,
      height: 1000,
    },
    stats: [
      { label: "Typical mobilisation", value: "10–14 days" },
      { label: "Seasonal coverage", value: "120,000 ha" },
    ],
    cta: { label: "Plan an operations contract", href: "/contact?intent=daas_rental" },
  },
  {
    id: "pillar-03",
    slug: "autonomous-software-utm",
    number: "03",
    title: "Autonomous Software, AI, IoT & UTM Systems",
    shortTitle: "Software, AI & UTM",
    shortTagline: "Firmware, computer vision and fleet intelligence",
    division: "Digital & Autonomy",
    order: 3,
    status: "published",
    updatedAt: "2026-11-15",
    memorandumObjects: [6],
    description:
      "Proprietary flight-control firmware, computer-vision analytics, cloud telemetry portals and Unmanned Traffic Management (UTM) platforms engineered for automated beyond-visual-line-of-sight (BVLOS) fleet intelligence.",
    capabilities: [
      {
        id: "cap-firmware",
        title: "Flight-control firmware and autonomy stack",
        description:
          "UFV Ardupilot-derived firmware with signed builds, adaptive terrain following, wind-compensated navigation and failsafe hierarchies validated in hardware-in-the-loop simulation.",
        deliverables: ["Signed firmware release", "HIL validation report", "Configuration baseline"],
      },
      {
        id: "cap-vision",
        title: "AI computer vision and defect analytics",
        description:
          "Onboard and cloud inference pipelines for insulator defects, hot-spots, crop stress, encroachment and vessel detection, with human-in-the-loop review and confidence scoring.",
        deliverables: ["Trained model package", "Annotated detection output", "Accuracy evaluation"],
      },
      {
        id: "cap-utm",
        title: "Unmanned Traffic Management (UTM)",
        description:
          "Airspace service suite covering electronic identification, geofence publication, flight authorisation, detect-and-avoid logging and deconfliction for commercial corridors.",
        deliverables: ["UTM instance deployment", "Operator onboarding", "Audit log stream"],
      },
      {
        id: "cap-telemetry",
        title: "Cloud telemetry and fleet operations",
        description:
          "UFV Fleet console for live aircraft state, maintenance triggers, battery health trends, mission archives and utilisation analytics across distributed teams.",
        deliverables: ["Fleet dashboard", "Alerting and maintenance rules", "API access"],
      },
      {
        id: "cap-gis",
        title: "GIS, data pipelines and IoT integration",
        description:
          "Automated photogrammetry and LiDAR processing pipelines publishing to PostGIS, ArcGIS and S3-compatible stores, with IoT sensor fusion from fixed ground stations.",
        deliverables: ["Processing pipeline", "PostGIS schema", "Data delivery portal"],
      },
      {
        id: "cap-api",
        title: "Enterprise API and systems integration",
        description:
          "REST and webhook integration into asset-management, ERP and emergency-response systems, so aircraft data lands inside the client's existing workflow.",
        deliverables: ["API specification", "Integration test suite", "Operational runbook"],
      },
    ],
    deliverables: [
      "Flight firmware and configuration",
      "AI detection models",
      "UTM airspace services",
      "Fleet telemetry console",
      "GIS processing pipelines",
    ],
    targetClients: [
      "Utility and infrastructure operators",
      "Smart-city and municipal programs",
      "Logistics and port authorities",
      "Agri-tech and fintech platforms",
      "Research institutions",
    ],
    icon: "Layers",
    image: {
      url: img("photo-1451187580459-43490279c0fa"),
      alt: "Satellite and GIS data visualisation representing UFV autonomous systems",
      width: 1400,
      height: 1000,
    },
    stats: [
      { label: "Fleet telemetry latency", value: "< 2 s" },
      { label: "Detection mAP (insulators)", value: "0.92" },
    ],
    cta: { label: "Discuss a software engagement", href: "/services#pillar-03" },
  },
  {
    id: "pillar-04",
    slug: "mro-academy-turnkey-labs",
    number: "04",
    title: "MRO, Flight Academy & Turnkey Lab Advisory",
    shortTitle: "MRO, Academy & Labs",
    shortTagline: "Lifecycle support, certification and infrastructure",
    division: "Lifecycle & Education",
    order: 4,
    status: "published",
    updatedAt: "2026-11-24",
    memorandumObjects: [3, 4, 9],
    description:
      "Authorised regional Maintenance, Repair & Overhaul (MRO) workshops, a certified Remote Pilot and Drone Engineering Academy, and turnkey robotics lab setup for universities, NGOs and government agencies.",
    capabilities: [
      {
        id: "cap-mro",
        title: "MRO workshops and diagnostic labs",
        description:
          "Airframe structural repair, motor and ESC replacement, gimbal recalibration, propulsion thrust-bench testing and full avionics diagnostics with a documented return-to-service sign-off.",
        deliverables: ["Diagnostic report", "Return-to-service certificate", "Repair traceability record"],
      },
      {
        id: "cap-amc",
        title: "Annual maintenance contracts",
        description:
          "Three AMC tiers with defined response windows, scheduled inspections, spare-part pools and battery health audits — priced against fleet size and criticality.",
        deliverables: ["AMC service schedule", "Quarterly health report", "Spares entitlement"],
      },
      {
        id: "cap-pilot",
        title: "Remote pilot certification",
        description:
          "CAAB-aligned remote pilot training with ground-school theory, simulator assessment, supervised flight hours and examination preparation across multi-rotor and VTOL classes.",
        deliverables: ["Ground school curriculum", "Logged flight hours", "Examination readiness report"],
      },
      {
        id: "cap-engineering",
        title: "Assembly and MRO engineering courses",
        description:
          "Hands-on technician programs in composite repair, soldering to IPC standards, harness fabrication, firmware commissioning and fault isolation on live airframes.",
        deliverables: ["Practical assessment record", "Competency matrix", "Toolkit and courseware"],
      },
      {
        id: "cap-labs",
        title: "Turnkey R&D and robotics laboratories",
        description:
          "Complete lab design and commissioning for universities and institutes: benches, test rigs, simulators, curriculum, instructor training and a first-year support agreement.",
        deliverables: ["Lab layout and equipment list", "Curriculum and lab manuals", "Instructor certification"],
      },
      {
        id: "cap-consult",
        title: "Feasibility and regulatory consultancy",
        description:
          "Airspace feasibility studies, CAAB and BTRC licensing pathways, operational risk assessments and safety management system development for new drone programs.",
        deliverables: ["Feasibility report", "Licensing pathway plan", "SMS documentation set"],
      },
    ],
    deliverables: [
      "MRO and calibration services",
      "AMC tiers with SLA",
      "Pilot and technician certification",
      "Turnkey lab installation",
      "Regulatory consultancy",
    ],
    targetClients: [
      "Fleet owners and operators",
      "Engineering universities and polytechnics",
      "TVET and vocational institutes",
      "NGOs and development programs",
      "Government training academies",
    ],
    icon: "Wrench",
    image: {
      url: img("photo-1581092918056-0c4c3acd3789"),
      alt: "Technician performing maintenance on a UAV in the UFV MRO workshop",
      width: 1400,
      height: 1000,
    },
    stats: [
      { label: "Certified graduates", value: "480+" },
      { label: "Lab installations", value: "17" },
    ],
    cta: { label: "Explore academy and AMC tiers", href: "/academy-mro" },
  },
];

export const pillarBySlug = (slug: string) => servicePillars.find((p) => p.slug === slug);

export const serviceFaqs = [
  {
    id: "faq-lead-time",
    question: "How long does a CBU order take to deliver?",
    answer:
      "Standard CBU configurations ship in four to six weeks from purchase order, including factory acceptance testing and CAAB registration documentation. Custom payload integration adds two to three weeks depending on the sensor.",
    category: "Procurement" as const,
  },
  {
    id: "faq-daas-start",
    question: "What is required to start a DaaS contract?",
    answer:
      "A site visit, an airspace check and a defined deliverable set. Most contracts mobilise within ten to fourteen days, which covers CAAB flight permission, crew assignment, equipment staging and a mobilisation briefing.",
    category: "Operations" as const,
  },
  {
    id: "faq-own-vs-daas",
    question: "Should we buy a fleet or subscribe to DaaS?",
    answer:
      "If your annual flight requirement is under roughly 400 hectares of spray coverage or 60 survey days, DaaS is usually cheaper once crew, insurance, airspace administration and battery replacement are counted. Above that threshold, ownership with an AMC generally wins. We model both for you during the proposal stage.",
    category: "Procurement" as const,
  },
  {
    id: "faq-spares",
    question: "How long are spare parts available after purchase?",
    answer:
      "Ten years from end of production for structural and mechanical parts, and seven years for avionics modules. Consumables such as propellers, spray nozzles and seals are held in stock for the life of the platform.",
    category: "Operations" as const,
  },
  {
    id: "faq-training",
    question: "Do you train operators as part of a hardware purchase?",
    answer:
      "Yes. Every CBU platform includes a two-day operator handover on site. The V15 survey aircraft includes a five-day conversion course, and institutional purchases include seats in the Academy's professional track.",
    category: "Training" as const,
  },
];
