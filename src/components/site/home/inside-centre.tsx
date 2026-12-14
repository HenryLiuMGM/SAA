import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { lorem } from "@/lib/design";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Four speech bubbles whose tight corners meet in the middle. */
const photos = [
  {
    src: "/images/site/discover-our-story-3.webp",
    alt: "Students and an educator smiling together on a bench",
    corner: "bubble--br",
    position: "object-[40%_50%]",
  },
  {
    src: "/images/site/discover-out-story.webp",
    alt: "Students cheering outside the centre during an open house",
    corner: "bubble--bl",
    position: "object-[20%_80%]",
  },
  {
    src: "/images/site/whatsapp-image-2026-10-21-at-1-06-47-pm-1.jpeg",
    alt: "A student reading to a small group in a circle",
    corner: "bubble--tr",
    position: "object-center",
  },
  {
    src: "/images/site/vibrant-left.webp",
    alt: "Two students smiling with a trophy after a showcase",
    corner: "bubble--tl",
    position: "object-[50%_35%]",
  },
];

const instagram = siteConfig.social.find((channel) => channel.label === "Instagram");

export function InsideCentre() {
  return (
    <section aria-labelledby="inside-heading" className="section-pad bg-white">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2 id="inside-heading" className="text-cocoa">
              Inside the centre
            </h2>
            <p className="lede mt-4">{lorem.short}</p>
          </div>
          {instagram ? (
            <p className="text-brand">
              <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="link-line">
                More photos on Instagram
              </a>
            </p>
          ) : null}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-4 lg:grid-cols-[1.45fr_1fr] lg:grid-rows-[clamp(380px,33vw,500px)_clamp(320px,28vw,420px)]">
          {photos.map((photo, index) => (
            <Reveal key={photo.src} delay={(index % 2) * 0.08}>
              <div className={cn("bubble aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full", photo.corner)}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 780px"
                  className={cn("object-cover", photo.position)}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
