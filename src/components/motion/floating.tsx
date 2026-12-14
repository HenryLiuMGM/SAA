"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type FloatingProps = {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Pixels moved per 1000px scrolled; negative floats upward. */
  speed?: number;
  /** Degrees rotated per 1000px scrolled. */
  spin?: number;
  /** Idle drift loop length in seconds (0 disables the drift). */
  drift?: number;
  driftDelay?: number;
  /** Hide from assistive tech (default). Set false when it holds a link. */
  decorative?: boolean;
};

/**
 * Decorative element that drifts gently on its own and reacts to page scroll.
 * Transform-only: the scroll offset lives on the outer node, the CSS drift
 * loop on the inner one, so the two never fight over `transform`.
 */
export function Floating({
  children,
  className,
  style,
  speed = -120,
  spin = 0,
  drift = 14,
  driftDelay = 0,
  decorative = true,
}: FloatingProps) {
  const reduce = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const smooth = useSpring(scrollY, { stiffness: 120, damping: 30, mass: 0.6 });
  const y = useTransform(smooth, (v) => (reduce ? 0 : (v / 1000) * speed));
  const rotate = useTransform(smooth, (v) => (reduce ? 0 : (v / 1000) * spin));

  return (
    <motion.div
      aria-hidden={decorative || undefined}
      className={cn("pointer-events-none absolute", className)}
      style={{ ...style, y, rotate }}
    >
      <div
        className={cn("h-full w-full", drift && "drift")}
        style={
          {
            "--drift-duration": `${drift}s`,
            "--drift-delay": `${driftDelay}s`,
          } as CSSProperties
        }
      >
        {children}
      </div>
    </motion.div>
  );
}

/** Soft colour blob built from a radial gradient (no blur filter). */
export function Blob({
  className,
  color = "var(--rose)",
  speed = -80,
  drift = 18,
  driftDelay = 0,
}: {
  className?: string;
  color?: string;
  speed?: number;
  drift?: number;
  driftDelay?: number;
}) {
  return (
    <Floating className={className} speed={speed} drift={drift} driftDelay={driftDelay}>
      <div
        className="blob relative size-full"
        style={{ "--blob-color": color } as CSSProperties}
      />
    </Floating>
  );
}
