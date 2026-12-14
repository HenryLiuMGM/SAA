import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactDetails } from "@/components/editorial/blocks";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { ArrowRight, Sparkle } from "@/components/editorial/icons";
import { Journey } from "@/components/editorial/journey";
import { Lines } from "@/components/editorial/lines";
import { ProgrammeRail } from "@/components/editorial/programme-rail";
import { Scribble } from "@/components/editorial/scribble";
import { Stamp } from "@/components/editorial/stamp";
import { EnquireCta } from "@/components/site/enquire-cta";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Button } from "@/components/ui/button";
import { getPathwayCards } from "@/lib/editorial-content";
import { homepageCopy } from "@/lib/homepage";
import { loremParagraph, loremSentence } from "@/lib/lorem";
import { programmes } from "@/lib/programmes";

const approachRows = [
  {
    image: {
      src: "/images/site/vibrant-journey-bottom-left-resized.webp",
      alt: "Two young learners sharing a script before their turn",
      position: "object-[78%_50%]",
    },
    shape: "pebble-a",
    doodle: { variant: "speech", className: "-top-3 right-0 w-20 lg:-right-4 lg:top-4 lg:w-32" },
    link: { label: "See all programmes", href: "/our-programmes" },
    lines: [
      "Lorem ipsum dolor",
      <>
        sit amet <Scribble key="s">elit</Scribble>.
      </>,
    ],
  },
  {
    image: {
      src: "/images/site/confident-classroom-presentation.png",
      alt: "A student presenting confidently to the class",
    },
    shape: "pebble-arch",
    doodle: { variant: "burst", className: "-top-4 right-2 w-14 lg:right-8 lg:-top-2 lg:w-24" },
    link: { label: "See how it works", href: "/#getting-started" },
    lines: [
      "Sed do eiusmod",
      <>
        tempor{" "}
        <Scribble key="s" variant="swash">
          magna
        </Scribble>
        .
      </>,
    ],
  },
  {
    image: {
      src: "/images/site/collaborative-classroom-learning-duo.png",
      alt: "Two learners collaborating on a task",
    },
    shape: "pebble-c",
    doodle: { variant: "star", className: "right-1 bottom-2 w-16 lg:right-4 lg:bottom-10 lg:w-24" },
    link: { label: "Plan a visit", href: "/contact-us" },
    lines: [
      "Ut enim ad minim",
      <>
        veniam{" "}
        <Scribble key="s" variant="circle">
          quis
        </Scribble>
        .
      </>,
    ],
  },
] as const;

const worldTiles = [
  {
    title: "About Us",
    image: { src: "/images/site/discover-out-story.webp", alt: "Students smiling in class" },
  },
  {
    title: "The Inside Story",
    image: {
      src: "/images/site/joyful-classroom-presentation.png",
      alt: "A joyful classroom moment",
    },
  },
  {
    title: "Through Our Lens",
    image: {
      src: "/images/site/vibrant-journey-bottom-right.webp",
      alt: "Learners posing with their notes before a showcase",
    },
  },
];

