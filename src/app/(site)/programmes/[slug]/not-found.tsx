import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProgrammeNotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-7xl flex-col items-start justify-center px-0 py-20">
      <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
        Programme
      </p>
      <h1 className="mb-4 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
        Programme not found
      </h1>
      <p className="mb-8 max-w-xl text-base leading-[1.65] text-muted-foreground">
        That programme page is unavailable. Browse the directory to find a
        suitable learning pathway.
      </p>
      <Button render={<Link href="/our-programmes" />} nativeButton={false} size="lg">
        Explore Our Programmes
      </Button>
    </div>
  );
}
