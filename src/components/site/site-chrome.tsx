import { Suspense } from "react";
import { MotionProviders } from "@/components/motion/providers";
import { JsonLd } from "@/components/site/json-ld";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";
import { organizationJsonLd } from "@/lib/structured-data";

/** Header, footer, WhatsApp button and business schema shared by site pages and the 404 page. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <MotionProviders>
      <div className="flex min-h-full flex-1 flex-col bg-background">
        <JsonLd data={organizationJsonLd()} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Suspense fallback={null}>
          <WhatsAppFab />
        </Suspense>
      </div>
    </MotionProviders>
  );
}
