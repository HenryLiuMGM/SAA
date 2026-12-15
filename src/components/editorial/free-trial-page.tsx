import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactDetails } from "@/components/editorial/blocks";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { Faq } from "@/components/editorial/faq";
import { Journey } from "@/components/editorial/journey";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { getProgrammeBySlug } from "@/lib/programmes";
import { siteConfig } from "@/lib/site";

/*
 * Main Google Ads landing page, so the form sits in the opening section.
 * Trial facts come from the live site's trial page. Its prices, percentages,
 * "limited slots" lines and enrolment bonus are left out until the client
 * confirms them.
 */

const TRIAL_MESSAGE =
  "Hello! I would like to book a free public speaking trial class at Speech Academy Asia Upper Thomson.";

const facts = [
  { label: "Ages", value: "6 to 16" },
  { label: "Cost", value: "Free" },
  { label: "Where", value: siteConfig.contact.address },
];

const steps = [
  {
    title: "Pick a time with us",
    body: "Send the form or message us on WhatsApp. We’ll reply to arrange a class that suits your child’s age.",
  },
  {
    title: "Come to the class",
    body: "Your child joins us in person at our Upper Thomson centre, meets the teacher and has a go at speaking.",
  },
  {
    title: "We assess the level",
    body: "The teacher looks at how confidently your child expresses ideas, and at their writing, to find a suitable level.",
  },
  {
    title: "Talk about what’s next",
    body: "We recommend a level and go through the timetable and fees, so you can decide with the details in front of you.",
  },
];

const levels = [
  { name: "Junior", slug: "public-speaking-english-junior" },
  { name: "Intermediate", slug: "public-speaking-english-intermediate" },
  { name: "Advanced", slug: "public-speaking-english-advanced" },
].flatMap(({ name, slug }) => {
  const programme = getProgrammeBySlug(slug);
  return programme ? [{ name, programme }] : [];
});

const questions = [
  {
    question: "Is the trial class really free?",
    answer:
      "Yes, the public speaking trial class is free. If you’re interested in a different programme, ask us whether a trial is available for it.",
  },
  {
    question: "What if my child is shy?",
    answer:
      "Tell us in the form, and we’ll let the teacher know. Plenty of children start out quiet. The trial is there to see where your child is now, so there’s nothing to prepare or pass.",
  },
  {
    question: "My child is under 6 or over 16. Can they still join?",
    answer:
      "For ages 2 to 6, our Junior Literacy Programme combines phonics with speech and drama. For ages 17 to 19, we have a public speaking programme for young adults. Choose the closest age or stage in the form and we’ll suggest where to start.",
  },
  {
    question: "How often are classes after the trial?",
    answer:
      "Our public speaking classes run once a week for 90 minutes, in person at our Upper Thomson centre. Ask us for the current timetable.",
  },
  {
    question: "How much are the regular classes?",
    answer:
      "Fees depend on the programme and how long you enrol for. Message us for current fees, or ask when you come for the trial.",
  },
];

