import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { StatBand } from "@/components/sections/StatBand";
import { FourPillars } from "@/components/sections/FourPillars";
import { PlatformShowcase } from "@/components/sections/PlatformShowcase";
import { ApplicationsSection } from "@/components/sections/ApplicationsSection";
import { CommercialDoors } from "@/components/sections/CommercialDoors";
import { EcosystemWorkflow } from "@/components/sections/EcosystemWorkflow";
import { ComplianceStrip } from "@/components/sections/ComplianceStrip";
import { StrategicSpotlight } from "@/components/sections/StrategicSpotlight";
import { Roadmap } from "@/components/sections/Roadmap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getFaqs, getInquiryDefinitions } from "@/lib/cmsClient";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "UFV Systems — Engineering unmanned aircraft in Bangladesh for the world",
  description:
    "Indigenous UAV design, CBU/SKD/CKD manufacturing, Drone-as-a-Service operations across agriculture and survey, autonomy and UTM software, certified MRO and remote pilot training. Dhaka and Gazipur, Bangladesh.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "UFV Systems — unmanned aircraft engineered in Bangladesh",
    description:
      "Four integrated divisions: R&D and manufacturing, DaaS operations, autonomy software, and MRO with a flight academy.",
    url: "/",
  },
};

export default async function HomePage() {
  const [faqs, definitions] = await Promise.all([getFaqs(), getInquiryDefinitions()]);
  const homeFaqs = faqs.slice(0, 5);

  return (
    <>
      {/* 01 — Editorial hero */}
      <Hero />

      {/* 02 — Capability metrics */}
      <StatBand />

      {/* 03 — Four divisions */}
      <FourPillars />

      {/* 04 — Platform line */}
      <PlatformShowcase />

      {/* 05 — Industry applications */}
      <ApplicationsSection />

      {/* 06 — Commercial models */}
      <CommercialDoors />

      {/* 07 — Delivery workflow */}
      <EcosystemWorkflow />

      {/* 08 — Regulatory posture */}
      <ComplianceStrip />

      {/* 09 — Industrial scale / JV */}
      <StrategicSpotlight />

      {/* 10 — Roadmap */}
      <Roadmap />

      {/* 11 — FAQ + inquiry hand-off */}
      <section className="bg-paper py-16 lg:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Before you ask"
              size="sm"
              title="The questions procurement teams ask first"
              description="Regulatory status, lead times, warranty cover outside Bangladesh and what happens to mission data."
              measure="tight"
            />
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-1.5 rounded-md bg-ink px-5 text-[13px] font-semibold text-white transition-colors hover:bg-cobalt"
              >
                Ask our team
                <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              </Link>
              <Link
                href="/compliance"
                className="inline-flex h-11 items-center rounded-md border border-border-strong bg-surface px-5 text-[13px] font-semibold text-ink transition-colors hover:bg-stone"
              >
                Regulatory detail
              </Link>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-5">
              {[
                { label: "Inquiry response", value: "≤ 24 h" },
                { label: "MRO response (AMC-3)", value: "≤ 1 h" },
                { label: "Academy cohorts / year", value: "6" },
                { label: "Active platform models", value: "8" },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="text-[10.5px] leading-tight text-muted">{item.label}</dt>
                  <dd className="mt-1 font-mono text-[13.5px] font-medium text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={homeFaqs} />
            <p className="mt-4 text-[11.5px] text-muted">
              <Link href="/contact?intent=hardware_rfq" className="font-medium text-cobalt hover:underline">
                Or send a structured inquiry
              </Link>{" "}
              — it routes straight to {definitions[0]?.routesTo ?? "Sales Engineering"}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
