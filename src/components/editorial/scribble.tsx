import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

const PATHS = {
  underline: {
    viewBox: "0 0 200 24",
    d: "M4 15 C 46 7, 112 4, 196 10 C 148 11, 92 14, 40 20",
    width: 3.2,
  },
  circle: {
    viewBox: "0 0 200 100",
    d: "M150 14 C 98 0, 22 12, 10 48 C 1 80, 66 97, 118 93 C 172 89, 197 66, 190 40 C 183 16, 132 4, 64 16",
    width: 2.6,
  },
  swash: {
    viewBox: "0 0 200 24",
    d: "M4 16 C 30 8, 52 8, 70 14 C 90 20, 110 20, 130 12 C 150 5, 172 6, 196 12",
    width: 3.2,
  },
} as const;

type ScribbleProps = {
  children: ReactNode;
  variant?: keyof typeof PATHS;
  /** Draw on page load (hero) instead of when the parent reveals. */
  auto?: boolean;
  /** Delay in ms (only for `auto`). */
  delay?: number;
  className?: string;
};

/**
 * A hand-drawn red mark that draws itself around/under a word
 * (stroke-dashoffset on a normalised pathLength). Decorative only.
 */
export function Scribble({
  children,
  variant = "underline",
  auto = false,
  delay,
  className,
}: ScribbleProps) {
  const shape = PATHS[variant];
  const isCircle = variant === "circle";

  return (
    <span
      className={cn(
        "scribble",
        isCircle ? "scribble--circle" : "scribble--underline",
        auto && "scribble--auto",
        className,
      )}
      style={delay != null ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
      <svg
        viewBox={shape.viewBox}
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
      >
        <path d={shape.d} pathLength={1} strokeWidth={shape.width} />
      </svg>
    </span>
  );
}
