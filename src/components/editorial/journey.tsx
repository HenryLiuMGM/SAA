"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export type JourneyStep = { title: string; body: string };

/**
 * Numbered enquiry journey (a real sequence). A red thread runs from step to
 * step as the visitor scrolls, and each number fills in when it arrives.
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
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });

  return (
    <ol ref={listRef} className={className}>
      {steps.map((step, index) => (
        <JourneyItem
          key={step.title}
          step={step}
          index={index}
          total={steps.length}
          progress={scrollYProgress}
          compact={compact}
        />
      ))}
    </ol>
  );
}

function JourneyItem({
  step,
  index,
  total,
  progress,
  compact,
}: {
  step: JourneyStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
  compact: boolean;
}) {
  const isLast = index === total - 1;
  const start = index / total;
  // The number pops in first, then its thread runs on to the next step.
  const badge = useTransform(progress, [start, start + 0.07], [0, 1]);
  const thread = useTransform(progress, [start + 0.05, (index + 1) / total], [0, 1]);
  const number = String(index + 1).padStart(2, "0");

  return (
    <li
      className={cn(
        "relative grid grid-cols-[48px_1fr] gap-5 sm:grid-cols-[56px_1fr] sm:gap-8",
        !isLast && (compact ? "pb-8" : "pb-12 sm:pb-16"),
      )}
    >
      {isLast ? null : (
        <span
          aria-hidden
          className="absolute top-12 bottom-0 left-[23px] w-[2px] bg-ink/10 sm:top-14 sm:left-[27px]"
        >
          <motion.span
            className="journey-fill absolute inset-0 origin-top bg-brand"
            style={{ scaleY: thread }}
          />
        </span>
      )}
      <span className="relative flex size-12 items-center justify-center rounded-full border border-line bg-white font-display text-[18px] text-brand sm:size-14 sm:text-[20px]">
        {number}
        <motion.span
          aria-hidden
          className="journey-fill absolute -inset-px flex items-center justify-center rounded-full bg-brand text-white"
          style={{ scale: badge }}
        >
          {number}
        </motion.span>
      </span>
      <div className="pt-2 sm:pt-3" suppressHydrationWarning data-reveal="fade">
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
  );
}
