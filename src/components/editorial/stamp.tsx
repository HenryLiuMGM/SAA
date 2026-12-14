import Link from "next/link";
import { ArrowUpRight } from "@/components/editorial/icons";
import { cn } from "@/lib/utils";

/** Round red stamp with slowly circling text: a playful shortcut to enquire. */
export function Stamp({
  href,
  text,
  label,
  className,
}: {
  href: string;
  text: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "group relative flex size-[96px] items-center justify-center rounded-full bg-brand text-white shadow-[0_24px_50px_-20px_rgba(181,18,50,0.7)] transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.07] sm:size-[136px]",
        className,
      )}
    >
      <svg viewBox="0 0 120 120" aria-hidden className="stamp-spin absolute inset-0 size-full">
        <defs>
          <path id="stamp-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text className="fill-white text-[10.5px] font-semibold tracking-[0.2em] uppercase">
          <textPath href="#stamp-circle" textLength="272" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <ArrowUpRight className="size-6 transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45 sm:size-7" />
    </Link>
  );
}
