import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { mediaUrl } from "@/data/media";

/**
 * UFV Systems identity.
 *
 * The mark is the company's own artwork (`public/brand/`), supplied as two
 * renders: a navy wordmark for light surfaces and a white one for dark. The
 * file is chosen by the surface it sits on, not by the edition, so the same
 * component is correct in the editorial chrome, the cinematic chrome and both
 * of the dark editions' footers.
 *
 * Both renders are transparent PNGs at 523 px wide, so the intrinsic size is
 * declared once here and every placement scales from it.
 */
export type LogoTone = "on-light" | "on-dark";

const ART: Record<LogoTone, { src: string; width: number; height: number }> = {
  "on-light": { src: "/brand/ufv-logo-on-light.png", width: 523, height: 139 },
  "on-dark": { src: "/brand/ufv-logo-on-dark.png", width: 523, height: 140 },
};

/** The full lock-up: propeller mark, wordmark and descriptor line. */
export function LogoImage({
  tone = "on-light",
  className,
  priority = false,
}: {
  tone?: LogoTone;
  className?: string;
  priority?: boolean;
}) {
  const art = ART[tone];
  return (
    <Image
      src={mediaUrl(art.src)}
      alt="UFV Systems — Unmanned Flying Vehicle"
      width={art.width}
      height={art.height}
      priority={priority}
      sizes="(min-width: 1024px) 190px, 150px"
      className={cn("h-auto w-[146px] lg:w-[172px]", className)}
    />
  );
}

/**
 * Legacy square mark, kept for placements that render the symbol alone.
 * Draws the delta-wing section rather than cropping the lock-up, which would
 * cut the propeller blades at small sizes.
 */
export function LogoMark({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "inverse";
}) {
  const inverted = tone === "inverse";
  return (
    <span
      className={cn(
        "relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-[7px]",
        inverted ? "bg-white text-ink" : "bg-ink text-white",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor">
        <path
          d="M2.6 8.4 12 3.2l9.4 5.2L12 13.8 2.6 8.4Z"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M6.7 11.2v4.6L12 19l5.3-3.2v-4.6" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 13.8V19" strokeWidth="1.15" opacity="0.55" />
      </svg>
    </span>
  );
}

/** Wordmark link used by the editorial nav and footer. */
export function Logo({
  tone = "on-light",
  className,
  priority = false,
  showSubtext = false,
}: {
  tone?: LogoTone;
  className?: string;
  priority?: boolean;
  /** Accepted for call-site compatibility: the lock-up already carries the line. */
  showSubtext?: boolean;
}) {
  void showSubtext;
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center", className)}
      aria-label="UFV Systems — home"
    >
      <LogoImage
        tone={tone}
        priority={priority}
        className="transition-transform duration-300 group-hover:-translate-y-px"
      />
    </Link>
  );
}
