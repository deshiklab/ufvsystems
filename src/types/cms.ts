/**
 * UFV Systems — Content Model (Phase 1 local source of truth)
 * ------------------------------------------------------------
 * Every interface in this file is shaped to map 1:1 onto a headless CMS
 * collection (Strapi content-type, Sanity document, or Payload collection).
 *
 * Conventions used across all collections:
 *  - `id`      stable internal identifier (never rendered)
 *  - `slug`    URL segment, unique per collection
 *  - `order`   manual editorial ordering (CMS integer field)
 *  - `updatedAt` ISO-8601 string, used for cache revalidation in Phase 2
 *
 * Phase 2 swap: `src/lib/cmsClient.ts` replaces the imports from `src/data/*`
 * with fetch calls returning these same shapes. No UI component changes.
 */

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

export interface MediaAsset {
  /** Absolute CMS media URL. */
  url: string;
  /** Descriptive alt text — required for accessibility compliance. */
  alt: string;
  /** Intrinsic pixel dimensions, used to reserve layout space (no CLS). */
  width: number;
  height: number;
  /** Optional focal point for art-directed crops, 0–1. */
  focalPoint?: { x: number; y: number };
  /** Optional attribution line rendered under editorial photography. */
  credit?: string;
}

export interface SeoFields {
  title: string;
  description: string;
  /** Open Graph image — falls back to the site-wide default. */
  ogImage?: MediaAsset;
  /** Canonical path override (defaults to the route path). */
  keywords?: string[];
}

export type PublishStatus = "draft" | "published" | "archived";

export interface CmsEntry {
  id: string;
  slug: string;
  order: number;
  status: PublishStatus;
  updatedAt: string;
}

/* -------------------------------------------------------------------------- */
/*  Navigation & site configuration                                           */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
  /** Optional one-line description shown in the desktop mega-menu. */
  description?: string;
  /** Marks an externally-hosted destination (adds rel/target attributes). */
  external?: boolean;
}

export interface NavGroup {
  label: string;
  href?: string;
  links?: NavLink[];
}

export interface OfficeLocation {
  id: string;
  label: string;
  addressLines: string[];
  city: string;
  country: string;
  /** Display-only phone in E.164-ish human format. */
  phone: string;
  email: string;
  /** Optional map pin, rendered as static coordinates in Phase 1. */
  coordinates?: { lat: number; lng: number };
  /** Hours of operation display string. */
  hours?: string;
}

export interface TrustMetric {
  id: string;
  /** Monospace value, e.g. "CBU · SKD · CKD". */
  value: string;
  label: string;
  /** Optional supporting sentence. */
  detail?: string;
}

export interface SiteConfig {
  legalName: string;
  shortName: string;
  tagline: string;
  positioningStatement: string;
  ticker: string;
  regulatoryLine: string;
  foundedYear: number;
  headquarters: string;
  contact: {
    generalEmail: string;
    salesEmail: string;
    careersEmail: string;
    phonePrimary: string;
    phoneSecondary: string;
  };
  offices: OfficeLocation[];
  primaryNav: NavGroup[];
  footerNav: { title: string; links: NavLink[] }[];
  trustMetrics: TrustMetric[];
  social: NavLink[];
  seo: SeoFields;
}

/* -------------------------------------------------------------------------- */
/*  Regulatory & compliance                                                   */
/* -------------------------------------------------------------------------- */

export type AuthorityCode = "CAAB" | "BTRC" | "MoD" | "NSDA" | "BEPZA" | "BIDA" | "BASIS";

export interface ComplianceAuthority {
  id: string;
  code: AuthorityCode;
  name: string;
  fullName: string;
  /** What the authority governs for UFV Systems, in plain language. */
  scope: string;
  /** Concrete obligations the company maintains. */
  obligations: string[];
  status: "Aligned" | "Licensed" | "In Application" | "Registered";
  statusDetail: string;
  externalUrl?: string;
}

export interface ComplianceControl {
  id: string;
  title: string;
  description: string;
  /** Dot-separated reference code, e.g. "OPS.4.2". */
  refCode: string;
  owner: string;
}

/* -------------------------------------------------------------------------- */
/*  Service pillars (Memorandum Objects 1–11 grouped into 4 pillars)          */
/* -------------------------------------------------------------------------- */

export type PillarNumber = "01" | "02" | "03" | "04";

export interface MemorandumObject {
  number: number;
  title: string;
  summary: string;
}

