"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import { Reveal } from "@/components/site/reveal";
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
        "story-edition-card editorial-edge overflow-hidden rounded-[24px] border border-border bg-background",
        featured
          ? "grid gap-0 md:grid-cols-[1.05fr_0.95fr]"
          : "flex h-full flex-col",
      )}
    >
      <div
        className={cn(
          "home-image-frame relative bg-blush",
          featured
            ? "aspect-[16/11] md:aspect-auto md:min-h-[300px]"
            : "aspect-[16/10]",
        )}
      >
        <Image
          src={edition.coverSrc}
          alt={edition.coverAlt}
          fill
          className="object-cover transition-transform duration-700 ease-out"
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 55vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          loading={featured ? "eager" : "lazy"}
          fetchPriority={featured ? "high" : "auto"}
        />
      </div>
      <div
        className={cn(
          "flex flex-col justify-center",
          featured
            ? "bg-[linear-gradient(160deg,color-mix(in_srgb,var(--brand)_5%,#ffffff)_0%,#ffffff_72%)] px-6 py-8 sm:px-10 sm:py-10"
            : "px-5 py-6 sm:px-6",
        )}
      >
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
          {featured ? "Current edition" : "Earlier edition"} ·{" "}
          {edition.dateLabel}
        </p>
        <h3
          className={cn(
            "mb-3 font-heading font-semibold tracking-[-0.04em] text-foreground",
            featured
              ? "text-[28px] leading-[1.15] max-sm:text-[24px]"
              : "text-[22px] leading-snug",
          )}
        >
          {edition.title}
        </h3>
        <p className="mb-6 text-base leading-[1.7] text-muted-foreground">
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
      <p className="rounded-2xl border border-border bg-blush px-5 py-8 text-sm text-muted-foreground">
        Newsletter editions will appear here once published.
      </p>
    );
  }

  return (
    <div className="space-y-16">
      <section aria-labelledby="current-edition-heading">
        <Reveal className="mb-8">
          <h2
            id="current-edition-heading"
            className="font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
          >
            Latest Stories and Updates
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <EditionCard edition={current} featured />
        </Reveal>
      </section>

      {archive.length > 0 ? (
        <section aria-labelledby="archive-heading">
          <Reveal className="mb-8">
            <h2
              id="archive-heading"
              className="font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
            >
              Earlier editions
            </h2>
          </Reveal>
          <ul className="grid gap-6 md:grid-cols-2">
            {archive.map((edition, index) => (
              <Reveal as="li" key={edition.id} delay={index * 90}>
                <EditionCard edition={edition} />
              </Reveal>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
