import type { Metadata } from "next";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { NewsletterEditions } from "@/components/site/newsletter-editions";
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
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <span className="font-medium text-primary">Inside Our World</span>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground">The Inside Story</li>
        </ol>
      </nav>

      <header className="mb-12 max-w-3xl">
        <p className="mb-4 text-sm font-medium text-primary">
          {siteConfig.brands.primary.shortName} +{" "}
          {siteConfig.brands.partner.shortName}
        </p>
        <h1 className="mb-4 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
          {insideStoryPageCopy.title}
        </h1>
        <p className="mb-4 text-base leading-[1.65] text-muted-foreground">
          {insideStoryPageCopy.description}
        </p>
        <p className="mb-4 text-base leading-[1.65] text-muted-foreground">
          {insideStoryPageCopy.supporting}
        </p>
        <p className="text-sm text-muted-foreground">
          {siteConfig.collaboration}
        </p>
      </header>

      <NewsletterEditions />

      <div className="mt-14 flex flex-wrap gap-3 border-t border-border pt-10">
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
  );
}
