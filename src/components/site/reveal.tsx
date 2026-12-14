"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { logError } from "@/lib/logger";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms */
  delay?: number;
  as?: "div" | "li" | "section" | "header" | "article";
};

/**
 * Lightweight scroll reveal — selective motion for homepage polish.
 * Disabled automatically when the user prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    try {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // globals.css already shows .reveal-base for reduced motion.
      if (reduceMotion) return;

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry?.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
      );

      observer.observe(node);
      return () => observer.disconnect();
    } catch (error) {
      logError("Reveal.observe", error);
      node.classList.add("reveal-visible");
    }
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn(
        "reveal-base",
        visible && "reveal-visible",
        className,
      )}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
