import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { EnquireBand } from "@/components/site/enquire-band";
import { EnquireCta } from "@/components/site/enquire-cta";
import { ProgrammeLinks } from "@/components/site/programmes/programme-links";
import { lorem, loremList, pathwayThemes, programmeVisual } from "@/lib/design";
import {
  getProgrammesByCategory,
  isOutcomeGroup,
  programmeCategories,
  programmes,
  type ProgrammeRecord,
} from "@/lib/programmes";
import { programmeSeo } from "@/lib/seo";

/** One topic per row: heading on the left, content on the right. */
function Topic({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-12 sm:py-16">
      <Reveal className="grid gap-6 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <h2 className="text-[clamp(28px,3vw,42px)] text-cocoa">{title}</h2>
        <div className="text-[17px] leading-relaxed text-cocoa">{children}</div>
      </Reveal>
    </section>
  );
}

function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-4 marker:text-brand sm:grid-cols-2">
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="ml-5 list-disc pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProgrammeDetail({ programme }: { programme: ProgrammeRecord }) {
  const category = programmeCategories.find((item) => item.id === programme.categoryId);
  const visual = programmeVisual(programme);
  const related = getProgrammesByCategory(programme.categoryId).filter(
    (item) => item.slug !== programme.slug,
  );
  const outcomeCount = isOutcomeGroup(programme.outcomes)
    ? programme.outcomes.reduce((total, group) => total + group.items.length, 0)
    : programme.outcomes.length;

  const facts = [
    { label: "Age or stage", value: programme.suitableFor },
    { label: "Each lesson", value: programme.details.lessonDuration },
    { label: "How often", value: programme.details.frequency },
    { label: "Programme length", value: programme.details.duration },
    { label: "Where", value: "215H Upper Thomson Road" },
    { label: "Availability", value: programme.availabilityLabel },
  ];

  return (
    <article>
      {/* Washed with this pathway's own tint of the brand red */}
      <section
        className="pt-[calc(var(--header-h)+20px)] pb-14 sm:pb-20 lg:pt-[calc(var(--header-h)+32px)]"
        style={{
          background: `radial-gradient(60% 80% at 92% 10%, color-mix(in srgb, ${pathwayThemes[programme.categoryId].tint} 45%, transparent) 0%, transparent 70%), linear-gradient(180deg, var(--blush) 0%, #fff 100%)`,
        }}
      >
        <div className="shell grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-[15px] font-medium text-cocoa-soft">
                <li>
                  <Link href="/our-programmes" className="inline-block py-1 hover:text-brand">
                    Our programmes
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-4" />
                </li>
                <li>
                  <Link
                    href={`/our-programmes?pathway=${programme.categoryId}`}
                    className="inline-block py-1 hover:text-brand"
                  >
                    {category?.title}
                  </Link>
                </li>
              </ol>
            </nav>
            <h1 className="mt-5 max-w-[16ch] text-[clamp(38px,5vw,76px)] text-cocoa">
              {programmeSeo[programme.slug]?.h1 ?? programme.title}
            </h1>
            <p className="lede mt-6">{lorem.medium}</p>
            <div className="mt-8">
              <EnquireCta programme={programme.title} label="Enquire about this programme" size="lg" />
            </div>
          </div>

          <div className="bubble bubble--lg bubble--bl bubble-pop aspect-[5/4] lg:aspect-auto lg:h-[min(56svh,520px)]">
            <Image
              src={visual.image}
              alt={programme.image.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 92vw, 600px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <div className="shell">
        <h2 className="sr-only">At a glance</h2>
        <dl className="grid gap-x-10 gap-y-7 pb-14 sm:grid-cols-2 sm:pb-20 lg:grid-cols-3 lg:gap-y-10">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-[15px] text-cocoa-soft">{fact.label}</dt>
              <dd className="mt-1 max-w-[30ch] font-heading text-[20px] leading-snug font-semibold tracking-[-0.015em] text-cocoa">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <Topic title="Overview">
          <p className="max-w-[62ch]">{lorem.long}</p>
        </Topic>
        <Topic title="What they’ll learn">
          <PlainList items={loremList(programme.keyLearningAreas.length)} />
        </Topic>
        <Topic title="How classes run">
          <p className="max-w-[62ch]">{lorem.long}</p>
          {programme.pathways?.length ? (
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {programme.pathways.map((pathway) => (
                <div key={pathway.label}>
                  <dt className="font-semibold">{pathway.label}</dt>
                  <dd className="mt-1 text-cocoa-soft">{lorem.short}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Topic>
        <Topic title="What they’ll walk away with">
          <PlainList items={loremList(Math.min(outcomeCount, 8))} />
        </Topic>

        {related.length ? (
          <section
            aria-labelledby="related-heading"
            className="grid gap-6 border-t border-line pt-12 pb-20 sm:pt-16 sm:pb-28 lg:grid-cols-[4fr_8fr] lg:gap-16"
          >
            <div>
              <h2 id="related-heading" className="text-[clamp(28px,3vw,42px)] text-cocoa">
                More in {category?.title}
              </h2>
              <p className="mt-5 text-brand">
                <Link href="/our-programmes" className="link-line">
                  See all {programmes.length} programmes
                </Link>
              </p>
            </div>
            <ProgrammeLinks programmes={related} />
          </section>
        ) : null}
      </div>

      <EnquireBand programme={programme.title} />
    </article>
  );
}
