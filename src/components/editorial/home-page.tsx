import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactDetails } from "@/components/editorial/blocks";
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
      src: "/images/site/vibrant-left.webp",
      alt: "Learners taking part in guided class activities",
    },
    shape: "pebble-a",
    lines: ["Lorem ipsum dolor", <>sit amet <Scribble key="s">elit</Scribble>.</>],
  },
  {
    image: {
      src: "/images/site/confident-classroom-presentation.png",
      alt: "A student presenting confidently to the class",
    },
    shape: "pebble-arch",
    lines: ["Sed do eiusmod", <>tempor <Scribble key="s" variant="swash">magna</Scribble>.</>],
  },
  {
    image: {
      src: "/images/site/collaborative-classroom-learning-duo.png",
      alt: "Two learners collaborating on a task",
    },
    shape: "pebble-c",
    lines: ["Ut enim ad minim", <>veniam <Scribble key="s" variant="circle">quis</Scribble>.</>],
  },
] as const;

const worldTiles = [
  {
    title: "About Us",
    image: { src: "/images/site/discover-out-story.webp", alt: "Students smiling in class" },
  },
  {
    title: "The Inside Story",
    image: { src: "/images/site/joyful-classroom-presentation.png", alt: "A joyful classroom moment" },
  },
  {
    title: "Through Our Lens",
    image: { src: "/images/site/independence-day-dance.jpg", alt: "Learners performing at a centre celebration" },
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
      <section id="home" className="px-2.5 pt-1 sm:px-4 lg:px-5" aria-labelledby="hero-heading">
        <div className="hero-frame h-[calc(100svh-var(--header-h)-12px)] min-h-[600px] max-h-[980px]">
          <div className="hero-zoom absolute inset-0">
            <Image
              src={homepageCopy.hero.image.src}
              alt={homepageCopy.hero.image.alt}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[62%_30%]"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(42,31,34,0.18)_0%,transparent_30%)]"
          />

          <Stamp
            href="/contact-us"
            label="Enquire about 2027 places"
            text="Enquire for 2027 · Enquire for 2027 · "
            className="hero-fade absolute top-5 right-5 z-[3] sm:top-8 sm:right-8"
          />

          <div className="hero-notch w-[calc(100%-36px)] max-w-[900px] pt-7 pr-5 pb-1 sm:w-[min(80%,900px)] sm:pt-10 sm:pr-12 lg:pt-12 lg:pr-16">
            <p className="ed-kicker hero-fade mb-5" style={{ "--d": "0ms" } as CSSProperties}>
              Upper Thomson, Singapore
            </p>
            <Lines
              as="h1"
              id="hero-heading"
              mode="hero"
              className="ed-display text-[clamp(2.75rem,7.4vw,7rem)] text-ink"
              lines={[
                "Lorem ipsum",
                <>
                  dolor sit <Scribble variant="underline" auto delay={950}>amet</Scribble>,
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
        <div data-reveal="fade">
          <p className="ed-lead text-ink">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do{" "}
            <Scribble variant="circle">eiusmod</Scribble> tempor incididunt ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
        </div>
        <div className="flex flex-col justify-end gap-8" data-reveal="fade" style={{ "--d": "150ms" } as CSSProperties}>
          <p className="ed-body">{loremParagraph(2, 4)}</p>
          <dl className="grid grid-cols-3 border-t border-line pt-6 text-[14px]">
            <div>
              <dt className="text-ink-soft">Ages</dt>
              <dd className="mt-1 font-display text-[22px] text-ink">18m – adult</dd>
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
              lines={["Lorem ipsum dolor", <>sit amet <Scribble key="s" variant="swash">elit</Scribble>.</>]}
            />
          </div>
          <div className="max-w-sm" data-reveal="fade">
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
                <EdImage
                  src={row.image.src}
                  alt={row.image.alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={`${row.shape} aspect-[4/5] md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}
                />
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
                  <div data-reveal="fade" style={{ "--d": "200ms" } as CSSProperties}>
                    <p className="ed-body mt-7 text-[17px] leading-relaxed">
                      {loremParagraph(2, index * 6 + 1)}
                    </p>
                    <Link href="/our-programmes" className="ed-link mt-8">
                      Lorem ipsum dolor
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
        className="bg-stone/70 py-24 sm:py-32"
        aria-labelledby="journey-heading"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start">
            <p className="ed-kicker mb-5">Getting started</p>
            <Lines
              id="journey-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={["Lorem ipsum", <>in four <Scribble key="s" variant="circle">steps</Scribble>.</>]}
            />
            <p className="ed-body mt-7" data-reveal="fade">
              {loremParagraph(1, 14)}
            </p>
            <div className="mt-9 flex flex-wrap gap-3" data-reveal="fade">
              <EnquireCta label="Start an enquiry" size="lg" />
              <Button render={<Link href="/our-programmes" />} nativeButton={false} variant="outline" size="lg">
                Browse programmes
              </Button>
            </div>
          </div>
          <Journey steps={steps} />
        </div>
      </section>

      {/* Inside our world */}
      <section id="our-world" className="ed-container py-24 sm:py-32" aria-labelledby="world-heading">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <Lines
            id="world-heading"
            className="ed-display text-[clamp(2.2rem,4.6vw,4rem)] text-ink"
            lines={["Inside our world"]}
          />
          <p className="max-w-sm text-[16px] leading-relaxed text-ink-soft" data-reveal="fade">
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
              <div className="mt-6 flex items-start justify-between gap-4">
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
        <figure className="mx-auto max-w-4xl text-center" data-reveal="fade">
          <Sparkle className="mx-auto mb-8 size-8 text-brand" />
          <blockquote className="ed-lead text-[clamp(1.75rem,3.4vw,2.75rem)] text-ink">
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.”
          </blockquote>
          <figcaption className="mt-7 text-[15px] text-ink-soft">Lorem ipsum, parent of a Primary 4 learner</figcaption>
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
              lines={["Lorem ipsum", <>dolor sit <Scribble key="s">amet</Scribble>.</>]}
            />
            <p className="ed-body mt-7 mb-12" data-reveal="fade">
              {loremParagraph(1, 17)}
            </p>
            <div data-reveal="fade">
              <ContactDetails />
            </div>
          </div>
          <div data-reveal="fade" style={{ "--d": "150ms" } as CSSProperties}>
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
