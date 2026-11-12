"use client";

import Link from "next/link";
import { logInfo } from "@/lib/logger";
import type { ProgrammeRecord } from "@/lib/programmes";
import { cn } from "@/lib/utils";

type ProgrammeCardProps = {
  programme: ProgrammeRecord;
  className?: string;
};

export function ProgrammeCard({ programme, className }: ProgrammeCardProps) {
  const href = `/programmes/${programme.slug}`;

  return (
    <article
      className={cn(
        "home-pathway-card editorial-edge flex h-full flex-col rounded-2xl border border-border bg-background/95 px-6 py-7 backdrop-blur-[2px]",
        className,
      )}
    >
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-pill border border-border bg-blush px-3 py-1 text-[12px] font-medium text-muted-foreground">
          {programme.suitableFor}
        </span>
        <span
          className={cn(
            "rounded-pill px-3 py-1 text-[12px] font-semibold",
            programme.availabilityLabel === "Launching January 2027"
              ? "border border-[color-mix(in_srgb,var(--brand)_22%,var(--border))] bg-background text-primary"
              : "border border-border bg-background text-muted-foreground",
          )}
        >
          {programme.availabilityLabel}
        </span>
      </div>
      <h3 className="mb-3 font-heading text-[22px] font-semibold leading-snug tracking-[-0.03em] text-foreground">
        {programme.title}
      </h3>
      <p className="mb-6 flex-1 text-[15px] leading-relaxed text-muted-foreground">
        {programme.cardSummary}
      </p>
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        onClick={() => {
          logInfo("ProgrammeCard.viewProgramme", {
            slug: programme.slug,
            title: programme.title,
          });
        }}
      >
        View Programme
        <span aria-hidden>→</span>
      </Link>
    </article>
  );
}
