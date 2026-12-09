import "server-only";

/**
 * UFV Systems — CMS client boundary
 * --------------------------------
 * Every page and section reads content through this module. Nothing in
 * `src/components/**` imports `src/data/**` directly, so Phase 2 can replace
 * the bodies below with Strapi / Sanity / Payload fetches without touching a
 * single UI component.
 *
 * Phase 2 checklist (kept here as the contract):
 *  1. Replace each `return <local>` with `fetch(`${baseUrl}/api/...`)`.
 *  2. Add `next: { revalidate: N, tags: [...] }` per getter for ISR.
 *  3. Throw the same `ContentNotFoundError` on 404 so pages keep their
 *     `notFound()` behaviour.
 *  4. Keep return types identical — they are the CMS schema contract.
 */

import { heroContent, statBand, heroMediaStrip } from "@/data/home";
import { industries } from "@/data/industries";
import {
  academyCourses,
  labPackages,
  mroCapabilities,
  mroTiers,
  trainingFacilities,
} from "@/data/academyMro";
import {
  complianceAuthorities,
  complianceControls,
  generalFaqs,
  governanceItems,
  inquiryDefinitions,
  leadershipProfiles,
  partnershipHighlights,
  partnerTracks,
  roadmapPhases,
} from "@/data/partnersRoadmap";
import { memorandumObjects, servicePillars, serviceFaqs } from "@/data/services";
import {
  catalogCategories,
  featuredPlatformSlugs,
  platformSlugs,
  procurementModels,
  products,
} from "@/data/products";
import { siteConfig } from "@/data/siteConfig";

import type {
  AcademyCourse,
  ComplianceAuthority,
  ComplianceControl,
  DronePlatform,
  FaqItem,
  HeroContent,
  Industry,
  InquiryDefinition,
  InquiryResponse,
  InquirySubmission,
  LabPackage,
  MroTier,
  PartnerTrack,
  RoadmapPhase,
  ServicePillar,
  SiteConfig,
  StatBandItem,
} from "@/types/cms";

export class ContentNotFoundError extends Error {
  constructor(collection: string, slug: string) {
    super(`[cmsClient] No entry in "${collection}" for slug "${slug}"`);
    this.name = "ContentNotFoundError";
  }
}

/** Simulated network latency so loading states are exercised in Phase 1. */
const settle = <T,>(data: T): Promise<T> => Promise.resolve(data);

/* -------------------------------------------------------------------------- */
/*  Global                                                                    */
/* -------------------------------------------------------------------------- */

export async function getSiteConfig(): Promise<SiteConfig> {
  return settle(siteConfig);
}

export async function getHero(): Promise<HeroContent> {
  return settle(heroContent);
}

export async function getStatBand(): Promise<StatBandItem[]> {
  return settle(statBand);
}

export async function getHeroMediaStrip() {
  return settle(heroMediaStrip);
}

/* -------------------------------------------------------------------------- */
/*  Service pillars                                                           */
/* -------------------------------------------------------------------------- */

export async function getServicePillars(): Promise<ServicePillar[]> {
  return settle([...servicePillars].sort((a, b) => a.order - b.order));
}

export async function getServicePillar(slug: string): Promise<ServicePillar> {
  const pillar = servicePillars.find((p) => p.slug === slug);
  if (!pillar) throw new ContentNotFoundError("servicePillar", slug);
  return settle(pillar);
}

export async function getMemorandumObjects() {
  return settle(memorandumObjects);
}

export async function getServiceFaqs(): Promise<FaqItem[]> {
  return settle(serviceFaqs);
}

/* -------------------------------------------------------------------------- */
/*  Platforms                                                                 */
/* -------------------------------------------------------------------------- */

export async function getPlatforms(): Promise<DronePlatform[]> {
  return settle([...products].sort((a, b) => a.order - b.order));
}

export async function getPlatform(slug: string): Promise<DronePlatform> {
  const platform = products.find((p) => p.slug === slug);
  if (!platform) throw new ContentNotFoundError("platform", slug);
  return settle(platform);
}

