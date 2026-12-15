import Link from "next/link";
import type { CSSProperties } from "react";
import { ContactDetails } from "@/components/editorial/blocks";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { Faq } from "@/components/editorial/faq";
import { ArrowRight } from "@/components/editorial/icons";
import { Journey } from "@/components/editorial/journey";
import { Lines } from "@/components/editorial/lines";
import { PageHero } from "@/components/editorial/page-hero";
import { Scribble } from "@/components/editorial/scribble";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { homepageCopy } from "@/lib/homepage";

const steps = homepageCopy.gettingStarted.steps.map((step) => ({
  title: step.title,
  body: step.copy,
}));

/** The questions the client's brief asks for. No prices or trial offers until they are confirmed. */
const questions = [
  {
    question: "How do I choose a programme?",
    answer:
      "Start with the learner’s age and what you’d like them to work on. For confidence and clear speech, look at our public speaking classes, which start from age 6. For younger children, the Junior Literacy Programme combines phonics with speech and drama. Tell us about the learner’s interests and goals, and our team can explain the options that suit.",
  },
  {
    question: "How is the right level decided?",
    answer:
      "Age is a guide. We also consider what the learner can already do and what they’re working towards, such as the PSLE oral or a DSA interview. If a programme needs a placement or an assessment, we’ll explain how it works.",
  },
  {
    question: "When are classes held, and what are the fees?",
    answer:
      "Our public speaking classes run once a week for 90 minutes at our Upper Thomson centre. Other programmes vary, and each programme page lists its lesson length. Contact us for the current timetable and fees.",
  },
  {
    question: "Can we ask about a trial or an assessment?",
    answer:
      "Yes, please do. Trial classes and assessments depend on the programme, so tell us which one you’re interested in and we’ll let you know what’s available.",
  },
  {
    question: "What happens after I send an enquiry?",
    answer:
      "Our team will contact you using the details you give us. We’ll talk about the learner, suggest suitable programmes and answer your questions about timetable and fees. You can also message us on WhatsApp.",
  },
];

export function GettingStartedPage() {
  return (
    <>
      <PageHero
        lines={[
          "Begin your",
          "learning",
          <Scribble key="s" auto delay={1000}>
            journey
          </Scribble>,
        ]}
        lede="Explore our programmes, speak with our team and find a suitable learning pathway for you or your child."
        photos={[
          {
            src: "/images/site/vibrant-journey-left.webp",
            alt: "An educator listening alongside his students",
            className: "pebble-a top-0 right-0 h-[400px] w-[82%]",
            imageClassName: "object-[58%_50%]",
          },
          {
            src: "/images/site/whatsapp-image-2026-10-21-at-1-06-42-pm-1.jpeg",
            alt: "A learner writing on the whiteboard in front of the class",
            className:
              "bottom-0 left-0 h-[220px] w-[44%] rounded-[32px] rounded-bl-[120px] border-[6px] border-white",
            imageClassName: "object-[85%_50%]",
          },
        ]}
        phonePhoto
        doodle={{ variant: "loop", className: "top-2 left-[-2%] w-32" }}
      >
        <Button render={<a href="#enquire" />} nativeButton={false} size="lg">
          Speak with our team
        </Button>
        <Button render={<Link href="/our-programmes" />} nativeButton={false} variant="outline" size="lg">
          Explore programmes
        </Button>
      </PageHero>

      {/* Steps */}
      <section
        id="steps"
        className="rounded-[clamp(28px,4vw,56px)] bg-stone/70 py-24 sm:py-32"
        aria-labelledby="steps-heading"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start">
            <Lines
              id="steps-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                "How it",
                <Scribble key="s" variant="circle">
                  works
                </Scribble>,
              ]}
            />
            <p className="ed-body mt-7 text-[17px] leading-relaxed" suppressHydrationWarning data-reveal="fade">
              Our team at Speech Academy Asia Upper Thomson and M &amp; A Education can help you explore the
              options, one step at a time.
            </p>
            <div className="relative mt-10 hidden max-w-[420px] lg:block">
              <EdImage
                src="/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg"
                alt="Two learners practising a conversation"
                sizes="(min-width: 1024px) 34vw, 1px"
                className="pebble-c aspect-[5/4]"
              />
              <Doodle variant="burst" className="-top-3 -right-2 w-20" />
            </div>
          </div>
          <Journey steps={steps} />
        </div>
      </section>

      {/* Questions */}
      <section
        className="ed-container grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"
        aria-labelledby="questions-heading"
      >
        <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start">
          <Lines
            id="questions-heading"
            className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
            lines={[
              "Questions",
              <>
                parents <Scribble key="s">ask</Scribble>
              </>,
            ]}
          />
          <p className="ed-body mt-7 text-[17px] leading-relaxed" suppressHydrationWarning data-reveal="fade">
            Some quick answers before you enquire. If your question isn’t here, send us a message.
          </p>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="ed-link mt-8"
            suppressHydrationWarning
            data-reveal="fade"
          >
            Ask us on WhatsApp
            <ArrowRight className="size-4" />
          </a>
        </div>
        <Faq items={questions} />
      </section>

      {/* Enquiry */}
      <section
        id="enquire"
        className="scroll-mt-[var(--header-h)] rounded-t-[clamp(28px,4vw,56px)] bg-blush py-24 sm:py-32"
        aria-labelledby="enquire-heading"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Lines
              id="enquire-heading"
              className="ed-display text-[clamp(2.4rem,5vw,4.5rem)] text-ink"
              lines={[
                "Speak with",
                <>
                  our{" "}
                  <Scribble key="s" variant="swash">
                    team
                  </Scribble>
                </>,
              ]}
            />
            <p className="ed-body mt-7 mb-12 text-[17px]" suppressHydrationWarning data-reveal="fade">
              Ask about a programme, a visit or a trial class. Send the form, or reach us directly using the
              details below.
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
              source="getting-started"
              title="Tell us about the learner"
              description="Age, interests and goals are a good start. We don’t need your child’s full name."
            />
          </div>
        </div>
      </section>
    </>
  );
}
