import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-transparent bg-clip-padding font-heading font-semibold tracking-[-0.01em] whitespace-nowrap outline-none select-none transition-[transform,background-color,color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus-visible:ring-4 focus-visible:ring-ring/35 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_12px_24px_-12px_rgb(181_18_50/0.7)] hover:scale-[1.04] hover:bg-wine",
        outline:
          "border-primary/25 bg-white text-primary hover:scale-[1.04] hover:border-primary hover:bg-petal aria-expanded:bg-petal",
        secondary:
          "bg-petal text-wine hover:scale-[1.04] hover:bg-rose aria-expanded:bg-rose",
        ghost:
          "text-foreground hover:bg-petal hover:text-wine aria-expanded:bg-petal",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:ring-destructive/20",
        link: "rounded-none border-0 text-primary underline-offset-4 hover:underline",
        /** White CTA for brand-red panels */
        onBrand:
          "bg-white text-brand shadow-[0_12px_24px_-12px_rgb(74_8_21/0.6)] hover:scale-[1.04] hover:bg-petal focus-visible:ring-white/50",
        /** Outline CTA for brand-red panels */
        onBrandOutline:
          "border-white/60 bg-transparent text-white hover:scale-[1.04] hover:border-white hover:bg-white/12 focus-visible:ring-white/40",
      },
      size: {
        default:
          "h-12 min-h-12 gap-2.5 px-6 text-[15px] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-3",
        xs: "h-8 min-h-8 gap-1 px-3 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-10 min-h-10 gap-1.5 px-4 text-[14px] has-data-[icon=inline-end]:pr-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-14 min-h-14 gap-3 px-7 text-[16px] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-4",
        icon: "size-11",
        "icon-xs": "size-8 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
