"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/editorial/icons";
import type { PathwayCard } from "@/lib/editorial-content";
import { cn } from "@/lib/utils";

/**
 * Every programme on one screenful, grouped by pathway: two wide cards, then
 * three narrower ones. Nothing is hidden behind a scroll, tab or click.
 * Pointing at a programme swaps the card's photo to that programme.
 */
export function ProgrammeDirectory({ cards }: { cards: PathwayCard[] }) {
  return (
    <ul
      className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5"
      suppressHydrationWarning
      data-reveal="stagger"
    >
      {cards.map((card, index) => (
        <PathwayPanel key={card.id} card={card} wide={index < 2} />
      ))}
    </ul>
  );
}

function PathwayPanel({ card, wide }: { card: PathwayCard; wide: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  // Programme photos are only fetched once someone points at that programme.
  const [seen, setSeen] = useState<string[]>([]);
  const featured = card.id === "confident-communicators";

  function show(slug: string) {
    setActive(slug);
    setSeen((prev) => (prev.includes(slug) ? prev : [...prev, slug]));
  }

  // Wide cards crop a landscape photo to a tall arch, so they need the width
  // of the uncropped photo, not of the frame.
  const sizes = wide
    ? "(min-width: 1024px) 800px, (min-width: 640px) 90vw, 180px"
    : "(min-width: 1024px) 560px, (min-width: 640px) 90vw, 180px";

  return (
    <li
      className={cn(
        "rounded-[clamp(26px,2.6vw,36px)] p-3 max-sm:grid max-sm:grid-cols-[88px_1fr] max-sm:items-center max-sm:gap-x-4 max-sm:p-4 sm:flex sm:flex-col",
        wide ? "lg:col-span-3 lg:flex-row" : "lg:col-span-2",
        card.id === "future-skills" && "md:max-lg:col-span-2",
        featured ? "bg-brand text-white" : "bg-white text-ink",
      )}
      onMouseLeave={() => setActive(null)}
    >
      <div
        className={cn(
          "relative h-[100px] shrink-0 overflow-hidden rounded-[18px] rounded-t-[44px] bg-stone sm:h-[220px] sm:rounded-[clamp(18px,2vw,26px)]",
          wide
            ? "lg:h-auto lg:w-[42%] lg:rounded-t-[150px]"
            : "lg:h-auto lg:min-h-[180px] lg:flex-1",
        )}
      >
        <Image
          src={card.image.src}
          alt={card.image.alt}
          fill
          sizes={sizes}
          className={cn("object-cover", card.position)}
        />
        {card.programmes
          .filter((programme) => seen.includes(programme.slug))
          .map((programme) => (
            <Image
              key={programme.slug}
              src={programme.image.src}
              alt=""
              fill
              sizes={sizes}
              className={cn(
                "object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                active === programme.slug ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
              )}
            />
          ))}
      </div>

      <div
        className={cn(
          "max-sm:contents sm:flex sm:flex-col sm:px-3 sm:pt-5 sm:pb-2",
          wide && "lg:flex-1 lg:justify-center lg:py-5 lg:pr-3 lg:pl-7",
        )}
      >
        <div>
          <h3 className="font-display text-[clamp(1.65rem,2.2vw,2.1rem)] leading-[1.08]">
            <Link href={card.href} className="transition-opacity duration-300 hover:opacity-75">
              {card.title}
            </Link>
          </h3>
          <p className={cn("mt-1.5 text-[15px]", featured ? "text-white/85" : "text-ink-soft")}>
            {card.audience}
          </p>
        </div>

        <ul className={cn("mt-4 border-t max-sm:col-span-2", featured ? "border-white/25" : "border-ink/10")}>
          {card.programmes.map((programme) => (
            <li
              key={programme.slug}
              className={cn("border-b last:border-b-0", featured ? "border-white/25" : "border-ink/10")}
            >
              <Link
                href={`/programmes/${programme.slug}`}
                onMouseEnter={() => show(programme.slug)}
                onFocus={() => show(programme.slug)}
                onBlur={() => setActive(null)}
                className="group flex min-h-[60px] items-center justify-between gap-4 py-2.5"
              >
                <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                  <span className="block text-[16px] leading-snug font-semibold">{programme.name}</span>
                  <span className={cn("block text-[14px]", featured ? "text-white/85" : "text-ink-soft")}>
                    {programme.ages}
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110",
                    featured
                      ? "bg-white/15 group-hover:bg-white group-hover:text-brand"
                      : "bg-blush text-brand group-hover:bg-brand group-hover:text-white",
                  )}
                >
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
