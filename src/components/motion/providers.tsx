"use client";

import { MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Site-wide motion context.
 * - Lenis smooths wheel scrolling only; touch stays native (best on mobile).
 *   It honours prefers-reduced-motion on its own.
 * - MotionConfig drops transform animations for reduced-motion users.
 */
export function MotionProviders({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: 0.1,
          wheelMultiplier: 1,
          anchors: { offset: -96 },
          stopInertiaOnNavigate: true,
        }}
      />
      {children}
    </MotionConfig>
  );
}
