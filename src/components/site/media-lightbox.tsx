"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logError, logInfo } from "@/lib/logger";
import {
  getYoutubeEmbedSrc,
  type LensMediaItem,
} from "@/lib/through-our-lens";
import { cn } from "@/lib/utils";

type MediaLightboxProps = {
  item: LensMediaItem | null;
  onClose: () => void;
};

export function MediaLightbox({ item, onClose }: MediaLightboxProps) {
  const titleId = useId();
  const captionId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  // Track which item's video was started, so switching items resets it.
  const [startedId, setStartedId] = useState<string | null>(null);
  const videoStarted = item != null && startedId === item.id;

  useEffect(() => {
    if (!item) return;

    logInfo("media-lightbox.open", {
      id: item.id,
      type: item.type,
      category: item.category,
    });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [item]);

  const itemId = item?.id ?? null;
  const handleClose = useCallback(() => {
    try {
      logInfo("media-lightbox.close", { id: itemId });
      onClose();
    } catch (error) {
      logError("media-lightbox.close", error, { id: itemId });
      onClose();
    }
  }, [itemId, onClose]);

  useEffect(() => {
    if (!item) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, handleClose]);

  const trapFocus = useCallback((event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;

    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], iframe, [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, []);

  if (!item) return null;

  const canPlayVideo = item.type === "video" && Boolean(item.youtubeId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(36,36,36,0.76)] p-4 backdrop-blur-[2px] sm:items-center"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={captionId}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-border bg-background shadow-[0_24px_56px_rgba(181,18,50,0.16)] animate-shell-fade"
        onKeyDown={trapFocus}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
              {item.dateLabel}
            </p>
            <h2
              id={titleId}
              className="font-heading text-[24px] font-semibold leading-[1.18] tracking-[-0.04em] text-foreground max-sm:text-[20px]"
            >
              {item.title}
            </h2>
          </div>
          <Button
            ref={closeRef}
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close gallery"
            onClick={handleClose}
          >
            <X />
          </Button>
        </div>

        <div className="relative min-h-[220px] flex-1 bg-blush">
          {canPlayVideo && videoStarted && item.youtubeId ? (
            <iframe
              title={item.title}
              src={getYoutubeEmbedSrc(item.youtubeId)}
              className="aspect-video h-auto w-full max-h-[70vh]"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative aspect-[16/10] w-full max-h-[70vh]">
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                className="object-contain"
                sizes="(max-width: 896px) 100vw, 896px"
                unoptimized={item.imageSrc.includes("ytimg.com")}
              />
              {canPlayVideo ? (
                <button
                  type="button"
                  className={cn(
                    "absolute inset-0 flex items-center justify-center bg-[rgba(36,36,36,0.28)] transition-opacity",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  )}
                  onClick={() => {
                    try {
                      setStartedId(item.id);
                      logInfo("media-lightbox.play-video", {
                        id: item.id,
                        youtubeId: item.youtubeId,
                      });
                    } catch (error) {
                      logError("media-lightbox.play-video", error, {
                        id: item.id,
                      });
                    }
                  }}
                  aria-label={`Play video: ${item.title}`}
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-pill bg-primary text-primary-foreground shadow-[0_12px_28px_rgba(181,18,50,0.28)] transition-transform duration-300 hover:scale-105 motion-reduce:transition-none">
                    <span className="ml-0.5 border-y-[9px] border-l-[15px] border-y-transparent border-l-primary-foreground" />
                  </span>
                </button>
              ) : null}
            </div>
          )}
        </div>

        <p
          id={captionId}
          className="border-t border-border bg-[linear-gradient(180deg,color-mix(in_srgb,var(--brand)_4%,#ffffff)_0%,#ffffff_100%)] px-5 py-4 text-sm leading-relaxed text-muted-foreground sm:px-6"
        >
          {item.caption}
        </p>
      </div>
    </div>
  );
}