export function FreeTrialPage() {
  return (
    <>
      {/* Offer + booking form */}
      <section className="ed-container grid gap-12 pt-12 pb-20 sm:pt-16 sm:pb-28 lg:grid-cols-[1.1fr_1fr] lg:gap-16 xl:gap-24">
        <div className="lg:flex lg:flex-col">
          <Lines
            as="h1"
            mode="hero"
            className="ed-display text-[clamp(2.5rem,4.8vw,4.75rem)] text-ink"
            lines={[
              <>
                Book a{" "}
                <Scribble auto delay={900}>
                  free
                </Scribble>{" "}
                public
              </>,
              "speaking trial class",
              "in Upper Thomson",
            ]}
          />
          <p
            className="ed-body hero-fade mt-7 text-[18px] leading-relaxed"
            style={{ "--d": "450ms" } as CSSProperties}
          >
            Let your child try a class and meet the teacher. We’ll assess their level and suggest where to
            start.
          </p>
          <dl
            className="hero-fade mt-9 max-w-[480px] divide-y divide-line border-y border-line"
            style={{ "--d": "600ms" } as CSSProperties}
          >
            {facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[84px_1fr] gap-4 py-3.5 text-[16px]">
                <dt className="text-ink-soft">{fact.label}</dt>
                <dd className="text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {/* Desktop only: fills the column beside the form. Phones go straight to the form. */}
          <div className="relative mt-12 hidden min-h-[300px] flex-1 lg:block">
            <EdImage
              src="/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg"
              alt="Two learners practising a conversation"
              // The 1px fallback keeps phones on the smallest file.
              sizes="(min-width: 1024px) 40vw, 1px"
              className="absolute inset-0 rounded-[32px] rounded-tr-[140px]"
              imageClassName="object-top"
              parallax={0}
              delay={300}
              eager
            />
          </div>
        </div>
        <div id="book" className="scroll-mt-[calc(var(--header-h)+24px)]">
          <EnquiryForm
            source="free-trial-class"
            title="Book your free trial"
            description="Leave your details and we’ll contact you to arrange a time. We don’t need your child’s full name."
            submitLabel="Request a free trial"
            successTitle="Trial request received"
            whatsappMessage={TRIAL_MESSAGE}
          />
        </div>
      </section>

      {/* What happens */}
      <section
        className="rounded-[clamp(28px,4vw,56px)] bg-stone/70 py-24 sm:py-32"
        aria-labelledby="trial-steps-heading"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start">
            <Lines
              id="trial-steps-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                "What happens",
                <>
                  at the <Scribble key="s">trial</Scribble>
                </>,
              ]}
            />
            <div className="relative mt-10 max-w-[460px]">
              <EdImage
                src="/images/site/whatsapp-image-2026-10-21-at-1-06-42-pm-1.jpeg"
                alt="A learner writing on the whiteboard in front of the class"
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="pebble-c aspect-[5/4]"
                imageClassName="object-[85%_50%]"
              />
              <Doodle variant="speech" className="-top-5 right-0 w-20 sm:w-24" />
            </div>
          </div>
          <Journey steps={steps} />
        </div>
      </section>

      {/* Levels */}
      <section
        className="ed-container grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"
        aria-labelledby="levels-heading"
      >
        <div>
          <Lines
            id="levels-heading"
            className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
            lines={[
              "Find the",
              <>
                right{" "}
                <Scribble key="s" variant="circle">
                  level
                </Scribble>
              </>,
            ]}
          />
          <p className="ed-body mt-7 text-[17px] leading-relaxed">
            There are three levels of public speaking for ages 6 to 16. Age is a guide, and the trial helps us
            place your child.
          </p>
        </div>
        <ul className="border-t border-ink/12">
          {levels.map(({ name, programme }) => (
            <li key={programme.slug} className="border-b border-ink/12">
              <Link
                href={`/programmes/${programme.slug}`}
                className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[180px_1fr]"
              >
                <div>
                  <h3 className="font-display text-[1.65rem] leading-[1.15] text-ink transition-colors duration-300 group-hover:text-brand">
                    {name}
                  </h3>
                  <p className="mt-1 text-[15px] text-ink-soft">{programme.suitableFor}</p>
                </div>
                <div>
                  <p className="text-[16px] leading-relaxed text-ink-soft">{programme.cardSummary}</p>
                  <p className="mt-2 text-[15px] font-semibold text-brand underline-offset-4 group-hover:underline">
                    See the {name} programme
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Parent quote (same words as the homepage, from the live site) */}
      <section className="ed-container pb-24 sm:pb-32" aria-label="Parent story">
        <figure className="mx-auto max-w-4xl text-center">
          <blockquote className="ed-lead text-[clamp(1.75rem,3.4vw,2.75rem)] text-ink">
            “Speech Academy Asia boosted my children’s confidence and speaking skills.”
          </blockquote>
          <figcaption className="mt-7 text-[15px] text-ink-soft">Ms Jaslyn, parent</figcaption>
        </figure>
      </section>

      {/* Questions + visit */}
      <section
        className="rounded-t-[clamp(28px,4vw,56px)] bg-blush py-24 sm:py-32"
        aria-labelledby="trial-questions-heading"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <Lines
              id="trial-questions-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                "Before",
                <>
                  you{" "}
                  <Scribble key="s" variant="swash">
                    book
                  </Scribble>
                </>,
              ]}
            />
            <ContactDetails className="mt-10" />
          </div>
          <div>
            <Faq items={questions} />
            <div className="mt-10 flex flex-wrap gap-3">
              <Button render={<a href="#book" />} nativeButton={false} size="lg">
                Book a free trial
              </Button>
              <Button
                render={
                  <a
                    href={buildWhatsAppUrl({ message: TRIAL_MESSAGE })}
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
        </div>
      </section>
    </>
  );
}