export function HomePage() {
  const cards = getPathwayCards();
  const steps = homepageCopy.gettingStarted.steps.map((step, index) => ({
    title: step.title,
    body: loremSentence(16, index * 5 + 3),
  }));

  return (
    <>
      {/* Hero */}
      <section
        id="home"
        className="px-[var(--hero-pad)] pt-1 [--hero-pad:10px] sm:[--hero-pad:16px] lg:[--hero-pad:20px]"
        aria-labelledby="hero-heading"
      >
        <div className="relative">
          <div className="relative">
            <div className="hero-frame h-[42svh] min-h-[280px] sm:h-[calc(100svh-var(--header-h)-12px)] sm:max-h-[980px] sm:min-h-[600px]">
              <div className="hero-zoom absolute inset-0">
                <Image
                  src={homepageCopy.hero.image.src}
                  alt={homepageCopy.hero.image.alt}
                  fill
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="100vw"
                  className="object-cover object-[70%_30%] sm:object-[62%_30%]"
                />
              </div>
            </div>
            <Stamp
              href="/contact-us"
              label="Enquire about 2027 places"
              text="Enquire for 2027 · Enquire for 2027 · "
              className="hero-fade absolute right-3 -bottom-10 z-[3] sm:top-8 sm:right-8 sm:bottom-auto"
            />
          </div>

          <div className="hero-notch pt-9 pl-[calc(var(--gutter)-var(--hero-pad))] sm:w-fit sm:max-w-[70%] sm:pt-10 sm:pr-12 sm:pb-1 sm:pl-[calc(max(var(--gutter),(100%+2*var(--hero-pad)-1320px)/2)-var(--hero-pad))] lg:pt-12 lg:pr-16">
            <p className="ed-kicker hero-fade mb-5" style={{ "--d": "0ms" } as CSSProperties}>
              Upper Thomson, Singapore
            </p>
            <Lines
              as="h1"
              id="hero-heading"
              mode="hero"
              className="ed-display text-[clamp(2.75rem,7.2vw,7rem)] text-ink"
              lines={[
                "Lorem ipsum",
                <>
                  dolor sit{" "}
                  <Scribble variant="underline" auto delay={950}>
                    amet
                  </Scribble>
                  ,
                </>,
                "consectetur elit.",
              ]}
            />
            <div
              className="hero-fade mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
              style={{ "--d": "650ms" } as CSSProperties}
            >
              <Button render={<Link href="/our-programmes" />} nativeButton={false} size="lg">
                Explore programmes
                <ArrowRight />
              </Button>
              <EnquireCta label="Book a visit" variant="outline" size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Intro statement */}
      <section className="ed-container grid gap-12 py-24 sm:py-32 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <div suppressHydrationWarning data-reveal="fade">
          <p className="ed-lead text-ink">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do{" "}
            <Scribble variant="circle" className="mr-[0.13em]!">eiusmod</Scribble> tempor incididunt ut labore et dolore
            magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
        </div>
        <div
          className="flex flex-col justify-end gap-8"
          suppressHydrationWarning
          data-reveal="fade"
          style={{ "--d": "150ms" } as CSSProperties}
        >
          <p className="ed-body">{loremParagraph(2, 4)}</p>
          <dl className="grid grid-cols-[1.35fr_1fr_0.8fr] gap-x-4 border-t border-line pt-6 text-[14px]">
            <div>
              <dt className="text-ink-soft">Ages</dt>
              <dd className="mt-1 font-display text-[22px] whitespace-nowrap text-ink">
                18m – adult
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft">Programmes</dt>
              <dd className="mt-1 font-display text-[22px] text-ink">{programmes.length}</dd>
            </div>
            <div>
              <dt className="text-ink-soft">Pathways</dt>
              <dd className="mt-1 font-display text-[22px] text-ink">{cards.length}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Programme pathways rail */}
      <section
        id="programmes"
        className="overflow-hidden rounded-[clamp(28px,4vw,56px)] bg-blush py-20 sm:py-28"
        aria-labelledby="programmes-heading"
      >
        <div className="ed-container mb-12 flex flex-wrap items-end justify-between gap-8 sm:mb-16">
          <div className="max-w-2xl">
            <p className="ed-kicker mb-5">Programme pathways</p>
            <Lines
              id="programmes-heading"
              className="ed-display text-[clamp(2.4rem,5.4vw,4.75rem)] text-ink"
              lines={[
                "Lorem ipsum dolor",
                <>
                  sit amet{" "}
                  <Scribble key="s" variant="swash">
                    elit
                  </Scribble>
                  .
                </>,
              ]}
            />
          </div>
          <div className="max-w-sm" suppressHydrationWarning data-reveal="fade">
            <p className="mb-5 text-[16px] leading-relaxed text-ink-soft">{loremSentence(18, 9)}</p>
            <Link href="/our-programmes" className="ed-link">
              View all programmes
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <ProgrammeRail cards={cards} />
      </section>

      {/* Approach: alternating editorial rows */}
      <section id="approach" className="ed-container py-24 sm:py-36" aria-label="Our approach">
        <div className="grid gap-24 sm:gap-36">
          {approachRows.map((row, index) => {
            const flip = index % 2 === 1;
            return (
              <article
                key={row.image.src}
                className="grid items-center gap-10 md:grid-cols-12 md:gap-8"
              >
                <div
                  className={`relative md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}
                >
                  <EdImage
                    src={row.image.src}
                    alt={row.image.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={`${row.shape} aspect-[4/5]`}
                    imageClassName={"position" in row.image ? row.image.position : undefined}
                  />
                  <Doodle variant={row.doodle.variant} className={row.doodle.className} />
                </div>
                <div
                  className={
                    flip
                      ? "md:order-1 md:col-span-5 md:col-start-1"
                      : "md:col-span-5 md:col-start-8"
                  }
                >
                  <Lines
                    as="h2"
                    className="ed-display text-[clamp(2.2rem,4.4vw,4rem)] text-ink"
                    lines={[...row.lines]}
                  />
                  <div
                    suppressHydrationWarning
                    data-reveal="fade"
                    style={{ "--d": "200ms" } as CSSProperties}
                  >
                    <p className="ed-body mt-7 text-[17px] leading-relaxed">
                      {loremParagraph(2, index * 6 + 1)}
                    </p>
                    <Link href={row.link.href} className="ed-link mt-8">
                      {row.link.label}
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Getting started: the enquiry journey */}
      <section
        id="getting-started"
        className="rounded-[clamp(28px,4vw,56px)] bg-stone/70 py-24 sm:py-32"
        aria-labelledby="journey-heading"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start">
            <p className="ed-kicker mb-5">Getting started</p>
            <Lines
              id="journey-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                "Lorem ipsum",
                <>
                  <Scribble key="s" variant="circle">
                    dolor
                  </Scribble>{" "}
                  sit.
                </>,
              ]}
            />
            <p className="ed-body mt-7" suppressHydrationWarning data-reveal="fade">
              {loremParagraph(1, 14)}
            </p>
            <div className="mt-9 flex flex-wrap gap-3" suppressHydrationWarning data-reveal="fade">
              <EnquireCta label="Start an enquiry" size="lg" />
              <Button
                render={<Link href="/our-programmes" />}
                nativeButton={false}
                variant="outline"
                size="lg"
              >
                Browse programmes
              </Button>
            </div>
          </div>
          <Journey steps={steps} />
        </div>
      </section>

      {/* Inside our world */}
      <section
        id="our-world"
        className="ed-container py-24 sm:py-32"
        aria-labelledby="world-heading"
      >
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <div>
            <p className="ed-kicker mb-5">Inside our world</p>
            <Lines
              id="world-heading"
              className="ed-display text-[clamp(2.2rem,4.6vw,4rem)] text-ink"
              lines={["Ut enim ad minim"]}
            />
          </div>
          <p
            className="max-w-sm text-[16px] leading-relaxed text-ink-soft"
            suppressHydrationWarning
            data-reveal="fade"
          >
            {loremSentence(16, 21)}
          </p>
        </div>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
          {worldTiles.map((tile, index) => (
            <li key={tile.title} className={index === 1 ? "md:mt-20" : undefined}>
              <EdImage
                src={tile.image.src}
                alt={tile.image.alt}
                sizes="(min-width: 768px) 33vw, 100vw"
                parallax={6}
                delay={index * 120}
                className={index === 1 ? "pebble-arch aspect-[4/5]" : "aspect-[4/5] rounded-[32px]"}
              />
              <div className="mt-6 flex items-start justify-between gap-4 md:max-lg:flex-col-reverse md:max-lg:gap-3">
                <div>
                  <h3 className="font-display text-[1.75rem] text-ink">{tile.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                    {loremSentence(12, index * 3 + 30)}
                  </p>
                </div>
                <span className="mt-1.5 shrink-0 rounded-full bg-blush px-3 py-1 text-[13px] font-semibold text-ink-soft">
                  Coming soon
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Quote */}
      <section className="ed-container pb-24 sm:pb-32" aria-label="Parent story">
        <figure
          className="mx-auto max-w-4xl text-center"
          suppressHydrationWarning
          data-reveal="fade"
        >
          <Sparkle className="mx-auto mb-8 size-8 text-brand" />
          <blockquote className="ed-lead text-[clamp(1.75rem,3.4vw,2.75rem)] text-ink">
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.”
          </blockquote>
          <figcaption className="mt-7 text-[15px] text-ink-soft">
            Lorem ipsum, parent of a Primary 4 learner
          </figcaption>
        </figure>
      </section>

      {/* Contact / enquiry */}
      <section
        id="contact"
        className="rounded-t-[clamp(28px,4vw,56px)] bg-blush py-24 sm:py-32"
        aria-labelledby="contact-heading"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="ed-kicker mb-5">Enquire</p>
            <Lines
              id="contact-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                "Lorem ipsum",
                <>
                  dolor sit <Scribble key="s">amet</Scribble>.
                </>,
              ]}
            />
            <p className="ed-body mt-7 mb-12" suppressHydrationWarning data-reveal="fade">
              {loremParagraph(1, 17)}
            </p>
            <div suppressHydrationWarning data-reveal="fade">
              <ContactDetails />
            </div>
          </div>
          <div
            suppressHydrationWarning
            data-reveal="fade"
            style={{ "--d": "150ms" } as CSSProperties}
          >
            <EnquiryForm
              source="homepage"
              title="Lorem ipsum dolor"
              description={loremSentence(18, 25)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
