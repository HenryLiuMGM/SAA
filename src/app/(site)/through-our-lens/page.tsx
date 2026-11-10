import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { LensGallery } from "@/components/site/lens-gallery";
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
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <span className="font-medium text-primary">Inside Our World</span>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">Through Our Lens</li>
        </ol>
      </nav>

      <header className="mb-12 max-w-3xl">
        <p className="mb-4 text-sm font-medium text-primary">
          {siteConfig.brands.primary.shortName} +{" "}
          {siteConfig.brands.partner.shortName}
        </p>
        <h1 className="mb-4 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
          {lensPageCopy.title}
        </h1>
        <p className="mb-4 text-base leading-[1.65] text-muted-foreground">
          {lensPageCopy.description}
        </p>
        <p className="mb-4 text-base leading-[1.65] text-muted-foreground">
          {lensPageCopy.supporting}
        </p>
        <p className="text-sm text-muted-foreground">
          {siteConfig.collaboration}
        </p>
      </header>

      {featured ? (
        <section
          aria-labelledby="featured-event-heading"
          className="editorial-edge mb-14 overflow-hidden rounded-xl border border-border bg-blush shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
        >
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
              <Image
                src={featured.imageSrc}
                alt={featured.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-8 sm:px-8">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.04em] text-primary">
                Featured event · {featured.dateLabel}
              </p>
              <h2
                id="featured-event-heading"
                className="mb-3 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground max-sm:text-[22px]"
              >
                {featured.title}
              </h2>
              <p className="text-base leading-[1.65] text-muted-foreground">
                {featured.caption}
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Open it from the gallery below to watch with captions and keyboard
                controls.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="gallery-heading" className="mb-14">
        <div className="mb-8 max-w-2xl">
          <h2
            id="gallery-heading"
            className="mb-3 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground max-sm:text-[22px]"
          >
            Latest Highlights
          </h2>
          <p className="text-base leading-[1.65] text-muted-foreground">
            A small selection of classroom moments, performances and centre
            events. Filter by activity, then open any thumbnail for a closer look
            or click-to-play video.
          </p>
        </div>
        <LensGallery />
      </section>

      <div className="flex flex-wrap gap-3 border-t border-border pt-10">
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
  );
}
