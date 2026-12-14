import Link from "next/link";
import type { CSSProperties } from "react";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { footerLinkGroups } from "@/lib/site";

const popularProgrammes =
  footerLinkGroups
    .find((group) => group.title === "Programmes")
    ?.links.filter((link) => link.href.startsWith("/programmes/"))
    .slice(0, 5) ?? [];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Branded 404 (SEO plan 3.5): a microphone with nothing to say stands in for
 * the zero, then lost visitors are sent to programmes, enquiry or WhatsApp.
 */
export function NotFoundContent({
  title = "We can’t find that page.",
  description = "The link may be out of date, or the page may have moved. Here are some good places to continue.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="hero-stage lost-stage">
      <div className="hero-hill hero-grow" aria-hidden />
      <div className="ed-container flex flex-col items-center text-center">
        <div className="lost-number ed-display" aria-hidden>
          <span className="hero-pop" style={delay(120)}>
            4
          </span>
          <span className="lost-zero hero-grow" style={delay(60)}>
            <svg viewBox="0 0 120 170" fill="none" className="lost-mic">
              <g stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M60 22 C 42 22, 33 35, 34 52 C 35 70, 45 80, 60 80 C 76 80, 86 69, 86 51 C 86 34, 77 22, 58 23" />
                <path d="M35 45 C 50 49, 70 49, 85 45" />
                <path d="M36 61 C 50 65, 70 65, 84 61" />
                <path d="M44 82 L 51 142 C 53 149, 67 149, 69 142 L 76 82" />
                <path d="M60 98 L 60 108" />
              </g>
            </svg>
            <span className="lost-bubble hero-pop" style={delay(850)}>
              <svg viewBox="0 0 120 110" fill="none">
                <path
                  d="M58 8 C 28 6, 8 22, 9 46 C 10 66, 25 78, 45 81 C 44 90, 40 98, 32 104 C 46 102, 57 94, 63 82 C 92 82, 112 67, 111 44 C 110 20, 86 8, 54 9"
                  fill="#fff"
                  stroke="var(--brand)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle className="lost-dot" cx="38" cy="45" r="5.5" />
                <circle className="lost-dot" cx="60" cy="45" r="5.5" />
                <circle className="lost-dot" cx="82" cy="45" r="5.5" />
              </svg>
            </span>
          </span>
          <span className="hero-pop" style={delay(220)}>
            4
          </span>
        </div>

        <Lines
          as="h1"
          mode="hero"
          className="ed-display mt-6 text-[clamp(2.2rem,4.6vw,4rem)] text-ink"
          lines={[
            <>
              Lost for{" "}
              <Scribble auto delay={1000}>
                words
              </Scribble>
              ?
            </>,
            title,
          ]}
        />
        <p className="hero-fade mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft" style={delay(450)}>
          {description}
        </p>

        <div className="hero-fade mt-8 flex flex-wrap justify-center gap-3" style={delay(550)}>
          <Button render={<Link href="/" />} nativeButton={false} size="lg">
            Back to home
          </Button>
          <Button
            render={<Link href="/our-programmes" />}
            nativeButton={false}
            size="lg"
            variant="outline"
            className="bg-white"
          >
            Explore programmes
          </Button>
          <Button
            render={<a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" />}
            nativeButton={false}
            size="lg"
            variant="outline"
            className="bg-white"
          >
            WhatsApp us
          </Button>
        </div>

        {popularProgrammes.length > 0 ? (
          <nav className="hero-fade mt-10" style={delay(700)} aria-labelledby="popular-programmes-heading">
            <h2
              id="popular-programmes-heading"
              className="font-sans text-[15px] font-normal tracking-normal text-ink-soft"
            >
              Popular programmes
            </h2>
            <ul className="mt-3 flex flex-wrap justify-center gap-x-7 gap-y-1">
              {popularProgrammes.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="ed-link min-h-11 text-[15px]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