export interface PillarCapability {
  id: string;
  title: string;
  description: string;
  /** Short deliverable chips shown under each capability. */
  deliverables: string[];
}

export interface ServicePillar extends CmsEntry {
  number: PillarNumber;
  title: string;
  shortTitle: string;
  shortTagline: string;
  description: string;
  /** Maps to Objects 1–11 of the company memorandum. */
  memorandumObjects: number[];
  /** Division-level operating rhythm, e.g. "Field Operations". */
  division: string;
  capabilities: PillarCapability[];
  /** Legacy flat capability list kept for CMS migration parity. */
  deliverables: string[];
  targetClients: string[];
  /** lucide-react icon name resolved through the icon registry. */
  icon: string;
  image: MediaAsset;
  /** Headline metric pair rendered in the pillar card footer. */
  stats: { label: string; value: string }[];
  cta: { label: string; href: string };
}

export interface ProcurementModel {
  id: string;
  code: "CBU" | "SKD" | "CKD" | "OEM/ODM" | "DaaS" | "AMC";
  name: string;
  expansion: string;
  description: string;
  /** Who this model serves best. */
  bestFor: string;
  /** Typical lead time display string. */
  leadTime: string;
  /** Value-chain stage where UFV performs the work. */
  localization: string;
  included: string[];
  accent: "cobalt" | "emerald" | "ink" | "amber";
}

/* -------------------------------------------------------------------------- */
/*  Platforms & hardware catalog                                              */
/* -------------------------------------------------------------------------- */

export type PlatformCategory =
  | "Multi-Rotor"
  | "VTOL & Fixed-Wing"
  | "Agricultural UAVs"
  | "Payloads & GCS";

export type ProcurementCode = "CBU" | "SKD" | "CKD" | "OEM/ODM";

export interface SpecRow {
  label: string;
  value: string;
  /** Optional qualifier, e.g. "(no payload, 25 °C)". */
  note?: string;
}

export interface SpecGroup {
  id: string;
  title: string;
  /** Group identifier used for the tabbed spec chart. */
  rows: SpecRow[];
}

export interface KeySpec {
  maxFlightTime: string;
  maxPayload: string;
  controlRange: string;
  windResistance: string;
  weatherRating: string;
}

export interface PayloadOption {
  id: string;
  name: string;
  type: string;
  description: string;
  /** Compatibility tag rendered as a monospace chip. */
  compatibility: string;
}

export interface DocumentAsset {
  id: string;
  title: string;
  /** e.g. "PDF · 4.2 MB" — Phase 1 displays metadata, Phase 2 serves signed URLs. */
  meta: string;
  type: "datasheet" | "manual" | "certificate" | "catalog";
  href: string;
}

export interface DronePlatform extends CmsEntry {
  sku: string;
  name: string;
  category: PlatformCategory;
  tagline: string;
  description: string;
  /** Longer editorial paragraph used on the detail page. */
  overview: string;
  procurementModels: ProcurementCode[];
  keySpecs: KeySpec;
  /** Three monospace metrics surfaced on the catalog card. */
  cardMetrics: { label: string; value: string }[];
  specGroups: SpecGroup[];
  applications: string[];
  features: { title: string; description: string }[];
  payloads: PayloadOption[];
  image: MediaAsset;
  gallery: MediaAsset[];
  documents: DocumentAsset[];
  /** Slugs of related platforms. */
  relatedSlugs: string[];
  /** Regulatory notes surfaced on the detail page. */
  complianceNote: string;
  startingFrom: string;
  badge?: string;
}

export interface CatalogCategory {
  id: string;
  label: string;
  /** Category filter value, or "all". */
  value: PlatformCategory | "all";
  count?: number;
}

/* -------------------------------------------------------------------------- */
/*  Industries (applications matrix)                                          */
/* -------------------------------------------------------------------------- */

export interface Industry extends CmsEntry {
  key: string;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  description: string;
  /** Long-form body paragraphs for the industry detail blocks. */
  body: string[];
  image: MediaAsset;
  metrics: { label: string; value: string }[];
  useCases: { title: string; description: string }[];
  deliverables: string[];
  recommendedPlatformSlugs: string[];
  serviceMode: string[];
}

/* -------------------------------------------------------------------------- */
/*  Academy & MRO                                                             */
/* -------------------------------------------------------------------------- */

export type CourseLevel = "Foundation" | "Professional" | "Advanced" | "Institutional";

