"use client";

import { useEffect, useRef, type RefObject } from "react";
import { logError } from "@/lib/logger";

type HomeScrollRefs = {
  scrollbar: RefObject<HTMLDivElement | null>;
  backTop: RefObject<HTMLAnchorElement | null>;
  hero: RefObject<HTMLElement | null>;
  heroStage: RefObject<HTMLDivElement | null>;
  heroFrame: RefObject<HTMLDivElement | null>;
  heroCopy: RefObject<HTMLDivElement | null>;
  heroSticker: RefObject<HTMLDivElement | null>;
  heroExpanded: RefObject<HTMLDivElement | null>;
  story: RefObject<HTMLElement | null>;
  storyCopy: RefObject<HTMLDivElement | null>;
  storyScenes: RefObject<HTMLDivElement | null>;
  storyFill: RefObject<HTMLSpanElement | null>;
  storyVisualFill: RefObject<HTMLDivElement | null>;
  storyIndex: RefObject<HTMLDivElement | null>;
  storyLabel: RefObject<HTMLDivElement | null>;
  future: RefObject<HTMLElement | null>;
  futureCover: RefObject<HTMLDivElement | null>;
  futureCopy: RefObject<HTMLDivElement | null>;
  futurePortrait: RefObject<HTMLDivElement | null>;
  stepsWrap: RefObject<HTMLDivElement | null>;
  stepFill: RefObject<HTMLDivElement | null>;
  worldCards: RefObject<HTMLDivElement | null>;
  storyLabels: readonly string[];
};

function clamp(n: number, a = 0, b = 1) {
  return Math.max(a, Math.min(b, n));
}

function easeSmooth(t: number) {
  return t * t * (3 - 2 * t);
}

