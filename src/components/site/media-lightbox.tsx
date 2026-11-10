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
  const [videoStarted, setVideoStarted] = useState(false);

  useEffect(() => {
    setVideoStarted(false);
  }, [item?.id]);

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

  const handleClose = useCallback(() => {
    try {
      logInfo("media-lightbox.close", { id: item?.id ?? null });
      onClose();
    } catch (error) {
      logError("media-lightbox.close", error, { id: item?.id ?? null });
      onClose();
    }
  }, [item?.id, onClose]);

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(36,36,36,0.72)] p-4 sm:items-center"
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
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-background shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
        onKeyDown={trapFocus}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.04em] text-primary">
              {item.dateLabel}
            </p>
            <h2
              id={titleId}
              className="font-heading text-[22px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground max-sm:text-[20px]"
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
                      setVideoStarted(true);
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
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-pill bg-primary text-primary-foreground shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
                    <span className="ml-0.5 border-y-[8px] border-l-[14px] border-y-transparent border-l-primary-foreground" />
                  </span>
                </button>
              ) : null}
            </div>
          )}
        </div>

        <p
          id={captionId}
          className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted-foreground sm:px-5"
        >
          {item.caption}
        </p>
      </div>
    </div>
  );
}
