import { Suspense, type CSSProperties } from "react";
import { ContactDetails } from "@/components/editorial/blocks";
import { ContactEnquiry, ContactEnquiryFallback } from "@/components/editorial/contact-enquiry";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";

const nextSteps = [
  { title: "Send your enquiry", body: "Use the form below, WhatsApp, phone or email." },
  { title: "We talk it through", body: "We ask about the learner and suggest suitable programmes." },
  { title: "Choose a start date", body: "Confirm the timetable, fees and first lesson." },
];

export function ContactPage() {
  return (
    <>
      <section className="ed-container pt-14 pb-14 sm:pt-20 sm:pb-20">
        <div className="grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20">
          <div>
            <Lines
              as="h1"
              mode="hero"
              className="ed-display text-[clamp(2.75rem,7vw,6.5rem)] text-ink"
              lines={[
                <>
                  Contact{" "}
                  <Scribble auto delay={900}>
                    us
                  </Scribble>
                </>,
              ]}
            />
            <p
              className="ed-body hero-fade mt-8 text-[18px] leading-relaxed"
              style={{ "--d": "450ms" } as CSSProperties}
            >
              Speak with the team at Speech Academy Asia Upper Thomson and M &amp; A Education about
              programmes, availability or visiting our centre.
            </p>
          </div>
          <div className="relative hidden h-[400px] lg:block">
            <EdImage
              src="/images/site/discover-out-story.webp"
              alt="Learners cheering outside the Speech Academy Asia Upper Thomson centre"
              // Desktop only; the 1px fallback keeps phones on the smallest file.
              sizes="(min-width: 1024px) 34vw, 1px"
              className="pebble-c absolute inset-y-0 right-0 w-[86%]"
              delay={200}
              eager
            />
            <Doodle variant="speech" delay={1300} className="-top-4 left-[2%] w-28 -scale-x-100" />
          </div>
        </div>

        <ol
          className="hero-fade mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-3 sm:gap-8"
          style={{ "--d": "600ms" } as CSSProperties}
          aria-label="What happens after you enquire"
        >
          {nextSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blush font-display text-[16px] text-brand">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                  {step.body}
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
          <div suppressHydrationWarning data-reveal="fade">
            <Suspense fallback={<ContactEnquiryFallback />}>
              <ContactEnquiry />
            </Suspense>
          </div>
          <div
            suppressHydrationWarning
            data-reveal="fade"
            style={{ "--d": "150ms" } as CSSProperties}
          >
            <ContactDetails showMap />
          </div>
        </div>
      </section>
    </>
  );
}