export interface AcademyCourse extends CmsEntry {
  code: string;
  title: string;
  level: CourseLevel;
  duration: string;
  format: string;
  cohortSize: string;
  description: string;
  modules: string[];
  outcomes: string[];
  certification: string;
  prerequisites: string[];
  whoFor: string[];
  fee: string;
}

export interface MroTier extends CmsEntry {
  code: string;
  name: string;
  positioning: string;
  description: string;
  responseTime: string;
  coverage: string[];
  inclusions: string[];
  exclusions: string[];
  sla: { label: string; value: string }[];
  price: string;
  recommendedFor: string;
}

export interface LabPackage extends CmsEntry {
  code: string;
  name: string;
  audience: string;
  description: string;
  scope: string[];
  equipment: { item: string; quantity: string }[];
  timeline: string;
  outcomes: string[];
  price: string;
}

export interface TrainingFacility {
  id: string;
  name: string;
  location: string;
  description: string;
  capacity: string;
  equipment: string[];
}

/* -------------------------------------------------------------------------- */
/*  Partners, roadmap & governance                                            */
/* -------------------------------------------------------------------------- */

export interface PartnerTrack extends CmsEntry {
  code: string;
  name: string;
  eyebrow: string;
  positioning: string;
  description: string;
  audience: string[];
  offerings: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  commercials: { label: string; value: string }[];
  cta: { label: string; inquiryType: InquiryType };
  icon: string;
}

export interface RoadmapPhase {
  id: string;
  phase: string;
  title: string;
  timeframe: string;
  description: string;
  status: "Complete" | "In Progress" | "Planned";
  milestones: string[];
  kpis: { label: string; value: string }[];
}

export interface GovernanceItem {
  id: string;
  title: string;
  description: string;
  /** Committee or function accountable for the control. */
  owner: string;
  icon: string;
}

export interface PartnershipHighlight {
  id: string;
  partner: string;
  relationship: string;
  description: string;
  contributions: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Procurement" | "Operations" | "Regulatory" | "Partnership" | "Training";
}

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  focus: string;
  background: string;
}

/* -------------------------------------------------------------------------- */
/*  Inquiries & forms                                                         */
/* -------------------------------------------------------------------------- */

export type InquiryType =
  | "hardware_rfq"
  | "daas_rental"
  | "mro_support"
  | "training_lab"
  | "gov_institutional"
  | "jv_investor";

export interface InquiryDefinition {
  value: InquiryType;
  label: string;
  shortLabel: string;
  description: string;
  /** Division that receives the routed ticket. */
  routesTo: string;
  slaHours: number;
  /** Extra fields revealed when this intent is selected. */
  fields: InquiryFieldKey[];
}

export type InquiryFieldKey =
  | "organization"
  | "fullName"
  | "email"
  | "phone"
  | "country"
  | "platformInterest"
  | "procurementModel"
  | "quantity"
  | "estimatedTimeline"
  | "budgetRange"
  | "projectDetails"
  | "hectares"
  | "siteLocation"
  | "aircraftTailNumber"
  | "courseCode"
  | "clearanceReference"
  | "partnershipTrack"
  | "consent";

export interface InquirySubmission {
  inquiryType: InquiryType;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  projectDetails: string;
  estimatedTimeline?: string;
  platformInterest?: string;
  procurementModel?: string;
  quantity?: string;
  budgetRange?: string;
  siteLocation?: string;
  aircraftTailNumber?: string;
  courseCode?: string;
  clearanceReference?: string;
  hectares?: string;
  partnershipTrack?: string;
  consent: boolean;
  /** Configured drone build, when the inquiry originates from the customiser. */
  droneBuild?: {
    configurationId: string;
    summary: string;
    options?: Record<string, string[]>;
    estimate?: { low: number; high: number; leadWeeks: string };
  };
  /** UTM + referrer captured client-side for attribution in Phase 2. */
  source?: string;
}

export interface InquiryResponse {
  ok: boolean;
  reference: string;
  receivedAt: string;
  routedTo: string;
  slaHours: number;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

/* -------------------------------------------------------------------------- */
/*  Homepage composition                                                      */
/* -------------------------------------------------------------------------- */

export interface HeroContent {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  media: MediaAsset;
  /** Telemetry strip rendered over the hero media. */
  telemetry: { label: string; value: string }[];
}

export interface StatBandItem {
  value: string;
  label: string;
  detail: string;
}
