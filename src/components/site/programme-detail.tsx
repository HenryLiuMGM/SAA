import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CtaBand } from "@/components/editorial/blocks";
import { EdImage } from "@/components/editorial/ed-image";
import { Faq } from "@/components/editorial/faq";
import { ArrowRight } from "@/components/editorial/icons";
import { Journey } from "@/components/editorial/journey";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { frameShapes, getProgrammePhoto } from "@/lib/editorial-content";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { homepageCopy } from "@/lib/homepage";
import { getProgrammeExtras, hasFreeTrial } from "@/lib/programme-extras";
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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid list-disc gap-3.5 pl-5 text-[16px] leading-relaxed text-ink-soft marker:text-brand">
      {items.map((item) => (
        <li key={item} className="pl-1.5">
          {item}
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
  const { sections = [], faqs = [] } = getProgrammeExtras(programme.slug);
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

  const steps = homepageCopy.gettingStarted.steps.slice(0, 3).map((step) => ({
    title: step.title,
    body: step.copy,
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
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {programme.title}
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
            {programme.cardSummary}
          </p>
          <div
            className="hero-fade mt-10 flex flex-wrap gap-3"
            style={{ "--d": "520ms" } as CSSProperties}
          >
            {hasFreeTrial(programme.slug) ? (
              <>
                <Button render={<Link href="/free-trial-class" />} nativeButton={false} size="lg">
                  Book a free trial
                </Button>
                <EnquireCta
                  programme={programme.title}
                  label="Enquire about this programme"
                  variant="outline"
                  size="lg"
                />
              </>
            ) : (
              <>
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
              </>
            )}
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
            <div className="grid gap-5 text-[17px] leading-[1.75] text-ink-soft">
              <p>{programme.overview}</p>
              <p>{programme.whoItSuits}</p>
            </div>
          </section>

          {sections.map((section) => (
            <section key={section.id} aria-labelledby={`${section.id}-heading`}>
              <SectionHeading id={`${section.id}-heading`}>{section.heading}</SectionHeading>
              <div className="grid gap-5 text-[17px] leading-[1.75] text-ink-soft">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.facts?.map((group) => (
                <div key={group.title} className="mt-10">
                  <h3 className="mb-2 font-display text-[1.5rem] leading-[1.15] text-ink">{group.title}</h3>
                  <dl className="divide-y divide-ink/10">
                    {group.rows.map(({ label, value }) => (
                      <div key={label} className="grid gap-1 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
                        <dt className="text-[16px] font-semibold text-ink">{label}</dt>
                        <dd className="text-[16px] leading-relaxed text-ink-soft">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
              {section.note ? (
                <p className="mt-6 text-[14px] leading-relaxed text-ink-soft">{section.note}</p>
              ) : null}
            </section>
          ))}

          <section aria-labelledby="learning-heading">
            <SectionHeading id="learning-heading">Key learning areas</SectionHeading>
            <BulletList items={programme.keyLearningAreas} />
            {programme.subjectsByStage?.length ? (
              <div className="mt-12">
                <h3 className="mb-2 font-display text-[1.5rem] leading-[1.15] text-ink">Subjects by stage</h3>
                <dl className="divide-y divide-ink/10">
                  {programme.subjectsByStage.map(({ stage, subjects }) => (
                    <div key={stage} className="grid gap-1 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
                      <dt className="text-[16px] font-semibold text-ink">{stage}</dt>
                      <dd className="text-[16px] leading-relaxed text-ink-soft">{subjects.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </section>

          <section aria-labelledby="format-heading">
            <SectionHeading id="format-heading">How lessons work</SectionHeading>
            <p className="text-[17px] leading-[1.75] text-ink-soft">
              {programme.format}
            </p>
            {programme.pathways?.length ? (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {programme.pathways.map((pathway) => (
                  <li key={pathway.label} className="rounded-[24px] bg-blush px-6 py-6">
                    <p className="font-display text-[1.25rem] text-ink">{pathway.label}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                      {pathway.copy}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
            {programme.modules?.length ? (
              <div className="mt-12">
                <h3 className="mb-5 font-display text-[1.5rem] leading-[1.15] text-ink">The modules</h3>
                <ol className="grid list-decimal gap-x-10 gap-y-3 pl-6 text-[16px] leading-relaxed text-ink-soft marker:font-semibold marker:text-brand sm:grid-cols-2">
                  {programme.modules.map((item) => (
                    <li key={item} className="pl-2">
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
            {programme.extras?.map((extra) => (
              <p key={extra} className="mt-8 text-[17px] leading-[1.75] text-ink-soft">
                {extra}
              </p>
            ))}
          </section>

          <section aria-labelledby="outcomes-heading">
            <SectionHeading id="outcomes-heading">What learners work towards</SectionHeading>
            {isOutcomeGroup(programme.outcomes) ? (
              <div className="grid gap-10 sm:grid-cols-2">
                {programme.outcomes.map((group) => (
                  <div key={group.label}>
                    <h3 className="mb-5 font-sans text-[15px] font-semibold text-ink">{group.label}</h3>
                    <BulletList items={group.items} />
                  </div>
                ))}
              </div>
            ) : (
              <BulletList items={programme.outcomes} />
            )}
          </section>

          {faqs.length ? (
            <section aria-labelledby="faq-heading">
              <SectionHeading id="faq-heading">Questions parents ask</SectionHeading>
              <Faq items={faqs} />
            </section>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:self-start" aria-labelledby="facts-heading">
          <div className="rounded-[32px] bg-blush p-7 sm:p-9">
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
              Contact us for current fees and availability. {programme.providerLine}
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
            <p className="ed-body mt-6">
              We start with a conversation about the learner. You’ll know the level, timetable and fees before
              you decide.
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
                    parallax={3}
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
        lines={["Is this the", <>right <Scribble key="s" variant="swash">fit</Scribble>?</>]}
        body="Tell us about the learner and we’ll talk through the level, timetable and current fees. If another programme would suit better, we’ll say so."
      />
    </article>
  );
}
