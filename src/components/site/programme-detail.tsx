import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CtaBand } from "@/components/editorial/blocks";
import { EdImage } from "@/components/editorial/ed-image";
import { ArrowRight, Sparkle } from "@/components/editorial/icons";
import { Journey } from "@/components/editorial/journey";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { frameShapes, getProgrammePhoto } from "@/lib/editorial-content";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { homepageCopy } from "@/lib/homepage";
import { loremParagraph, loremSentence } from "@/lib/lorem";
import {
  getProgrammesByCategory,
  isOutcomeGroup,
  programmeCategories,
  type ProgrammeRecord,
} from "@/lib/programmes";
import { programmeSeo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type ProgrammeDetailProps = {
  programme: ProgrammeRecord;
};

function LoremList({ count, seed }: { count: number; seed: number }) {
  return (
    <ul className="grid gap-4" suppressHydrationWarning data-reveal="stagger">
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="flex gap-4 text-[16px] leading-relaxed text-ink-soft">
          <Sparkle className="mt-1.5 size-3.5 shrink-0 text-brand" />
          <span>{loremSentence(10 + (index % 4), seed + index * 3)}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ children, id }: { children: string; id: string }) {
  return (
    <h2 id={id} className="mb-7 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] text-ink">
      {children}
    </h2>
  );
}

export function ProgrammeDetail({ programme }: ProgrammeDetailProps) {
  const category = programmeCategories.find((item) => item.id === programme.categoryId);
  const categoryIndex = programmeCategories.findIndex((item) => item.id === programme.categoryId);
  const photo = getProgrammePhoto(programme);
  const seed = programme.slug.length;
  const related = getProgrammesByCategory(programme.categoryId)
    .filter((item) => item.slug !== programme.slug)
    .slice(0, 3);

  const quickFacts = [
    { label: "Age or stage", value: programme.suitableFor },
    { label: "Programme length", value: programme.details.duration },
    { label: "Each lesson", value: programme.details.lessonDuration },
    { label: "Frequency", value: programme.details.frequency },
    { label: "Availability", value: programme.availabilityLabel },
  ];

  const steps = homepageCopy.gettingStarted.steps.slice(0, 3).map((step, index) => ({
    title: step.title,
    body: loremSentence(14, seed + index * 4),
  }));

  return (
    <article>
      <div className="ed-container pt-6 sm:pt-10">
        <nav aria-label="Breadcrumb" className="hero-fade text-[14px] text-ink-soft" style={{ "--d": "0ms" } as CSSProperties}>
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/our-programmes" className="hover:text-brand">
                Programmes
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/our-programmes#${programme.categoryId}`} className="hover:text-brand">
                {category?.title ?? "Our Programmes"}
              </Link>
            </li>
          </ol>
        </nav>
      </div>

      {/* Hero */}
      <section className="ed-container grid gap-12 pt-8 pb-20 sm:pb-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-20">
        <div>
          <div className="hero-fade mb-7 flex flex-wrap gap-2" style={{ "--d": "60ms" } as CSSProperties}>
            <span className="rounded-full bg-blush px-3.5 py-1.5 text-[13px] font-semibold text-ink">
              {programme.suitableFor}
            </span>
            <span className="rounded-full border border-ink/12 px-3.5 py-1.5 text-[13px] font-medium text-ink-soft">
              {programme.availabilityLabel}
            </span>
          </div>
          <Lines
            as="h1"
            mode="hero"
            className="ed-display text-[clamp(2.4rem,5.2vw,4.75rem)] text-ink"
            lines={[programmeSeo[programme.slug]?.h1 ?? programme.title]}
          />
          <p
            className="ed-lead hero-fade mt-7 max-w-[36ch] text-[clamp(1.15rem,1.6vw,1.4rem)] text-ink-soft"
            style={{ "--d": "380ms" } as CSSProperties}
          >
            {loremSentence(14, seed)}
          </p>
          <div
            className="hero-fade mt-10 flex flex-wrap gap-3"
            style={{ "--d": "520ms" } as CSSProperties}
          >
            <EnquireCta programme={programme.title} label="Enquire about this programme" size="lg" />
            <Button
              render={
                <a
                  href={buildWhatsAppUrl({ programme: programme.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
              variant="outline"
              size="lg"
            >
              WhatsApp us
            </Button>
          </div>
        </div>

        <div className="relative isolate">
          <div
            className={`${frameShapes[(categoryIndex + 1) % frameShapes.length]} relative aspect-[5/6] overflow-hidden bg-stone`}
          >
            <div className="hero-zoom absolute inset-0">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <span
            aria-hidden
            className="pebble-c absolute -bottom-6 -left-6 -z-10 size-40 bg-blush sm:size-56"
          />
        </div>
      </section>

      {/* Body + sticky facts */}
      <div className="ed-container grid gap-16 pb-24 lg:grid-cols-[1fr_380px] lg:gap-24">
        <div className="grid gap-20">
          <section aria-labelledby="overview-heading">
            <SectionHeading id="overview-heading">Overview</SectionHeading>
            <div className="grid gap-5 text-[17px] leading-[1.75] text-ink-soft" suppressHydrationWarning data-reveal="fade">
              <p>{loremParagraph(3, seed + 2)}</p>
              <p>{loremParagraph(2, seed + 9)}</p>
            </div>
          </section>

          <section aria-labelledby="learning-heading">
            <SectionHeading id="learning-heading">Key learning areas</SectionHeading>
            <LoremList count={programme.keyLearningAreas.length} seed={seed + 4} />
          </section>

          <section aria-labelledby="format-heading">
            <SectionHeading id="format-heading">How lessons work</SectionHeading>
            <p className="text-[17px] leading-[1.75] text-ink-soft" suppressHydrationWarning data-reveal="fade">
              {loremParagraph(3, seed + 6)}
            </p>
            {programme.pathways?.length ? (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2" suppressHydrationWarning data-reveal="stagger">
                {programme.pathways.map((pathway, index) => (
                  <li key={pathway.label} className="rounded-[24px] bg-blush px-6 py-6">
                    <p className="font-display text-[1.25rem] text-ink">{pathway.label}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                      {loremSentence(13, seed + index * 2)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>

          <section aria-labelledby="outcomes-heading">
            <SectionHeading id="outcomes-heading">What your child will gain</SectionHeading>
            {isOutcomeGroup(programme.outcomes) ? (
              <div className="grid gap-10 sm:grid-cols-2">
                {programme.outcomes.map((group, index) => (
                  <div key={group.label}>
                    <h3 className="mb-5 font-sans text-[15px] font-semibold text-ink">{group.label}</h3>
                    <LoremList count={group.items.length} seed={seed + index * 5} />
                  </div>
                ))}
              </div>
            ) : (
              <LoremList count={programme.outcomes.length} seed={seed + 12} />
            )}
          </section>
        </div>

        <aside className="lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:self-start" aria-labelledby="facts-heading">
          <div className="rounded-[32px] bg-blush p-7 sm:p-9" suppressHydrationWarning data-reveal="fade">
            <h2 id="facts-heading" className="font-display text-[1.75rem] text-ink">
              At a glance
            </h2>
            <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="grid gap-1 py-4">
                  <dt className="text-[13px] font-semibold text-ink-soft">{fact.label}</dt>
                  <dd className="text-[15px] leading-snug text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[14px] leading-relaxed text-ink-soft">
              {loremSentence(12, seed)}
            </p>
            <EnquireCta
              programme={programme.title}
              label="Enquire"
              size="lg"
              className="mt-6 w-full"
            />
            <a
              href={siteConfig.contact.phoneHref}
              className="mt-4 block text-center text-[15px] font-semibold text-ink hover:text-brand"
            >
              Call {siteConfig.contact.phoneDisplay}
            </a>
          </div>
        </aside>
      </div>

      {/* What happens next */}
      <section className="bg-stone/70 py-24 sm:py-28" aria-labelledby="next-heading">
        <div className="ed-container grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <Lines
              id="next-heading"
              className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
              lines={["What happens", <>after you <Scribble key="s">enquire</Scribble></>]}
            />
            <p className="ed-body mt-6" suppressHydrationWarning data-reveal="fade">
              {loremSentence(20, seed + 3)}
            </p>
          </div>
          <Journey steps={steps} compact />
        </div>
      </section>

      {related.length ? (
        <section className="ed-container py-24 sm:py-28" aria-labelledby="related-heading">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <Lines
              id="related-heading"
              className="ed-display text-[clamp(2rem,4vw,3.25rem)] text-ink"
              lines={[`More in ${category?.title ?? "this pathway"}`]}
            />
            <Link href={`/our-programmes#${programme.categoryId}`} className="ed-link">
              See the full pathway
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {related.map((item, index) => (
              <li key={item.slug}>
                <Link href={`/programmes/${item.slug}`} className="group block">
                  <EdImage
                    src={getProgrammePhoto(item).src}
                    alt={getProgrammePhoto(item).alt}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    parallax={5}
                    delay={index * 120}
                    className={`${frameShapes[index % frameShapes.length]} aspect-[4/3]`}
                    imageClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <p className="mt-5 text-[13px] font-semibold text-ink-soft">{item.suitableFor}</p>
                  <h3 className="mt-1 font-display text-[1.5rem] leading-[1.15] text-ink transition-colors duration-500 group-hover:text-brand">
                    {item.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <CtaBand
        programme={programme.title}
        seed={seed}
        lines={["Lorem ipsum dolor", <>sit amet <Scribble key="s" variant="swash">elit</Scribble>?</>]}
      />
    </article>
  );
}
