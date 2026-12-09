import type { NextConfig } from "next";

/**
 * Two deployment modes:
 *
 * 1. Node server (default — `npm run build && npm start`, Vercel, Docker):
 *    full `next/image` optimisation and the `/api/inquiries` route handler.
 *
 * 2. Static export (`STATIC_EXPORT=true`, used by the GitHub Pages workflow):
 *    emits `out/` with a single `.nojekyll` asset tree. Images are served
 *    directly from the CDN, and the inquiry form posts to the configured
 *    form endpoint (`NEXT_PUBLIC_INQUIRY_ENDPOINT`) or falls back to a
 *    client-side validated receipt. See `scripts/export-static.mjs`.
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";

/**
 * GitHub Pages serves project sites from a sub-path
 * (`https://<owner>.github.io/<repo>/`), so every asset and link needs that
 * prefix. The workflow passes it in; local/Vercel builds leave it empty.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),

  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),

  images: {
    unoptimized: isStaticExport || process.env.NODE_ENV === "development",
    // Phase 2: these hosts are replaced by the CMS media library
    // (Strapi/Sanity/Payload asset CDN).
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
    ...(isStaticExport ? {} : { formats: ["image/avif", "image/webp"] as ("image/avif" | "image/webp")[] }),
  },
};

export default nextConfig;
