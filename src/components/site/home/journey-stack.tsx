"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { CalendarCheck, Compass, MessageCircleHeart, Sparkles, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { EnquireCta } from "@/components/site/enquire-cta";
import { lorem } from "@/lib/design";

type Step = {
  title: string;
  icon: LucideIcon;
  bg: string;
  fg: string;
  fgSoft: string;
};

const steps: Step[] = [
  { title: "Tell us about your child", icon: MessageCircleHeart, bg: "#ffe1e6", fg: "#7e0d24", fgSoft: "rgb(126 13 36 / 0.78)" },
  { title: "Find the right pathway", icon: Compass, bg: "#f6c3cc", fg: "#5e0a1b", fgSoft: "rgb(94 10 27 / 0.8)" },
  { title: "Confirm the details", icon: CalendarCheck, bg: "#e8768a", fg: "#4a0815", fgSoft: "rgb(74 8 21 / 0.82)" },
  { title: "Start learning", icon: Sparkles, bg: "#b51232", fg: "#ffffff", fgSoft: "rgb(255 255 255 / 0.85)" },
];

function StepCard({
  step,
  index,
  total,
  progress,
}: {
  step: Step;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = usePrefersReducedMotion();
  // As later cards slide over this one, it settles back a little.
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.05]);
  const rotate = useTransform(progress, [start, start + 0.25], [index % 2 ? 2.5 : -2.5, 0]);
  const Icon = step.icon;

  return (
    <div
      className="sticky"
      style={{ top: `calc(var(--header-h) + 24px + ${index * 22}px)` }}
    >
      <motion.article
        className="relative flex min-h-[330px] origin-top flex-col overflow-hidden rounded-[36px] p-7 shadow-[0_30px_60px_-40px_rgb(126_13_36/0.6)] sm:min-h-[380px] sm:p-10"
        style={{
          background: step.bg,
          color: step.fg,
          scale: reduce ? 1 : scale,
          rotate: reduce ? 0 : rotate,
        }}
      >
        <div className="flex items-start justify-between gap-6">
          <span
            className="font-heading text-[clamp(64px,8vw,112px)] leading-[0.8] font-bold tracking-[-0.05em]"
            aria-hidden
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="grid size-16 place-items-center rounded-full bg-white/90 text-brand shadow-[0_10px_24px_-14px_rgb(126_13_36/0.6)] sm:size-20">
            <Icon className="size-7 sm:size-8" aria-hidden />
          </span>
        </div>
        <div className="mt-auto pt-10">
          <h3 className="text-[clamp(26px,2.8vw,40px)]">
            <span className="sr-only">Step {index + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-3 max-w-[44ch] text-[16px] leading-relaxed" style={{ color: step.fgSoft }}>
            {lorem.medium}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * "How it works" — pinned storytelling. The intro stays pinned on the left
 * while step cards stack over each other (CSS sticky) and the earlier cards
 * ease back (scroll-linked scale, transform-only).
 */
export function JourneyStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section
      id="getting-started"
      aria-labelledby="journey-heading"
      className="section-pad relative bg-blush"
    >
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+48px)] lg:self-start">
          <p className="kicker">Getting started</p>
          <h2 id="journey-heading" className="mt-5 max-w-[12ch] text-cocoa">
            Lorem ipsum dolor sit.
          </h2>
          <p className="lede mt-5">{lorem.medium}</p>
          <ol className="mt-8 hidden gap-2 lg:grid">
            {steps.map((step, index) => (
              <li key={step.title} className="flex items-center gap-3 text-[15px] font-medium text-cocoa-soft">
                <span
                  aria-hidden
                  className="grid size-7 place-items-center rounded-full bg-white font-heading text-[13px] font-semibold text-wine"
                >
                  {index + 1}
                </span>
                {step.title}
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <EnquireCta label="Start with a chat" size="lg" withArrow />
          </div>
        </div>

        <div ref={ref} className="relative grid gap-6 pb-[10vh]">
          {steps.map((step, index) => (
            <StepCard
              key={step.title}
              step={step}
              index={index}
              total={steps.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
