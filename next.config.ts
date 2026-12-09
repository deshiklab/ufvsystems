import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    /**
     * Phase 1 uses remote editorial photography served by the Unsplash CDN.
     * In development the browser fetches those URLs directly: it keeps the dev
     * server from proxying every large asset, and it works in sandboxed
     * environments that cannot reach the CDN. Production keeps the optimiser
     * (AVIF/WebP, responsive srcset) enabled.
     */
    unoptimized: process.env.NODE_ENV === "development",
    // Phase 2: these hosts are replaced by the CMS media library
    // (Strapi/Sanity/Payload asset CDN).
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
