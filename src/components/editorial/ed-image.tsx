"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

type EdImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** Curtain (clip-path) reveal when scrolled into view. */
  curtain?: boolean;
  /** Parallax travel as a % of the frame height (0 disables). */
  parallax?: number;
  delay?: number;
  priority?: boolean;
};

/**
 * Editorial image frame: shape comes from `className` (pebble-*, rounded-*),
 * the photo slides gently inside it on scroll and the frame opens with a
 * clip-path curtain the first time it enters the viewport.
 */
export function EdImage({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  curtain = true,
  parallax = 8,
  delay = 0,
  priority = false,
}: EdImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const travel = reduce ? 0 : parallax;
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`]);

  return (
    <div
      ref={frameRef}
      className={cn(
        className?.includes("absolute") ? undefined : "relative",
        "overflow-hidden bg-stone",
        className,
      )}
      data-reveal={curtain ? "curtain" : undefined}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      <motion.div
        className="absolute inset-x-0"
        style={{
          y,
          top: `-${travel}%`,
          bottom: `-${travel}%`,
        }}
      >
        <div className="curtain-media absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={priority}
            loading={priority ? "eager" : undefined}
            className={cn("object-cover", imageClassName)}
          />
        </div>
      </motion.div>
    </div>
  );
}
