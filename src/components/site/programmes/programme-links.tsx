"use client";

import Link from "next/link";
import { programmeVisual } from "@/lib/design";
import type { ProgrammeRecord } from "@/lib/programmes";
import { cn } from "@/lib/utils";

/** Plain list of programmes: name and age, one hairline between rows. */
export function ProgrammeLinks({
  programmes,
  className,
  onPoint,
}: {
  programmes: ProgrammeRecord[];
  className?: string;
  /** Called with the programme being hovered or focused. */
  onPoint?: (programme: ProgrammeRecord) => void;
}) {
  return (
    <ul className={cn("grid sm:grid-cols-2 sm:gap-x-10", className)}>
      {programmes.map((programme) => {
        const { name, ages } = programmeVisual(programme);
        return (
          <li key={programme.slug} className="border-t border-line">
            <Link
              href={`/programmes/${programme.slug}`}
              onPointerEnter={() => onPoint?.(programme)}
              onFocus={() => onPoint?.(programme)}
              className="group flex h-full min-h-[72px] items-center justify-between gap-4 py-3.5"
            >
              <span className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 motion-reduce:transition-none">
                <span className="block text-[17px] leading-snug font-semibold text-cocoa transition-colors duration-200 group-hover:text-brand">
                  {name}
                </span>
                <span className="mt-0.5 block text-[15px] leading-snug text-cocoa-soft">{ages}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
