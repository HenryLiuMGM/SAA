"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import Image from "next/image";
import { Camera } from "lucide-react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, type CSSProperties, type FocusEvent } from "react";
import { Sparkle } from "@/components/site/seal";
import { lorem } from "@/lib/design";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const moments = [
  { src: "/images/site/discover-out-story.webp", alt: "Students outside the centre during an open house", label: "Open house", w: "w-[78vw] sm:w-[440px] lg:w-[480px]", lg: 480, tilt: "-4deg" },
  { src: "/images/site/whatsapp-image-2026-10-21-at-1-06-53-pm-1.jpeg", alt: "Three young students listening in class", label: "In class", w: "w-[70vw] sm:w-[360px] lg:w-[400px]", lg: 400, tilt: "3deg" },
  { src: "/images/site/discover-our-story-2.webp", alt: "Students presenting at the front of a classroom", label: "Speech practice", w: "w-[78vw] sm:w-[480px] lg:w-[560px]", lg: 560, tilt: "-2deg" },
  { src: "/images/site/vibrant-journey-bottom-right.webp", alt: "Students holding up their speech cards", label: "Show and tell", w: "w-[70vw] sm:w-[360px] lg:w-[400px]", lg: 400, tilt: "4deg" },
  { src: "/images/site/discover-our-story-3.webp", alt: "Students and an educator smiling together on a bench", label: "Good company", w: "w-[78vw] sm:w-[480px] lg:w-[560px]", lg: 560, tilt: "-3deg" },
  { src: "/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg", alt: "Two students practising a dialogue", label: "Pair work", w: "w-[70vw] sm:w-[360px] lg:w-[400px]", lg: 400, tilt: "2deg" },
] as const;

/* Desktop track length (cards + Instagram card + gaps). Known up front so the
   pinned section gets its full height in CSS, before any JS runs; otherwise
   links to sections below it would land short. */
const INSTAGRAM_CARD = 380;
const TRACK_GAP = 28;
const trackLength =
  moments.reduce((sum, moment) => sum + moment.lg, 0) + INSTAGRAM_CARD + moments.length * TRACK_GAP;

/**
 * Pinned horizontal gallery on desktop: vertical scroll drives the track
 * sideways. On touch/small screens it becomes a native swipe carousel.
 */
export function MomentsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const lenis = useLenis();
  const distance = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(() => -progress.get() * distance.get());
  const badgeRotate = useTransform(progress, [0, 1], [-20, 200]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const desktop = window.matchMedia("(min-width: 1024px)");

    // The section is exactly one screen plus the distance to travel (see
    // .hscroll), so its own height says how far to move the track.
    function measure() {
      if (!section) return;
      distance.set(
        desktop.matches && !reduce ? Math.max(0, section.offsetHeight - window.innerHeight) : 0,
      );
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    desktop.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [distance, reduce]);

  // Keyboard users: bring the end of the track on screen when its link gets focus.
  function revealEnd(event: FocusEvent<HTMLAnchorElement>) {
    const section = sectionRef.current;
    if (!section || distance.get() === 0 || !event.currentTarget.matches(":focus-visible")) return;
    const end = section.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
    if (lenis) lenis.scrollTo(end);
    else window.scrollTo(0, end);
  }

  return (
    <section
      ref={sectionRef}
      id="our-world"
      aria-labelledby="moments-heading"
      className="hscroll relative bg-white"
      style={{ "--track-length": `${trackLength}px` } as CSSProperties}
    >
      <div className="hscroll__stage py-20 sm:py-24 lg:motion-safe:py-0">
        <div className="shell flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">Inside our world</p>
            <h2 id="moments-heading" className="mt-5 max-w-[14ch] text-cocoa">
              A peek inside our classrooms
            </h2>
          </div>
          <p className="lede sm:max-w-[34ch]">{lorem.short}</p>
        </div>

        <motion.div
          style={{ x }}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:px-10 lg:mt-14 lg:gap-7 lg:motion-safe:snap-none lg:motion-safe:overflow-visible lg:px-[max(40px,calc((100vw-1320px)/2))] [&::-webkit-scrollbar]:hidden"
          data-lenis-prevent-horizontal
        >
          {moments.map((moment, index) => (
            <figure
              key={moment.src}
              className={cn(
                "relative shrink-0 snap-center",
                moment.w,
                index % 2 ? "lg:mt-12" : "lg:mt-0",
              )}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-petal sm:rounded-[40px] lg:aspect-auto lg:h-[min(56svh,540px)]">
                <Image
                  src={moment.src}
                  alt={moment.alt}
                  fill
                  sizes="(max-width: 640px) 78vw, 560px"
                  className="object-cover"
                />
              </div>
              <figcaption
                className="sticker absolute bottom-5 left-5"
                style={{ "--tilt": moment.tilt } as CSSProperties}
              >
                {moment.label}
              </figcaption>
            </figure>
          ))}

          <a
            href={siteConfig.social.find((s) => s.label === "Instagram")?.href}
            target="_blank"
            rel="noopener noreferrer"
            onFocus={revealEnd}
            className="mesh-deep group relative flex w-[70vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[32px] p-8 sm:w-[360px] sm:rounded-[40px] lg:mt-8 lg:w-[380px]"
          >
            <motion.span
              aria-hidden
              className="absolute -top-6 -right-6 text-white/25"
              style={{ rotate: reduce ? 0 : badgeRotate }}
            >
              <Sparkle className="size-40" />
            </motion.span>
            <Camera className="relative size-10" aria-hidden />
            <span className="relative">
              <span className="block font-heading text-[34px] leading-[1.02] font-semibold tracking-[-0.03em]">
                More moments on Instagram
              </span>
              <span className="mt-4 inline-flex h-11 items-center rounded-full bg-white px-5 font-heading text-[15px] font-semibold text-brand transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105">
                Follow us
              </span>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
