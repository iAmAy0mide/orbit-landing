import { cn } from "@/lib/cn"
import { HTMLAttributes } from "react"

interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?:       "section" | "div" | "article"
  dark?:     boolean
  tinted?:   boolean
  contained?: boolean
}

export function Section({
  as: Tag = "section",
  dark = false,
  tinted = false,
  contained = true,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Tag
      className={cn(
        "w-full py-24 relative",
        dark   && "bg-dark text-white",
        tinted && "bg-accent-subtle",
        !dark && !tinted && "bg-surface-raised",
        className
      )}
      {...props}
    >
      {contained ? (
        <div className="mx-auto w-full max-w-280 px-6 lg:px-8">
          {children}
        </div>
      ) : children}
    </Tag>
  )
}