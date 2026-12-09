import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { IndustryMatrix } from "@/components/sections/IndustryMatrix";
import { getIndustries } from "@/lib/cmsClient";

export async function ApplicationsSection() {
  const industries = await getIndustries();

  return (
    <section id="industries" className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          eyebrow="Industry applications"
          title="Built for the conditions this country actually has"
          description="Paddy that floods twice a season, rivers that move their banks, a grid that runs to the last village. Our platforms and crews are specified against those realities — not a laboratory."
          aside={
            <Link
              href="/services#industries"
              className="inline-flex items-center gap-1.5 border-b border-ink/25 pb-1 text-[13px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              All industries
              <ArrowUpRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-9">
          <IndustryMatrix industries={industries} />
        </div>
      </div>
    </section>
  );
}
