import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DronePlatform } from "@/types/cms";

/**
 * Catalog card. Three monospace metrics, procurement badge, one clear action.
 * The whole card is clickable via a stretched link, with the datasheet action
 * lifted above it in the stacking order.
 */
export function PlatformCard({
  platform,
  priority = false,
  className,
}: {
  platform: DronePlatform;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group card-hover relative flex flex-col overflow-hidden rounded-lg border border-border bg-surface",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-stone">
        <Image
          src={platform.image.url}
          alt={platform.image.alt}
          width={platform.image.width}
          height={platform.image.height}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="media-zoom size-full object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded bg-surface/95 px-2 py-0.5 text-[10.5px] font-semibold text-ink">
            {platform.category}
          </span>
          {platform.badge && (
            <span className="rounded bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-white uppercase backdrop-blur-sm">
              {platform.badge}
            </span>
          )}
        </div>
        <span className="absolute top-3 right-3 rounded bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.07em] text-white/90 uppercase">
          {platform.procurementModels.join(" · ")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="font-display text-[17px] font-bold tracking-tight text-ink">
            <Link href={`/products/${platform.slug}`} className="focus-visible:underline">
              <span className="absolute inset-0 z-0" aria-hidden="true" />
              {platform.name}
            </Link>
          </h2>
          <span className="spec shrink-0 text-muted/90">{platform.sku}</span>
        </div>

        <p className="mt-2 text-[13px] leading-relaxed text-muted">{platform.tagline}</p>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-3">
          {platform.cardMetrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-[10px] leading-tight text-muted">{metric.label}</dt>
              <dd className="mt-1 font-mono text-[12.5px] font-medium tracking-tight text-ink">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="font-mono text-[11px] leading-tight text-muted/90">
            {platform.startingFrom}
          </span>
          <span className="relative z-10 flex items-center gap-1 text-[12px] font-semibold text-cobalt">
            Datasheet
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2.4}
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );
}
