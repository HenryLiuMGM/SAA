import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Quick pen sketches, drawn stroke by stroke. Each path is one stroke. */
const DOODLES = {
  /** Speech bubble with a spoken squiggle inside. */
  speech: {
    viewBox: "0 0 120 110",
    paths: [
      "M58 8 C 28 6, 8 22, 9 46 C 10 66, 25 78, 45 81 C 44 90, 40 98, 32 104 C 46 102, 57 94, 63 82 C 92 82, 112 67, 111 44 C 110 20, 86 8, 54 9",
      "M34 46 C 39 36, 44 36, 48 46 C 52 56, 57 56, 61 46 C 65 36, 70 36, 74 46 C 78 55, 82 55, 86 47",
    ],
  },
  /** Three rays: applause, or a voice carrying. */
  burst: {
    viewBox: "0 0 90 90",
    paths: ["M16 62 C 13 48, 12 34, 14 14", "M36 66 C 44 50, 54 36, 68 22", "M48 80 C 60 74, 72 71, 86 70"],
  },
  /** One-line star. */
  star: {
    viewBox: "0 0 100 100",
    paths: ["M22 90 C 32 62, 41 36, 51 9 C 58 35, 67 62, 79 89 C 56 73, 31 56, 8 40 C 36 41, 65 40, 93 37 C 68 54, 44 72, 19 92"],
  },
  /** Looping arrow. */
  loop: {
    viewBox: "0 0 140 80",
    paths: [
      "M6 58 C 34 74, 74 70, 82 44 C 88 22, 62 14, 58 34 C 54 58, 92 62, 128 34",
      "M108 30 C 116 32, 123 32, 130 32 C 128 39, 127 46, 128 54",
    ],
  },
} as const;

/**
 * Decorative hand-drawn mark that draws itself when scrolled into view.
 * Position and size come from `className` (parent must be `relative`).
 */
export function Doodle({
  variant,
  delay = 500,
  className,
}: {
  variant: keyof typeof DOODLES;
  delay?: number;
  className?: string;
}) {
  const { viewBox, paths } = DOODLES[variant];

  return (
    <svg
      viewBox={viewBox}
      aria-hidden
      focusable="false"
      suppressHydrationWarning
      data-reveal="draw"
      className={cn("doodle", className)}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {paths.map((d, index) => (
        <path key={d} d={d} pathLength={1} style={{ "--i": index * 4 } as CSSProperties} />
      ))}
    </svg>
  );
}
