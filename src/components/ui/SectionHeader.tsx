import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Right-hand slot for a CTA or filter set. */
  aside?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  /** Constrains the heading measure for editorial line breaks. */
  measure?: "tight" | "default" | "wide";
  /** Narrow columns get the smaller display step so headings stay 2–3 lines. */
  size?: "default" | "sm";
  /** Heading level for correct document outline (defaults to h2). */
  level?: 2 | 3;
}

const measures = {
  tight: "max-w-xl",
  default: "max-w-2xl",
  wide: "max-w-3xl",
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  aside,
  align = "left",
  tone = "light",
  className,
  measure = "default",
  size = "default",
  level = 2,
}: SectionHeaderProps) {
  const dark = tone === "dark";
  const Heading = (level === 3 ? "h3" : "h2") as "h2" | "h3";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <div className={cn(measures[measure], align === "center" && "mx-auto")}>
        {eyebrow && (
          <p
            className={cn(
              "eyebrow mb-3 flex items-center gap-2.5",
              dark ? "text-white/70" : "text-muted",
              align === "center" && "justify-center",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("h-px w-6", dark ? "bg-white/30" : "bg-border-strong")}
            />
            {eyebrow}
          </p>
        )}
        <Heading
          className={cn(
            "font-display font-bold balance",
            size === "sm" ? "text-display-sm md:text-display-sm" : "text-display-md md:text-display-lg",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
        </Heading>
        {description && (
          <p
            className={cn(
              "mt-4 text-[15px] leading-relaxed md:text-base",
              dark ? "text-white/65" : "text-muted",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
