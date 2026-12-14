import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Round rotating "seal" sticker with text on a circular path. The ring spins
 * slowly (CSS, transform-only); the arrow in the middle stays upright.
 */
export function Seal({
  href,
  text,
  label,
  className,
}: {
  href: string;
  /** Text repeated around the ring */
  text: string;
  /** Accessible name for the link */
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "group relative grid size-[120px] place-items-center rounded-full bg-brand text-white shadow-[0_20px_40px_-18px_rgb(126_13_36/0.7)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-110 sm:size-[136px]",
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full" aria-hidden>
        <defs>
          <path id="seal-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text
          className="fill-current font-heading"
          style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.12em" }}
        >
          <textPath href="#seal-ring">{text}</textPath>
        </text>
      </svg>
      <span className="grid size-12 place-items-center rounded-full bg-white text-brand transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight className="size-6" strokeWidth={2.5} aria-hidden />
      </span>
    </Link>
  );
}

/** Four-point sparkle used as a separator and accent. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-6 shrink-0", className)} aria-hidden>
      <path
        fill="currentColor"
        d="M12 0c.6 5.6 3.4 9.6 12 12-8.6 2.4-11.4 6.4-12 12-.6-5.6-3.4-9.6-12-12 8.6-2.4 11.4-6.4 12-12Z"
      />
    </svg>
  );
}
