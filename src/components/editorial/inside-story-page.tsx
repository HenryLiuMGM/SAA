import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/editorial/blocks";
import { EdImage } from "@/components/editorial/ed-image";
import { ArrowRight, ArrowUpRight } from "@/components/editorial/icons";
import { Lines } from "@/components/editorial/lines";
import { PageHero } from "@/components/editorial/page-hero";
import { Scribble } from "@/components/editorial/scribble";
import { siteConfig } from "@/lib/site";
import {
  editionHref,
  getArchiveEditions,
  getCurrentEdition,
  insideStoryPageCopy,
  type NewsletterEdition,
} from "@/lib/the-inside-story";

export function InsideStoryPage() {
  const current = getCurrentEdition();
  const archive = getArchiveEditions();

  return (
    <>
      <PageHero
        lines={[
          "The inside",
          <Scribble key="s" auto delay={900}>
            story
          </Scribble>,
        ]}
        lede={insideStoryPageCopy.description}
        photos={[
          {
            src: "/images/site/vibrant-journey-bottom-right.webp",
            alt: "Learners posing with their notes before a showcase",
            className: "pebble-arch top-0 right-0 h-[460px] w-[64%]",
          },
          {
            src: "/images/site/vibrant-journey-bottom-left-resized.webp",
            alt: "Two young learners sharing a script",
            className: "pebble-b bottom-6 left-0 h-[230px] w-[46%] border-[6px] border-white",
            imageClassName: "object-[75%_50%]",
          },
        ]}
        doodle={{ variant: "star", className: "top-6 left-[12%] w-24" }}
      />

      {current ? (
        <section className="ed-container pb-20 sm:pb-28" aria-labelledby="latest-heading">
          <Lines
            id="latest-heading"
            className="ed-display mb-10 text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink sm:mb-12"
            lines={["Latest edition"]}
          />
          <Link
            href={editionHref(current)}
            className="group grid overflow-hidden rounded-[clamp(28px,3.4vw,48px)] bg-brand text-white focus-visible:outline-offset-4 lg:grid-cols-[1.25fr_1fr]"
          >
            <EdImage
              src={current.coverSrc}
              alt={current.coverAlt}
              sizes="(min-width: 1024px) 60vw, 100vw"
              parallax={5}
              imageClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              className="min-h-[260px] sm:min-h-[380px] lg:min-h-[500px]"
            />
            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
              <p className="text-[15px] text-white/85">{current.dateLabel}</p>
              <h3 className="ed-display mt-3 text-[clamp(1.9rem,3.2vw,3rem)]">{current.title}</h3>
              <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-white/85">
                {current.excerpt}
              </p>
              <span className="mt-9 inline-flex items-center gap-3 font-semibold">
                Read this edition
                <span
                  aria-hidden
                  className="flex size-11 items-center justify-center rounded-full bg-white text-brand transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1 group-hover:scale-110"
                >
                  <ArrowRight className="size-5" />
                </span>
              </span>
            </div>
          </Link>
        </section>
      ) : null}

      {archive.length > 0 ? (
        <section
          className="rounded-[clamp(28px,4vw,56px)] bg-blush py-20 sm:py-28"
          aria-labelledby="archive-heading"
        >
          <div className="ed-container">
            <Lines
              id="archive-heading"
              className="ed-display mb-10 text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink sm:mb-14"
              lines={["Earlier editions"]}
            />
            <EditionCards editions={archive} />
          </div>
        </section>
      ) : null}

      {/* Social: where day-to-day updates live between editions */}
      <section
        className="ed-container grid gap-10 pt-24 pb-8 sm:pt-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24"
        aria-labelledby="follow-heading"
      >
        <div>
          <Lines
            id="follow-heading"
            className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
            lines={[
              "Between",
              <Scribble key="s" variant="swash">
                editions
              </Scribble>,
            ]}
          />
          <p className="ed-body mt-6 text-[17px] leading-relaxed" suppressHydrationWarning data-reveal="fade">
            Follow us between newsletters for centre news and moments from class.
          </p>
        </div>
        <ul className="border-t border-ink/12" suppressHydrationWarning data-reveal="stagger">
          {siteConfig.social.map((channel) => (
            <li key={channel.label} className="border-b border-ink/12">
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-5 font-display text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.12] text-ink transition-colors duration-500 hover:text-brand"
              >
                {channel.label}
                <ArrowUpRight className="size-7 text-brand transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        lines={["Your child’s story", <>could <Scribble key="s">start</Scribble> here</>]}
        body="Ask us what’s coming up at the centre and which programme would suit your child."
      />
    </>
  );
}

/** Cover, date, title and excerpt; the whole card opens the edition. */
export function EditionCards({ editions }: { editions: NewsletterEdition[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2" suppressHydrationWarning data-reveal="stagger">
      {editions.map((edition) => (
        <li key={edition.id}>
          <Link
            href={editionHref(edition)}
            className="group flex h-full flex-col rounded-[clamp(26px,2.6vw,36px)] bg-white p-3 focus-visible:outline-offset-4"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-[clamp(18px,2vw,26px)] bg-stone">
              <Image
                src={edition.coverSrc}
                alt={edition.coverAlt}
                fill
                sizes="(min-width: 768px) 48vw, 92vw"
                className="object-cover object-[50%_35%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
              />
            </div>
            <div className="flex flex-1 items-end justify-between gap-6 px-3 pt-6 pb-4 sm:px-5 sm:pb-5">
              <div className="self-start">
                <p className="text-[15px] text-ink-soft">{edition.dateLabel}</p>
                <h3 className="mt-1.5 font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.12] text-ink transition-colors duration-500 group-hover:text-brand">
                  {edition.title}
                </h3>
                <p className="mt-3 max-w-[44ch] text-[16px] leading-relaxed text-ink-soft">
                  {edition.excerpt}
                </p>
              </div>
              <span
                aria-hidden
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush text-brand transition-[background-color,color,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:bg-brand group-hover:text-white"
              >
                <ArrowRight className="size-5" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
