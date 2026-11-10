import { DualLogo } from "@/components/site/dual-logo";
import { EnquireCta } from "@/components/site/enquire-cta";
import { MobileNav } from "@/components/site/mobile-nav";
import { SiteNav } from "@/components/site/site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <DualLogo priority size="header" />
        <div className="flex items-center gap-2 sm:gap-3">
          <SiteNav />
          <div className="hidden sm:block">
            <EnquireCta label="Enquire" size="sm" />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
