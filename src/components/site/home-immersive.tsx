"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { PathwayPreviewSheet } from "@/components/site/pathway-preview-sheet";
import { Button } from "@/components/ui/button";
import { useHomeScroll } from "@/hooks/use-home-scroll";
import {
  homepageCopy,
  pathwayCards,
  programmeCategories,
} from "@/lib/homepage";
import { logInfo } from "@/lib/logger";
import type { ProgrammeCategoryId } from "@/lib/programmes";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function HomeImmersive() {
  const {
    hero,
    pathways,
    howLearning,
    opportunities2027,
    insideOurWorld,
    gettingStarted,
    contact,
  } = homepageCopy;

  const [previewId, setPreviewId] = useState<ProgrammeCategoryId | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const scrollbar = useRef<HTMLDivElement>(null);
  const backTop = useRef<HTMLAnchorElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroStage = useRef<HTMLDivElement>(null);
  const heroFrame = useRef<HTMLDivElement>(null);
  const heroCopy = useRef<HTMLDivElement>(null);
  const heroSticker = useRef<HTMLDivElement>(null);
  const heroExpanded = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const storyCopy = useRef<HTMLDivElement>(null);
  const storyScenes = useRef<HTMLDivElement>(null);
  const storyFill = useRef<HTMLSpanElement>(null);
  const storyVisualFill = useRef<HTMLDivElement>(null);
  const storyIndex = useRef<HTMLDivElement>(null);
  const storyLabel = useRef<HTMLDivElement>(null);
  const futureRef = useRef<HTMLElement>(null);
  const futureCover = useRef<HTMLDivElement>(null);
  const futureCopy = useRef<HTMLDivElement>(null);
  const futurePortrait = useRef<HTMLDivElement>(null);
  const stepsWrap = useRef<HTMLDivElement>(null);
  const stepFill = useRef<HTMLDivElement>(null);
  const worldCards = useRef<HTMLDivElement>(null);

  const storyLabels = useMemo(
    () => howLearning.scenes.map((s) => s.label),
    [howLearning.scenes],
  );

  const scrollRefs = useMemo(
    () => ({
      scrollbar,
      backTop,
      hero: heroRef,
      heroStage,
      heroFrame,
      heroCopy,
      heroSticker,
      heroExpanded,
      story: storyRef,
      storyCopy,
      storyScenes,
      storyFill,
      storyVisualFill,
      storyIndex,
      storyLabel,
      future: futureRef,
      futureCover,
      futureCopy,
      futurePortrait,
      stepsWrap,
      stepFill,
      worldCards,
      storyLabels,
    }),
    [storyLabels],
  );

  useHomeScroll(scrollRefs);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("imm-snap-active");
    logInfo("home.snap.enable", { mode: "proximity" });
    return () => {
      root.classList.remove("imm-snap-active");
      logInfo("home.snap.disable", {});
    };
  }, []);

  const openPreview = useCallback((id: ProgrammeCategoryId) => {
    setPreviewId(id);
    setPreviewOpen(true);
    logInfo("home.pathwayPreview.open", { categoryId: id });
  }, []);

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
  }, []);

  const onBackTop = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth",
      });
      logInfo("home.backTop.click", { reduceMotion });
  }, []);

  return (
    <div className="overflow-x-clip">
      <div ref={scrollbar} className="imm-scrollbar" aria-hidden />

      {/* Hero */}
      <section
        ref={heroRef}
        id="home"
        className="imm-hero"
        aria-label="Welcome to Speech Academy Asia Upper Thomson"
      >
        <div className="imm-snap-rail" aria-hidden>
          <div className="imm-snap-point" />
          <div className="imm-snap-point" />
        </div>
        <div ref={heroStage} className="imm-hero-stage">
          <div
            aria-hidden
            className="pointer-events-none absolute top-[-140px] right-[-140px] z-0 h-[400px] w-[400px] rounded-full border border-brand/19"
          />
          <div ref={heroCopy} className="imm-hero-copy">
            <p className="imm-eyebrow mb-[26px]">{hero.eyebrow}</p>
            {/* Sized for the longer keyword headline (SEO plan 2.1). */}
            <h1 className="max-w-[640px] font-heading text-[clamp(36px,4.3vw,68px)] font-semibold leading-[1.08] tracking-[-0.043em] text-foreground">
              {hero.titleBefore}
              <em className="not-italic text-primary">{hero.titleEmphasis}</em>
              {hero.titleAfter}
            </h1>
            <p className="mt-[25px] mb-7 max-w-[540px] text-[15px] leading-[1.9] text-muted-foreground">
              {hero.supporting}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                render={<Link href={hero.primaryCta.href} />}
                nativeButton={false}
              >
                {hero.primaryCta.label} <span aria-hidden>↗</span>
              </Button>
              <Button
                render={<Link href={hero.secondaryCta.href} />}
                nativeButton={false}
                variant="outline"
              >
                {hero.secondaryCta.label} <span aria-hidden>↗</span>
              </Button>
            </div>
            <p className="mt-[52px] flex items-center gap-[15px] text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase before:block before:h-px before:w-[43px] before:bg-border before:content-['']">
              {hero.scrollCaption}
            </p>
          </div>

          <div ref={heroFrame} className="imm-hero-frame">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              loading="eager"
              fetchPriority="high"
              className="scale-[1.06] object-cover object-[50%_38%] saturate-[0.85]"
              sizes="(max-width: 870px) 100vw, 50vw"
            />
          </div>

          <div ref={heroSticker} className="imm-hero-sticker">
            <strong className="block font-heading text-[25px] font-semibold tracking-[-0.05em]">
              {hero.stickerTitle}
            </strong>
            <span className="text-[10px] tracking-[0.035em] text-muted-foreground">
              {hero.stickerSub}
            </span>
          </div>

          <div ref={heroExpanded} className="imm-hero-expanded">
            <p className="imm-eyebrow imm-eyebrow-white mb-[18px]">
              {hero.expandedEyebrow}
            </p>
            <h2 className="max-w-[900px] font-heading text-[clamp(40px,6vw,84px)] font-semibold tracking-[-0.043em] text-white">
              {hero.expandedTitle}
            </h2>
            <p className="mt-[15px] max-w-[500px] text-[15px] text-white">
              {hero.expandedSupporting}
            </p>
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section
        id="programmes"
        className="relative z-[5] bg-white"
        aria-labelledby="pathways-heading"
      >
        <div className="mx-auto w-[min(calc(100%-36px),1330px)] pt-[76px] sm:w-[min(calc(100%-62px),1330px)] sm:pt-[128px] lg:w-[min(calc(100%-84px),1330px)]">
          <div className="mb-8 grid gap-4 sm:mb-[45px] sm:grid-cols-[1.1fr_0.85fr] sm:items-end sm:gap-[60px]">
            <div>
              <p className="imm-eyebrow mb-[18px]">{pathways.eyebrow}</p>
              <h2
                id="pathways-heading"
                className="max-w-[740px] whitespace-pre-line font-heading text-[clamp(36px,4.2vw,65px)] font-semibold tracking-[-0.043em] text-foreground"
              >
                {pathways.title.replace("Pathway", "\nPathway")}
              </h2>
            </div>
            <p className="max-w-[480px] justify-self-start text-[15.5px] leading-[1.85] text-muted-foreground sm:justify-self-end">
              {pathways.supporting}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 pb-[30px] sm:grid-cols-2 lg:grid-cols-6 lg:gap-[18px]">
            {pathwayCards.map((card, index) => {
              const category = programmeCategories.find((c) => c.id === card.id);
              if (!category) return null;
              return (
                <button
                  key={card.id}
                  id={`path-${index}`}
                  type="button"
                  className={cn(
                    "imm-path-card group col-span-1 lg:col-span-2",
                    index === 3 && "lg:col-start-2",
                  )}
                  onClick={() => openPreview(card.id)}
                >
                  <div className="relative h-[204px] overflow-hidden bg-[linear-gradient(130deg,color-mix(in_srgb,var(--brand)_22%,#fff5f6),#fff5f6)] sm:h-[215px] lg:h-[204px]">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.09]"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <span className="absolute top-[17px] left-[19px] bg-blush px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-brand">
                      {card.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-[23px] pt-[25px] pb-[23px]">
                    <span className="text-[11px] font-bold tracking-[0.1em] text-primary">
                      {card.num} / THE PATHWAY
                    </span>
                    <h3 className="mt-3 mb-3 font-heading text-[clamp(23px,2.15vw,30px)] font-semibold tracking-[-0.043em] text-foreground">
                      {category.title}
                    </h3>
                    <p className="flex-1 text-[12.5px] leading-[1.65] text-muted-foreground">
                      {category.description}
                    </p>
                    <div className="mt-[22px] flex justify-between border-t border-border pt-[13px] text-[11px] font-bold text-primary">
                      <span>Explore this pathway</span>
                      <span aria-hidden>↗</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-4 pb-[70px] text-center sm:pb-[107px]">
            <p className="text-[13px] text-muted-foreground">
              {pathways.footLead}
            </p>
            <Button
              render={<Link href={pathways.footHref} />}
              nativeButton={false}
            >
              {pathways.footLinkLabel} <span aria-hidden>↗</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Story scrub */}
      <section
        ref={storyRef}
        id="learning"
        className="imm-story"
        aria-label="How Learning Takes Shape"
      >
        <div className="imm-snap-rail" aria-hidden>
          <div className="imm-snap-point" />
          <div className="imm-snap-point" />
          <div className="imm-snap-point" />
          <div className="imm-snap-point" />
        </div>
        <div className="imm-story-stage">
          <div
            ref={storyCopy}
            className="imm-story-copy relative z-[2] flex flex-col justify-center bg-blush px-5 py-16 sm:px-9 sm:py-10 lg:px-[max(40px,calc((100vw-1330px)/2+45px))]"
          >
            <div className="imm-story-intro">
              <p className="imm-eyebrow mb-[27px] max-lg:mb-3">
                {howLearning.eyebrow}
              </p>
              <h2 className="font-heading text-[clamp(40px,5.3vw,83px)] font-semibold leading-[1.05] tracking-[-0.043em] text-foreground">
                {howLearning.titleBefore}
                <em className="not-italic text-primary">
                  {howLearning.titleEmphasis}
                </em>
              </h2>
              <p className="mt-[21px] mb-[33px] max-w-[400px] text-[15px] text-muted-foreground max-lg:mt-3 max-lg:mb-4 max-lg:text-[14px] max-lg:leading-snug">
                {howLearning.supporting}
              </p>
            </div>
            <div className="imm-story-progress">
              <div className="relative h-0.5 max-w-[380px] bg-border max-lg:mt-3">
                <span
                  ref={storyFill}
                  className="absolute top-0 left-0 h-full w-0 bg-primary"
                />
              </div>
              <div
                ref={storyIndex}
                className="mt-[13px] flex max-w-[380px] justify-between text-[11px] font-bold text-muted-foreground max-lg:mt-2"
              >
                <span
                  data-story-mark
                  className="transition-colors [&.is-active]:text-primary"
                >
                  1
                </span>
                <span
                  data-story-mark
                  className="transition-colors [&.is-active]:text-primary"
                >
                  2
                </span>
                <span
                  data-story-mark
                  className="transition-colors [&.is-active]:text-primary"
                >
                  3
                </span>
              </div>
              <div
                ref={storyLabel}
                className="imm-story-intro mt-[42px] text-[11px] font-bold tracking-[0.16em] text-primary uppercase max-lg:mt-2"
              >
                {howLearning.scenes[0]?.label}
              </div>
            </div>
          </div>

          <div
            ref={storyScenes}
            className="imm-story-scenes relative overflow-hidden bg-border"
          >
            {howLearning.scenes.map((scene, index) => (
              <article
                key={scene.title}
                className="imm-story-scene"
                style={{ zIndex: 10 + index }}
              >
                <Image
                  src={scene.image.src}
                  alt={scene.image.alt}
                  fill
                  className="object-cover object-center saturate-[0.82]"
                  sizes="(max-width: 870px) 100vw, 55vw"
                />
                <div
                  aria-hidden
                  className="absolute top-[30px] right-[45px] z-[2] font-heading text-[clamp(115px,16vw,230px)] leading-none font-semibold tracking-[-0.12em] text-white/45"
                >
                  {String(index + 1)}
                </div>
                <div className="imm-scene-inner absolute right-[8%] bottom-[10%] left-[7%] z-[3] text-white">
                  <small className="mb-5 block text-[12px] font-bold tracking-[0.17em] text-white/80">
                    {scene.tag}
                  </small>
                  <h3 className="max-w-[550px] font-heading text-[clamp(37px,5vw,68px)] font-semibold tracking-[-0.043em] text-white">
                    {scene.title}
                  </h3>
                  <p className="mt-4 max-w-[530px] text-[15px] leading-[1.8] text-white">
                    {scene.copy}
                  </p>
                </div>
              </article>
            ))}
            <div
              ref={storyVisualFill}
              className="absolute bottom-0 left-0 z-[4] h-[5px] w-0 bg-primary"
            />
          </div>
        </div>
      </section>

      {/* 2027 Future */}
      <section
        ref={futureRef}
        id="future"
        className="imm-future"
      >
        <div className="imm-snap-rail" aria-hidden>
          <div className="imm-snap-point" />
          <div className="imm-snap-point" />
        </div>
        <div className="imm-future-stage">
          <div className="imm-future-teaser absolute inset-0 flex flex-col items-center justify-center bg-blush px-6 text-center sm:px-[50px]">
            <p className="imm-eyebrow mb-[15px]">
              {opportunities2027.beforeEyebrow}
            </p>
            {/* Decorative numeral, not a heading: the section's real H2 follows. */}
            <p
              aria-hidden
              className="font-heading text-[clamp(65px,13vw,200px)] leading-none tracking-[-0.08em] text-border"
            >
              2027
            </p>
            <p className="absolute bottom-[7%] px-4 text-[12px] font-bold tracking-[0.09em] text-muted-foreground sm:text-[13px]">
              {opportunities2027.beforeHint}
            </p>
          </div>

          <div ref={futureCover} className="imm-future-cover">
            <div
              aria-hidden
              className="pointer-events-none absolute top-[-300px] right-[-250px] hidden h-[700px] w-[700px] rounded-full border border-white/12 shadow-[0_0_0_120px_color-mix(in_srgb,#ffffff_3%,transparent),0_0_0_250px_color-mix(in_srgb,#ffffff_3%,transparent)] lg:block"
            />
            <div className="imm-future-open mx-auto grid h-full max-w-[1400px] items-center gap-[5%] px-[7%] py-[7%] lg:grid-cols-[1.05fr_0.95fr]">
              <div
                ref={futureCopy}
                className="relative z-[2] text-white opacity-0"
              >
                <p className="imm-eyebrow imm-eyebrow-white mb-5">
                  {opportunities2027.eyebrow}
                </p>
                <h2 className="mb-[23px] whitespace-pre-line font-heading text-[clamp(43px,4.7vw,72px)] font-semibold tracking-[-0.043em] text-white">
                  {opportunities2027.title.replace(
                    "Opportunities ",
                    "Opportunities\n",
                  )}
                </h2>
                <p className="max-w-[530px] text-[15px] leading-[1.9] text-white max-lg:text-[13px]">
                  {opportunities2027.supporting}
                </p>
                <Button
                  render={<Link href={opportunities2027.cta.href} />}
                  nativeButton={false}
                  variant="onBrand"
                  className="mt-[30px] max-lg:mt-5"
                >
                  {opportunities2027.cta.label} <span aria-hidden>↗</span>
                </Button>
                <span className="mt-[17px] block text-[11px] tracking-[0.035em] text-white/80">
                  {opportunities2027.note}
                </span>
              </div>
              <div
                ref={futurePortrait}
                className="imm-future-portrait relative h-[min(68vh,610px)] w-full overflow-hidden bg-[color-mix(in_srgb,var(--brand)_55%,#e9dcdd)] opacity-0 shadow-[24px_24px_0_color-mix(in_srgb,#ffffff_8%,transparent)]"
              >
                <Image
                  src={opportunities2027.image.src}
                  alt={opportunities2027.image.alt}
                  fill
                  className="scale-[1.09] object-cover object-center"
                  sizes="(max-width: 870px) 100vw, 45vw"
                />
                <div className="absolute bottom-5 left-[18px] bg-white px-4 py-3 text-[10px] font-bold tracking-[0.08em] text-brand">
                  {opportunities2027.badge}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inside Our World */}
      <section
        id="our-world"
        className="relative bg-white py-[83px] sm:py-[132px]"
        aria-labelledby="world-heading"
      >
        <div className="mx-auto w-[min(calc(100%-36px),1330px)] sm:w-[min(calc(100%-62px),1330px)] lg:w-[min(calc(100%-84px),1330px)]">
          <div className="mb-8 grid gap-4 sm:mb-[45px] sm:grid-cols-[1.1fr_0.85fr] sm:items-end sm:gap-[60px]">
            <div>
              <p className="imm-eyebrow mb-[18px]">{insideOurWorld.eyebrow}</p>
              <h2
                id="world-heading"
                className="font-heading text-[clamp(36px,4.2vw,65px)] font-semibold tracking-[-0.043em] text-foreground"
              >
                {insideOurWorld.title}
              </h2>
            </div>
            <p className="max-w-[480px] text-[15.5px] leading-[1.85] text-muted-foreground sm:justify-self-end">
              {insideOurWorld.supporting}
            </p>
          </div>

          <div
            ref={worldCards}
            className="grid grid-cols-1 items-start gap-[17px] sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.85fr]"
          >
            {insideOurWorld.cards.map((card, index) => (
              <Link
                key={card.title}
                href={card.href}
                className={cn(
                  "relative block min-h-[365px] overflow-hidden bg-border sm:min-h-[410px]",
                  index === 0 && "sm:col-span-2 sm:min-h-[470px] lg:col-span-1 lg:min-h-[500px]",
                  index === 1 && "lg:mt-[72px]",
                  index === 2 && "lg:mt-[142px]",
                )}
              >
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  className="imm-world-img object-cover saturate-[0.85] transition-transform duration-700 hover:scale-[1.045]"
                  sizes="(max-width: 870px) 100vw, 40vw"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(transparent_35%,color-mix(in_srgb,#242424_79%,transparent))]"
                />
                <div className="absolute right-5 bottom-[23px] left-[25px] z-[2] text-white">
                  <small className="text-[10px] font-bold tracking-[0.15em] text-white/85 uppercase">
                    {card.tag}
                  </small>
                  <h3 className="mt-[9px] mb-2.5 font-heading text-[clamp(24px,2.7vw,36px)] font-semibold tracking-[-0.043em] text-white">
                    {card.title}
                  </h3>
                  <span className="text-[12px] text-white">
                    {card.linkLabel} ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section
        id="getting-started"
        className="relative bg-blush py-[85px] sm:py-[135px]"
        aria-labelledby="getting-heading"
      >
        <div className="mx-auto grid w-[min(calc(100%-36px),1330px)] items-start gap-10 sm:w-[min(calc(100%-62px),1330px)] lg:w-[min(calc(100%-84px),1330px)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[10%]">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+45px)]">
            <p className="imm-eyebrow mb-[23px]">{gettingStarted.eyebrow}</p>
            <h2
              id="getting-heading"
              className="whitespace-pre-line font-heading text-[clamp(44px,4.6vw,70px)] font-semibold tracking-[-0.043em] text-foreground"
            >
              {gettingStarted.title.replace("Learning ", "\nLearning ")}
            </h2>
            <p className="mt-[23px] mb-[25px] max-w-[465px] text-[15px] text-muted-foreground">
              {gettingStarted.supporting}
            </p>
            <Button
              render={<Link href={gettingStarted.ctaHref} />}
              nativeButton={false}
            >
              {gettingStarted.ctaLabel} <span aria-hidden>↗</span>
            </Button>
            <p className="mt-4 text-[12px] text-muted-foreground">
              {gettingStarted.guideNote}
            </p>
          </div>

          <div>
            <div
              ref={stepsWrap}
              className="relative border-t border-border"
            >
              <div
                aria-hidden
                className="absolute top-8 bottom-8 left-7 w-0.5 bg-border"
              />
              <div
                ref={stepFill}
                className="absolute top-8 left-7 z-[1] h-0 w-0.5 bg-primary"
              />
              {gettingStarted.steps.map((step) => (
                <div
                  key={step.step}
                  className="imm-step imm-snap-step grid min-h-[auto] grid-cols-[58px_1fr] gap-[18px] border-b border-border py-[34px] sm:min-h-[225px] sm:gap-[25px] sm:py-[43px]"
                >
                  <div className="imm-step-index relative z-[3] grid h-[58px] w-[58px] place-items-center rounded-full border border-border bg-white text-[12px] font-bold text-primary [.imm-step.active_&]:border-primary [.imm-step.active_&]:bg-primary [.imm-step.active_&]:text-white">
                    {step.step}
                  </div>
                  <div className="imm-step-copy opacity-100 transition-opacity duration-300 lg:opacity-50 [.imm-step.active_&]:opacity-100">
                    <h3 className="mt-1 mb-[15px] font-heading text-[25px] font-semibold tracking-[-0.043em] text-foreground sm:text-[31px]">
                      {step.title}
                    </h3>
                    <p className="max-w-[540px] text-[13px] leading-[1.8] text-muted-foreground sm:text-[15px]">
                      {step.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="pt-6 text-[12px] text-muted-foreground">
              {gettingStarted.footNote}
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-white py-20 sm:py-[128px]"
        aria-labelledby="contact-heading"
      >
        <div className="mx-auto grid w-[min(calc(100%-36px),1330px)] items-start gap-10 sm:w-[min(calc(100%-62px),1330px)] lg:w-[min(calc(100%-84px),1330px)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[9%]">
          <div>
            <p className="imm-eyebrow mb-5">{contact.eyebrow}</p>
            <h2
              id="contact-heading"
              className="whitespace-pre-line font-heading text-[clamp(45px,5vw,75px)] font-semibold tracking-[-0.043em] text-foreground"
            >
              {contact.title.replace("the ", "the\n")}
            </h2>
            <p className="mt-[22px] mb-[38px] max-w-[440px] text-[15px] text-muted-foreground">
              {contact.supporting}
            </p>
            <div className="mt-[18px] border-t border-border pt-[17px]">
              <h3 className="mb-1.5 font-sans text-[10px] font-bold tracking-[0.15em] text-primary uppercase">
                {contact.visitLabel}
              </h3>
              <p className="text-[13px] text-foreground">
                {siteConfig.contact.address}
              </p>
              <p className="text-[13px] text-muted-foreground">
                Nearest MRT: {siteConfig.contact.nearestMrt}
              </p>
              <p className="mt-1.5 text-[13px] text-muted-foreground">
                {siteConfig.contact.serviceAreas}
              </p>
            </div>
            <div className="mt-[18px] border-t border-border pt-[17px]">
              <b className="mb-1.5 block text-[10px] tracking-[0.15em] text-primary uppercase">
                {contact.reachLabel}
              </b>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappE164}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1.5 text-[13px] text-foreground"
              >
                WhatsApp {siteConfig.contact.phoneDisplay} ↗
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="block py-1.5 text-[13px] text-foreground"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="mt-[18px] border-t border-border pt-[17px]">
              <b className="mb-1.5 block text-[10px] tracking-[0.15em] text-primary uppercase">
                {contact.hoursLabel}
              </b>
              <dl className="grid max-w-[340px] grid-cols-[auto_1fr] gap-x-5 text-[13px]">
                {siteConfig.contact.hours.map(({ day, time }) => (
                  <Fragment key={day}>
                    <dt className="text-muted-foreground">{day}</dt>
                    <dd className="text-foreground">{time}</dd>
                  </Fragment>
                ))}
              </dl>
            </div>
            <div className="mt-[18px] border-t border-border pt-[17px]">
              <b className="mb-2.5 block text-[10px] tracking-[0.15em] text-primary uppercase">
                {contact.findLabel}
              </b>
              <iframe
                src={siteConfig.contact.mapEmbedUrl}
                title="Map showing Speech Academy Asia Upper Thomson at 215H Upper Thomson Road"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="mb-2.5 block aspect-[16/10] w-full max-w-[440px] border border-border bg-blush"
              />
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-foreground"
              >
                Get Directions ↗
              </a>
            </div>
          </div>

          <EnquiryForm
            source="homepage"
            tone="brand"
            title={contact.formTitle}
            description={contact.formDescription}
            className="rounded-none border-white/20 bg-brand p-6 shadow-none sm:p-[45px] sm:pt-[45px] sm:pb-[38px]"
          />
        </div>
      </section>

      <a
        ref={backTop}
        href="#home"
        className="imm-backtop"
        aria-label="Back to top"
        onClick={onBackTop}
      >
        ↑
      </a>

      <PathwayPreviewSheet
        categoryId={previewId}
        open={previewOpen}
        onClose={closePreview}
      />
    </div>
  );
}
