"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { Suspense, useCallback, useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { TiltCard } from "@/components/motion/tilt-card";
import { Sparkle } from "@/components/site/seal";
import { lorem, pathwayThemes, programmeVisual } from "@/lib/design";
import { buildContactHref } from "@/lib/enquiry";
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

/** Router navigations (e.g. the header link while a filter is on) don't fire
    popstate, so nudge the store whenever Next reports new search params. */
function FilterUrlSync() {
  const searchParams = useSearchParams();
  useEffect(() => {
    window.dispatchEvent(new Event(FILTER_EVENT));
  }, [searchParams]);
  return null;
}

const LAYOUT_SPRING = { type: "spring", stiffness: 260, damping: 30, mass: 0.8 } as const;

/** Colour-block divider for a pathway: big count, no photo, so the programme
    cards around it carry the imagery. */
function CategoryTile({ id }: { id: ProgrammeCategoryId }) {
  const category = programmeCategories.find((c) => c.id === id)!;
  const theme = pathwayThemes[id];
  const count = getProgrammesByCategory(id).length;

  return (
    <div
      className="relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-[32px] p-6 sm:min-h-[300px] sm:rounded-[36px] sm:p-8"
      style={{ background: theme.bg, color: theme.fg }}
    >
      <Sparkle className="spin-slow absolute -right-12 -bottom-14 size-44 opacity-15 sm:size-56" />
      <div className="relative flex items-start justify-between gap-4">
        <span className="sticker" style={{ background: theme.chip, color: theme.chipFg }}>
          {theme.ages}
        </span>
        <span className="flex items-baseline gap-2">
          <span className="font-heading text-[clamp(56px,6vw,88px)] leading-[0.75] font-bold tracking-[-0.05em]">
            {count}
          </span>
          <span className="text-[14px] font-semibold" style={{ color: theme.fgSoft }}>
            programmes
          </span>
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
        className="group/card flex h-full overflow-hidden rounded-[28px] bg-white p-2.5 shadow-[0_24px_48px_-36px_rgb(126_13_36/0.55)] ring-1 ring-line sm:flex-col sm:rounded-[32px] sm:p-3"
      >
        <div className="relative min-h-[132px] w-[38%] shrink-0 overflow-hidden rounded-[20px] sm:aspect-[4/3] sm:min-h-0 sm:w-full sm:rounded-[24px]" style={{ background: theme.bg }}>
          <Image
            src={visual.image}
            alt=""
            fill
            sizes="(max-width: 640px) 38vw, (max-width: 1024px) 45vw, 320px"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.06]"
          />
          <span className="absolute top-3 left-3 max-sm:hidden">
            <span
              className="sticker"
              style={{ background: theme.bg, color: theme.fg, "--tilt": "-3deg" } as CSSProperties}
            >
              {visual.ages}
            </span>
          </span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col py-2 pr-2 pl-4 sm:px-3 sm:pt-5 sm:pb-3">
          <p className="mb-1.5 text-[13px] font-semibold text-wine sm:hidden">{visual.ages}</p>
          <h3 className="text-[19px] sm:text-[22px] leading-[1.1] text-cocoa">{visual.name}</h3>
          {visual.subtitle ? (
            <p className="mt-1 text-[14px] font-medium text-wine max-sm:hidden">{visual.subtitle}</p>
          ) : null}
          <p className="mt-3 text-[15px] leading-relaxed text-cocoa-soft max-sm:hidden">{lorem.card}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-3 font-heading text-[15px] sm:pt-5 font-semibold text-brand">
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

/** Soft prompt that squares off a row the programmes leave short. */
function AskTile() {
  return (
    <Link
      href={buildContactHref()}
      className="group/ask relative flex h-full min-h-[200px] flex-col justify-between overflow-hidden rounded-[32px] border-2 border-dashed border-rose bg-blush p-6 transition-colors duration-300 hover:border-coral hover:bg-petal"
    >
      <Sparkle className="size-9 text-brand transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/ask:scale-125 group-hover/ask:rotate-45 motion-reduce:transition-none" />
      <span>
        <span className="block max-w-[14ch] font-heading text-[26px] leading-[1.05] font-semibold tracking-[-0.03em] text-wine">
          Not sure which fits best?
        </span>
        <span className="mt-4 inline-flex items-center gap-2 font-heading text-[15px] font-semibold text-brand">
          Ask our team
          <ArrowRight className="size-4 transition-transform duration-300 group-hover/ask:translate-x-1" aria-hidden />
        </span>
      </span>
    </Link>
  );
}

/* Where the grid (2 columns from sm, 4 from lg) would leave empty cells. */
const askAfter: Record<Filter, Partial<Record<ProgrammeCategoryId, string>>> = {
  all: {
    "confident-communicators": "hidden sm:block lg:hidden",
    "talent-milestones": "hidden lg:block",
  },
  "little-explorers": { "little-explorers": "hidden lg:col-span-2 lg:block" },
  "confident-communicators": { "confident-communicators": "hidden sm:block" },
  "academic-growth": {},
  "talent-milestones": { "talent-milestones": "hidden lg:col-span-2 lg:block" },
  "future-skills": {},
};

export function ProgrammesExplorer() {
  const filter = useSyncExternalStore(subscribe, readFilter, () => "all" as Filter);
  const topRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Keep the chosen chip in view on narrow screens, where the bar scrolls.
  useEffect(() => {
    const bar = barRef.current;
    const chip = bar?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!bar || !chip) return;
    bar.scrollTo({
      left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [filter]);

  const setFilter = useCallback((next: Filter) => {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("pathway");
    else url.searchParams.set("pathway", next);

    // Filtering from deep in the list: start the new set at its first card.
    const top = topRef.current;
    if (top && top.getBoundingClientRect().top < 0) {
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else top.scrollIntoView();
    }
    // `null` state: Next only syncs its own search params for calls it didn't make.
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(FILTER_EVENT));
    logInfo("programmes.filter", { pathway: next });
  }, [lenis]);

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
      <Suspense fallback={null}>
        <FilterUrlSync />
      </Suspense>
      <div ref={topRef} className="scroll-mt-[calc(var(--header-h)-4px)]" />
      <div className="filter-bar sticky z-30 py-3">
        <div className="overflow-hidden rounded-full bg-white/90 shadow-[0_18px_40px_-28px_rgb(126_13_36/0.55)] ring-1 ring-line backdrop-blur-xl sm:inline-block sm:max-w-full">
          <div
            ref={barRef}
            role="group"
            aria-label="Filter programmes by pathway"
            className="relative flex gap-1.5 overflow-x-auto p-1.5 [scrollbar-width:none] max-xl:[mask-image:linear-gradient(90deg,#000_calc(100%-32px),transparent)] max-xl:pr-9 [&::-webkit-scrollbar]:hidden"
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
      </div>

      <p className="sr-only" aria-live="polite">
        {filter === "all"
          ? `Showing all ${programmes.length} programmes`
          : `Showing ${getProgrammesByCategory(filter).length} ${programmeCategories.find((c) => c.id === filter)?.title} programmes`}
      </p>

      <motion.ul layout className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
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
            askAfter[filter][id] ? (
              <motion.li
                key={`ask-${id}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
                transition={LAYOUT_SPRING}
                className={askAfter[filter][id]}
              >
                <AskTile />
              </motion.li>
            ) : null,
          ])}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
