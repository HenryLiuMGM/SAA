"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useState } from "react";
import { DualLogo } from "@/components/site/dual-logo";
import { EnquireCta } from "@/components/site/enquire-cta";
import { MobileNav } from "@/components/site/mobile-nav";
import { SiteNav } from "@/components/site/site-nav";
import { cn } from "@/lib/utils";

/**
 * Sits flat on the page at the top, lifts into a white bar once scrolled.
 * Tucks away while reading down and springs back on the first scroll up.
 */
export function SiteHeader() {
  const { scrollY } = useScroll();
  const reduce = usePrefersReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const delta = latest - previous;
    setRaised(latest > 12);
    if (Math.abs(delta) < 6) return;
    setHidden(latest > 320 && delta > 0);
  });

  const tucked = hidden && !reduce;

  return (
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] flex h-[var(--header-h)] items-center"
      initial={false}
      animate={{ y: tucked ? "-170%" : "0%" }}
      transition={{ type: "spring", stiffness: 380, damping: 36 }}
      onFocusCapture={() => setHidden(false)}
    >
      <div
        className={cn(
          "shell pointer-events-auto flex h-[60px] items-center gap-3 rounded-full transition-[background-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:h-[64px] lg:h-[68px]",
          raised
            ? "bg-white/95 pr-2 pl-5 shadow-[0_18px_40px_-24px_rgb(126_13_36/0.45)] backdrop-blur-xl lg:pr-3 lg:pl-6"
            : "bg-transparent",
        )}
      >
        <DualLogo priority size="header" />
        <SiteNav className="ml-auto" />
        <div className="flex items-center gap-2 max-lg:ml-auto lg:ml-3">
          <div className="hidden sm:block">
            <EnquireCta label="Enquire" size="sm" />
          </div>
          <MobileNav />
        </div>
      </div>
    </motion.header>
  );
}
