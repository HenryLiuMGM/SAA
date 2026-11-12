import Image from "next/image";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import {
  holidayBanner,
  homepageCopy,
  homepageImages,
  programmeCategories,
} from "@/lib/homepage";
import { logInfo } from "@/lib/logger";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function HomePage() {
  logInfo("home.view", {
    categoryCount: programmeCategories.length,
    holidayBanner: siteConfig.holidayProgrammesEnabled,
  });

  const {
    hero,
    pathways,
    howLearning,
    opportunities2027,
    insideOurWorld,
    beginJourney,
  } = homepageCopy;

  return (
    <div className="overflow-x-clip">
      {siteConfig.holidayProgrammesEnabled ? (
        <Link
          href={holidayBanner.href}
          className="block bg-primary px-0 py-3.5 text-center text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {holidayBanner.label}
        </Link>
      ) : null}

      {/* 1. Hero — Polpharma-level hierarchy, warm editorial split */}
      <section className="home-surface-warm relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-[color-mix(in_srgb,var(--brand)_5%,transparent)] blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-0 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <Reveal>
              <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                {hero.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mb-6 max-w-[14ch] font-heading text-[44px] font-semibold leading-[1.04] tracking-[-0.045em] text-foreground max-sm:text-[34px] sm:text-[48px]">
                {hero.title}
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <p className="mb-4 max-w-xl text-[17px] leading-[1.7] text-muted-foreground">
                {hero.supporting}
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="mb-10 text-sm leading-relaxed text-muted-foreground">
                {siteConfig.collaboration}
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="flex flex-wrap gap-3">
                <Button
                  render={<Link href={hero.primaryCta.href} />}
                  nativeButton={false}
                  size="lg"
                >
                  {hero.primaryCta.label}
                </Button>
                <EnquireCta
                  label={hero.secondaryCta.label}
                  variant="outline"
                  size="lg"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-6 -bottom-8 h-[72%] w-[78%] rounded-[28px] bg-[color-mix(in_srgb,var(--brand)_10%,transparent)]"
            />
            <div className="home-image-frame home-image-frame--full editorial-edge relative overflow-hidden rounded-[24px] border border-border bg-blush shadow-[0_20px_48px_rgba(181,18,50,0.12)]">
              <div className="relative aspect-video w-full">
                <Image
                  src={homepageImages.hero.src}
                  alt={homepageImages.hero.alt}
                  fill
                  priority
                  className="object-contain object-center"
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Pathways — Shopify Editions-style category organisation */}
      <section
        aria-labelledby="pathways-heading"
        className="home-surface-blush relative border-t border-border"
      >
        <div className="mx-auto w-full max-w-7xl px-0 py-20 sm:py-24">
          <Reveal className="mb-12 max-w-2xl">
            <h2
              id="pathways-heading"
              className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
            >
              {pathways.title}
            </h2>
            <p className="text-base leading-[1.7] text-muted-foreground">
              {pathways.supporting}
            </p>
          </Reveal>

          <ul className="grid grid-cols-6 gap-4 sm:gap-5">
            {programmeCategories.map((category, index) => (
              <Reveal
                as="li"
                key={category.id}
                delay={index * 70}
                className={cn(
                  "col-span-6 sm:col-span-3 lg:col-span-2",
                  index === 3 && "lg:col-start-2",
                )}
              >
                <Link
                  href={category.href}
                  className="home-pathway-card group editorial-edge flex h-full flex-col rounded-2xl border border-border bg-background/95 px-6 py-7 backdrop-blur-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span className="mb-5 font-heading text-[28px] font-semibold leading-none tracking-[-0.04em] text-[color-mix(in_srgb,var(--brand)_42%,transparent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 font-heading text-[22px] font-semibold leading-snug tracking-[-0.03em] text-foreground">
                    {category.title}
                  </h3>
                  <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    View programmes
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. How Learning Takes Shape — Get Blue journey clarity */}
      <section
        aria-labelledby="how-learning-heading"
        className="relative border-t border-border bg-background"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-0 py-20 sm:py-24 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
          <Reveal className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-5 -top-5 h-28 w-28 rounded-full bg-[color-mix(in_srgb,var(--brand)_8%,transparent)]"
            />
            <div className="home-image-frame editorial-edge relative overflow-hidden rounded-[24px] border border-border bg-blush shadow-[0_16px_40px_rgba(181,18,50,0.08)]">
              <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[360px]">
                <Image
                  src={homepageImages.candid.src}
                  alt={homepageImages.candid.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2
                id="how-learning-heading"
                className="mb-10 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
              >
                {howLearning.title}
              </h2>
            </Reveal>

            <ol className="home-step-rail space-y-0 pl-0">
              {howLearning.items.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={index * 90}
                  className="relative flex gap-5 pb-8 last:pb-0"
                >
                  <span
                    className="relative z-[1] flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background font-heading text-sm font-semibold text-primary shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="mb-2 text-xl font-semibold tracking-[-0.02em] text-foreground">
                      {item.title}
                    </h3>
                    <p className="max-w-md text-base leading-[1.7] text-muted-foreground">
                      {item.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. New Learning Opportunities for 2027 */}
      <section
        aria-labelledby="opportunities-2027-heading"
        className="relative border-t border-border"
      >
        <div className="mx-auto max-w-7xl px-0 py-16 sm:py-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-[linear-gradient(135deg,#fff5f6_0%,#ffffff_48%,#fff5f6_100%)] px-6 py-12 shadow-[0_16px_40px_rgba(181,18,50,0.07)] sm:px-10 sm:py-14 lg:px-14">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[color-mix(in_srgb,var(--brand)_10%,transparent)] blur-2xl"
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="mb-4 inline-flex rounded-pill border border-[color-mix(in_srgb,var(--brand)_22%,var(--border))] bg-background/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary shadow-[0_2px_6px_rgba(0,0,0,0.04)]">
                    {opportunities2027.badge}
                  </p>
                  <h2
                    id="opportunities-2027-heading"
                    className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
                  >
                    {opportunities2027.title}
                  </h2>
                  <p className="text-base leading-[1.7] text-muted-foreground">
                    {opportunities2027.supporting}
                  </p>
                </div>
                <Button
                  render={<Link href={opportunities2027.cta.href} />}
                  nativeButton={false}
                  size="lg"
                  className="shrink-0"
                >
                  {opportunities2027.cta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Inside Our World */}
      <section
        aria-labelledby="inside-world-heading"
        className="border-t border-border bg-background"
      >
        <div className="mx-auto w-full max-w-7xl px-0 py-20 sm:py-24">
          <Reveal className="mb-12 max-w-2xl">
            <h2
              id="inside-world-heading"
              className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
            >
              {insideOurWorld.title}
            </h2>
            <p className="mb-7 text-base leading-[1.7] text-muted-foreground">
              {insideOurWorld.supporting}
            </p>
            <ul className="flex flex-wrap gap-3">
              {insideOurWorld.links.map((link) => (
                <li key={link.href}>
                  <Button
                    render={<Link href={link.href} />}
                    nativeButton={false}
                    variant="outline"
                    size="default"
                  >
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          </Reveal>

          <ul className="grid gap-5 sm:grid-cols-3">
            {homepageImages.storyThumbs.map((thumb, index) => (
              <Reveal as="li" key={thumb.src} delay={index * 90}>
                <Link
                  href={thumb.href}
                  className="home-thumb-card group editorial-edge block overflow-hidden rounded-2xl border border-border bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="home-image-frame relative aspect-[4/3] bg-blush">
                    <Image
                      src={thumb.src}
                      alt={thumb.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-5 py-4">
                    <p className="text-sm font-semibold text-foreground">
                      {thumb.label}
                    </p>
                    <span
                      aria-hidden
                      className="text-primary transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Begin Your Learning Journey — enquiry journey close */}
      <section
        aria-labelledby="begin-journey-heading"
        className="home-surface-blush relative border-t border-border"
      >
        <div className="mx-auto max-w-7xl px-0 py-20 sm:py-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-border bg-background px-6 py-12 shadow-[0_16px_40px_rgba(181,18,50,0.08)] sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-primary"
              />
              <div className="max-w-2xl">
                <h2
                  id="begin-journey-heading"
                  className="mb-4 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[26px]"
                >
                  {beginJourney.title}
                </h2>
                <p className="text-base leading-[1.7] text-muted-foreground">
                  {beginJourney.supporting}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
                <EnquireCta label={beginJourney.ctaLabel} size="lg" />
                <Button
                  render={<Link href="/getting-started" />}
                  nativeButton={false}
                  variant="outline"
                  size="lg"
                >
                  Getting Started
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
