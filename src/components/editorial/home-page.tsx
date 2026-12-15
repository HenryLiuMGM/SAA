import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactDetails } from "@/components/editorial/blocks";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { HomeHero } from "@/components/editorial/home-hero";
import { ArrowRight, Sparkle } from "@/components/editorial/icons";
import { Journey } from "@/components/editorial/journey";
import { Lines } from "@/components/editorial/lines";
import { ProgrammeDirectory } from "@/components/editorial/programme-directory";
import { Scribble } from "@/components/editorial/scribble";
import { EnquireCta } from "@/components/site/enquire-cta";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Button } from "@/components/ui/button";
import { getPathwayCards } from "@/lib/editorial-content";
import { homepageCopy } from "@/lib/homepage";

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
      "Confidence comes",
      <>
        from <Scribble key="s">practice</Scribble>.
      </>,
    ],
    body: "Children get better at speaking by speaking. In our public speaking classes for kids, they try a story, a speech or a quick reply, hear what worked, then try again.",
  },
  {
    image: {
      src: "/images/site/vibrant-journey-left.webp",
      alt: "An educator listening alongside his students",
      position: "object-[58%_50%]",
    },
    shape: "pebble-arch",
    doodle: { variant: "burst", className: "-top-4 right-2 w-14 lg:right-8 lg:-top-2 lg:w-24" },
    link: { label: "See how it works", href: "/getting-started" },
    lines: [
      "The right place",
      <>
        to{" "}
        <Scribble key="s" variant="swash">
          begin
        </Scribble>
        .
      </>,
    ],
    body: "Age is only a guide. We ask about your child’s interests, strengths and goals, then suggest a programme and level that will stretch them without overwhelming them.",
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
      "Skills for school",
      <>
        and{" "}
        <Scribble key="s" variant="circle">
          beyond
        </Scribble>
        .
      </>,
    ],
    body: "Practice is built around real tasks: a class presentation, a PSLE oral conversation, an interview, or a project pitched to an audience.",
  },
] as const;

const worldTiles = [
  {
    title: "About Us",
    body: "Who we are, how we teach and why we work with M & A Education.",
    href: "/about-us",
    image: { src: "/images/site/discover-out-story.webp", alt: "Learners cheering outside the centre" },
  },
  {
    title: "The Inside Story",
    body: "Newsletters and centre news, with the latest edition first.",
    href: "/the-inside-story",
    image: {
      src: "/images/site/discover-our-story-2.webp",
      alt: "Students presenting at the June showcase",
    },
  },
  {
    title: "Through Our Lens",
    body: "Performances, debates and everyday classroom moments, in photos and video.",
    href: "/through-our-lens",
    image: {
      src: "/images/site/vibrant-journey-bottom-right.webp",
      alt: "Learners posing with their notes before a showcase",
    },
  },
];

export function HomePage() {
  const cards = getPathwayCards();
  const steps = homepageCopy.gettingStarted.steps.map((step) => ({
    title: step.title,
    body: step.copy,
  }));

  return (
    <>
      <HomeHero />

      {/* Intro statement */}
      <section className="ed-container grid gap-12 py-24 sm:py-32 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <div suppressHydrationWarning data-reveal="fade">
          <p className="ed-lead text-ink">
            We help children find their{" "}
            <Scribble variant="circle" className="mr-[0.13em]!">voice</Scribble> and teach them to use it well: in
            class, in oral exams, on stage and in everyday conversation.
          </p>
        </div>
        <div
          className="flex flex-col justify-end gap-8"
          suppressHydrationWarning
          data-reveal="fade"
          style={{ "--d": "150ms" } as CSSProperties}
        >
          <p className="ed-body">
            Speech Academy Asia Upper Thomson works with M &amp; A Education to teach learners from 18
            months to adulthood. We serve families in Upper Thomson, Bishan, Sin Ming, Marymount and
            Ang Mo Kio.
          </p>
        </div>
      </section>

      {/* All programmes, grouped by pathway */}
      <section
        id="programmes"
        className="rounded-[clamp(28px,4vw,56px)] bg-blush py-20 sm:py-28"
        aria-labelledby="programmes-heading"
      >
        <div className="ed-container mb-10 flex flex-wrap items-end justify-between gap-8 sm:mb-14">
          <div className="max-w-2xl">
            <Lines
              id="programmes-heading"
              className="ed-display text-[clamp(2.4rem,5.4vw,4.75rem)] text-ink"
              lines={[
                <>
                  Our{" "}
                  <Scribble key="s" variant="swash">
                    programmes
                  </Scribble>
                </>,
              ]}
            />
          </div>
          <div className="max-w-sm" suppressHydrationWarning data-reveal="fade">
            <p className="mb-5 text-[16px] leading-relaxed text-ink-soft">
              From phonics and drama to debate, PSLE oral and marketing, every programme is here,
              grouped by pathway with ages beside each one.
            </p>
            <Link href="/our-programmes" className="ed-link">
              Compare in detail
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="ed-container">
          <ProgrammeDirectory cards={cards} />
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-center sm:mt-12"
            suppressHydrationWarning
            data-reveal="fade"
          >
            <p className="text-[17px] text-ink">Not sure which programme fits?</p>
            <EnquireCta label="Ask our team" />
          </div>
        </div>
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
                      {row.body}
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
            <Lines
              id="journey-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                "Getting",
                <Scribble key="s" variant="circle">
                  started
                </Scribble>,
              ]}
            />
            <p className="ed-body mt-7" suppressHydrationWarning data-reveal="fade">
              A short conversation is enough to start. Tell us about the learner and we’ll help you
              find a suitable programme.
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
            <Lines
              id="world-heading"
              className="ed-display text-[clamp(2.2rem,4.6vw,4rem)] text-ink"
              lines={["Inside our world"]}
            />
          </div>
          <p
            className="max-w-sm text-[16px] leading-relaxed text-ink-soft"
            suppressHydrationWarning
            data-reveal="fade"
          >
            Get to know the people, experiences and ideas behind our learning community.
          </p>
        </div>
        <ul className="grid gap-10 md:grid-cols-3 md:gap-6">
          {worldTiles.map((tile, index) => (
            <li key={tile.title} className={index === 1 ? "md:mt-20" : undefined}>
              <Link href={tile.href} className="group block focus-visible:outline-offset-8">
                <EdImage
                  src={tile.image.src}
                  alt={tile.image.alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  parallax={6}
                  delay={index * 120}
                  imageClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  className={index === 1 ? "pebble-arch aspect-[4/5]" : "aspect-[4/5] rounded-[32px]"}
                />
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-[1.75rem] text-ink transition-colors duration-500 group-hover:text-brand">
                      {tile.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                      {tile.body}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-full bg-blush text-brand transition-[background-color,color,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:bg-brand group-hover:text-white"
                  >
                    <ArrowRight className="size-5" />
                  </span>
                </div>
              </Link>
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
            “Speech Academy Asia boosted my children’s confidence and speaking skills.”
          </blockquote>
          <figcaption className="mt-7 text-[15px] text-ink-soft">
            Ms Jaslyn, parent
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
            <Lines
              id="contact-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                <>
                  Contact <Scribble key="s">us</Scribble>
                </>,
              ]}
            />
            <p className="ed-body mt-7 mb-12" suppressHydrationWarning data-reveal="fade">
              Not sure where to begin? Tell us a little about the learner and your goals, or message us on
              WhatsApp.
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
              title="How can we help?"
              description="Share a few details and our team will help you explore a suitable programme. We don’t need your child’s full name."
            />
          </div>
        </div>
      </section>
    </>
  );
}
