import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * UFV Systems mark: an abstracted delta-wing section in a squared field.
 * Drawn rather than rasterised so it stays crisp at every density.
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

export function Logo({
  tone = "ink",
  className,
  showSubtext = true,
}: {
  tone?: "ink" | "inverse";
  className?: string;
  showSubtext?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="UFV Systems — home"
    >
      <LogoMark tone={tone} className="transition-transform duration-300 group-hover:-translate-y-px" />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display text-[16.5px] leading-none font-extrabold tracking-[-0.02em]",
            tone === "inverse" ? "text-white" : "text-ink",
          )}
        >
          UFV Systems
        </span>
        {showSubtext && (
          <span
            className={cn(
              "mt-1 font-mono text-[9.5px] leading-none font-medium tracking-[0.14em] uppercase",
              tone === "inverse" ? "text-white/70" : "text-muted/90",
            )}
          >
            Aerospace &amp; Robotics
          </span>
        )}
      </span>
    </Link>
  );
}
