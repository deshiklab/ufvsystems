import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/baykar/ui/SectionHeader";
import { fieldMedia } from "@/data/media";
import type { ProcurementModel } from "@/types/cms";

/**
 * Commercial model band.
 *
 * Three supply models as wide hairline rows — code, meaning, lead time,
 * localisation — the way a procurement page reads in a defence catalogue.
 */
export function CommercialBand({ models }: { models: ProcurementModel[] }) {
  const rows = models.filter((m) => ["CBU", "SKD", "CKD"].includes(m.code));

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-surface py-16 lg:py-24">
      {/* Delivery is the one band on this page with a physical setting, so the
          photograph is literal: airframes lined up, waiting to be taken. */}
      <Image
        src={fieldMedia.r4Field.url}
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-bottom brightness-[0.8] saturate-[0.9]"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgb(17 19 23 / 0.97) 0%, rgb(17 19 23 / 0.93) 26%, rgb(17 19 23 / 0.74) 62%, rgb(17 19 23 / 0.86) 100%)",
        }}
        aria-hidden="true"
      />
      <div className="shell">
        <SectionHeader
          label="How to take delivery"
          title="One airframe, three levels of local value-add."
          description="The letters describe how much of the aircraft arrives assembled. They set your local value-add, your delivery time and the skill level your workshop needs on day one."
        />

        <div className="mt-12 border-t border-border">
          {rows.map((model) => (
            <article
              key={model.id}
              className="group grid gap-6 border-b border-border py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              <div className="lg:col-span-2">
                <p className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.2rem)] leading-none font-medium tracking-[-0.03em] text-ink">
                  {model.code}
                </p>
                <p className="micro mt-2 text-[9px]">{model.expansion}</p>
              </div>

              <div className="lg:col-span-5">
                <h3 className="font-display text-[16px] font-medium tracking-[-0.01em] text-ink">
                  {model.name}
                </h3>
                <p className="mt-2 max-w-lg text-[13.5px] leading-[1.65] text-muted">
                  {model.description}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-4 lg:col-span-3">
                <div>
                  <dt className="micro text-[9px]">Lead time</dt>
                  <dd className="mt-1.5 font-display text-[13px] text-ink">{model.leadTime}</dd>
                </div>
                <div>
                  <dt className="micro text-[9px]">Localisation</dt>
                  <dd className="mt-1.5 font-display text-[13px] text-ink">
                    {model.localization}
                  </dd>
                </div>
              </dl>

              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href="/baykar/contact?intent=hardware_rfq"
                  className="inline-flex items-center gap-2 font-display text-[10px] tracking-[0.18em] text-muted uppercase transition-colors group-hover:text-ink"
                >
                  Request pricing
                  <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
