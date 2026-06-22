import { cn } from "@/lib/cn"
import { HTMLAttributes } from "react"

type Variant = "primary" | "success" | "warning" | "danger" | "neutral" | "dark"

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant
}

const variants: Record<Variant, string> = {
  primary: "bg-primary-subtle text-primary border border-primary/20",
  success: "bg-success-subtle text-success border border-success/20",
  warning: "bg-warning-subtle text-warning border border-warning/20",
  danger:  "bg-danger-subtle  text-danger  border border-danger/20",
  neutral: "bg-secondary-subtle text-secondary border border-secondary-border",
  dark:    "bg-white/10 text-white border border-white/20",
}

export function Badge({ variant = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}