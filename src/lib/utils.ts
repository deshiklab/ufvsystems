import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names, resolving Tailwind conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Deterministic slug from arbitrary text (CMS title → route). */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Format a date for editorial bylines and regulatory "last reviewed" lines. */
export function formatDate(iso: string, locale = "en-GB"): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/** Split an array into columns for balanced editorial grids. */
export function chunk<T>(items: T[], size: number): T[][] {
  if (size <= 0) return [items];
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

/**
 * Prefix an in-app absolute path with the deployment base path.
 *
 * Next.js rewrites `next/link` hrefs and `next/image` URLs with `basePath`,
 * but a raw `<a href>` or file `download` is emitted verbatim. On a GitHub
 * Pages project site (served from `/<repo>/`) those links would point outside
 * the site, so file/asset links run through here.
 */
export function assetHref(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!base || !path.startsWith("/") || path.startsWith("//")) return path;
  const normalized = base.replace(/\/$/, "");
  return `${normalized}${path}`;
}

/** Build a mailto link with encoded subject and body for fallbacks. */
export function mailtoHref(email: string, subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ""}`;
}
