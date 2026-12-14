"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { logError } from "@/lib/logger";

let lenisInstance: Lenis | null = null;

/** The page's Lenis instance, or null when smooth scroll is off (reduced motion / SSR). */
export function getLenis(): Lenis | null {
  return lenisInstance;
}

/** Pause or resume page scrolling (menu overlay, dialogs). */
export function setScrollLocked(locked: boolean) {
  try {
    if (locked) {
      lenisInstance?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      lenisInstance?.start();
    }
  } catch (error) {
    logError("MotionRuntime.setScrollLocked", error);
  }
}

/**
 * One place for site-wide motion plumbing:
 *  - Lenis smooth scroll (skipped for prefers-reduced-motion)
 *  - a single IntersectionObserver that flags `[data-reveal]` elements with
 *    `data-inview` so the CSS reveal transitions in globals.css can play.
 * Renders nothing.
 */
export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    try {
      const headerOffset =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue("--header-h"),
        ) || 80;

      const instance = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        wheelMultiplier: 0.95,
        anchors: { offset: -(headerOffset + 12) },
        stopInertiaOnNavigate: true,
        allowNestedScroll: true,
      });
      lenisInstance = instance;

      return () => {
        instance.destroy();
        lenisInstance = null;
      };
    } catch (error) {
      logError("MotionRuntime.lenis", error);
    }
  }, []);

  useEffect(() => {
    lenisInstance?.resize();
  }, [pathname]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inview", "");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    let frame = 0;
    const scan = () => {
      frame = 0;
      document
        .querySelectorAll("[data-reveal]:not([data-inview])")
        .forEach((node) => observer.observe(node));
    };

    scan();

    const mutations = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(scan);
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
