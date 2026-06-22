import { cn } from "@/lib/cn"
import { ButtonHTMLAttributes, forwardRef } from "react"

type Variant = "primary" | "secondary" | "ghost" | "dark"
type Size    = "sm" | "md" | "lg"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?:    Size
}

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-bold shadow-[0_1px_2px_rgba(124,58,237,0.3),0_4px_12px_rgba(124,58,237,0.25)] hover:shadow-[0_1px_2px_rgba(124,58,237,0.4),0_6px_20px_rgba(124,58,237,0.35)] active:scale-[0.98]",
  secondary:
    "border border-secondary-border text-secondary-bold bg-surface hover:border-primary/40 hover:text-primary hover:bg-accent active:scale-[0.98]",
  ghost:
    "text-secondary hover:text-secondary-bold hover:bg-secondary-border/50 active:scale-[0.98]",
  dark:
    "bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm active:scale-[0.98]",
}

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-1.5 text-[13px] rounded-lg gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-7 py-3.5 text-[15px] rounded-2xl gap-2.5",
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center font-medium leading-none",
        "transition-all duration-200 cursor-pointer",
        "disabled:opacity-40 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
)

Button.displayName = "Button"
export { Button }