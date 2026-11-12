import type { Metadata } from "next";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { ProgrammeCard } from "@/components/site/programme-card";
import { ProgrammeCategoryJump } from "@/components/site/programme-category-jump";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { logInfo } from "@/lib/logger";
import {
  getProgrammesByCategory,
  programmeCategories,
  programmeDirectoryCopy,
} from "@/lib/programmes";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Explore learning pathways from Speech Academy Asia Upper Thomson and M & A Education — early learning, public speaking, academic growth, talent milestones and future skills.",
};

export default function OurProgrammesPage() {
  logInfo("our-programmes.view", {
    categoryCount: programmeCategories.length,
  });

  const copy = programmeDirectoryCopy;

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="home-surface-warm relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-[color-mix(in_srgb,var(--brand)_5%,transparent)] blur-3xl"
        />
        <div className="relative mx-auto w-full max-w-7xl px-0 py-16 sm:py-20 lg:py-24">
          <Reveal>
            <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
              {copy.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mb-6 max-w-[16ch] font-heading text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] text-foreground max-sm:text-[34px] sm:text-[48px]">
              {copy.title}
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mb-4 max-w-2xl text-[17px] leading-[1.7] text-muted-foreground">
              {copy.supporting}
            </p>
          </Reveal>
          <Reveal delay={180}>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              {siteConfig.collaboration}
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p className="max-w-2xl rounded-2xl border border-border bg-background/80 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
              {copy.preLaunchNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Category cards + jump */}
      <section
        aria-labelledby="programme-categories-heading"
        className="home-surface-blush relative border-b border-border"
      >
        <div className="mx-auto w-full max-w-7xl px-0 py-16 sm:py-20">
          <Reveal className="mb-8 max-w-2xl sm:mb-12">
            <h2
              id="programme-categories-heading"
              className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
            >
              Explore by pathway
            </h2>
            <p className="text-base leading-[1.7] text-muted-foreground">
              Select a category to move to that section on this page. Every
              pathway stays visible below with short programme summaries.
            </p>
          </Reveal>

          <ProgrammeCategoryJump />

          <ul className="grid grid-cols-6 gap-4 sm:gap-5">
            {programmeCategories.map((category, index) => (
              <Reveal
                as="li"
                key={category.id}
                delay={index * 70}
                className={cn(
                  "col-span-6 sm:col-span-3 lg:col-span-2",
                  index === 3 && "lg:col-start-2",
                )}
              >
                <a
                  href={`#${category.id}`}
                  className="home-pathway-card group editorial-edge flex h-full flex-col rounded-2xl border border-border bg-background/95 px-6 py-7 backdrop-blur-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span className="mb-5 font-heading text-[28px] font-semibold leading-none tracking-[-0.04em] text-[color-mix(in_srgb,var(--brand)_42%,transparent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 font-heading text-[22px] font-semibold leading-snug tracking-[-0.03em] text-foreground">
                    {category.title}
                  </h3>
                  <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    View programmes
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Category sections */}
      {programmeCategories.map((category, categoryIndex) => {
        const programmes = getProgrammesByCategory(category.id);
        const isFutureSkills = category.id === "future-skills";

        return (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-heading`}
            className={cn(
              "scroll-mt-28 border-b border-border",
              categoryIndex % 2 === 0 ? "bg-background" : "home-surface-blush",
            )}
          >
            <div className="mx-auto w-full max-w-7xl px-0 py-16 sm:py-20">
              {isFutureSkills ? (
                <div id="launching-2027" className="scroll-mt-28" />
              ) : null}
              <Reveal className="mb-10 max-w-2xl">
                <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {String(categoryIndex + 1).padStart(2, "0")}
                </p>
                <h2
                  id={`${category.id}-heading`}
                  className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
                >
                  {category.title}
                </h2>
                <p className="text-base leading-[1.7] text-muted-foreground">
                  {category.intro}
                </p>
                {isFutureSkills ? (
                  <p className="mt-4 inline-flex rounded-pill border border-[color-mix(in_srgb,var(--brand)_22%,var(--border))] bg-background/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                    Launching January 2027
                  </p>
                ) : null}
              </Reveal>

              <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-2">
                {programmes.map((programme, index) => (
                  <Reveal as="li" key={programme.slug} delay={index * 60}>
                    <ProgrammeCard programme={programme} />
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      {/* Enquiry close */}
      <section
        aria-labelledby="programmes-begin-heading"
        className="home-surface-blush relative"
      >
        <div className="mx-auto max-w-7xl px-0 py-20 sm:py-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-background px-6 py-12 shadow-[0_16px_40px_rgba(181,18,50,0.08)] sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-primary"
              />
              <div className="max-w-2xl">
                <h2
                  id="programmes-begin-heading"
                  className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
                >
                  {copy.beginTitle}
                </h2>
                <p className="text-base leading-[1.7] text-muted-foreground">
                  {copy.beginSupporting}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
                <EnquireCta label="Speak With Our Team" size="lg" />
                <Button
                  render={<Link href="/getting-started" />}
                  nativeButton={false}
                  variant="outline"
                  size="lg"
                >
                  Getting Started
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
