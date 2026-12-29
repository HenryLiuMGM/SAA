import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/lib/site";
import { safeNextPath, STAGING_LOGIN_SUBMIT_PATH } from "@/lib/staging-login";

export const metadata: Metadata = {
  title: { absolute: "Staging site login" },
  robots: { index: false, follow: false },
};

type LoginProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function StagingLoginPage({ searchParams }: LoginProps) {
  const { primary } = siteConfig.brands;

  return (
    <main className="flex min-h-svh flex-1 items-center justify-center bg-blush px-5 py-12">
      <div className="w-full max-w-[420px] rounded-[28px] bg-white p-7 sm:p-10">
        <Image
          src={primary.logoSrc}
          alt={primary.logoAlt}
          width={114}
          height={48}
          preload
          loading="eager"
          className="h-12 w-auto object-contain"
        />
        <h1 className="mt-8 font-display text-[2rem] leading-[1.1] text-ink">Staging site</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">
          Enter the shared password to preview the website.
        </p>
        <Suspense fallback={null}>
          <LoginForm searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function LoginForm({ searchParams }: LoginProps) {
  const { error, next } = await searchParams;
  const failed = Boolean(error);

  return (
    <form method="post" action={STAGING_LOGIN_SUBMIT_PATH} className="mt-7 grid gap-5">
      <input type="hidden" name="next" value={safeNextPath(next)} />
      <div className="grid gap-2">
        <Label htmlFor="staging-password">Password</Label>
        <Input
          id="staging-password"
          name="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          aria-invalid={failed}
          aria-describedby={failed ? "staging-password-error" : undefined}
        />
        {failed ? (
          <p id="staging-password-error" role="alert" className="text-[14px] text-destructive">
            That password isn’t right. Please try again.
          </p>
        ) : null}
      </div>
      <Button type="submit" size="lg">
        Log in
      </Button>
    </form>
  );
}
