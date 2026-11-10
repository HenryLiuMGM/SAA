"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { MediaLightbox } from "@/components/site/media-lightbox";
import { Button } from "@/components/ui/button";
import { logError, logInfo } from "@/lib/logger";
import {
  LENS_INITIAL_VISIBLE,
  filterLensMedia,
  lensCategories,
  lensMediaItems,
  type LensCategoryId,
  type LensMediaItem,
} from "@/lib/through-our-lens";
import { cn } from "@/lib/utils";

type LensGalleryProps = {
  items?: LensMediaItem[];
  initialVisible?: number;
};

export function LensGallery({
  items = lensMediaItems,
  initialVisible = LENS_INITIAL_VISIBLE,
}: LensGalleryProps) {
  const [category, setCategory] = useState<LensCategoryId>("all");
  const [expanded, setExpanded] = useState(false);
  const [activeItem, setActiveItem] = useState<LensMediaItem | null>(null);

  const filtered = useMemo(
    () => filterLensMedia(category, items),
    [category, items],
  );

  const visible = expanded
    ? filtered
    : filtered.slice(0, initialVisible);
  const hasMore = filtered.length > initialVisible;

  function openItem(item: LensMediaItem) {
    try {
      setActiveItem(item);
      logInfo("lens-gallery.open-item", {
        id: item.id,
        type: item.type,
        category: item.category,
      });
    } catch (error) {
      logError("lens-gallery.open-item", error, { id: item.id });
    }
  }

  return (
    <div>
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Gallery categories"
      >
        {lensCategories.map((chip) => {
          const selected = category === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={cn(
                "rounded-pill border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-blush",
              )}
              onClick={() => {
                setCategory(chip.id);
                setExpanded(false);
                logInfo("lens-gallery.filter", { category: chip.id });
              }}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-border bg-blush px-4 py-6 text-sm text-muted-foreground">
          No moments in this category yet. Try another filter or check back
          soon.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => openItem(item)}
                className="group editorial-edge flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-background text-left shadow-[0_2px_6px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-blush">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized={item.imageSrc.includes("ytimg.com")}
                  />
                  {item.type === "video" ? (
                    <span className="absolute left-3 top-3 rounded-pill bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-primary-foreground">
                      Video
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col gap-1 px-3 py-3">
                  <p className="text-xs font-medium text-primary">
                    {item.dateLabel}
                  </p>
                  <p className="font-heading text-base font-semibold leading-snug tracking-[-0.02em] text-foreground">
                    {item.title}
                  </p>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {item.caption}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {hasMore && !expanded ? (
        <div className="mt-8 flex justify-center">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => {
              setExpanded(true);
              logInfo("lens-gallery.view-more", {
                category,
                total: filtered.length,
              });
            }}
          >
            View more
          </Button>
        </div>
      ) : null}

      <MediaLightbox item={activeItem} onClose={() => setActiveItem(null)} />
    </div>
  );
}
