import Image from "next/image";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { ArrowChip } from "@/components/site/arrow-chip";
import { Button } from "@/components/ui/button";
import { lorem, pathwayThemes } from "@/lib/design";
import {
  getProgrammesByCategory,
  programmeCategories,
  programmes,
  type ProgrammeCategoryId,
} from "@/lib/programmes";
import { cn } from "@/lib/utils";

type TileSize = "big" | "small";

const layout: { id: ProgrammeCategoryId; size: TileSize; className: string }[] = [
  { id: "confident-communicators", size: "big", className: "md:col-span-2 lg:col-span-7 lg:row-span-2" },
  { id: "little-explorers", size: "small", className: "lg:col-span-5" },
  { id: "academic-growth", size: "small", className: "lg:col-span-5" },
  { id: "talent-milestones", size: "small", className: "lg:col-span-6" },
  { id: "future-skills", size: "small", className: "lg:col-span-6" },
];

function PathwayTile({ id, size }: { id: ProgrammeCategoryId; size: TileSize }) {
  const category = programmeCategories.find((c) => c.id === id)!;
  const theme = pathwayThemes[id];
  const count = getProgrammesByCategory(id).length;
  const big = size === "big";

  return (
    <Link
      href={`/our-programmes?pathway=${id}`}
      className={cn(
        "relative flex h-full overflow-hidden rounded-[32px] p-5 sm:rounded-[36px] sm:p-7",
        big ? "min-h-[460px] flex-col lg:min-h-[600px]" : "min-h-[240px] gap-5 sm:min-h-[280px]",
      )}
      style={{ background: theme.bg, color: theme.fg }}
    >
      <div className={cn("relative z-10 flex flex-col", big ? "order-2 mt-6 flex-1" : "flex-1")}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="sticker" style={{ background: theme.chip, color: theme.chipFg }}>
            {theme.ages}
          </span>
          <span className="text-[14px] font-semibold" style={{ color: theme.fgSoft }}>
            {count} programmes
          </span>
        </div>
        <div className="mt-auto pt-8">
          <h3
            className={cn(
              big ? "text-[clamp(34px,3.6vw,52px)]" : "text-[clamp(26px,2.4vw,34px)]",
              "leading-[1.02]",
            )}
          >
            {category.title}
          </h3>
          <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed" style={{ color: theme.fgSoft }}>
            {lorem.card}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "relative shrink-0 overflow-hidden",
          big
            ? "order-1 h-[46%] min-h-[220px] w-full rounded-[26px] lg:min-h-[300px]"
            : "w-[38%] max-w-[220px] self-stretch rounded-[24px]",
        )}
      >
        <Image
          src={theme.image.src}
          alt={theme.image.alt}
          fill
          sizes={big ? "(max-width: 1024px) 90vw, 700px" : "(max-width: 1024px) 40vw, 220px"}
          className={cn(
            "object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tile:scale-105",
            // Wide crop: keep the presenter's face in frame
            big && "object-[50%_22%]",
          )}
        />
      </div>
    </Link>
  );
}

export function PathwaysBento() {
  return (
    <section id="programmes" aria-labelledby="pathways-heading" className="section-pad relative">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <p className="kicker">Our programmes</p>
            <h2 id="pathways-heading" className="mt-5 max-w-[16ch] text-cocoa">
              Five pathways, one place to grow
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col items-start gap-5 lg:items-end lg:text-right">
            <p className="lede lg:max-w-[40ch]">{lorem.short}</p>
            <Button render={<Link href="/our-programmes" />} nativeButton={false} variant="secondary">
              See all {programmes.length} programmes
              <ArrowChip tone="brand" />
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-12">
          {layout.map((tile) => (
            <StaggerItem key={tile.id} className={tile.className}>
              <TiltCard className="group/tile h-full" cursorLabel="Explore" tilt={4}>
                <PathwayTile id={tile.id} size={tile.size} />
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
