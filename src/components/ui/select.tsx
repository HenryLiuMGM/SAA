import * as React from "react";
import { cn } from "@/lib/utils";

function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={cn(
        "flex h-12 w-full appearance-none rounded-xl border border-input bg-background bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat px-4 py-2 pr-11 text-[15px] text-foreground shadow-none transition-[color,box-shadow,border-color] outline-none hover:border-ink/35 focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/12 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
        "bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 viewBox=%270 0 24 24%27 stroke=%27%232a1f22%27 stroke-width=%272%27%3E%3Cpath stroke-linecap=%27round%27 stroke-linejoin=%27round%27 d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E')]",
        className,
      )}
      {...props}
    />
  );
}

export { Select };
