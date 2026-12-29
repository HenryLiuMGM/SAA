import Link from "next/link";
import { CtaBand } from "@/components/editorial/blocks";
import { Faq } from "@/components/editorial/faq";
import { Lines } from "@/components/editorial/lines";
import { PageHero } from "@/components/editorial/page-hero";
import { PublicSpeakingLevels } from "@/components/editorial/public-speaking-levels";
import { Scribble } from "@/components/editorial/scribble";
import { Button } from "@/components/ui/button";
import { publicSpeakingFaqs } from "@/lib/programme-extras";

/** Copy from the SEO audit's "Page copy" tab; SAA to approve before it goes live. */
export function ConfidencePage() {
  return (
    <>
      <PageHero
        lines={[
          <>
            <Scribble auto delay={900}>
              Confidence
            </Scribble>
            -building
          </>,
          "classes for children",
          "in Upper Thomson",
        ]}
        lede="Some children freeze in front of the class. Others talk easily but lose their thread. Our public speaking classes help both to plan what they want to say and say it so that others listen."
        photos={[
          {
            src: "/images/site/whatsapp-image-2026-10-21-at-1-06-47-pm-1.jpeg",
            alt: "A learner presenting to classmates around the room",
            className: "pebble-c top-0 right-0 h-[400px] w-[82%]",
          },
          {
            src: "/images/site/vibrant-journey-bottom-left-resized.webp",
            alt: "Two young learners sharing a script",
            className: "pebble-arch bottom-0 left-0 h-[240px] w-[40%] border-[6px] border-white",
            imageClassName: "object-[78%_50%]",
          },
        ]}
        phonePhoto
        doodle={{ variant: "speech", className: "top-0 left-[2%] w-28 -scale-x-100" }}
      >
        <Button render={<Link href="/free-trial-class" />} nativeButton={false} size="lg">
          Book a free trial
        </Button>
      </PageHero>

      <section
        className="ed-container grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"
        aria-labelledby="practice-heading"
      >
        <Lines
          id="practice-heading"
          className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
          lines={["How children", "build confidence"]}
        />
        <div className="grid gap-5 text-[17px] leading-[1.75] text-ink-soft">
          <p>
            Children practise through storytelling, role-play and short presentations. They get feedback and try
            again, so speaking up starts to feel normal.
          </p>
          <p>Classes are 90 minutes, once a week, for ages 6 to 16.</p>
        </div>
      </section>

      <section
        className="ed-container grid gap-12 pb-24 sm:pb-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"
        aria-labelledby="levels-heading"
      >
        <div>
          <Lines
            id="levels-heading"
            className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
            lines={["Choose a level", "by age"]}
          />
          <p className="ed-body mt-7 text-[17px] leading-relaxed">
            For children aged 2 to 6, our{" "}
            <Link href="/programmes/junior-literacy" className="text-brand underline underline-offset-4">
              speech and drama classes
            </Link>{" "}
            are a gentler place to begin.
          </p>
        </div>
        <PublicSpeakingLevels />
      </section>

      <section
        className="ed-container grid gap-12 pb-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"
        aria-labelledby="questions-heading"
      >
        <Lines
          id="questions-heading"
          className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
          lines={["Questions", "parents ask"]}
        />
        <Faq items={publicSpeakingFaqs} />
      </section>

      <CtaBand
        lines={["Tell us about", "your child"]}
        body="Let us know their age and what they find hard about speaking up. We’ll suggest a level, and you can ask about the timetable and fees."
      />
    </>
  );
}
