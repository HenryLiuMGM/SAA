"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { PlayIcon } from "@/components/editorial/icons";
import { MediaViewer } from "@/components/editorial/media-viewer";
import { Button } from "@/components/ui/button";
import { logInfo } from "@/lib/logger";
import {
  LENS_INITIAL_VISIBLE,
  filterLensMedia,
  getFeaturedLensItem,
  getYoutubePoster,
  lensCategories,
  lensMediaItems,
  type LensCategoryId,
  type LensMediaItem,
} from "@/lib/through-our-lens";
import { cn } from "@/lib/utils";

const featured = getFeaturedLensItem();
const gridItems = lensMediaItems.filter((item) => item.id !== featured?.id);
const SILK = [0.16, 1, 0.3, 1] as const;

/** Featured video, then a filterable wall of photos and videos with a viewer. */
export function LensGallery() {
  const [category, setCategory] = useState<LensCategoryId>("all");
  const [expanded, setExpanded] = useState(false);
  const [viewer, setViewer] = useState<{ items: LensMediaItem[]; index: number } | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const filtered = filterLensMedia(category, gridItems);
  const visible = expanded ? filtered : filtered.slice(0, LENS_INITIAL_VISIBLE);

  function open(items: LensMediaItem[], item: LensMediaItem, opener: HTMLElement) {
    openerRef.current = opener;
    setViewer({ items, index: items.indexOf(item) });
    logInfo("lens-gallery.open-item", { id: item.id, type: item.type, category: item.category });
  }

  function close() {
    setViewer(null);
    // The page is inert until the viewer's cleanup has run.
    requestAnimationFrame(() => openerRef.current?.focus({ preventScroll: true }));
  }

  return (
    <>
      {featured?.youtubeId ? (
        <section className="ed-container pb-16 sm:pb-24" aria-label="Featured video">
          <div suppressHydrationWarning data-reveal="fade">
            <button
              type="button"
              onClick={(event) => open([featured], featured, event.currentTarget)}
              className="group grid w-full cursor-pointer overflow-hidden rounded-[clamp(28px,3.4vw,48px)] bg-brand text-left text-white focus-visible:outline-offset-4 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr]"
            >
              <span className="relative block min-h-[240px] overflow-hidden sm:min-h-[400px] lg:min-h-[480px]">
                <Image
                  src={getYoutubePoster(featured.youtubeId)}
                  alt={featured.imageAlt}
                  fill
                  sizes="(min-width: 640px) 70vw, 110vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden
                  className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 sm:size-24"
                >
                  <PlayIcon className="size-8 sm:size-9" />
                </span>
              </span>
              <span className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                <span className="text-[15px] text-white/85">{featured.dateLabel}</span>
                <span className="ed-display mt-3 text-[clamp(1.9rem,3.2vw,3rem)]">
                  {featured.title}
                </span>
                <span className="mt-5 max-w-[42ch] text-[17px] leading-relaxed text-white/85">
                  {featured.caption}
                </span>
                <span className="mt-8 font-semibold">Watch the video</span>
              </span>
            </button>
          </div>
        </section>
      ) : null}

      <section
        className="rounded-[clamp(28px,4vw,56px)] bg-blush py-16 sm:py-24"
        aria-label="Photos and videos"
      >
        <div className="ed-container">
          <LayoutGroup>
            <div
              className="mb-8 flex flex-wrap gap-1 sm:mb-12 sm:gap-2"
              role="group"
              aria-label="Filter the gallery"
            >
              {lensCategories.map((chip) => {
                const selected = category === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setCategory(chip.id);
                      setExpanded(false);
                      logInfo("lens-gallery.filter", { category: chip.id });
                    }}
                    className={cn(
                      "relative h-11 cursor-pointer rounded-full px-5 text-[15px] font-semibold transition-colors duration-500 max-sm:px-3 max-sm:text-[14px]",
                      selected ? "text-white" : "text-ink hover:text-brand",
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="lens-chip"
                        className="absolute inset-0 rounded-full bg-ink"
                        transition={reduce ? { duration: 0 } : { duration: 0.6, ease: SILK }}
                      />
                    ) : null}
                    <span className="relative">{chip.label}</span>
                  </button>
                );
              })}
            </div>

            <ul className="relative grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((item) => (
                  <motion.li
                    key={item.id}
                    layout={reduce ? false : "position"}
                    initial={reduce ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{
                      opacity: 0,
                      scale: reduce ? 1 : 0.92,
                      transition: { duration: reduce ? 0 : 0.25 },
                    }}
                    transition={{ duration: 0.7, ease: SILK }}
                  >
                    <button
                      type="button"
                      onClick={(event) => open(filtered, item, event.currentTarget)}
                      className="group block w-full cursor-pointer text-left focus-visible:outline-offset-4"
                    >
                      <span className="relative block aspect-[4/5] overflow-hidden rounded-[clamp(20px,2.2vw,30px)] bg-stone">
                        <Image
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 40vw, 80vw"
                          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                        />
                        {item.type === "video" ? (
                          <span
                            aria-hidden
                            className="absolute right-3 bottom-3 flex size-12 items-center justify-center rounded-full bg-white text-brand transition-[transform,background-color,color] duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:bg-brand group-hover:text-white sm:right-4 sm:bottom-4"
                          >
                            <PlayIcon className="size-5" />
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-4 block font-display text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.2] text-ink transition-colors duration-500 group-hover:text-brand">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[14px] text-ink-soft">
                        {item.type === "video" ? `Video, ${item.dateLabel}` : "Photo"}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </LayoutGroup>

          {filtered.length > visible.length ? (
            <div className="mt-12 flex justify-center">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => {
                  setExpanded(true);
                  logInfo("lens-gallery.view-more", { category, total: filtered.length });
                }}
              >
                Show {filtered.length - visible.length} more
              </Button>
            </div>
          ) : null}
        </div>
      </section>

      <MediaViewer
        items={viewer?.items ?? []}
        index={viewer?.index ?? null}
        onChange={(index) => setViewer((prev) => (prev ? { ...prev, index } : prev))}
        onClose={close}
      />
    </>
  );
}
