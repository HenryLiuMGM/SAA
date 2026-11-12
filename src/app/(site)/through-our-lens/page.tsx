import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { LensGallery } from "@/components/site/lens-gallery";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { logInfo } from "@/lib/logger";
import { siteConfig } from "@/lib/site";
import {
  getFeaturedLensItem,
  lensMediaItems,
  lensPageCopy,
} from "@/lib/through-our-lens";

export const metadata: Metadata = {
  title: "Through Our Lens",
  description:
    "Photo and video moments from Speech Academy Asia Upper Thomson — classroom experiences, performances, projects and centre events.",
};

export default function ThroughOurLensPage() {
  logInfo("through-our-lens.view", {
    mediaCount: lensMediaItems.length,
  });

  const featured = getFeaturedLensItem();

  return (
    <div className="home-surface-warm overflow-x-clip">
      <div className="mx-auto w-full max-w-7xl px-0 py-20 sm:py-24">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-sm text-muted-foreground"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <span className="font-semibold text-primary">
                  Inside Our World
                </span>
              </li>
              <li aria-hidden className="text-border">
                /
              </li>
              <li className="text-foreground">Through Our Lens</li>
            </ol>
          </nav>
        </Reveal>

        <header className="mb-14 max-w-3xl">
          <Reveal>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
              {siteConfig.brands.primary.shortName} +{" "}
              {siteConfig.brands.partner.shortName}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mb-6 max-w-[16ch] font-heading text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] text-foreground max-sm:text-[34px] sm:text-[48px]">
              {lensPageCopy.title}
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mb-4 text-[17px] leading-[1.7] text-muted-foreground">
              {lensPageCopy.description}
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="mb-4 text-base leading-[1.7] text-muted-foreground">
              {lensPageCopy.supporting}
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {siteConfig.collaboration}
            </p>
          </Reveal>
        </header>

        {featured ? (
          <Reveal delay={120}>
            <section
              aria-labelledby="featured-event-heading"
              className="editorial-edge mb-16 overflow-hidden rounded-[24px] border border-border bg-background shadow-[0_16px_40px_rgba(181,18,50,0.08)]"
            >
              <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="home-image-frame relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px]">
                  <Image
                    src={featured.imageSrc}
                    alt={featured.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    priority
                  />
                </div>
                <div className="flex flex-col justify-center bg-[linear-gradient(160deg,#fff5f6_0%,#ffffff_70%)] px-6 py-10 sm:px-10">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Featured event · {featured.dateLabel}
                  </p>
                  <h2
                    id="featured-event-heading"
                    className="mb-4 font-heading text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[24px]"
                  >
                    {featured.title}
                  </h2>
                  <p className="text-base leading-[1.7] text-muted-foreground">
                    {featured.caption}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    Open it from the gallery below to watch with captions and
                    keyboard controls.
                  </p>
                </div>
              </div>
            </section>
          </Reveal>
        ) : null}

        <section aria-labelledby="gallery-heading" className="mb-16">
          <Reveal className="mb-10 max-w-2xl">
            <h2
              id="gallery-heading"
              className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
            >
              Latest Highlights
            </h2>
            <p className="text-base leading-[1.7] text-muted-foreground">
              A small selection of classroom moments, performances and centre
              events. Filter by activity, then open any thumbnail for a closer
              look or click-to-play video.
            </p>
          </Reveal>
          <LensGallery />
        </section>

        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-border bg-background px-6 py-10 shadow-[0_16px_40px_rgba(181,18,50,0.07)] sm:px-10">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-primary"
            />
            <div className="flex flex-wrap gap-3">
              <EnquireCta label="Speak With Our Team" size="lg" />
              <Button
                render={<Link href="/our-programmes" />}
                nativeButton={false}
                variant="outline"
                size="lg"
              >
                Explore Our Programmes
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
