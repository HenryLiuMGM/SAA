"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { MediaLightbox } from "@/components/site/media-lightbox";
import { Reveal } from "@/components/site/reveal";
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

  const visible = expanded ? filtered : filtered.slice(0, initialVisible);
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
      <Reveal className="mb-10">
        <div
          className="flex flex-wrap gap-2.5"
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
                  "lens-filter-chip rounded-pill border px-4 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background/90 text-foreground hover:border-[color-mix(in_srgb,var(--brand)_28%,var(--border))] hover:bg-blush",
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
      </Reveal>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-border bg-blush px-5 py-8 text-sm text-muted-foreground">
          No moments in this category yet. Try another filter or check back
          soon.
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item, index) => (
            <Reveal as="li" key={item.id} delay={Math.min(index, 7) * 55}>
              <button
                type="button"
                onClick={() => openItem(item)}
                className="lens-media-card group editorial-edge flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-background text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="home-image-frame relative aspect-[4/3] overflow-hidden bg-blush">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized={item.imageSrc.includes("ytimg.com")}
                  />
                  {item.type === "video" ? (
                    <span className="absolute left-3 top-3 z-[1] rounded-pill bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-primary-foreground shadow-[0_4px_12px_rgba(181,18,50,0.25)]">
                      Video
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col gap-1.5 px-4 py-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">
                    {item.dateLabel}
                  </p>
                  <p className="font-heading text-[17px] font-semibold leading-snug tracking-[-0.03em] text-foreground">
                    {item.title}
                  </p>
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </ul>
      )}

      {hasMore && !expanded ? (
        <Reveal className="mt-10 flex justify-center">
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
        </Reveal>
      ) : null}

      <MediaLightbox item={activeItem} onClose={() => setActiveItem(null)} />
    </div>
  );
}
