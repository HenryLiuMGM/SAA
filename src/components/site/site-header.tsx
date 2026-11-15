import { DualLogo } from "@/components/site/dual-logo";
import { EnquireCta } from "@/components/site/enquire-cta";
import { MobileNav } from "@/components/site/mobile-nav";
import { SiteNav } from "@/components/site/site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-[200] h-[var(--header-h)] border-b border-border bg-white/96 backdrop-blur-[18px]">
      <div className="mx-auto flex h-full w-full max-w-[1490px] items-center justify-between gap-4 px-[17px] sm:px-6 lg:px-[37px]">
        <DualLogo priority size="header" />
        <div className="flex items-center gap-2 sm:gap-3">
          <SiteNav />
          <div className="hidden sm:block">
            <EnquireCta label="Enquire ↗" size="sm" />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
