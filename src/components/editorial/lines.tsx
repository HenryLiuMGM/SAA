import { Fragment, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type LinesProps = {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "blockquote";
  className?: string;
  id?: string;
  /**
   * `hero`: CSS keyframe reveal that runs before hydration (above the fold).
   * `scroll` (default): revealed when scrolled into view.
   */
  mode?: "hero" | "scroll" | "static";
  /** Extra delay before the first line, in ms. */
  delay?: number;
};

/** Headline split into masked lines that rise into place one after another. */
export function Lines({
  lines,
  as: Tag = "h2",
  className,
  id,
  mode = "scroll",
  delay = 0,
}: LinesProps) {
  return (
    <Tag
      id={id}
      className={cn(mode === "hero" && "hero-rise", className)}
      suppressHydrationWarning
      data-reveal={mode === "scroll" ? "lines" : undefined}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {lines.map((line, index) => (
        <Fragment key={index}>
          {/* Invisible between block lines, but keeps words apart for search engines and screen readers. */}
          {index > 0 ? " " : null}
          <span className="line-mask">
            <span className="line-inner" style={{ "--i": index } as CSSProperties}>
              {line}
            </span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
