import type {
  ComplianceAuthority,
  ComplianceControl,
  FaqItem,
  GovernanceItem,
  InquiryDefinition,
  LeadershipProfile,
  PartnershipHighlight,
  PartnerTrack,
  RoadmapPhase,
} from "@/types/cms";

/* -------------------------------------------------------------------------- */
/*  Partner tracks                                                            */
/* -------------------------------------------------------------------------- */

export const partnerTracks: PartnerTrack[] = [
  {
    id: "partner-oem",
    slug: "oem-odm-manufacturing",
    code: "TRACK-01",
    name: "OEM / ODM Manufacturing",
    eyebrow: "For brands and platform builders",
    positioning: "Build your airframe in a duty-advantaged facility without losing design control.",
    order: 1,
    status: "published",
    updatedAt: "2026-11-25",
    description:
      "We manufacture under your brand, or co-develop a platform with you using our composite, avionics and firmware capability. Either way, you keep the design authority and the customer relationship; we provide the factory, the process discipline and the export paperwork.",
    audience: ["Drone brands entering South Asia", "Platform startups needing production capacity", "Defence primes seeking regional assembly"],
    offerings: [
      {
        title: "Private-label production",
        description:
          "Your brand, your firmware provisioning, your documentation set — built on our qualified lines with serialised traceability and factory acceptance testing.",
      },
      {
        title: "Joint design programs",
        description:
          "Co-development using UFV composite design, FC-3 avionics and Skylink mission software, with IP ownership defined before the first line of CAD.",
      },
      {
        title: "Tooling and mould development",
        description:
          "In-house composite tooling from CAD to first article, including mould design, curing schedules and first-article inspection reports.",
      },
      {
        title: "Progressive localisation",
        description:
          "A staged path from SKD to CKD to full local fabrication, with a documented local-value-add schedule your procurement team can audit.",
      },
    ],
    process: [
      { step: "01", title: "Capability fit", description: "Technical review of the platform against our process envelope and a site visit to Gazipur." },
      { step: "02", title: "Commercial structure", description: "Tooling ownership, unit pricing, minimum order quantity and currency structure agreed." },
      { step: "03", title: "Pilot batch", description: "First article and a 10-unit pilot run with full inspection records for your sign-off." },
      { step: "04", title: "Scale", description: "Production schedule, spares commitment and quarterly quality review under the supply agreement." },
    ],
    commercials: [
      { label: "Minimum order", value: "10 units pilot, 50 units production" },
      { label: "Tooling", value: "Partner-owned or amortised over volume" },
      { label: "Lead time", value: "12–20 weeks from design freeze" },
      { label: "Payment", value: "30% advance, 60% pre-shipment, 10% acceptance" },
    ],
    cta: { label: "Start an OEM discussion", inquiryType: "jv_investor" },
    icon: "Boxes",
  },
  {
    id: "partner-institutional",
    slug: "institutional-jv",
    code: "TRACK-02",
    name: "B2G & Institutional Joint Venture",
    eyebrow: "For government and defence programs",
    positioning: "Sovereign unmanned capability, delivered with the clearances and documentation to sustain it.",
    order: 2,
    status: "published",
    updatedAt: "2026-11-19",
    description:
      "Structured joint-venture and supply arrangements for ministries, defence forces and state agencies. Every engagement runs through a documented clearance chain — CAAB for airspace, BTRC for spectrum, Ministry of Defence for controlled items — and includes the training and MRO infrastructure needed to sustain the fleet after handover.",
    audience: ["Ministries and defence agencies", "Paramilitary and law-enforcement units", "State disaster-management authorities"],
    offerings: [
      {
        title: "Authorised supply programs",
        description:
          "Surveillance, response and airspace-safety platforms supplied under end-user certification and Ministry of Defence export guidance.",
      },
      {
        title: "Joint venture formation",
        description:
          "Equity joint ventures with defined capital contribution, board structure, technology-transfer schedule and localisation milestones.",
      },
      {
        title: "Sovereign assembly capability",
        description:
          "CKD-level supply with on-site technical assistance, technician training and a national spares depot to reduce foreign dependency.",
      },
      {
        title: "Sustaining infrastructure",
        description:
          "Depot-level MRO workshops, simulator suites and instructor certification so the capability remains in-country after delivery.",
      },
    ],
    process: [
      { step: "01", title: "Requirement definition", description: "Operational requirement capture with the end-user unit, including concept of operations." },
      { step: "02", title: "Clearance pathway", description: "MoD, CAAB and BTRC clearance mapping with a documented timeline and responsibilities." },
      { step: "03", title: "Structured proposal", description: "Technical and financial proposal with training, spares and sustainment priced separately." },
      { step: "04", title: "Delivery & sustainment", description: "Staged handover with acceptance testing, crew certification and depot establishment." },
    ],
    commercials: [
      { label: "Contracting", value: "Direct government or JV entity" },
      { label: "Clearances", value: "MoD end-user certificate required" },
      { label: "Lead time", value: "16–30 weeks depending on clearance" },
      { label: "Sustainment", value: "AMC-3 or depot-level agreement" },
    ],
    cta: { label: "Request institutional briefing", inquiryType: "gov_institutional" },
    icon: "ShieldCheck",
  },
  {
    id: "partner-investor",
    slug: "export-investor",
    code: "TRACK-03",
    name: "Export & Investor Track",
    eyebrow: "For distributors and capital partners",
    positioning: "Distribution rights across South Asia, or equity participation in the manufacturing scale-up.",
    order: 3,
    status: "published",
    updatedAt: "2026-11-08",
    description:
      "Two distinct relationships share one data room. Distributors take territorial rights with training, spares and marketing support. Investors take a position in the Phase II and Phase III industrial build-out — composite fabrication, automated production and AI/UTM licensing — with a documented capital plan and milestone structure.",
    audience: ["Regional distribution groups", "Institutional and impact investors", "Development finance institutions"],
    offerings: [
      {
        title: "Territorial distribution",
        description:
          "Exclusive or non-exclusive rights by country, with demo fleet, technical training and co-marketing support in the first year.",
      },
      {
        title: "Export documentation",
        description:
          "HS classification, certificate of origin, UN38.3 battery documentation and destination-country spectrum configuration handled in-house.",
      },
      {
        title: "Equity participation",
        description:
          "Primary equity in the operating company with a defined use of proceeds, milestone-linked deployment and board observer rights.",
      },
      {
        title: "Project finance structures",
        description:
          "Equipment-finance and leasing vehicles for DaaS fleet expansion, structured with local banking partners.",
      },
    ],
    process: [
      { step: "01", title: "Data room access", description: "NDA countersignature and access to the corporate profile, financial model and cap table summary." },
      { step: "02", title: "Management session", description: "Technical and commercial deep dive with the founding team and an operations site visit." },
      { step: "03", title: "Term sheet", description: "Commercial terms, territory or equity allocation, governance rights and milestone schedule." },
      { step: "04", title: "Execution", description: "Definitive agreements, regulatory filings and first-quarter operating plan." },
    ],
    commercials: [
      { label: "Territory", value: "Country-level exclusivity considered" },
      { label: "Initial order", value: "4–10 units per distributor" },
      { label: "Investment stage", value: "Growth equity, Phase II build-out" },
      { label: "Reporting", value: "Quarterly investor pack and audited annual accounts" },
    ],
    cta: { label: "Request data room access", inquiryType: "jv_investor" },
    icon: "TrendingUp",
  },
];

