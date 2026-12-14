import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Check, ChevronRight, Clock, MapPin, Sparkles, Timer, Users } from "lucide-react";
import type { CSSProperties } from "react";
import { Floating } from "@/components/motion/floating";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { EnquireBand } from "@/components/site/enquire-band";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Sparkle } from "@/components/site/seal";
import { Button } from "@/components/ui/button";
import { lorem, loremList, pathwayThemes, programmeVisual } from "@/lib/design";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import {
  getProgrammesByCategory,
  isOutcomeGroup,
  programmeCategories,
  programmes,
  type ProgrammeRecord,
} from "@/lib/programmes";
import { programmeSeo } from "@/lib/seo";

type ProgrammeDetailProps = {
  programme: ProgrammeRecord;
};

/** Fills the rest of the "More in…" row when a pathway has few programmes. */
const allTileSpan: Record<number, string> = {
  1: "lg:col-span-3",
  2: "sm:col-span-2",
  3: "",
};

export function ProgrammeDetail({ programme }: ProgrammeDetailProps) {
  const category = programmeCategories.find((item) => item.id === programme.categoryId);
  const theme = pathwayThemes[programme.categoryId];
  const visual = programmeVisual(programme);
  const related = getProgrammesByCategory(programme.categoryId).filter(
    (p) => p.slug !== programme.slug,
  );
  const outcomeCount = isOutcomeGroup(programme.outcomes)
    ? programme.outcomes.reduce((n, g) => n + g.items.length, 0)
    : programme.outcomes.length;

  const facts = [
    { icon: Users, label: "Age or stage", value: programme.suitableFor },
    { icon: Timer, label: "Each lesson", value: programme.details.lessonDuration },
    { icon: CalendarDays, label: "How often", value: programme.details.frequency },
    { icon: Clock, label: "Programme length", value: programme.details.duration },
    { icon: MapPin, label: "Where", value: "215H Upper Thomson Road" },
    { icon: Sparkles, label: "Availability", value: programme.availabilityLabel },
  ];

  return (
    <article>
      {/* Hero — tinted with this pathway's red */}
      <section
        className="relative isolate overflow-hidden pt-[calc(var(--header-h)+28px)] pb-20 sm:pb-28 lg:pt-[calc(var(--header-h)+44px)]"
        style={{
          background: `radial-gradient(60% 70% at 90% 10%, color-mix(in srgb, ${theme.bg} 70%, white) 0%, transparent 70%), radial-gradient(50% 60% at 0% 100%, var(--petal) 0%, transparent 70%), var(--blush)`,
        }}
      >
        <div className="shell relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-[14px] font-medium text-cocoa-soft">
                <li>
                  <Link href="/our-programmes" className="hover:text-brand">
                    Programmes
                  </Link>
                </li>
                <li aria-hidden>
                  <ChevronRight className="size-4" />
                </li>
                <li>
                  <Link href={`/our-programmes?pathway=${programme.categoryId}`} className="hover:text-brand">
                    {category?.title}
                  </Link>
                </li>
              </ol>
            </nav>

            <h1 className="mt-6 max-w-[16ch] text-[clamp(38px,5vw,72px)] text-cocoa">
              {programmeSeo[programme.slug]?.h1 ?? programme.title}
            </h1>

            <ul className="mt-6 flex flex-wrap gap-2">
              <li className="sticker" style={{ background: theme.bg, color: theme.fg, boxShadow: "none" }}>
                {visual.ages}
              </li>
              <li className="sticker sticker--petal">{programme.details.lessonDuration.split(";")[0]}</li>
              <li className="sticker sticker--petal">In person, Upper Thomson</li>
            </ul>

            <p className="lede mt-6">{lorem.long}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <EnquireCta programme={programme.title} label="Enquire about this programme" size="lg" withArrow />
              <Button
                render={<a href={buildWhatsAppUrl({ programme: programme.title })} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
                variant="outline"
                size="lg"
              >
                WhatsApp us
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[480px] lg:mr-4">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-[4deg] rounded-[44px]"
              style={{ background: theme.bg }}
            />
            <div className="relative aspect-square -rotate-2 lg:aspect-[8/9] overflow-hidden rounded-[44px] bg-petal shadow-[0_40px_80px_-40px_rgb(126_13_36/0.55)]">
              <Image
                src={visual.image}
                alt={programme.image.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover"
              />
            </div>
            <Floating className="bottom-10 -left-2 sm:-left-8" speed={-50} drift={13}>
              <span className="sticker" style={{ "--tilt": "-7deg" } as CSSProperties}>
                <Sparkle className="size-4 text-brand" />
                {category?.title}
              </span>
            </Floating>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section aria-labelledby="facts-heading" className="shell relative z-10 -mt-10 sm:-mt-14">
        <h2 id="facts-heading" className="sr-only">
          At a glance
        </h2>
        <Stagger as="dl" className="grid grid-cols-2 gap-2 rounded-[36px] bg-white p-2.5 shadow-[0_30px_60px_-40px_rgb(126_13_36/0.5)] ring-1 ring-line sm:gap-3 sm:p-3 lg:grid-cols-3">
          {facts.map((fact) => (
            <StaggerItem key={fact.label} className="flex flex-col gap-3 rounded-[26px] bg-blush p-4 sm:flex-row sm:gap-4 sm:p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand">
                <fact.icon className="size-5" aria-hidden />
              </span>
              <div>
                <dt className="text-[14px] font-semibold text-cocoa-soft">{fact.label}</dt>
                <dd className="mt-0.5 font-heading text-[16px] leading-snug sm:text-[17px] font-semibold text-cocoa">
                  {fact.value}
                </dd>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Body */}
      <div className="shell grid gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_340px] lg:gap-20">
        <div className="grid gap-20">
          <Reveal as="section">
            <h2 className="text-cocoa">Overview</h2>
            <p className="lede mt-6 max-w-[62ch]">{lorem.long}</p>
            <p className="mt-4 max-w-[62ch] text-[17px] leading-relaxed text-cocoa-soft">{lorem.medium}</p>
          </Reveal>

          <section aria-labelledby="learn-heading">
            <Reveal>
              <h2 id="learn-heading" className="text-cocoa">
                What they&rsquo;ll learn
              </h2>
            </Reveal>
            <Stagger as="ul" className="mt-8 grid gap-3 sm:grid-cols-2">
              {loremList(programme.keyLearningAreas.length).map((item, index) => (
                <StaggerItem
                  as="li"
                  key={`${item}-${index}`}
                  className="flex gap-3 rounded-[24px] bg-blush p-5 text-[16px] leading-relaxed text-cocoa"
                >
                  <Sparkle className="mt-1 size-4 text-brand" />
                  {item}
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          <Reveal as="section">
            <h2 className="text-cocoa">How classes run</h2>
            <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-cocoa-soft">{lorem.long}</p>
            {programme.pathways?.length ? (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {programme.pathways.map((pathway) => (
                  <li key={pathway.label} className="rounded-[24px] p-5 ring-1 ring-line">
                    <p className="font-heading text-[18px] font-semibold text-wine">{pathway.label}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-cocoa-soft">{lorem.card}</p>
                  </li>
                ))}
              </ul>
            ) : null}
          </Reveal>

          <section aria-labelledby="outcomes-heading">
            <Reveal>
              <h2 id="outcomes-heading" className="text-cocoa">
                What they&rsquo;ll walk away with
              </h2>
            </Reveal>
            <Stagger as="ul" className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {loremList(Math.min(outcomeCount, 8)).map((item, index) => (
                <StaggerItem as="li" key={`${item}-${index}`} className="flex gap-3 text-[16px] leading-relaxed text-cocoa">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        </div>

        {/* Sticky enquiry card — desktop only; phones get the closing band instead */}
        <aside className="hidden lg:sticky lg:block lg:top-[calc(var(--header-h)+24px)] lg:self-start">
          <div
            className="relative overflow-hidden rounded-[36px] p-7"
            style={{ background: theme.bg, color: theme.fg }}
          >
            <div
              aria-hidden
              className="blob -top-20 -right-20 size-64 opacity-50"
              style={{ "--blob-color": "rgb(255 255 255 / 0.8)" } as CSSProperties}
            />
            <p className="relative font-heading text-[26px] leading-[1.08] font-semibold tracking-[-0.02em]">
              Interested in {visual.name}?
            </p>
            <p className="relative mt-3 text-[15px] leading-relaxed" style={{ color: theme.fgSoft }}>
              {lorem.short}
            </p>
            <div className="relative mt-6 grid gap-2">
              <EnquireCta
                programme={programme.title}
                label="Enquire now"
                variant={theme.fg === "#ffffff" ? "onBrand" : "default"}
                className="w-full"
                withArrow
              />
              <Button
                render={<a href={buildWhatsAppUrl({ programme: programme.title })} target="_blank" rel="noopener noreferrer" />}
                nativeButton={false}
                variant={theme.fg === "#ffffff" ? "onBrandOutline" : "outline"}
                className="w-full"
              >
                WhatsApp us
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {related.length ? (
        <section aria-labelledby="related-heading" className="pb-20 sm:pb-28">
          <div className="shell">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-heading" className="max-w-[18ch] text-cocoa">
                More in {category?.title}
              </h2>
              <Button
                render={<Link href={`/our-programmes?pathway=${programme.categoryId}`} />}
                nativeButton={false}
                variant="secondary"
              >
                See the pathway
              </Button>
            </Reveal>
            <Stagger as="ul" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => {
                const v = programmeVisual(item);
                return (
                  <StaggerItem as="li" key={item.slug}>
                    <TiltCard className="h-full" cursorLabel="View" tilt={5}>
                      <Link
                        href={`/programmes/${item.slug}`}
                        className="flex h-full flex-col overflow-hidden rounded-[30px] bg-white p-3 ring-1 ring-line"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]" style={{ background: theme.bg }}>
                          <Image src={v.image} alt="" fill sizes="(max-width: 640px) 90vw, 300px" className="object-cover" />
                        </div>
                        <div className="px-2 pt-4 pb-2">
                          <p className="font-heading text-[20px] leading-tight font-semibold text-cocoa">{v.name}</p>
                          <p className="mt-1 text-[14px] text-cocoa-soft">{v.ages}</p>
                        </div>
                      </Link>
                    </TiltCard>
                  </StaggerItem>
                );
              })}
              {related.length < 4 ? (
                <StaggerItem as="li" className={allTileSpan[related.length]}>
                  <Link
                    href="/our-programmes"
                    className="group relative flex h-full min-h-[200px] flex-col justify-between overflow-hidden rounded-[30px] p-7"
                    style={{ background: theme.bg, color: theme.fg }}
                  >
                    <Sparkle className="absolute -right-10 -bottom-12 size-48 opacity-15 transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45 motion-reduce:transition-none" />
                    <span className="relative max-w-[14ch] font-heading text-[28px] leading-[1.05] font-semibold tracking-[-0.03em]">
                      See every pathway
                    </span>
                    <span className="relative mt-8 inline-flex items-center gap-2 font-heading text-[15px] font-semibold">
                      All {programmes.length} programmes
                      <ChevronRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </StaggerItem>
              ) : null}
            </Stagger>
          </div>
        </section>
      ) : null}

      <EnquireBand title="Ready to say hello?" programme={programme.title} />
    </article>
  );
}
