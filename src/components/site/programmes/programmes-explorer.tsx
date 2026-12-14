"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useSyncExternalStore } from "react";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { lorem, pathwayThemes, programmeVisual } from "@/lib/design";
import { logInfo } from "@/lib/logger";
import {
  getProgrammesByCategory,
  programmeCategories,
  programmes,
  type ProgrammeCategoryId,
  type ProgrammeRecord,
} from "@/lib/programmes";
import { cn } from "@/lib/utils";

type Filter = "all" | ProgrammeCategoryId;

const FILTER_EVENT = "saa:pathway-filter";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: `All ${programmes.length}` },
  ...programmeCategories.map(({ id, title }) => ({ id, label: title })),
];

const optionLabel = ({ id, label }: (typeof filters)[number]) =>
  id === "all" ? `${label} programmes` : label;

/* The filter lives in the URL (?pathway=…) so it is shareable and survives
   reloads. Reading it through useSyncExternalStore keeps the server render
   (all programmes) and the client in agreement without a Suspense swap. */
function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(FILTER_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(FILTER_EVENT, callback);
  };
}

function readFilter(): Filter {
  const value = new URLSearchParams(window.location.search).get("pathway");
  return filters.find((filter) => filter.id === value)?.id ?? "all";
}

/** Router navigations (e.g. the header link while a filter is on) don't fire
    popstate, so nudge the store whenever Next reports new search params. */
function FilterUrlSync() {
  const searchParams = useSearchParams();
  useEffect(() => {
    window.dispatchEvent(new Event(FILTER_EVENT));
  }, [searchParams]);
  return null;
}

function ProgrammeItem({ programme }: { programme: ProgrammeRecord }) {
  const { name, ages, lesson, image } = programmeVisual(programme);
  return (
    <Link href={`/programmes/${programme.slug}`} className="group flex items-center gap-5">
      <span className="bubble bubble--sm bubble--br block aspect-[6/5] w-[116px] shrink-0 sm:w-[148px] md:w-[116px] xl:w-[148px]">
        <Image
          src={image}
          alt=""
          fill
          sizes="150px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] motion-reduce:transition-none"
        />
      </span>
      <span className="min-w-0">
        <span className="block font-heading text-[19px] leading-[1.2] font-semibold tracking-[-0.015em] text-cocoa transition-colors duration-200 group-hover:text-brand sm:text-[21px]">
          {name}
        </span>
        <span className="mt-1.5 block text-[16px] leading-snug text-cocoa-soft">{ages}</span>
        <span className="block text-[16px] leading-snug text-cocoa-soft">{lesson} a lesson</span>
      </span>
    </Link>
  );
}

export function ProgrammesExplorer() {
  const filter = useSyncExternalStore(subscribe, readFilter, () => "all" as Filter);

  const setFilter = useCallback((next: Filter) => {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("pathway");
    else url.searchParams.set("pathway", next);
    // `null` state: Next only syncs its own search params for calls it didn't make.
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(FILTER_EVENT));
    logInfo("programmes.filter", { pathway: next });
  }, []);

  const shown = programmeCategories.filter(({ id }) => filter === "all" || filter === id);

  return (
    <>
      <Suspense fallback={null}>
        <FilterUrlSync />
      </Suspense>

      {/* Text tabs where they fit on one line, our dropdown where they don't */}
      <div
        role="group"
        aria-label="Filter programmes by pathway"
        className="flex gap-7 border-b border-line max-lg:hidden xl:gap-10"
      >
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={cn(
              "relative h-14 cursor-pointer text-[16px] font-semibold whitespace-nowrap transition-colors duration-200 hover:text-brand xl:text-[17px]",
              filter === id ? "text-brand" : "text-cocoa-soft",
            )}
          >
            {label}
            {filter === id ? (
              <motion.span
                aria-hidden
                layoutId="programme-filter-line"
                className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-brand"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            ) : null}
          </button>
        ))}
      </div>
      <div className="grid max-w-[420px] gap-2 lg:hidden">
        <Label htmlFor="pathway-filter">Show</Label>
        <Select
          id="pathway-filter"
          options={filters.map(optionLabel)}
          value={optionLabel(filters.find(({ id }) => id === filter) ?? filters[0])}
          onValueChange={(label) => setFilter(filters.find((item) => optionLabel(item) === label)?.id ?? "all")}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {filter === "all"
          ? `Showing all ${programmes.length} programmes`
          : `Showing ${getProgrammesByCategory(filter).length} ${shown[0]?.title} programmes`}
      </p>

      <div className="relative">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((category) => (
            <motion.section
              key={category.id}
              layout="position"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 240, damping: 32 }}
              aria-labelledby={`pathway-${category.id}`}
              className="grid gap-8 border-line py-12 not-first:border-t sm:py-16 lg:grid-cols-[4fr_8fr] lg:gap-16"
            >
              <div className="lg:sticky lg:top-[calc(var(--header-h)+16px)] lg:self-start">
                <h2 id={`pathway-${category.id}`} className="text-[clamp(30px,3.4vw,48px)] text-cocoa">
                  {category.title}
                </h2>
                <p className="mt-2 text-[17px] font-semibold text-brand">{pathwayThemes[category.id].ages}</p>
                <p className="mt-3 max-w-[38ch] text-[16px] text-cocoa-soft">{lorem.short}</p>
              </div>
              <ul className="grid gap-x-10 gap-y-7 md:grid-cols-2 md:gap-y-10">
                {getProgrammesByCategory(category.id).map((programme) => (
                  <li key={programme.slug}>
                    <ProgrammeItem programme={programme} />
                  </li>
                ))}
              </ul>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
