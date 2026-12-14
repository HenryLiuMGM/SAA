"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useEffect, useState } from "react";
import { DualLogo } from "@/components/site/dual-logo";
import { EnquireCta } from "@/components/site/enquire-cta";
import { MobileNav } from "@/components/site/mobile-nav";
import { SiteNav } from "@/components/site/site-nav";
import { cn } from "@/lib/utils";

/**
 * Floating pill header. Tucks away while reading down the page and springs
 * back the moment the visitor scrolls up.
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

  // Lets other sticky bars (programme filter) slide into the freed space.
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-header-tucked", tucked);
    return () => root.removeAttribute("data-header-tucked");
  }, [tucked]);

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
          "shell pointer-events-auto flex h-[60px] items-center justify-between gap-3 rounded-full border pr-2 pl-4 transition-[background-color,box-shadow,border-color] duration-500 sm:h-[64px] sm:pl-5 lg:h-[68px]",
          raised
            ? "border-white/80 bg-white/90 shadow-[0_18px_40px_-24px_rgb(126_13_36/0.45)] backdrop-blur-xl"
            : "border-white/60 bg-white/65 backdrop-blur-md",
        )}
      >
        <DualLogo priority size="header" />
        <SiteNav />
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <EnquireCta label="Enquire" size="sm" withArrow />
          </div>
          <MobileNav />
        </div>
      </div>
    </motion.header>
  );
}
