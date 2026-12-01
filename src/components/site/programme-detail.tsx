import Image from "next/image";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import {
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
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-[1.65] text-muted-foreground">
          <span
            aria-hidden
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProgrammeDetail({ programme }: ProgrammeDetailProps) {
  const category = programmeCategories.find(
    (item) => item.id === programme.categoryId,
  );

  const quickFacts = [
    { label: "Age or stage", value: programme.suitableFor },
    { label: "Programme duration", value: programme.details.duration },
    { label: "Lesson duration", value: programme.details.lessonDuration },
    { label: "Frequency", value: programme.details.frequency },
    { label: "Language / location", value: programme.details.location },
    { label: "Availability", value: programme.availabilityLabel },
  ];

  return (
    <article className="overflow-x-clip">
      <section className="home-surface-warm relative overflow-hidden border-b border-border">
        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-0 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <p className="home-eyebrow mb-4">
                {category?.title ?? "Our Programmes"}
              </p>
            </Reveal>
            <Reveal delay={60}>
              <p className="mb-3 text-sm font-medium text-muted-foreground">
                Suitable for {programme.suitableFor}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mb-5 max-w-[18ch] font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
                {programmeSeo[programme.slug]?.h1 ?? programme.title}
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <p className="mb-4 max-w-xl text-base leading-[1.65] text-muted-foreground">
                {programme.overview}
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
                {programme.providerLine}
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="flex flex-wrap gap-3">
                <EnquireCta
                  programme={programme.title}
                  label="Enquire About This Programme"
                  size="lg"
                />
                <Button
                  render={<Link href="/#programmes" />}
                  nativeButton={false}
                  variant="outline"
                  size="lg"
                >
                  Back to Our Programmes
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-6 -bottom-8 h-[72%] w-[78%] rounded-[28px] bg-[color-mix(in_srgb,var(--brand)_10%,transparent)]"
            />
            <div className="home-image-frame home-image-frame--full editorial-edge relative overflow-hidden rounded-[24px] border border-border bg-blush shadow-[0_20px_48px_rgba(181,18,50,0.12)]">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={programme.image.src}
                  alt={programme.image.alt}
                  fill
                  loading="eager"
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto w-full max-w-7xl px-0 py-14 sm:py-16">
          <Reveal>
            <h2 className="mb-8 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">
              Quick facts
            </h2>
          </Reveal>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickFacts.map((fact, index) => (
              <Reveal
                key={fact.label}
                delay={index * 50}
                className="rounded-2xl border border-border bg-blush/60 px-5 py-5"
              >
                <dt className="mb-2 text-[12px] font-semibold uppercase tracking-[0.1em] text-primary">
                  {fact.label}
                </dt>
                <dd className="text-[15px] leading-relaxed text-foreground">
                  {fact.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-0 py-14 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="mb-6 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">
              Key Learning Areas
            </h2>
            <BulletList items={programme.keyLearningAreas} />
            {programme.subjectsByStage ? (
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Subjects by school stage:{" "}
                </span>
                {programme.subjectsByStage}
              </p>
            ) : null}
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mb-6 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">
              Programme Format
            </h2>
            <p className="text-base leading-[1.65] text-muted-foreground">
              {programme.format}
            </p>
            {programme.pathways?.length ? (
              <ul className="mt-6 space-y-4">
                {programme.pathways.map((pathway) => (
                  <li
                    key={pathway.label}
                    className="rounded-2xl border border-border bg-background px-5 py-4"
                  >
                    <p className="mb-1 text-sm font-semibold text-primary">
                      {pathway.label}
                    </p>
                    <p className="text-[15px] leading-relaxed text-muted-foreground">
                      {pathway.copy}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}
            {programme.modules ? (
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Module overview:{" "}
                </span>
                {programme.modules}
              </p>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="border-b border-border bg-[color-mix(in_srgb,var(--brand)_3%,#ffffff)]">
        <div className="mx-auto w-full max-w-7xl px-0 py-14 sm:py-16">
          <Reveal>
            <h2 className="mb-3 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">
              Programme Outcomes
            </h2>
            <p className="mb-8 max-w-2xl text-base leading-[1.65] text-muted-foreground">
              Through guided practice and feedback, learners work towards the
              following skills.
            </p>
          </Reveal>
          {isOutcomeGroup(programme.outcomes) ? (
            <div className="grid gap-6 lg:grid-cols-2">
              {programme.outcomes.map((group, index) => (
                <Reveal
                  key={group.label}
                  delay={index * 70}
                  className="rounded-2xl border border-border bg-background px-6 py-6"
                >
                  <h3 className="mb-4 font-heading text-[20px] font-semibold tracking-[-0.02em] text-foreground">
                    {group.label}
                  </h3>
                  <BulletList items={group.items} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <BulletList items={programme.outcomes} />
            </Reveal>
          )}
          {programme.extras?.length ? (
            <Reveal delay={120} className="mt-8 space-y-3">
              {programme.extras.map((extra) => (
                <p
                  key={extra}
                  className="max-w-3xl text-sm leading-relaxed text-muted-foreground"
                >
                  {extra}
                </p>
              ))}
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="home-surface-blush">
        <div className="mx-auto w-full max-w-7xl px-0 py-14 sm:py-16">
          <Reveal>
            <div className="relative overflow-hidden border border-border bg-background px-6 py-10 shadow-[0_16px_42px_rgba(40,22,26,0.08)] sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-primary"
              />
              <div className="max-w-2xl">
                <h2 className="mb-3 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">
                  Practical information
                </h2>
                <p className="mb-3 text-base leading-[1.65] text-muted-foreground">
                  Contact us for current fees and availability.
                </p>
                <p className="mb-2 text-sm leading-relaxed text-muted-foreground">
                  {programme.providerLine}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Call {siteConfig.contact.phoneDisplay} or enquire online —
                  programme context will be carried into your message.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
                <EnquireCta
                  programme={programme.title}
                  label="Enquire About This Programme"
                  size="lg"
                />
                <Button
                  render={
                    <a href={siteConfig.contact.phoneHref} />
                  }
                  nativeButton={false}
                  variant="outline"
                  size="lg"
                >
                  Call {siteConfig.contact.phoneDisplay}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
