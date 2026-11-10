import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(ellipse_at_top_right,_rgba(181,18,50,0.08)_0%,_transparent_60%)]"
      />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-medium text-primary">
            {siteConfig.brands.primary.name} + {siteConfig.brands.partner.name}
          </p>
          <h1 className="mb-5 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
            Learning That Builds Confidence and Possibility
          </h1>
          <p className="mb-4 max-w-xl text-base leading-[1.65] text-muted-foreground">
            Discover public speaking, early learning, academic support and future
            skills at Upper Thomson. Together with M & A Education, we help
            children, young people and adults explore a suitable next step.
          </p>
          <p className="mb-8 text-sm text-muted-foreground">
            {siteConfig.collaboration}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              render={<Link href="/our-programmes" />}
              nativeButton={false}
              size="lg"
            >
              Explore Our Programmes
            </Button>
            <EnquireCta
              label="Speak With Our Team"
              variant="outline"
              size="lg"
            />
          </div>
          <p className="mt-8 rounded-lg border border-border bg-blush px-4 py-3 text-sm text-foreground">
            Phase 1 foundations are live: dual-logo shell, navigation and
            enquiry/WhatsApp pattern. Full homepage sections arrive in a later
            batch.
          </p>
        </div>
        <div className="editorial-edge relative min-h-[280px] rounded-xl border border-border bg-blush p-8">
          <div className="absolute inset-4 rounded-[calc(var(--radius-lg)-2px)] border border-primary/10" />
          <div className="relative flex h-full min-h-[240px] flex-col justify-end">
            <p className="font-heading text-2xl font-semibold tracking-[-0.04em] text-foreground">
              Upper Thomson
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Classroom photography placeholder — authentic learning imagery will
              replace this panel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
