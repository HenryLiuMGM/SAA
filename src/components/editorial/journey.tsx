"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export type JourneyStep = { title: string; body: string };

/**
 * Numbered enquiry journey (a real sequence). A red thread fills down the
 * steps as the visitor scrolls through them.
 */
export function Journey({
  steps,
  className,
  compact = false,
}: {
  steps: JourneyStep[];
  className?: string;
  compact?: boolean;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });

  return (
    <ol ref={listRef} className={cn("relative", className)}>
      <span
        aria-hidden
        className="absolute top-3 bottom-3 left-[23px] w-px bg-ink/12 sm:left-[27px]"
      />
      <motion.span
        aria-hidden
        className="absolute top-3 bottom-3 left-[22.5px] w-[2px] origin-top rounded-full bg-brand sm:left-[26.5px]"
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
      />
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            "relative grid grid-cols-[48px_1fr] gap-5 sm:grid-cols-[56px_1fr] sm:gap-8",
            compact ? "pb-8 last:pb-0" : "pb-12 last:pb-0 sm:pb-16",
          )}
          data-reveal="fade"
          style={{ "--d": `${index * 80}ms` } as React.CSSProperties}
        >
          <span className="relative z-[1] flex size-12 items-center justify-center rounded-full border border-line bg-white font-display text-[18px] text-brand sm:size-14 sm:text-[20px]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="pt-2 sm:pt-3">
            <h3
              className={cn(
                "font-display leading-[1.15] text-ink",
                compact ? "text-[1.35rem]" : "text-[clamp(1.5rem,2.4vw,2.125rem)]",
              )}
            >
              {step.title}
            </h3>
            <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft">
              {step.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
