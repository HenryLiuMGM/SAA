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
import { loremParagraph, loremSentence } from "@/lib/lorem";

const steps = homepageCopy.gettingStarted.steps.map((step, index) => ({
  title: step.title,
  body: loremSentence(20, index * 5 + 3),
}));

/** Questions the client's brief asks for; answers are still placeholder copy. */
const questions = [
  "How do I choose a programme?",
  "How is the right level decided?",
  "When are classes held, and what are the fees?",
  "Can we ask about a trial or an assessment?",
  "What happens after I send an enquiry?",
].map((question, index) => ({ question, answer: loremParagraph(2, index * 5 + 4) }));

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
        lede={loremParagraph(2, 5)}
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
              {loremParagraph(1, 14)}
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
            {loremSentence(18, 8)}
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
              source="getting-started"
              title="Lorem ipsum dolor"
              description={loremSentence(18, 25)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
