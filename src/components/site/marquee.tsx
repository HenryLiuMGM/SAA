import { Fragment, type CSSProperties } from "react";
import { Sparkle } from "@/components/site/seal";
import { cn } from "@/lib/utils";

/**
 * Endless text band. Two identical tracks slide left in a CSS loop
 * (transform-only); the second copy is hidden from assistive tech.
 */
export function Marquee({
  items,
  className,
  duration = 38,
}: {
  items: readonly string[];
  className?: string;
  duration?: number;
}) {
  const track = (hidden: boolean) => (
    <div className="marquee__track" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <Fragment key={`${item}-${index}`}>
          <span className="font-heading text-[clamp(28px,4.2vw,58px)] leading-none font-semibold tracking-[-0.03em] whitespace-nowrap [font-variation-settings:'wdth'_88]">
            {item}
          </span>
          <Sparkle className="size-[clamp(18px,2.2vw,30px)] opacity-80" />
        </Fragment>
      ))}
    </div>
  );

  return (
    <div
      className={cn("marquee py-6 sm:py-8", className)}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      {track(false)}
      {track(true)}
    </div>
  );
}
