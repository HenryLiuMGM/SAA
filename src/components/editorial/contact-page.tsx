import { Suspense, type CSSProperties } from "react";
import { ContactDetails } from "@/components/editorial/blocks";
import {
  ContactEnquiry,
  ContactEnquiryFallback,
} from "@/components/editorial/contact-enquiry";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { loremParagraph, loremSentence } from "@/lib/lorem";

const nextSteps = ["Send your enquiry", "We talk it through", "Choose a start date"];

export function ContactPage() {
  return (
    <>
      <section className="ed-container pt-14 pb-14 sm:pt-20 sm:pb-20">
        <p className="ed-kicker hero-fade mb-6" style={{ "--d": "0ms" } as CSSProperties}>
          Contact us
        </p>
        <Lines
          as="h1"
          mode="hero"
          className="ed-display max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)] text-ink"
          lines={[
            "Lorem ipsum",
            <>
              dolor sit <Scribble auto delay={900}>amet</Scribble>.
            </>,
          ]}
        />
        <p
          className="ed-body hero-fade mt-8 text-[18px] leading-relaxed"
          style={{ "--d": "450ms" } as CSSProperties}
        >
          {loremParagraph(2, 8)}
        </p>

        <ol
          className="hero-fade mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-3 sm:gap-8"
          style={{ "--d": "600ms" } as CSSProperties}
          aria-label="What happens after you enquire"
        >
          {nextSteps.map((step, index) => (
            <li key={step} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush font-display text-[16px] text-brand">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-ink">{step}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                  {loremSentence(9, index * 4 + 6)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="contact"
        className="bg-blush py-20 sm:py-28"
        aria-label="Enquiry form and centre details"
      >
        <div className="ed-container grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div data-reveal="fade">
            <Suspense fallback={<ContactEnquiryFallback />}>
              <ContactEnquiry />
            </Suspense>
          </div>
          <div data-reveal="fade" style={{ "--d": "150ms" } as CSSProperties}>
            <ContactDetails showMap />
          </div>
        </div>
      </section>
    </>
  );
}
