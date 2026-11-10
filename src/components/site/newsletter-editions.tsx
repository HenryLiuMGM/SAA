"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { logError, logInfo } from "@/lib/logger";
import {
  getArchiveEditions,
  getCurrentEdition,
  type NewsletterEdition,
  newsletterEditions,
} from "@/lib/the-inside-story";
import { cn } from "@/lib/utils";

type NewsletterEditionsProps = {
  editions?: NewsletterEdition[];
};

function EditionAction({ edition }: { edition: NewsletterEdition }) {
  if (edition.status === "coming-soon" || (!edition.href && !edition.pdfHref)) {
    return (
      <span className="inline-flex h-11 items-center rounded-pill border border-border bg-blush px-[18px] text-sm font-semibold text-muted-foreground">
        Coming Soon
      </span>
    );
  }

  if (edition.pdfHref) {
    return (
      <Button
        render={
          <a
            href={edition.pdfHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              logInfo("newsletter-editions.pdf-open", {
                id: edition.id,
                pdfHref: edition.pdfHref,
              });
            }}
          />
        }
        nativeButton={false}
        variant="default"
        size="default"
      >
        Read PDF
      </Button>
    );
  }

  return (
    <Button
      render={
        <Link
          href={edition.href!}
          onClick={() => {
            logInfo("newsletter-editions.story-open", {
              id: edition.id,
              href: edition.href,
            });
          }}
        />
      }
      nativeButton={false}
      variant="default"
      size="default"
    >
      Read the Full Story
    </Button>
  );
}

function EditionCard({
  edition,
  featured = false,
}: {
  edition: NewsletterEdition;
  featured?: boolean;
}) {
  return (
    <article
      className={cn(
        "editorial-edge overflow-hidden rounded-xl border border-border bg-background shadow-[0_2px_6px_rgba(0,0,0,0.06)]",
        featured ? "grid gap-0 md:grid-cols-[1.05fr_0.95fr]" : "flex flex-col",
      )}
    >
      <div
        className={cn(
          "relative bg-blush",
          featured ? "aspect-[16/11] md:aspect-auto md:min-h-[280px]" : "aspect-[16/10]",
        )}
      >
        <Image
          src={edition.coverSrc}
          alt={edition.coverAlt}
          fill
          className="object-cover"
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 55vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          priority={featured}
        />
      </div>
      <div className="flex flex-col justify-center px-5 py-6 sm:px-6">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.04em] text-primary">
          {featured ? "Current edition" : "Earlier edition"} · {edition.dateLabel}
        </p>
        <h3
          className={cn(
            "mb-3 font-heading font-semibold tracking-[-0.04em] text-foreground",
            featured
              ? "text-[25px] leading-[1.22] max-sm:text-[22px]"
              : "text-xl leading-snug",
          )}
        >
          {edition.title}
        </h3>
        <p className="mb-5 text-base leading-[1.65] text-muted-foreground">
          {edition.excerpt}
        </p>
        {edition.pdfHref ? (
          <p className="mb-3 text-xs font-medium text-muted-foreground">
            PDF edition available
          </p>
        ) : null}
        <div>
          <EditionAction edition={edition} />
        </div>
      </div>
    </article>
  );
}

export function NewsletterEditions({
  editions = newsletterEditions,
}: NewsletterEditionsProps) {
  const { current, archive } = useMemo(() => {
    try {
      return {
        current: getCurrentEdition(editions),
        archive: getArchiveEditions(editions),
      };
    } catch (error) {
      logError("newsletter-editions.resolve", error);
      return {
        current: editions[0],
        archive: editions.slice(1),
      };
    }
  }, [editions]);

  useEffect(() => {
    logInfo("newsletter-editions.view", {
      currentId: current?.id ?? null,
      archiveCount: archive.length,
    });
  }, [current?.id, archive.length]);

  if (!current) {
    return (
      <p className="rounded-lg border border-border bg-blush px-4 py-6 text-sm text-muted-foreground">
        Newsletter editions will appear here once published.
      </p>
    );
  }

  return (
    <div className="space-y-12">
      <section aria-labelledby="current-edition-heading">
        <h2
          id="current-edition-heading"
          className="mb-6 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground max-sm:text-[22px]"
        >
          Latest Stories and Updates
        </h2>
        <EditionCard edition={current} featured />
      </section>

      {archive.length > 0 ? (
        <section aria-labelledby="archive-heading">
          <h2
            id="archive-heading"
            className="mb-6 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground max-sm:text-[22px]"
          >
            Earlier editions
          </h2>
          <ul className="grid gap-6 md:grid-cols-2">
            {archive.map((edition) => (
              <li key={edition.id}>
                <EditionCard edition={edition} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
