import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Round arrow badge that sits at the end of pill buttons and spins a little
 * on hover — the button's one playful detail.
 */
export function ArrowChip({
  tone = "light",
  className,
}: {
  tone?: "light" | "brand";
  className?: string;
}) {
  return (
    <span
      data-icon="inline-end"
      aria-hidden
      className={cn(
        "grid size-8 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/button:rotate-45 motion-reduce:transition-none",
        tone === "light" ? "bg-white/20 text-current" : "bg-brand text-white",
        className,
      )}
    >
      <ArrowUpRight className="size-4" strokeWidth={2.5} />
    </span>
  );
}
