import type { Metadata } from "next";
import { Playfair_Display, Quicksand } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Suspense } from "react";
import { SiteAnalytics } from "@/components/site/analytics";
import { GTM_ID } from "@/lib/analytics";
import { homeSeo, SHARE_IMAGE, SITE_NAME } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
      className={`${playfair.variable} ${quicksand.variable} h-full antialiased`}
    >
      {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <Suspense fallback={null}>
          <SiteAnalytics />
        </Suspense>
      </body>
    </html>
  );
}
