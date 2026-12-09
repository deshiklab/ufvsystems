import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BadgeTone = "emerald" | "cobalt" | "amber" | "ink" | "outline" | "stone";
type BadgeSize = "sm" | "md";

const tones: Record<BadgeTone, string> = {
  emerald: "bg-emerald-wash text-emerald-800 border-emerald/30",
  cobalt: "bg-cobalt-wash text-cobalt-ink border-cobalt/30",
  amber: "bg-amber-wash text-amber border-amber/30",
  ink: "bg-ink text-white border-ink",
  outline: "bg-transparent text-muted border-border-strong",
  stone: "bg-stone text-muted border-border",
};

const sizes: Record<BadgeSize, string> = {
  sm: "h-6 px-2 text-[10px] gap-1.5",
  md: "h-7 px-2.5 text-[11px] gap-2",
};

export interface StatusBadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  size?: BadgeSize;
  /** Renders a leading status dot. */
  dot?: boolean;
  className?: string;
  /** Use monospace treatment for codes and regulatory tags. */
  mono?: boolean;
}

export function StatusBadge({
  children,
  tone = "outline",
  size = "md",
  dot = false,
  className,
  mono = false,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium whitespace-nowrap",
        mono ? "font-mono tracking-[0.08em] uppercase" : "tracking-[0.01em]",
        tones[tone],
        sizes[size],
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full",
            tone === "emerald" && "bg-emerald",
            tone === "cobalt" && "bg-cobalt",
            tone === "amber" && "bg-amber",
            tone === "ink" && "bg-white/80",
            (tone === "outline" || tone === "stone") && "bg-muted/60",
          )}
        />
      )}
      {children}
    </span>
  );
}

/** Status dot with a live pulse for "operational" signals. */
export function LiveDot({ className, label }: { className?: string; label?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald" />
      </span>
      {label && <span className="spec text-emerald-700">{label}</span>}
    </span>
  );
}
