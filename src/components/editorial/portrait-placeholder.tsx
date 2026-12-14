import { cn } from "@/lib/utils";

/**
 * Pen-drawn stand-in for a portrait we don't have yet. Clearly a placeholder,
 * so nobody mistakes it (or a stock face) for a real member of the team.
 */
export function PortraitPlaceholder({
  className,
  tone = "blush",
}: {
  className?: string;
  tone?: "blush" | "brand" | "stone";
}) {
  return (
    <div
      role="img"
      aria-label="Portrait to come"
      className={cn(
        "relative overflow-hidden",
        tone === "brand" ? "bg-brand text-white" : "text-brand",
        tone === "blush" && "bg-[#fbe4e7]",
        tone === "stone" && "bg-stone",
        className,
      )}
    >
      <svg
        viewBox="0 0 200 220"
        aria-hidden
        focusable="false"
        suppressHydrationWarning
        data-reveal="draw"
        className="absolute inset-x-0 bottom-0 mx-auto h-[78%] w-auto"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path pathLength={1} d="M100 24 C 70 22, 56 46, 58 72 C 60 102, 78 122, 101 121 C 126 120, 143 98, 143 70 C 143 42, 128 24, 96 25" />
        <path pathLength={1} d="M14 222 C 16 176, 44 148, 80 142 C 90 156, 112 156, 121 141 C 158 148, 184 176, 187 222" />
        <path pathLength={1} d="M84 88 C 91 99, 109 100, 118 87" />
      </svg>
    </div>
  );
}
