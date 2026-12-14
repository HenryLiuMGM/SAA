import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full rounded-xl border border-input bg-background px-4 py-2 text-[15px] text-foreground shadow-none transition-[color,box-shadow,border-color] outline-none placeholder:text-muted-foreground hover:border-ink/35 focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/12 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
