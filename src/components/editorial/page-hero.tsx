import type { CSSProperties, ReactNode } from "react";
import { Doodle } from "@/components/editorial/doodle";
import { EdImage } from "@/components/editorial/ed-image";
import { Lines } from "@/components/editorial/lines";

type Photo = {
  src: string;
  alt: string;
  /** Position, size and shape inside the 460px collage. */
  className: string;
  imageClassName?: string;
};

/**
 * Opening section for inner pages: headline and lede on the left, a small
 * photo collage with a pen doodle on the right (desktop only, as on the
 * programmes and contact pages).
 */
export function PageHero({
  lines,
  lede,
  photos,
  doodle,
  phonePhoto = false,
  children,
}: {
  lines: ReactNode[];
  lede: string;
  photos: Photo[];
  doodle: { variant: "speech" | "burst" | "star" | "loop"; className: string };
  /** Show the first photo under the copy on small screens too. */
  phonePhoto?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="ed-container grid gap-12 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20">
      <div>
        <Lines
          as="h1"
          mode="hero"
          className="ed-display text-[clamp(2.75rem,6.4vw,6rem)] text-ink"
          lines={lines}
        />
        <p
          className="ed-body hero-fade mt-8 text-[18px] leading-relaxed"
          style={{ "--d": "500ms" } as CSSProperties}
        >
          {lede}
        </p>
        {children ? (
          <div
            className="hero-fade mt-9 flex flex-wrap items-center gap-3"
            style={{ "--d": "650ms" } as CSSProperties}
          >
            {children}
          </div>
        ) : null}
      </div>
      {phonePhoto ? (
        <EdImage
          src={photos[0].src}
          alt={photos[0].alt}
          sizes="(min-width: 1024px) 1px, 120vw"
          delay={200}
          className="aspect-[5/4] rounded-[28px] rounded-tr-[120px] sm:aspect-[16/9] lg:hidden"
          imageClassName={photos[0].imageClassName}
        />
      ) : null}
      <div className="relative hidden h-[460px] lg:block">
        {photos.map((photo, index) => (
          <EdImage
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            // Desktop only; the 1px fallback keeps phones on the smallest file.
            sizes="(min-width: 1024px) 34vw, 1px"
            eager
            className={`absolute ${photo.className}`}
            imageClassName={photo.imageClassName}
            delay={200 + index * 220}
          />
        ))}
        <Doodle variant={doodle.variant} delay={1300} className={doodle.className} />
      </div>
    </section>
  );
}