export async function getPlatformSlugs(): Promise<string[]> {
  return settle(platformSlugs);
}

export async function getFeaturedPlatforms(): Promise<DronePlatform[]> {
  const list = featuredPlatformSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is DronePlatform => Boolean(p));
  return settle(list);
}

export async function getRelatedPlatforms(slug: string, limit = 3): Promise<DronePlatform[]> {
  const platform = products.find((p) => p.slug === slug);
  if (!platform) return settle([]);
  const related = platform.relatedSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is DronePlatform => Boolean(p))
    .slice(0, limit);
  return settle(related);
}

export async function getCatalogCategories() {
  return settle(catalogCategories);
}

export async function getProcurementModels() {
  return settle(procurementModels);
}

/* -------------------------------------------------------------------------- */
/*  Industries                                                                */
/* -------------------------------------------------------------------------- */

export async function getIndustries(): Promise<Industry[]> {
  return settle([...industries].sort((a, b) => a.order - b.order));
}

export async function getIndustry(slug: string): Promise<Industry> {
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) throw new ContentNotFoundError("industry", slug);
  return settle(industry);
}

/* -------------------------------------------------------------------------- */
/*  Academy & MRO                                                             */
/* -------------------------------------------------------------------------- */

export async function getCourses(): Promise<AcademyCourse[]> {
  return settle([...academyCourses].sort((a, b) => a.order - b.order));
}

export async function getMroTiers(): Promise<MroTier[]> {
  return settle([...mroTiers].sort((a, b) => a.order - b.order));
}

export async function getMroCapabilities() {
  return settle(mroCapabilities);
}

export async function getLabPackages(): Promise<LabPackage[]> {
  return settle(labPackages);
}

export async function getTrainingFacilities() {
  return settle(trainingFacilities);
}

/* -------------------------------------------------------------------------- */
/*  Partners, roadmap, governance                                             */
/* -------------------------------------------------------------------------- */

export async function getPartnerTracks(): Promise<PartnerTrack[]> {
  return settle([...partnerTracks].sort((a, b) => a.order - b.order));
}

export async function getRoadmapPhases(): Promise<RoadmapPhase[]> {
  return settle(roadmapPhases);
}

export async function getGovernanceItems() {
  return settle(governanceItems);
}

export async function getPartnershipHighlights() {
  return settle(partnershipHighlights);
}

export async function getLeadershipProfiles() {
  return settle(leadershipProfiles);
}

/* -------------------------------------------------------------------------- */
/*  Compliance                                                                */
/* -------------------------------------------------------------------------- */

export async function getComplianceAuthorities(): Promise<ComplianceAuthority[]> {
  return settle(complianceAuthorities);
}

export async function getComplianceControls(): Promise<ComplianceControl[]> {
  return settle(complianceControls);
}

export async function getFaqs(category?: FaqItem["category"]): Promise<FaqItem[]> {
  const list = category ? generalFaqs.filter((f) => f.category === category) : generalFaqs;
  return settle(list);
}

/* -------------------------------------------------------------------------- */
/*  Inquiry definitions                                                       */
/* -------------------------------------------------------------------------- */

export async function getInquiryDefinitions(): Promise<InquiryDefinition[]> {
  return settle(inquiryDefinitions);
}

export async function getInquiryDefinition(value: string): Promise<InquiryDefinition | undefined> {
  return settle(inquiryDefinitions.find((d) => d.value === value));
}

/* -------------------------------------------------------------------------- */
/*  Submissions (Phase 2: POST /api/inquiries)                                */
/* -------------------------------------------------------------------------- */

/**
 * Phase 1 submits to the internal route handler in `src/lib/api.ts`.
 * Phase 2: swap the body for a POST to the CRM endpoint; the signature and
 * `InquiryResponse` shape stay identical.
 */
export async function submitInquiry(payload: InquirySubmission): Promise<InquiryResponse> {
  const { submitInquiry: handler } = await import("@/lib/api");
  return handler(payload);
}
