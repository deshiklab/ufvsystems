"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, FileDown, MessageSquare } from "lucide-react";
import { InquiryModal } from "@/components/ui/InquiryModal";
import { assetHref } from "@/lib/utils";
import type { DocumentAsset, InquiryDefinition } from "@/types/cms";

/**
 * Product-page quote controls. Kept client-side because they own modal state;
 * everything else on the detail page stays a server component.
 */
export function ProductQuoteActions({
  platformName,
  documents,
  definitions,
}: {
  platformName: string;
  documents: DocumentAsset[];
  definitions: InquiryDefinition[];
}) {
  const [open, setOpen] = useState(false);
  const datasheet = documents.find((d) => d.type === "datasheet") ?? documents[0];

  return (
    <>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-ink px-5 text-[13px] font-semibold text-white transition-colors hover:bg-cobalt"
        >
          Request quote &amp; datasheet
          <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
        </button>
        {datasheet && (
          <a
            href={assetHref(datasheet.href)}
            download
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-border-strong bg-surface px-5 text-[13px] font-semibold text-ink transition-colors hover:bg-stone"
          >
            <FileDown className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Datasheet
            <span className="font-mono text-[10px] font-normal text-muted">PDF</span>
          </a>
        )}
        <Link
          href="/contact?intent=daas_rental"
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-border-strong bg-surface px-5 text-[13px] font-semibold text-ink transition-colors hover:bg-stone"
        >
          <MessageSquare className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          Demo flight
        </Link>
      </div>

      <InquiryModal
        open={open}
        onClose={() => setOpen(false)}
        definitions={definitions}
        defaultIntent="hardware_rfq"
        defaultPlatform={platformName}
        title={`Request quote — ${platformName}`}
        subtitle="Tell us the quantity, supply model and timeline. We will send pricing, kit contents and export documentation."
      />
    </>
  );
}
