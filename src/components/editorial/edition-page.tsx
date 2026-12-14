import Link from "next/link";
import type { CSSProperties } from "react";
import { CtaBand } from "@/components/editorial/blocks";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { ArrowRight } from "@/components/editorial/icons";
import { EditionCards } from "@/components/editorial/inside-story-page";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
import { loremParagraph, loremSentence, loremTitle } from "@/lib/lorem";
import { newsletterEditions, type NewsletterEdition } from "@/lib/the-inside-story";

/** One newsletter, readable on the page. Body copy is placeholder text. */
export function EditionPage({ edition }: { edition: NewsletterEdition }) {
  const seed = edition.id.length + edition.title.length;
  const others = newsletterEditions.filter((item) => item.id !== edition.id);

  return (
    <article>
      <header className="ed-container pt-6 sm:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="hero-fade text-[14px] text-ink-soft"
          style={{ "--d": "0ms" } as CSSProperties}
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/the-inside-story" className="hover:text-brand">
                The Inside Story
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page">{edition.dateLabel}</li>
          </ol>
        </nav>

        <div className="grid gap-8 pt-10 pb-12 sm:pb-16 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-20">
          <Lines
            as="h1"
            mode="hero"
            className="ed-display max-w-[18ch] text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
            lines={[edition.title]}
          />
          <p
            className="hero-fade max-w-[40ch] text-[18px] leading-relaxed text-ink-soft"
            style={{ "--d": "400ms" } as CSSProperties}
          >
            {edition.excerpt}
          </p>
        </div>

        <EdImage
          src={edition.coverSrc}
          alt={edition.coverAlt}
          sizes="(min-width: 1400px) 1320px, 94vw"
          eager
          className="aspect-[4/3] rounded-[clamp(26px,3vw,40px)] sm:aspect-[21/10] sm:rounded-tr-[clamp(120px,16vw,240px)]"
          imageClassName="object-[50%_35%]"
        />
      </header>

      <div className="ed-container grid gap-12 py-16 sm:py-24 lg:grid-cols-[0.5fr_1fr] lg:gap-20">
        <p
          className="ed-lead text-[clamp(1.5rem,2.2vw,1.9rem)] text-ink lg:max-w-[18ch]"
          suppressHydrationWarning
          data-reveal="fade"
        >
          {loremSentence(12, seed)}
        </p>
        <div className="max-w-[64ch] text-[18px] leading-[1.75] text-ink-soft">
          <div className="grid gap-6" suppressHydrationWarning data-reveal="fade">
            <p>{loremParagraph(4, seed + 2)}</p>
            <p>{loremParagraph(3, seed + 7)}</p>
          </div>
          <h2 className="mt-14 mb-5 font-display text-[clamp(1.75rem,2.8vw,2.4rem)] leading-[1.12] text-ink">
            {loremTitle(4, seed + 4)}
          </h2>
          <div className="grid gap-6" suppressHydrationWarning data-reveal="fade">
            <p>{loremParagraph(4, seed + 11)}</p>
            <p>{loremParagraph(3, seed + 16)}</p>
          </div>
        </div>
      </div>

      <div className="ed-container relative grid grid-cols-2 gap-3 sm:gap-6">
        {edition.photos.map((photo, index) => (
          <EdImage
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            sizes="(min-width: 1024px) 60vw, 80vw"
            delay={index * 140}
            className={
              index === 0
                ? "aspect-[4/5] rounded-[32px] rounded-bl-[clamp(70px,12vw,160px)] sm:aspect-[5/4]"
                : "mt-10 aspect-[4/5] rounded-[32px] rounded-tr-[clamp(70px,12vw,160px)] sm:mt-16 sm:aspect-[5/4]"
            }
          />
        ))}
        <Doodle variant="burst" className="-top-2 right-2 w-14 sm:-top-1 sm:w-20" />
      </div>

      <figure
        className="mx-auto max-w-4xl px-[var(--gutter)] py-20 text-center sm:py-28"
        suppressHydrationWarning
        data-reveal="fade"
      >
        <blockquote className="ed-lead text-[clamp(1.75rem,3.4vw,2.75rem)] text-ink">
          “Lorem ipsum dolor sit amet, consectetur{" "}
          <Scribble variant="swash">adipiscing</Scribble> elit sed do eiusmod.”
        </blockquote>
        <figcaption className="mt-7 text-[15px] text-ink-soft">Lorem ipsum, parent</figcaption>
      </figure>

      <section
        className="rounded-[clamp(28px,4vw,56px)] bg-blush py-20 sm:py-28"
        aria-labelledby="more-heading"
      >
        <div className="ed-container">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
            <Lines
              id="more-heading"
              className="ed-display text-[clamp(2.2rem,4.4vw,3.75rem)] text-ink"
              lines={["More editions"]}
            />
            <Link href="/the-inside-story" className="ed-link">
              All editions
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <EditionCards editions={others} />
        </div>
      </section>

      <CtaBand
        seed={14}
        lines={["Lorem ipsum dolor", <>sit amet <Scribble key="s">elit</Scribble>?</>]}
      />
    </article>
  );
}