export function useHomeScroll(refs: HomeScrollRefs) {
  const refsRef = useRef(refs);
  refsRef.current = refs;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafPending = false;

    const headerOffset = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--header-h")
        .trim();
      const parsed = Number.parseFloat(raw);
      return Number.isFinite(parsed) ? parsed : 84;
    };

    const usableProgress = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      const denom = Math.max(1, r.height - innerHeight + headerOffset() * 1.2);
      return clamp(-r.top / denom);
    };

    const draw = () => {
      rafPending = false;
      try {
        const refs = refsRef.current;
        const y = window.scrollY;
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - innerHeight,
        );
        const width = window.innerWidth;
        const scrubEnabled = !prefersReduced.matches;
        const narrow = width <= 870;

        if (refs.scrollbar.current) {
          refs.scrollbar.current.style.transform = `scaleX(${clamp(y / max)})`;
        }
        refs.backTop.current?.classList.toggle("show", y > 700);

        const steps = refs.stepsWrap.current
          ? Array.from(refs.stepsWrap.current.querySelectorAll<HTMLElement>(".imm-step"))
          : [];

        if (scrubEnabled) {
          const hero = refs.hero.current;
          const stage = refs.heroStage.current;
          const photo = refs.heroFrame.current;
          const copy = refs.heroCopy.current;
          const sticker = refs.heroSticker.current;
          const expanded = refs.heroExpanded.current;

          if (hero && stage && photo && copy) {
            const hp = usableProgress(hero);
            const sw = stage.clientWidth;
            const sh = stage.clientHeight;
            const grow = easeSmooth(clamp((hp - 0.02) / 0.9));

            const startLeft = narrow ? sw * 0.06 : sw * 0.53;
            const startTop = narrow ? sh * 0.1 : sh * 0.08;
            const startW = narrow ? sw * 0.88 : sw * 0.44;
            const startH = narrow ? sh * 0.72 : sh * 0.84;
            const radiusMax = narrow ? 92 : 140;

            photo.style.left = `${startLeft * (1 - grow)}px`;
            photo.style.top = `${startTop * (1 - grow)}px`;
            photo.style.width = `${startW + (sw - startW) * grow}px`;
            photo.style.height = `${startH + (sh - startH) * grow}px`;
            const radius = radiusMax * (1 - grow);
            const radiusSm = 10 * (1 - grow);
            photo.style.borderRadius = `${radius}px ${radiusSm}px ${radiusSm}px ${radiusSm}px`;
            photo.style.setProperty(
              "--hero-shade",
              String(clamp((hp - 0.38) * 2.2) * 0.95),
            );

            // Mobile: hide frame at rest; fade in as scrub reveals the second beat.
            const frameReveal = narrow ? clamp((hp - 0.12) / 0.33) : 1;
            photo.style.opacity = String(frameReveal);

            copy.style.opacity = String(1 - clamp((hp - 0.12) / 0.36));
            copy.style.transform = narrow
              ? `translateY(${hp * -36}px)`
              : `translateY(calc(-49% - ${hp * 80}px))`;
            copy.style.pointerEvents = hp > 0.55 ? "none" : "auto";

            if (sticker) {
              const stickerFade = narrow
                ? frameReveal * (1 - clamp((hp - 0.28) / 0.28))
                : 1 - clamp((hp - 0.12) / 0.32);
              sticker.style.opacity = String(stickerFade);
              sticker.style.pointerEvents =
                !narrow && hp <= 0.46 ? "auto" : "none";
            }

            if (expanded) {
              const ex = clamp((hp - 0.53) / 0.35);
              expanded.style.opacity = String(ex);
              expanded.style.transform = `translateY(${52 * (1 - ex)}px)`;
            }
          }

          const story = refs.story.current;
          if (story) {
            const sr = story.getBoundingClientRect();
            if (sr.bottom > 0 && sr.top < innerHeight) {
              const scenes = refs.storyScenes.current
                ? Array.from(
                    refs.storyScenes.current.querySelectorAll<HTMLElement>(
                      ".imm-story-scene",
                    ),
                  )
                : [];
              const sp = usableProgress(story);

              if (narrow) {
                // Stacked snap panels: no scene scrub / intro fade.
                scenes.forEach((scene, i) => {
                  scene.style.transform = "translate3d(0,0,0)";
                  scene.style.zIndex = String(10 + i);
                  const content =
                    scene.querySelector<HTMLElement>(".imm-scene-inner");
                  if (content) content.style.opacity = "1";
                });
                if (refs.storyCopy.current) {
                  refs.storyCopy.current
                    .querySelectorAll<HTMLElement>(
                      ".imm-story-intro, .imm-story-progress",
                    )
                    .forEach((el) => {
                      el.style.opacity = "1";
                      el.style.pointerEvents = "auto";
                    });
                  refs.storyCopy.current.style.pointerEvents = "auto";
                }
                // 4 panels: 0=intro, 1–3=scenes → marks only for scenes.
                const panel = Math.min(3, Math.floor(sp * 4));
                const idx = Math.min(2, Math.max(0, panel - 1));
                const sceneProgress = clamp((sp - 0.25) / 0.75);
                if (refs.storyFill.current) {
                  refs.storyFill.current.style.width = `${sceneProgress * 100}%`;
                }
                if (refs.storyVisualFill.current) {
                  refs.storyVisualFill.current.style.width = `${sceneProgress * 100}%`;
                }
                if (refs.storyIndex.current) {
                  refs.storyIndex.current
                    .querySelectorAll<HTMLElement>("[data-story-mark]")
                    .forEach((mark, i) => {
                      mark.classList.toggle(
                        "is-active",
                        panel > 0 && i === idx,
                      );
                    });
                }
                if (refs.storyLabel.current) {
                  refs.storyLabel.current.textContent =
                    panel > 0
                      ? (refs.storyLabels[idx] ?? refs.storyLabels[0])
                      : (refs.storyLabels[0] ?? "");
                }
              } else {
                const x = sp * 2;
                scenes.forEach((scene, i) => {
                  const distance = i - x;
                  const yy =
                    distance > 0
                      ? Math.min(100, distance * 100)
                      : Math.max(-100, distance * 100);
                  scene.style.transform = `translate3d(0,${yy}%,0)`;
                  scene.style.zIndex = String(10 + i);
                  const content =
                    scene.querySelector<HTMLElement>(".imm-scene-inner");
                  if (content) {
                    content.style.opacity = String(
                      clamp((1 - Math.abs(distance) * 0.8) * 1.3),
                    );
                  }
                });
                const idx = Math.min(2, Math.floor(sp * 3));
                if (refs.storyFill.current) {
                  refs.storyFill.current.style.width = `${sp * 100}%`;
                }
                if (refs.storyVisualFill.current) {
                  refs.storyVisualFill.current.style.width = `${sp * 100}%`;
                }
                if (refs.storyIndex.current) {
                  refs.storyIndex.current
                    .querySelectorAll<HTMLElement>("[data-story-mark]")
                    .forEach((mark, i) => {
                      mark.classList.toggle("is-active", i === idx);
                    });
                }
                if (refs.storyLabel.current) {
                  refs.storyLabel.current.textContent =
                    refs.storyLabels[idx] ?? refs.storyLabels[0];
                }
                if (refs.storyCopy.current) {
                  refs.storyCopy.current
                    .querySelectorAll<HTMLElement>(
                      ".imm-story-intro, .imm-story-progress",
                    )
                    .forEach((el) => {
                      el.style.opacity = "1";
                      el.style.pointerEvents = "auto";
                    });
                  refs.storyCopy.current.style.pointerEvents = "auto";
                }
              }
            }
          }

          const future = refs.future.current;
          if (future) {
            const fr = future.getBoundingClientRect();
            if (fr.bottom > 0 && fr.top < innerHeight) {
              const fp = usableProgress(future);
              const radius = clamp(fp / 0.83) * 150;
              if (refs.futureCover.current) {
                refs.futureCover.current.style.clipPath = `circle(${radius}% at 50% 55%)`;
              }
              const enter = clamp((fp - 0.3) / 0.4);
              if (refs.futureCopy.current) {
                refs.futureCopy.current.style.opacity = String(enter);
                refs.futureCopy.current.style.transform = `translateY(${75 * (1 - enter)}px)`;
              }
              if (refs.futurePortrait.current) {
                const pe = clamp((fp - 0.45) / 0.36);
                const pt = clamp((fp - 0.45) / 0.4);
                refs.futurePortrait.current.style.opacity = String(pe);
                refs.futurePortrait.current.style.transform = `translateY(${130 * (1 - pt)}px) scale(${1.07 - 0.07 * pt})`;
              }
            }
          }

          if (refs.worldCards.current) {
            const imgs = Array.from(
              refs.worldCards.current.querySelectorAll<HTMLImageElement>(
                ".imm-world-img",
              ),
            );
            imgs.forEach((img) => {
              const parent = img.parentElement;
              if (!parent) return;
              const r = parent.getBoundingClientRect();
              if (r.bottom < 0 || r.top > innerHeight) return;
              const p = clamp((innerHeight - r.top) / (innerHeight + r.height));
              img.style.transform = `translate3d(0,${((0.5 - p) * 36).toFixed(2)}px,0) scale(1.075)`;
            });
          }
        } else if (refs.heroCopy.current) {
          refs.heroCopy.current.style.pointerEvents = "auto";
        }

        if (refs.stepsWrap.current && refs.stepFill.current) {
          const wrapEl = refs.stepsWrap.current;
          const wrap = wrapEl.getBoundingClientRect();
          const trackTop = 32;
          const trackBottomPad = 32;
          const trackMax = Math.max(0, wrap.height - trackTop - trackBottomPad);

          let active = 0;
          steps.forEach((s, i) => {
            const r = s.getBoundingClientRect();
            if (r.top < innerHeight * 0.58) active = i;
          });
          steps.forEach((s, i) => {
            s.classList.toggle("active", !scrubEnabled || i === active);
            if (prefersReduced.matches) s.classList.add("active");
          });

          const activeStep = steps[active];
          if (activeStep) {
            const indexEl = activeStep.querySelector<HTMLElement>(
              ".imm-step-index",
            );
            const indexRect =
              indexEl?.getBoundingClientRect() ??
              activeStep.getBoundingClientRect();
            const activeCenter =
              indexRect.top + indexRect.height / 2 - wrap.top;
            const fillHeight = Math.max(
              0,
              Math.min(trackMax, activeCenter - trackTop),
            );
            refs.stepFill.current.style.height = `${fillHeight}px`;
          } else {
            refs.stepFill.current.style.height = "0px";
          }
        }
      } catch (error) {
        logError("useHomeScroll.draw", error);
      }
    };

    const schedule = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(draw);
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    if (prefersReduced.matches) {
      const steps = refs.stepsWrap.current?.querySelectorAll(".imm-step");
      steps?.forEach((s) => s.classList.add("active"));
      if (refs.scrollbar.current) {
        refs.scrollbar.current.style.transform = "scaleX(0)";
      }
    } else {
      schedule();
    }

    const onMotionChange = () => {
      schedule();
    };
    prefersReduced.addEventListener("change", onMotionChange);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      prefersReduced.removeEventListener("change", onMotionChange);
    };
    // Refs bag is stable for the page lifetime; scroll listeners attach once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
