import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Suspense } from "react";
import { SiteAnalytics } from "@/components/site/analytics";
import { SiteLoader } from "@/components/site/site-loader";
import { GTM_ID } from "@/lib/analytics";
import { homeSeo, SHARE_IMAGE, SITE_NAME } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

// Display: chunky, characterful grotesque (variable opsz + width axes).
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

// Body: calm, highly legible sans that stays out of the display face's way.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: homeSeo.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: homeSeo.description,
  // Defaults for pages that don't build their own via pageMetadata().
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_SG",
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} h-full antialiased`}
    >
      {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
      <body className="flex min-h-full flex-col font-sans">
        <SiteLoader />
        {children}
        {/* Scroll-reveal content starts hidden for JS users only. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Suspense fallback={null}>
          <SiteAnalytics />
        </Suspense>
      </body>
    </html>
  );
}
