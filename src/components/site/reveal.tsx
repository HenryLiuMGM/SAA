"use client";

import type { ReactNode } from "react";
import { Reveal as MotionReveal } from "@/components/motion/reveal";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms */
  delay?: number;
  as?: "div" | "li" | "section" | "header" | "article";
};

/**
 * Legacy API (delay in ms) kept for older components; delegates to the
 * spring-based Motion reveal used across the redesign.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  return (
    <MotionReveal className={className} delay={delay / 1000} as={as}>
      {children}
    </MotionReveal>
  );
}
