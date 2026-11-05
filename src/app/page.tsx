import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7FA] px-6">
      <main className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <p className="mb-4 text-sm font-medium tracking-wide text-[#674FA7]">
          Speech Academy Asia – Upper Thomson
        </p>
        <h1 className="mb-4 text-[40px] font-bold leading-[1.2] text-[#1A1A1A]">
          SAA-UT Website
        </h1>
        <p className="mb-8 text-base leading-[1.6] text-[#6B7280]">
          Website revamp prototype. Open the welcome page to preview the first
          screen.
        </p>
        <Button
          render={<Link href="/welcome-page" />}
          nativeButton={false}
          size="lg"
          className="h-auto rounded-[999px] bg-[#674FA7] px-[18px] py-[10px] text-base font-medium text-white"
        >
          Go to welcome page
        </Button>
      </main>
    </div>
  );
}
