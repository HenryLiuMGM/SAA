"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const SPRING = { type: "spring", stiffness: 170, damping: 22, mass: 0.9 } as const;

/* Reveal once an element clears the bottom 12% of the screen. The huge top
   margin also counts anything already above the viewport, so content skipped by
   a fast scroll or an anchor jump is never left hidden. */
const PASSED_MARGIN = "100000px 0px -12% 0px";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  shown: { opacity: 1, y: 0, scale: 1, transition: SPRING },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article" | "header";
};

/**
 * One-shot entrance for below-the-fold content. Never use on hero/LCP
 * content. A <noscript> rule in the root layout keeps it visible without JS.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      data-reveal
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: PASSED_MARGIN }}
      variants={{
        hidden: itemVariants.hidden,
        shown: { ...itemVariants.shown, transition: { ...SPRING, delay } },
      }}
    >
      {children}
    </Tag>
  );
}

/** Parent that staggers its <StaggerItem> children as it enters the viewport. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol" | "dl";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: PASSED_MARGIN }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag data-reveal className={className} variants={itemVariants}>
      {children}
    </Tag>
  );
}
