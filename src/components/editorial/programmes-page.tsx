import Link from "next/link";
import type { CSSProperties } from "react";
import { CtaBand } from "@/components/editorial/blocks";
import { CategoryNav } from "@/components/editorial/category-nav";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { ArrowRight } from "@/components/editorial/icons";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { categoryVisuals, frameShapes } from "@/lib/editorial-content";
import {
  getProgrammesByCategory,
  programmeCategories,
  programmes,
} from "@/lib/programmes";

export function ProgrammesPage() {
  return (
    <>
      <section className="ed-container grid gap-12 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20">
        <div>
          <Lines
            as="h1"
            mode="hero"
            className="ed-display text-[clamp(2.75rem,7vw,6.5rem)] text-ink"
            lines={[
              "Our",
              <Scribble key="s" variant="underline" auto delay={900}>
                programmes
              </Scribble>,
            ]}
          />
          <p
            className="ed-body hero-fade mt-8 text-[18px] leading-relaxed"
            style={{ "--d": "500ms" } as CSSProperties}
          >
            Find enrichment classes for every stage: early literacy with speech and drama, public speaking
            courses for kids and teens, PSLE oral coaching and future skills. Choose from programmes by
            Speech Academy Asia Upper Thomson and M &amp; A Education.
          </p>
          <p
            className="hero-fade mt-8 text-[15px] text-ink-soft"
            style={{ "--d": "650ms" } as CSSProperties}
          >
            {programmes.length} programmes across {programmeCategories.length} pathways
          </p>
        </div>
        <div className="relative hidden h-[460px] lg:block" aria-hidden>
          <EdImage
            src="/images/site/vibrant-journey-left.webp"
            alt=""
            // Desktop only; the 1px fallback keeps phones on the smallest file.
            sizes="(min-width: 1024px) 30vw, 1px"
            eager
            className="pebble-a absolute top-0 right-0 h-[380px] w-[78%]"
            delay={200}
          />
          <EdImage
            src="/images/site/discover-our-story-3.webp"
            alt=""
            sizes="(min-width: 1024px) 20vw, 1px"
            className="pebble-arch absolute bottom-0 left-0 h-[250px] w-[44%] border-[6px] border-white"
            delay={420}
          />
          <Doodle variant="burst" delay={1300} className="top-4 left-[14%] w-20 -rotate-[28deg]" />
        </div>
      </section>

      <CategoryNav
        categories={programmeCategories.map(({ id, title }) => ({ id, title }))}
      />

      {programmeCategories.map((category, categoryIndex) => {
        const visual = categoryVisuals[category.id];
        const list = getProgrammesByCategory(category.id);
        const tinted = categoryIndex % 2 === 1;

        return (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-heading`}
            className={
              tinted
                ? "scroll-mt-[calc(var(--header-h)+72px)] bg-blush/70 py-20 sm:py-28"
                : "scroll-mt-[calc(var(--header-h)+72px)] py-20 sm:py-28"
            }
          >
            <div className="ed-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+96px)] lg:self-start">
                <p className="mb-4 text-[14px] font-semibold text-ink-soft">
                  {visual.audience}
                </p>
                <Lines
                  id={`${category.id}-heading`}
                  className="ed-display text-[clamp(2.25rem,4.4vw,3.75rem)] text-ink"
                  lines={[category.title]}
                />
                <p className="ed-body mt-6" suppressHydrationWarning data-reveal="fade">
                  {category.intro}
                </p>
                <EdImage
                  src={visual.image.src}
                  alt={visual.image.alt}
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  parallax={3}
                  className={`${frameShapes[categoryIndex % frameShapes.length]} mt-10 aspect-[4/3] w-full max-w-[420px]`}
                />
              </div>

              <ul className="border-t border-ink/12" suppressHydrationWarning data-reveal="stagger">
                {list.map((programme) => (
                  <li key={programme.slug} className="border-b border-ink/12">
                    <Link
                      href={`/programmes/${programme.slug}`}
                      className="group relative isolate grid grid-cols-[1fr_auto] items-center gap-5 py-7 sm:gap-10 sm:py-10"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-x-[-20px] inset-y-0 -z-10 origin-bottom scale-y-0 rounded-[24px] bg-white transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                      />
                      <div>
                        <div className="mb-3 flex flex-wrap gap-2">
                          <span className="rounded-[16px] border border-ink/12 px-3 py-1 text-[13px] leading-snug font-medium text-ink-soft">
                            {programme.suitableFor}
                          </span>
                          {programme.availabilityLabel === "Launching January 2027" ? (
                            <span className="rounded-full bg-brand/8 px-3 py-1 text-[13px] font-semibold text-brand">
                              New for 2027
                            </span>
                          ) : null}
                        </div>
                        <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.12] text-ink transition-colors duration-500 group-hover:text-brand">
                          {programme.title}
                        </h3>
                        <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
                          {programme.cardSummary}
                        </p>
                      </div>
                      <span
                        aria-hidden
                        className="flex size-11 items-center justify-center sm:size-12 rounded-full border border-ink/15 text-ink transition-[background-color,color,border-color,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                      >
                        <ArrowRight className="size-5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CtaBand
        lines={["Not sure which", <>one <Scribble key="s">fits</Scribble>?</>]}
        body="Tell us the learner’s age and what you’d like them to work on. We’ll suggest where to start, and you can ask about timetables, fees and trial classes."
      />
    </>
  );
}
