import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Welcome",
  description:
    "Welcome to Speech Academy Asia – Upper Thomson. Start your communication journey with us.",
};

export default function WelcomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(240,196,48,0.28)_0%,_transparent_55%),linear-gradient(180deg,#FFF9E8_0%,#FFFFFF_48%,#F5F7FA_100%)]"
      />
      <div
        aria-hidden
        className="animate-welcome-soft-pulse pointer-events-none absolute -top-24 right-[-8%] h-72 w-72 rounded-full bg-[#F0C430]/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-10%] left-[-6%] h-80 w-80 rounded-full bg-[#674FA7]/12 blur-3xl"
      />

      <header className="relative z-10 bg-[#F0C430] px-6 py-4 shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
          <p className="text-sm font-medium tracking-wide text-[#1A1A1A]">
            Speech Academy Asia
          </p>
          <Link
            href="/"
            className="text-sm font-medium text-[#674FA7] transition-opacity hover:opacity-80"
          >
            Home
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-6 py-16">
        <section className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
          <p className="animate-welcome-fade-in mb-6 text-[40px] font-bold leading-[1.2] tracking-tight text-[#1A1A1A] sm:text-5xl">
            Speech Academy Asia
            <span className="mt-2 block text-2xl font-semibold text-[#674FA7] sm:text-[32px]">
              Upper Thomson
            </span>
          </p>

          <h1 className="animate-welcome-fade-up mb-4 text-[32px] font-semibold leading-[1.2] text-[#1A1A1A] [animation-delay:120ms] sm:text-[40px]">
            Welcome
          </h1>

          <p className="animate-welcome-fade-up mb-10 max-w-xl text-base leading-[1.6] text-[#6B7280] [animation-delay:240ms] sm:text-lg">
            Build confidence and communication skills in a warm, supportive
            learning space designed for every voice.
          </p>

          <div className="animate-welcome-fade-up flex flex-wrap items-center justify-center gap-4 [animation-delay:360ms]">
            <Button
              render={<Link href="/" />}
              nativeButton={false}
              size="lg"
              className="h-auto rounded-[999px] bg-[#674FA7] px-[18px] py-[10px] text-base font-medium text-white shadow-[0_2px_6px_rgba(0,0,0,0.06)] transition hover:bg-[#574193] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
            >
              Get started
            </Button>
            <Button
              render={<Link href="/" />}
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-auto rounded-[999px] border-[#D1D5DB] bg-white px-[18px] py-[10px] text-base font-medium text-[#674FA7] transition hover:border-[#674FA7] hover:bg-[#F5F7FA]"
            >
              Learn more
            </Button>
          </div>
        </section>
      </main>

      <footer className="relative z-10 bg-[#F0C430] px-6 py-4">
        <p className="mx-auto max-w-5xl text-center text-xs text-[#1A1A1A]/80">
          © 2026 Speech Academy Asia – Upper Thomson
        </p>
      </footer>
    </div>
  );
}
