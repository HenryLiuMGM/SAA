"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProgrammeLinks } from "@/components/site/programmes/programme-links";
import { lorem, pathwayThemes, programmeVisual } from "@/lib/design";
import { getProgrammesByCategory, programmeCategories, programmes } from "@/lib/programmes";
import { cn } from "@/lib/utils";

type Photo = { src: string; alt: string };

const pathwayPhotos: Photo[] = programmeCategories.map(({ id }) => pathwayThemes[id].image);

/**
 * All programmes, grouped by pathway, in one open list. On desktop a single
 * photo stays beside the list and changes to match the pathway being read or
 * the programme being pointed at.
 */
export function HomeProgrammes() {
  const [pathway, setPathway] = useState(0);
  const [pointed, setPointed] = useState<{ image: string; pathway: number } | null>(null);
  // Programme photos load only once someone points at them.
  const [extra, setExtra] = useState<string[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  // The pathway crossing the upper-middle of the screen is the one being read.
  useEffect(() => {
    const groups = [...(listRef.current?.querySelectorAll("[data-pathway]") ?? [])];
    const observer = new IntersectionObserver(
      () => {
        // Last heading above the line; the first pathway when none is yet.
        const line = window.innerHeight * 0.4;
        const passed = groups.filter((group) => group.getBoundingClientRect().top < line);
        setPathway(Math.max(passed.length - 1, 0));
        setPointed(null);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    groups.forEach((group) => observer.observe(group));
    return () => observer.disconnect();
  }, []);

  const shown = pointed?.image ?? pathwayPhotos[pathway].src;
  const highlighted = pointed?.pathway ?? pathway;
  const photos: Photo[] = [
    ...pathwayPhotos,
    ...extra
      .filter((src) => !pathwayPhotos.some((photo) => photo.src === src))
      .map((src) => ({ src, alt: "" })),
  ];

  return (
    <section id="programmes" aria-labelledby="programmes-heading" className="section-pad bg-white">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="flex flex-col lg:sticky lg:top-8 lg:h-[min(calc(100svh-64px),820px)] lg:self-start">
          <h2 id="programmes-heading" className="text-cocoa">
            Our programmes
          </h2>
          <p className="lede mt-4">{lorem.short}</p>
          <div className="bubble bubble--br mt-8 hidden min-h-0 flex-1 lg:block">
            {photos.map((photo) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                aria-hidden={photo.src !== shown || undefined}
                fill
                sizes="(max-width: 1024px) 1px, 640px"
                className={cn(
                  "object-cover transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  photo.src === shown ? "scale-100 opacity-100" : "scale-[1.08] opacity-0",
                )}
              />
            ))}
          </div>
          <p className="mt-6 text-brand max-lg:hidden">
            <Link href="/our-programmes" className="link-line">
              Compare all {programmes.length} programmes
            </Link>
          </p>
        </div>

        <div ref={listRef} className="grid gap-14 lg:gap-16" onPointerLeave={() => setPointed(null)}>
          {programmeCategories.map((category, index) => {
            const theme = pathwayThemes[category.id];
            return (
              <div key={category.id} data-pathway>
                <div className="mb-5 flex items-center gap-4">
                  <div className="bubble bubble--sm bubble--br size-[76px] shrink-0 lg:hidden">
                    <Image src={theme.image.src} alt="" fill sizes="76px" className="object-cover" />
                  </div>
                  <div className="lg:flex lg:flex-1 lg:items-baseline lg:justify-between lg:gap-6">
                    <h3
                      className={cn(
                        "text-[clamp(26px,2.9vw,42px)] transition-colors duration-500",
                        index === highlighted ? "lg:text-brand" : "lg:text-cocoa",
                      )}
                    >
                      {category.title}
                    </h3>
                    <p className="text-[16px] text-cocoa-soft max-lg:mt-1">{theme.ages}</p>
                  </div>
                </div>
                <ProgrammeLinks
                  programmes={getProgrammesByCategory(category.id)}
                  onPoint={(programme) => {
                    const { image } = programmeVisual(programme);
                    setPointed({ image, pathway: index });
                    setExtra((prev) => (prev.includes(image) ? prev : [...prev, image]));
                  }}
                />
              </div>
            );
          })}
          <p className="text-brand lg:hidden">
            <Link href="/our-programmes" className="link-line">
              Compare all {programmes.length} programmes
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
