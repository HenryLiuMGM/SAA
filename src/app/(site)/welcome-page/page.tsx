import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: "Welcome",
  description:
    "Welcome to Speech Academy Asia Upper Thomson. Start your communication journey with us.",
};

export default function WelcomePage() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(181,18,50,0.08)_0%,_transparent_55%),linear-gradient(180deg,#FFF5F6_0%,#FFFFFF_48%,#FFFFFF_100%)]"
      />
      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24">
        <p className="animate-welcome-fade-in mb-6 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
          Speech Academy Asia
          <span className="mt-2 block text-[25px] font-semibold text-primary sm:text-[28px]">
            Upper Thomson
          </span>
        </p>

        <h1 className="animate-welcome-fade-up mb-4 font-heading text-[32px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground [animation-delay:120ms] sm:text-[40px] sm:leading-[1.06]">
          Welcome
        </h1>

        <p className="animate-welcome-fade-up mb-4 max-w-xl text-base leading-[1.65] text-muted-foreground [animation-delay:240ms]">
          Build confidence and communication skills in a warm, supportive
          learning space designed for every voice.
        </p>
        <p className="animate-welcome-fade-up mb-10 text-sm text-muted-foreground [animation-delay:280ms]">
          {siteConfig.collaboration}
        </p>

        <div className="animate-welcome-fade-up flex flex-wrap items-center justify-center gap-3 [animation-delay:360ms]">
          <EnquireCta label="Speak With Our Team" size="lg" />
          <Button
            render={<Link href="/our-programmes" />}
            nativeButton={false}
            variant="outline"
            size="lg"
          >
            Explore Our Programmes
          </Button>
        </div>
      </div>
    </section>
  );
}
