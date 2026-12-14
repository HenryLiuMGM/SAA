import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-full border border-transparent bg-clip-padding font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:ring-offset-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-500 hover:[&_svg]:translate-x-0.5 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-[0_16px_32px_-14px_rgba(181,18,50,0.6)]",
        outline:
          "border-ink/20 bg-transparent text-ink hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white aria-expanded:bg-ink aria-expanded:text-white",
        secondary:
          "bg-blush text-ink hover:-translate-y-0.5 hover:bg-stone aria-expanded:bg-stone",
        ghost:
          "text-ink hover:bg-blush aria-expanded:bg-blush",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:ring-destructive/20",
        link: "rounded-none px-0 text-primary underline-offset-4 hover:underline",
        /** White CTA for brand-red or ink panels */
        onBrand:
          "bg-white text-brand hover:-translate-y-0.5 hover:bg-blush focus-visible:ring-white/50",
        /** Outline CTA for brand-red or ink panels */
        onBrandOutline:
          "border-white/45 bg-transparent text-white hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-ink focus-visible:ring-white/40",
      },
      size: {
        default: "h-12 gap-2.5 px-6 text-[15px]",
        xs: "h-8 gap-1 px-3 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-10 gap-2 px-[18px] text-[14px] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-14 gap-3 px-7 text-[15px]",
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
