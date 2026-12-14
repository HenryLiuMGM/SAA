"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { EnquireCta } from "@/components/site/enquire-cta";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { lorem } from "@/lib/design";

const steps = [
  "Tell us about your child",
  "Find the right pathway",
  "Confirm the details",
  "Start learning",
];

/** Four steps on one line. The line fills in as the visitor scrolls through. */
export function GettingStarted() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.5 });

  return (
    <section id="getting-started" aria-labelledby="getting-started-heading" className="mesh-soft section-pad rounded-[40px] sm:rounded-[56px]">
      <div className="shell">
        <h2 id="getting-started-heading" className="text-cocoa">
          Getting started
        </h2>
        <p className="lede mt-4">{lorem.short}</p>

        <ol
          ref={ref}
          className="relative mt-14 grid gap-12 max-lg:pl-9 lg:mt-20 lg:grid-cols-4 lg:gap-10 lg:pt-12"
        >
          {/* Track: vertical on phones, horizontal on desktop */}
          <li
            aria-hidden
            role="presentation"
            className="absolute inset-y-0 left-0 w-1.5 overflow-hidden rounded-full bg-white lg:inset-x-0 lg:top-0 lg:bottom-auto lg:h-1.5 lg:w-full"
          >
            <motion.span
              className="absolute inset-0 origin-top rounded-full bg-brand lg:hidden"
              style={{ scaleY: reduce ? 1 : progress }}
            />
            <motion.span
              className="absolute inset-0 origin-left rounded-full bg-brand max-lg:hidden"
              style={{ scaleX: reduce ? 1 : progress }}
            />
          </li>
          {steps.map((step, index) => (
            <li key={step}>
              <span
                aria-hidden
                className="block font-heading text-[clamp(64px,7vw,104px)] leading-[0.8] font-bold tracking-[-0.05em] text-brand"
              >
                {index + 1}
              </span>
              <h3 className="mt-6 text-cocoa">{step}</h3>
              <p className="mt-2 max-w-[32ch] text-[16px] text-cocoa-soft">{lorem.short}</p>
            </li>
          ))}
        </ol>

        <EnquireCta label="Enquire" size="lg" className="mt-14" />
      </div>
    </section>
  );
}
