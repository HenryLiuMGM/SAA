import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Doodle } from "@/components/editorial/doodle";
import { ArrowRight, Sparkle } from "@/components/editorial/icons";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { loremSentence } from "@/lib/lorem";
import { programmeCategories, programmes } from "@/lib/programmes";

const facts = [
  { label: "Ages", value: "18m – adult" },
  { label: "Programmes", value: programmes.length },
  { label: "Pathways", value: programmeCategories.length },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Homepage hero: the message on the left, a cut-out young speaker in front of
 * a red arch on the right. Shapes pop in around the speaker; the speaker only
 * moves (never fades) so the main image is painted straight away.
 */
export function HomeHero() {
  return (
    <section id="home" className="hero-stage" aria-labelledby="hero-heading">
      <div className="hero-hill hero-grow" aria-hidden />

      <div className="ed-container hero-layout">
        <div className="hero-copy">
          <p className="ed-kicker hero-fade mb-5" style={delay(0)}>
            Speech &amp; enrichment, Upper Thomson
          </p>
          <Lines
            as="h1"
            id="hero-heading"
            mode="hero"
            className="ed-display text-[clamp(2.75rem,6vw,6rem)] text-ink"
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
          <p
            className="ed-body hero-fade mt-6 max-w-[44ch] text-[17px] leading-relaxed sm:text-[18px]"
            style={delay(450)}
          >
            {loremSentence(16, 3)}
          </p>
          <div className="hero-fade mt-7 flex flex-wrap items-center gap-2.5 sm:mt-9 sm:gap-3" style={delay(600)}>
            <Button
              render={<Link href="/our-programmes" />}
              nativeButton={false}
              size="lg"
              className="max-sm:h-13 max-sm:px-5"
            >
              Explore programmes
              <ArrowRight className="max-sm:hidden" />
            </Button>
            <EnquireCta
              label="Book a visit"
              variant="outline"
              size="lg"
              className="max-sm:h-13 max-sm:bg-paper max-sm:px-5"
            />
          </div>
        </div>

        <div className="hero-figure">
          <div className="hero-arch hero-grow" style={delay(120)} aria-hidden />
          <span className="hero-chip hero-chip--ring hero-pop" style={delay(700)} aria-hidden />
          <span className="hero-chip hero-chip--dot hero-pop" style={delay(820)} aria-hidden />
          <span className="hero-chip hero-chip--star hero-pop" style={delay(940)} aria-hidden>
            <Sparkle className="size-full" />
          </span>
          <div className="hero-speaker">
            <Image
              src="/images/site/hero-speaker.webp"
              alt="A smiling student speaking into a microphone"
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 740px, 400px"
              className="object-contain object-bottom"
            />
          </div>
          <Doodle variant="speech" delay={900} className="hero-doodle-speech" />
          <Doodle variant="burst" delay={1150} className="hero-doodle-burst" />
        </div>

        <dl className="hero-facts hero-fade" style={delay(750)}>
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-[14px] text-ink-soft">{fact.label}</dt>
              <dd className="mt-0.5 font-display text-[22px] whitespace-nowrap text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
