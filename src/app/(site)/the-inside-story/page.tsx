import type { Metadata } from "next";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { NewsletterEditions } from "@/components/site/newsletter-editions";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { logInfo } from "@/lib/logger";
import { siteConfig } from "@/lib/site";
import {
  insideStoryPageCopy,
  newsletterEditions,
} from "@/lib/the-inside-story";

export const metadata: Metadata = {
  title: "The Inside Story",
  description:
    "Newsletter stories from Speech Academy Asia Upper Thomson and M & A Education — classroom highlights, programme updates and centre news.",
};

export default function TheInsideStoryPage() {
  logInfo("the-inside-story.view", {
    editionCount: newsletterEditions.length,
  });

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
              <li className="text-foreground">The Inside Story</li>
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
            <h1 className="mb-6 max-w-[14ch] font-heading text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] text-foreground max-sm:text-[34px] sm:text-[48px]">
              {insideStoryPageCopy.title}
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mb-4 text-[17px] leading-[1.7] text-muted-foreground">
              {insideStoryPageCopy.description}
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="mb-4 text-base leading-[1.7] text-muted-foreground">
              {insideStoryPageCopy.supporting}
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {siteConfig.collaboration}
            </p>
          </Reveal>
        </header>

        <NewsletterEditions />

        <Reveal>
          <div className="relative mt-16 overflow-hidden rounded-[24px] border border-border bg-background px-6 py-10 shadow-[0_16px_40px_rgba(181,18,50,0.07)] sm:px-10">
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
              <Button
                render={<Link href="/through-our-lens" />}
                nativeButton={false}
                variant="ghost"
                size="lg"
              >
                Through Our Lens
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
