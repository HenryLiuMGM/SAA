import type { Metadata } from "next";
import { Geist_Mono, Playfair_Display, Quicksand } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Suspense } from "react";
import { SiteAnalytics } from "@/components/site/analytics";
import { GTM_ID } from "@/lib/analytics";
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

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Public Speaking & Learning at Upper Thomson | Speech Academy Asia",
    template: "%s | Speech Academy Asia – UT",
  },
  description:
    "Explore public speaking, early learning, academic coaching and future skills at Speech Academy Asia Upper Thomson, in collaboration with M & A Education.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${quicksand.variable} ${geistMono.variable} h-full antialiased`}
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
