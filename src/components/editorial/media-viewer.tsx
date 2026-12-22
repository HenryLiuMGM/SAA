"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { ArrowRight, PlayIcon } from "@/components/editorial/icons";
import { setScrollLocked } from "@/components/editorial/motion-runtime";
import { logInfo } from "@/lib/logger";
import {
  getYoutubeEmbedSrc,
  getYoutubePoster,
  type LensMediaItem,
} from "@/lib/through-our-lens";
import { cn } from "@/lib/utils";

const SILK = [0.16, 1, 0.3, 1] as const;
const noop = () => () => {};

type MediaViewerProps = {
  items: LensMediaItem[];
  /** Null while closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

/**
 * Full-screen photo and video viewer. Arrow keys and swipes move between
 * items, Escape closes, and videos only load once someone presses play.
 */
export function MediaViewer({ items, index, onChange, onClose }: MediaViewerProps) {
  const item = index === null ? undefined : items[index];
  const open = Boolean(item);
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const dialogRef = useRef<HTMLDivElement>(null);
  // Keyed by item so moving on always goes back to the poster.
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const behind = Array.from(
      document.querySelectorAll<HTMLElement>("header, main, footer, [data-fab]"),
    );
    behind.forEach((node) => node.setAttribute("inert", ""));
    const frame = requestAnimationFrame(() => {
      dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    });
    return () => {
      cancelAnimationFrame(frame);
      behind.forEach((node) => node.removeAttribute("inert"));
      setScrollLocked(false);
    };
  }, [open]);

  if (!mounted) return null;

  function step(by: 1 | -1) {
    if (index === null || items.length < 2) return;
    setPlayingId(null);
    onChange((index + by + items.length) % items.length);
  }

  function close() {
    setPlayingId(null);
    onClose();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowRight") {
      step(1);
    } else if (event.key === "ArrowLeft") {
      step(-1);
    } else if (event.key === "Tab") {
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>("button, iframe") ?? [],
      ).filter((node) => node.offsetParent !== null);
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  }

  // Clicking the empty space around a photo closes the viewer.
  function onBackdrop(event: MouseEvent<HTMLElement>) {
    if (event.target === event.currentTarget) close();
  }

  const isShort = item?.videoUrl?.includes("/shorts/") ?? false;
  const playing = item !== undefined && playingId === item.id;

  return createPortal(
    <AnimatePresence>
      {item ? (
        <motion.div
          key="viewer"
          ref={dialogRef}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Photo and video viewer"
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-[300] flex flex-col bg-ink text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.35 }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-5">
            <p className="text-[15px] text-white/75" aria-live="polite">
              {items.length > 1 ? `${(index ?? 0) + 1} of ${items.length}` : null}
            </p>
            <ViewerButton label="Close" onClick={close} autoFocus>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-5">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </ViewerButton>
          </div>

          <div className="relative min-h-0 flex-1 px-4 sm:px-24" onClick={onBackdrop}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                onClick={onBackdrop}
                className="flex h-full touch-pan-y items-center justify-center"
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.15 } }}
                transition={{ duration: 0.5, ease: SILK }}
                drag={items.length > 1 && !playing ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) step(1);
                  else if (info.offset.x > 70) step(-1);
                }}
              >
                {item.type === "video" ? (
                  <div
                    className={cn(
                      "relative max-h-full overflow-hidden rounded-[clamp(18px,2vw,28px)] bg-black",
                      isShort
                        ? "aspect-[9/16] h-full max-w-full"
                        : "aspect-video w-full max-w-[min(1120px,calc((100svh-260px)*1.777))]",
                    )}
                  >
                    {playing && item.youtubeId ? (
                      <iframe
                        src={getYoutubeEmbedSrc(item.youtubeId)}
                        aria-label={item.title}
                        className="absolute inset-0 size-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        aria-label={`Play video: ${item.title}`}
                        onClick={() => {
                          setPlayingId(item.id);
                          logInfo("media-viewer.play", { id: item.id, youtubeId: item.youtubeId });
                        }}
                        className="group absolute inset-0 cursor-pointer"
                      >
                        <Image
                          src={
                            isShort || !item.youtubeId
                              ? item.imageSrc
                              : getYoutubePoster(item.youtubeId)
                          }
                          alt=""
                          fill
                          draggable={false}
                          sizes="(min-width: 1024px) 1120px, 100vw"
                          className="object-cover"
                        />
                        <span className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110">
                          <PlayIcon className="size-8" />
                        </span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] max-h-full w-full max-w-[min(1120px,calc((100svh-260px)*1.333))] overflow-hidden rounded-[clamp(18px,2vw,28px)]">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      draggable={false}
                      sizes="(min-width: 1024px) 1120px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {items.length > 1 ? (
              <>
                <ViewerButton
                  label="Previous"
                  onClick={() => step(-1)}
                  className="absolute top-1/2 left-6 -translate-y-1/2 max-sm:hidden"
                >
                  <ArrowRight className="size-5 rotate-180" />
                </ViewerButton>
                <ViewerButton
                  label="Next"
                  onClick={() => step(1)}
                  className="absolute top-1/2 right-6 -translate-y-1/2 max-sm:hidden"
                >
                  <ArrowRight className="size-5" />
                </ViewerButton>
              </>
            ) : null}
          </div>

          <div className="flex items-start justify-between gap-5 px-4 pt-4 pb-6 sm:justify-center sm:px-24 sm:pt-6 sm:pb-8 sm:text-center">
            <div className="min-h-[92px]">
              <h2 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] leading-[1.15]">
                {item.title}
              </h2>
              <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-white/75">
                {item.caption}
              </p>
            </div>
            {items.length > 1 ? (
              <div className="flex shrink-0 gap-2 sm:hidden">
                <ViewerButton label="Previous" onClick={() => step(-1)}>
                  <ArrowRight className="size-5 rotate-180" />
                </ViewerButton>
                <ViewerButton label="Next" onClick={() => step(1)}>
                  <ArrowRight className="size-5" />
                </ViewerButton>
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

function ViewerButton({
  label,
  onClick,
  className,
  autoFocus = false,
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  autoFocus?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      data-autofocus={autoFocus ? "" : undefined}
      className={cn(
        "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition-[background-color,color] duration-300 hover:bg-white hover:text-brand",
        className,
      )}
    >
      {children}
    </button>
  );
}
