import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Section heading for the cinematic version.
 *
 * Baykar's editorial rhythm is: tiny uppercase label, then a short declarative
 * headline, with an optional rule running the full width above the block.
 */
export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  size = "default",
  rule = true,
  className,
  action,
  level = 2,
}: {
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  size?: "default" | "lg" | "sm";
  rule?: boolean;
  className?: string;
  action?: ReactNode;
  level?: 2 | 3;
}) {
  const Heading = level === 2 ? "h2" : "h3";

  return (
    <div className={cn(rule && "border-t border-border pt-6", className)}>
      <div
        className={cn(
          "flex flex-col gap-5",
          align === "center" && "items-center text-center",
          action && "md:flex-row md:items-end md:justify-between",
        )}
      >
        <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
          {label && <p className="micro mb-3">{label}</p>}
          <Heading
            className={cn(
              "font-display leading-[1.02] font-medium tracking-[-0.035em] text-ink",
              size === "lg" && "text-[clamp(2.1rem,1.4rem+3vw,3.6rem)]",
              size === "default" && "text-[clamp(1.8rem,1.3rem+2.1vw,2.9rem)]",
              size === "sm" && "text-[clamp(1.35rem,1.15rem+0.9vw,1.8rem)]",
            )}
          >
            {title}
          </Heading>
          {description && (
            <p
              className={cn(
                "mt-4 max-w-2xl text-[15px] leading-[1.7] text-muted",
                align === "center" && "mx-auto",
              )}
            >
              {description}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  );
}
