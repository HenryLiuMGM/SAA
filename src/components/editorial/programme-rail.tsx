"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/editorial/icons";
import type { PathwayCard } from "@/lib/editorial-content";
import { loremSentence } from "@/lib/lorem";
import { cn } from "@/lib/utils";

/** Horizontal, snap-scrolling rail of programme pathways with progress + arrows. */
export function ProgrammeRail({ cards }: { cards: PathwayCard[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollXProgress } = useScroll({ container: railRef });
  const [edges, setEdges] = useState({ start: true, end: false });

  useMotionValueEvent(scrollXProgress, "change", (value) => {
    const start = value <= 0.01;
    const end = value >= 0.99;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  });

  function step(direction: 1 | -1) {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>("[data-card]");
    const distance = card ? card.offsetWidth + 24 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: direction * distance, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div>
      <div
        ref={railRef}
        className="rail pb-2"
        suppressHydrationWarning
        data-reveal="stagger"
        aria-label="Programme pathways"
        role="list"
      >
        {cards.map((card, index) => (
          <div role="listitem" key={card.id} data-card className="w-[78vw] max-w-[400px] sm:w-[42vw] lg:w-[27%]">
            <Link href={card.href} className="group block focus-visible:outline-offset-8">
              <div className={cn("relative aspect-[6/7] overflow-hidden bg-stone", card.shape)}>
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(min-width: 1024px) 27vw, (min-width: 640px) 42vw, 78vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden
                  className="absolute right-5 bottom-5 flex size-14 items-center justify-center rounded-full bg-white text-ink transition-[transform,background-color,color] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-45 group-hover:bg-brand group-hover:text-white"
                >
                  <ArrowRight className="size-5" />
                </span>
              </div>
              <div className="pt-6 pr-6">
                <p className="mb-2 text-[13px] font-semibold text-brand">{card.audience}</p>
                <h3 className="font-display text-[clamp(1.6rem,2.2vw,2rem)] leading-[1.1] text-ink transition-colors duration-500 group-hover:text-brand">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                  {loremSentence(11, index * 4 + 2)}
                </p>
                <p className="mt-4 text-[14px] font-semibold text-ink">
                  {card.count} {card.count === 1 ? "programme" : "programmes"}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="ed-container mt-10 flex items-center gap-6">
        <div className="flex gap-2">
          <RailButton label="Previous pathways" disabled={edges.start} onClick={() => step(-1)}>
            <ArrowLeft className="size-5" />
          </RailButton>
          <RailButton label="Next pathways" disabled={edges.end} onClick={() => step(1)}>
            <ArrowRight className="size-5" />
          </RailButton>
        </div>
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-ink/10" aria-hidden>
          <motion.div
            className="absolute inset-0 origin-left rounded-full bg-brand"
            style={{ scaleX: scrollXProgress }}
          />
        </div>
      </div>
    </div>
  );
}

function RailButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-[background-color,color,border-color,transform,opacity] duration-500 hover:border-ink hover:bg-ink hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  );
}