/* -------------------------------------------------------------------------- */
/*  Roadmap                                                                   */
/* -------------------------------------------------------------------------- */

export const roadmapPhases: RoadmapPhase[] = [
  {
    id: "phase-1",
    phase: "Phase I",
    title: "R&D Lab, Avionics Integration & Pilot Academy",
    timeframe: "2019 – 2025",
    status: "Complete",
    description:
      "The foundation years: establishing design capability, commissioning the integration workshop, qualifying the first three platforms and standing up the flight academy with a CAAB-aligned curriculum.",
    milestones: [
      "Design office and avionics integration bench established in Dhaka",
      "Gazipur integration works commissioned with assembly and test bays",
      "UFV-AG25, V15 and M8 platforms through design validation and field trials",
      "Flight Academy opened with remote pilot certification curriculum",
      "MRO workshop and AMC framework operational",
      "First DaaS contracts delivered in agriculture and survey",
    ],
    kpis: [
      { label: "Platforms qualified", value: "3" },
      { label: "Pilots certified", value: "480+" },
      { label: "Flight hours logged", value: "2,900" },
    ],
  },
  {
    id: "phase-2",
    phase: "Phase II",
    title: "Composite Fabrication & Export Production",
    timeframe: "2026 – 2028",
    status: "In Progress",
    description:
      "Moving from assembly to fabrication: in-house composite moulding, a dedicated export production line, and the establishment of a regional MRO hub serving South and Southeast Asia.",
    milestones: [
      "Composite moulding and curing facility commissioned",
      "Export-oriented production line rated for 240 units annually",
      "BMTF joint-venture framework and shared heavy-industrial infrastructure",
      "Regional MRO hub with depot-level overhaul capability",
      "SKD partner assembly lines established in two export markets",
      "UTM service piloted in a designated commercial corridor",
    ],
    kpis: [
      { label: "Target annual output", value: "240 units" },
      { label: "Local value-add", value: "65%" },
      { label: "Export markets", value: "6" },
    ],
  },
  {
    id: "phase-3",
    phase: "Phase III",
    title: "Automated Manufacturing & AI/UTM Licensing",
    timeframe: "2029 – 2032",
    status: "Planned",
    description:
      "Industrial scale and intellectual property export: automated aerospace manufacturing cells, licensed autonomy software and global OEM distribution partnerships.",
    milestones: [
      "Automated composite and assembly cells operational",
      "AI defect-detection and autonomy stack licensed to international operators",
      "UTM platform deployed as a national airspace service",
      "Global OEM distribution network across four regions",
      "Design authority for two partner-nation platform programs",
    ],
    kpis: [
      { label: "Target annual output", value: "1,200 units" },
      { label: "Software revenue share", value: "25%" },
      { label: "Regions served", value: "4" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Governance                                                                */
/* -------------------------------------------------------------------------- */

export const governanceItems: GovernanceItem[] = [
  {
    id: "gov-quality",
    title: "Quality management system",
    description:
      "Documented procedures from design control through factory acceptance, with serial-level traceability on every airframe and avionics module that leaves the works.",
    owner: "Quality Assurance",
    icon: "ClipboardCheck",
  },
  {
    id: "gov-safety",
    title: "Safety management system",
    description:
      "Hazard identification, risk register and occurrence reporting aligned to CAAB safety management expectations, reviewed at a monthly safety board.",
    owner: "Flight Safety Office",
    icon: "ShieldAlert",
  },
  {
    id: "gov-export",
    title: "Export control & end-use screening",
    description:
      "Every controlled item is screened against end-user certification, destination regulation and Ministry of Defence guidance before a commercial invoice is raised.",
    owner: "Compliance & Legal",
    icon: "FileLock",
  },
  {
    id: "gov-data",
    title: "Data protection & privacy",
    description:
      "Personal data from inquiries and academy enrolment is held under a documented retention policy with access control, encryption at rest and subject-access handling.",
    owner: "Information Security",
    icon: "LockKeyhole",
  },
  {
    id: "gov-ethics",
    title: "Responsible use policy",
    description:
      "Platforms are not supplied for unlawful surveillance. Every institutional engagement includes a written responsible-use undertaking signed by the end user.",
    owner: "Board / Ethics Committee",
    icon: "Scale",
  },
  {
    id: "gov-audit",
    title: "Independent audit & reporting",
    description:
      "Annual statutory audit, quarterly internal control review and an investor reporting pack covering operations, safety and financial performance.",
    owner: "Board Audit Committee",
    icon: "ReceiptText",
  },
];

/* -------------------------------------------------------------------------- */
/*  Partnerships & ecosystem                                                  */
/* -------------------------------------------------------------------------- */

export const partnershipHighlights: PartnershipHighlight[] = [
  {
    id: "ph-bmtf",
    partner: "Bangladesh Machine Tools Factory Limited (BMTF)",
    relationship: "Strategic industrial JV alignment",
    description:
      "Access to established heavy-industrial infrastructure, machining capacity and a national manufacturing workforce, paired with UFV aerospace design and process discipline.",
    contributions: [
      "Precision machining and tooling support",
      "Shared heavy-industrial facility access",
      "Skilled workforce pipeline and apprenticeship intake",
      "National-scale production credibility for institutional buyers",
    ],
  },
  {
    id: "ph-epz",
    partner: "BEPZA & Hi-Tech Park authorities",
    relationship: "Export facility & fiscal framework",
    description:
      "Operations within export-processing and hi-tech park frameworks that provide duty-advantaged import of components, bonded warehousing and export documentation support.",
    contributions: [
      "Duty-advantaged component import",
      "Bonded warehouse and re-export handling",
      "Export-oriented fiscal incentives",
      "Streamlined customs and shipping documentation",
    ],
  },
  {
    id: "ph-academic",
    partner: "Engineering universities & TVET institutes",
    relationship: "Academic R&D and talent pipeline",
    description:
      "Seventeen installed laboratories and active research collaborations on riverine remote sensing, low-cost multispectral calibration and autonomy for delta conditions.",
    contributions: [
      "Joint research on delta-specific autonomy",
      "Graduate recruitment pipeline",
      "Turnkey laboratory installations",
      "Shared flight-test data for published research",
    ],
  },
  {
    id: "ph-supply",
    partner: "Component and sensor OEMs",
    relationship: "Authorised integration partner",
    description:
      "Qualified integration relationships with sensor, propulsion and avionics manufacturers, enabling warrantied payload integration and regional service authorisation.",
    contributions: [
      "Warrantied payload integration",
      "Regional service authorisation",
      "Early access to sensor roadmaps",
      "Joint technical support escalation",
    ],
  },
];

export const leadershipProfiles: LeadershipProfile[] = [
  {
    id: "lead-1",
    name: "Md. Tanvir Ahmed",
    role: "Chief Executive Officer",
    focus: "Industrial strategy & institutional programs",
    background:
      "Fifteen years across aerospace supply chain and defence procurement, with prior program leadership on national surveillance modernisation.",
  },
  {
    id: "lead-2",
    name: "Dr. Farhana Rahman",
    role: "Chief Technology Officer",
    focus: "Autonomy, flight control & UTM architecture",
    background:
      "PhD in control systems; led the development of the FC-3 flight controller family and the UFV UTM service layer.",
  },
  {
    id: "lead-3",
    name: "Engr. Sabbir Hossain",
    role: "Director, Manufacturing",
    focus: "Composite fabrication & production quality",
    background:
      "Twenty years in precision manufacturing and quality systems, including eight years running export-oriented composite production lines.",
  },
  {
    id: "lead-4",
    name: "Nusrat Jahan Chowdhury",
    role: "Director, Academy & MRO",
    focus: "Training standards, certification & sustainment",
    background:
      "Aviation maintenance engineer and instructional designer; built the Academy curriculum and the AMC service framework.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Compliance hub                                                            */
/* -------------------------------------------------------------------------- */

export const complianceAuthorities: ComplianceAuthority[] = [
  {
    id: "auth-caab",
    code: "CAAB",
    name: "Civil Aviation Authority of Bangladesh",
    fullName: "Civil Aviation Authority of Bangladesh",
    scope:
      "Airspace access, unmanned aircraft registration, remote pilot licensing and flight permission for every civil operation.",
    obligations: [
      "UAS registration and unique identification marking on every airframe",
      "Flight permission filed per operation or under a standing approval",
      "Remote pilot certification for all commercial pilots",
      "Occurrence reporting within statutory timelines",
      "Compliance with notified no-fly and restricted zones",
    ],
    status: "Aligned",
    statusDetail: "Operating procedures written to the CAAB UAS framework; registration and permission handling built into every DaaS contract.",
    externalUrl: "https://caab.gov.bd",
  },
  {
    id: "auth-btrc",
    code: "BTRC",
    name: "Bangladesh Telecommunication Regulatory Commission",
    fullName: "Bangladesh Telecommunication Regulatory Commission",
    scope:
      "Radio spectrum authorisation for telemetry, video downlink and mesh networking equipment operated within Bangladesh.",
    obligations: [
      "Type approval for all radio modules supplied in-country",
      "Frequency assignment within permitted ISM and licensed bands",
      "Power output limits enforced in firmware",
      "Import clearance for radiocommunication equipment",
    ],
    status: "Registered",
    statusDetail: "Radio equipment supplied with BTRC-compatible configuration; spectrum use documented per operation.",
    externalUrl: "https://btrc.gov.bd",
  },
  {
    id: "auth-mod",
    code: "MoD",
    name: "Ministry of Defence",
    fullName: "Ministry of Defence, Government of Bangladesh",
    scope:
      "Authorisation of controlled supply, dual-use exports and surveillance-capable platform transfers to institutional buyers.",
    obligations: [
      "End-user certificate for every controlled platform",
      "Export screening against national control lists",
      "Technology-control plan for CKD and technology-transfer programs",
      "Responsible-use undertaking signed by the end user",
    ],
    status: "Aligned",
    statusDetail: "All institutional engagements follow a documented clearance chain before contract execution.",
  },
  {
    id: "auth-nsda",
    code: "NSDA",
    name: "National Skills Development Authority",
    fullName: "National Skills Development Authority",
    scope:
      "Accreditation of vocational training programs and competency standards for drone technician qualifications.",
    obligations: [
      "Competency-based curriculum mapped to national standards",
      "Assessor qualification for practical assessment",
      "Trainee record retention and certification registry",
    ],
    status: "In Application",
    statusDetail: "Technician course accreditation submitted for the assembly and MRO pathways; RPC pathways operate under CAAB alignment.",
    externalUrl: "https://nsda.gov.bd",
  },
  {
    id: "auth-bepza",
    code: "BEPZA",
    name: "Bangladesh Export Processing Zones Authority",
    fullName: "Bangladesh Export Processing Zones Authority",
    scope:
      "Export-oriented facility operations, bonded component import and duty-advantaged manufacturing incentives.",
    obligations: [
      "Bonded warehouse record-keeping",
      "Export documentation and certificate of origin",
      "Import-entitlement reconciliation",
    ],
    status: "Registered",
    statusDetail: "Export manufacturing operations structured within the BEPZA incentive framework.",
    externalUrl: "https://bepza.gov.bd",
  },
  {
    id: "auth-bida",
    code: "BIDA",
    name: "Bangladesh Investment Development Authority",
    fullName: "Bangladesh Investment Development Authority",
    scope:
      "Foreign investment registration, joint-venture approval and investor facilitation for the Phase II scale-up.",
    obligations: [
      "Investment registration and periodic reporting",
      "JV approval for foreign equity participation",
      "Work permit facilitation for foreign technical staff",
    ],
    status: "Registered",
    statusDetail: "Investment facilitation and JV approval pathway established for the Phase II capital raise.",
    externalUrl: "https://bida.gov.bd",
  },
];

export const complianceControls: ComplianceControl[] = [
  {
    id: "ctrl-1",
    title: "Pre-flight authorisation gate",
    description:
      "No aircraft launches without a verified permission reference, a signed site risk assessment and a current pilot certificate on record. The GCS blocks arming without it.",
    refCode: "OPS.1.4",
    owner: "Flight Safety Office",
  },
  {
    id: "ctrl-2",
    title: "Serial-level asset traceability",
    description:
      "Every airframe, flight controller and battery pack is serialised and traced from component receipt through assembly, delivery and overhaul.",
    refCode: "QA.2.1",
    owner: "Quality Assurance",
  },
  {
    id: "ctrl-3",
    title: "End-use and end-user screening",
    description:
      "Controlled items are screened for destination, end user and stated use before quotation, with evidence retained for the statutory period.",
    refCode: "EXP.3.2",
    owner: "Compliance & Legal",
  },
  {
    id: "ctrl-4",
    title: "Flight data retention",
    description:
      "Mission logs are retained for a minimum of three years and made available to the regulator on request, with privacy redaction for imagery of people.",
    refCode: "DATA.4.3",
    owner: "Information Security",
  },
  {
    id: "ctrl-5",
    title: "Occurrence reporting",
    description:
      "Any loss of control, fly-away, injury or damage event is reported internally within four hours and to CAAB within statutory timelines.",
    refCode: "SMS.5.1",
    owner: "Flight Safety Office",
  },
  {
    id: "ctrl-6",
    title: "Battery air-transport compliance",
    description:
      "All lithium packs ship with UN38.3 test summaries, state-of-charge limits and IATA-compliant packaging for air freight.",
    refCode: "LOG.6.2",
    owner: "Logistics",
  },
];

/* -------------------------------------------------------------------------- */
/*  Inquiry routing definitions                                               */
/* -------------------------------------------------------------------------- */

export const inquiryDefinitions: InquiryDefinition[] = [
  {
    value: "hardware_rfq",
    label: "Hardware / CBU-SKD-CKD Procurement (RFQ)",
    shortLabel: "Hardware & kits",
    description: "Platform pricing, datasheets, kit content and export documentation.",
    routesTo: "Sales Engineering",
    slaHours: 24,
    fields: ["platformInterest", "procurementModel", "quantity", "estimatedTimeline", "budgetRange"],
  },
  {
    value: "daas_rental",
    label: "Drone-as-a-Service (DaaS) / Equipment Rental",
    shortLabel: "DaaS & rental",
    description: "Per-hectare or per-mission operations, fleet leasing and demo flights.",
    routesTo: "Field Operations",
    slaHours: 24,
    fields: ["hectares", "siteLocation", "estimatedTimeline", "budgetRange"],
  },
  {
    value: "mro_support",
    label: "MRO Service / Warranty / AMC Support",
    shortLabel: "MRO & AMC",
    description: "Repair, calibration, AMC enrolment and service-level questions.",
    routesTo: "MRO Service Desk",
    slaHours: 12,
    fields: ["aircraftTailNumber", "platformInterest", "estimatedTimeline"],
  },
  {
    value: "training_lab",
    label: "Drone Training Academy / Turnkey University Lab",
    shortLabel: "Academy & labs",
    description: "Course enrolment, cohort scheduling and laboratory installation.",
    routesTo: "Academy Admissions",
    slaHours: 48,
    fields: ["courseCode", "quantity", "siteLocation", "estimatedTimeline"],
  },
  {
    value: "gov_institutional",
    label: "Government / Institutional Tender",
    shortLabel: "Government tender",
    description: "Formal procurement, tender response and clearance documentation.",
    routesTo: "Institutional Programs",
    slaHours: 24,
    fields: ["clearanceReference", "platformInterest", "quantity", "estimatedTimeline"],
  },
  {
    value: "jv_investor",
    label: "Joint Venture / OEM-ODM / Investor Relations",
    shortLabel: "JV & investment",
    description: "Partnership structures, technology transfer and data room access.",
    routesTo: "Strategy & Partnerships",
    slaHours: 48,
    fields: ["partnershipTrack", "estimatedTimeline", "budgetRange"],
  },
];

export const generalFaqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "Are UFV aircraft legal to fly in Bangladesh?",
    answer:
      "Yes, within the CAAB unmanned aircraft framework. Every airframe is registered and marked with a unique identification, and each operation requires a flight permission filed either per mission or under a standing approval. We handle this for DaaS clients and provide the documentation pack for buyers who operate their own aircraft.",
    category: "Regulatory",
  },
  {
    id: "faq-2",
    question: "What is the difference between SKD and CKD for a buyer?",
    answer:
      "SKD ships major assemblies pre-integrated, so your team completes final assembly and configuration — typically a two-to-three-day process. CKD ships at component level, so your team builds from parts, which requires more tooling, skilled technicians and process documentation but yields much higher local value-add. We quote both against the same platform so the trade-off is explicit.",
    category: "Procurement",
  },
  {
    id: "faq-3",
    question: "Can you supply to a buyer outside Bangladesh?",
    answer:
      "Yes. Export supply is a core part of the business, supported by BIDA registration, HS classification, certificate of origin and UN38.3 battery documentation. Controlled items require destination-country import authorisation and, in some cases, Ministry of Defence export clearance, which we screen at quotation stage.",
    category: "Procurement",
  },
  {
    id: "faq-4",
    question: "How does warranty work on an exported platform?",
    answer:
      "The standard warranty is 12 months on airframe and 6 months on batteries, valid internationally. Service is delivered either by our regional partner in your territory or by shipping the affected module to Gazipur; the AMC tiers define which. Consumables and crash damage are excluded in all cases.",
    category: "Operations",
  },
  {
    id: "faq-5",
    question: "Do you provide training when we buy an aircraft?",
    answer:
      "Every CBU platform includes a two-day on-site operator handover. The V15 includes a five-day survey conversion course, and institutional purchases include Academy seats. For SKD and CKD programs we add train-the-trainer certification so your own staff can deliver ongoing instruction.",
    category: "Training",
  },
  {
    id: "faq-6",
    question: "What happens to our data from DaaS missions?",
    answer:
      "Raw and processed data is delivered to you and retained by us for 12 months for reprocessing requests, then archived or deleted per your instruction. Imagery containing identifiable individuals is redacted before any secondary use, and no client data is used in published material without written consent.",
    category: "Operations",
  },
  {
    id: "faq-7",
    question: "Can we visit the manufacturing facility before ordering?",
    answer:
      "Yes. We host technical visits at the Gazipur integration works and the Bhola flight test range, typically a half-day covering the assembly line, avionics integration, test benches and a demonstration flight. Visits are arranged through the contact form and usually scheduled within two weeks.",
    category: "Partnership",
  },
  {
    id: "faq-8",
    question: "How do you handle joint-venture discussions and confidentiality?",
    answer:
      "All partnership discussions begin with a mutual NDA. From there we provide a corporate profile, a technical capability pack and, for qualified investors, access to the data room covering financial model, cap table and the Phase II capital plan. Nothing commercially sensitive is shared before the NDA is countersigned.",
    category: "Partnership",
  },
];
