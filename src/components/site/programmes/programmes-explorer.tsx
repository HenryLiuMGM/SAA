"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCallback, useSyncExternalStore, type CSSProperties } from "react";
import { TiltCard } from "@/components/motion/tilt-card";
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
const categoryIds = programmeCategories.map((c) => c.id) as ProgrammeCategoryId[];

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
  return value && (categoryIds as string[]).includes(value) ? (value as ProgrammeCategoryId) : "all";
}

const LAYOUT_SPRING = { type: "spring", stiffness: 260, damping: 30, mass: 0.8 } as const;

function CategoryTile({ id }: { id: ProgrammeCategoryId }) {
  const category = programmeCategories.find((c) => c.id === id)!;
  const theme = pathwayThemes[id];
  const count = getProgrammesByCategory(id).length;

  return (
    <div
      className="relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[32px] p-6 sm:rounded-[36px] sm:p-8"
      style={{ background: theme.bg, color: theme.fg }}
    >
      <div
        aria-hidden
        className="blob -right-16 -bottom-24 size-72 opacity-60"
        style={{ "--blob-color": "rgb(255 255 255 / 0.7)" } as CSSProperties}
      />
      <div className="absolute top-6 right-6 aspect-square w-[38%] max-w-[220px] rotate-[4deg] overflow-hidden rounded-full border-[5px] border-white/80 sm:top-8 sm:right-8">
        <Image src={theme.image.src} alt="" fill sizes="220px" className="object-cover" />
      </div>
      <div className="relative flex flex-wrap items-center gap-2 pr-[42%]">
        <span className="sticker" style={{ background: theme.chip, color: theme.chipFg }}>
          {theme.ages}
        </span>
        <span className="text-[14px] font-semibold" style={{ color: theme.fgSoft }}>
          {count} programmes
        </span>
      </div>
      <div className="relative mt-auto pt-10">
        <h2 className="text-[clamp(30px,3vw,44px)] leading-[1.02]">{category.title}</h2>
        <p className="mt-3 max-w-[40ch] text-[16px] leading-relaxed" style={{ color: theme.fgSoft }}>
          {lorem.medium}
        </p>
      </div>
    </div>
  );
}

function ProgrammeTile({ programme }: { programme: ProgrammeRecord }) {
  const theme = pathwayThemes[programme.categoryId];
  const visual = programmeVisual(programme);

  return (
    <TiltCard className="h-full" cursorLabel="View" tilt={5}>
      <Link
        href={`/programmes/${programme.slug}`}
        className="group/card flex h-full flex-col overflow-hidden rounded-[32px] bg-white p-3 shadow-[0_24px_48px_-36px_rgb(126_13_36/0.55)] ring-1 ring-line"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]" style={{ background: theme.bg }}>
          <Image
            src={visual.image}
            alt=""
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.06]"
          />
          <span
            className="sticker absolute top-3 left-3 text-[13px]"
            style={{ background: theme.bg, color: theme.fg, "--tilt": "-3deg" } as CSSProperties}
          >
            {visual.ages}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <h3 className="text-[22px] leading-[1.1] text-cocoa">{visual.name}</h3>
          {visual.subtitle ? (
            <p className="mt-1 text-[14px] font-medium text-wine">{visual.subtitle}</p>
          ) : null}
          <p className="mt-3 text-[15px] leading-relaxed text-cocoa-soft">{lorem.card}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 font-heading text-[15px] font-semibold text-brand">
            View programme
            <span
              aria-hidden
              className="grid size-7 place-items-center rounded-full bg-petal transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/card:translate-x-1"
            >
              <ArrowRight className="size-4" />
            </span>
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}

export function ProgrammesExplorer() {
  const filter = useSyncExternalStore(subscribe, readFilter, () => "all" as Filter);

  const setFilter = useCallback((next: Filter) => {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("pathway");
    else url.searchParams.set("pathway", next);
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(FILTER_EVENT));
    logInfo("programmes.filter", { pathway: next });
  }, []);

  const visibleCategories = filter === "all" ? categoryIds : [filter];
  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All programmes", count: programmes.length },
    ...programmeCategories.map((c) => ({
      id: c.id as Filter,
      label: c.title,
      count: getProgrammesByCategory(c.id).length,
    })),
  ];

  return (
    <LayoutGroup>
      <div className="sticky top-[calc(var(--header-h)-4px)] z-30 -mx-5 px-5 py-3 sm:mx-0 sm:px-0">
        <div
          role="toolbar"
          aria-label="Filter programmes by pathway"
          className="flex gap-1.5 overflow-x-auto rounded-full bg-white/85 p-1.5 shadow-[0_18px_40px_-28px_rgb(126_13_36/0.55)] ring-1 ring-line backdrop-blur-xl [scrollbar-width:none] sm:inline-flex sm:max-w-full [&::-webkit-scrollbar]:hidden"
          data-lenis-prevent-horizontal
        >
          {chips.map((chip) => {
            const active = filter === chip.id;
            const dot = chip.id === "all" ? "var(--brand)" : pathwayThemes[chip.id].bg;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(chip.id)}
                className={cn(
                  "relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-[15px] font-medium whitespace-nowrap transition-colors duration-200",
                  active ? "text-white" : "text-cocoa hover:bg-petal",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="programme-filter-pill"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                {chip.id !== "all" ? (
                  <span
                    aria-hidden
                    className="relative size-3 rounded-full ring-2 ring-white/80"
                    style={{ background: dot }}
                  />
                ) : null}
                <span className="relative">{chip.label}</span>
                <span
                  className={cn(
                    "relative rounded-full px-2 py-0.5 text-[12px] font-semibold",
                    active ? "bg-white/20" : "bg-petal text-wine",
                  )}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {filter === "all"
          ? `Showing all ${programmes.length} programmes`
          : `Showing ${getProgrammesByCategory(filter).length} ${programmeCategories.find((c) => c.id === filter)?.title} programmes`}
      </p>

      <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleCategories.flatMap((id) => [
            <motion.li
              key={`cat-${id}`}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={LAYOUT_SPRING}
              className="sm:col-span-2"
            >
              <CategoryTile id={id} />
            </motion.li>,
            ...getProgrammesByCategory(id).map((programme, index) => (
              <motion.li
                key={programme.slug}
                layout
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0, transition: { ...LAYOUT_SPRING, delay: index * 0.04 } }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.18 } }}
                transition={LAYOUT_SPRING}
              >
                <ProgrammeTile programme={programme} />
              </motion.li>
            )),
          ])}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
