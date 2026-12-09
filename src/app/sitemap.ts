import type { MetadataRoute } from "next";
import { getPlatformSlugs } from "@/lib/cmsClient";

const BASE_URL = "https://ufvsystems.com";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getPlatformSlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/academy-mro`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/partners`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/compliance`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE_URL}/contact`, changeFrequency: "yearly", priority: 0.8 },
  ];

  const platformRoutes: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${BASE_URL}/products/${slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...platformRoutes];
}
