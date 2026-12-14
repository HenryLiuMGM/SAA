"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: string };

/** Our own accordion: one answer open at a time, the first open to begin with. */
export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <ul className="border-t border-ink/12" suppressHydrationWarning data-reveal="stagger">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <li key={item.question} className="border-b border-ink/12">
            <h3>
              <button
                type="button"
                id={`${baseId}-q${index}`}
                aria-expanded={isOpen}
                aria-controls={`${baseId}-a${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-display text-[clamp(1.3rem,1.9vw,1.65rem)] leading-[1.2] text-ink transition-colors duration-300 hover:text-brand"
              >
                {item.question}
                <span
                  aria-hidden
                  className={cn(
                    "relative flex size-11 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
                    isOpen
                      ? "rotate-[135deg] border-brand bg-brand text-white"
                      : "border-ink/15 text-ink group-hover:scale-110 group-hover:border-brand group-hover:text-brand",
                  )}
                >
                  <span className="absolute h-[1.75px] w-4 rounded-full bg-current" />
                  <span className="absolute h-4 w-[1.75px] rounded-full bg-current" />
                </span>
              </button>
            </h3>
            <div
              id={`${baseId}-a${index}`}
              role="region"
              aria-labelledby={`${baseId}-q${index}`}
              className={cn(
                "grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[58ch] pr-14 pb-7 text-[16px] leading-relaxed text-ink-soft">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
