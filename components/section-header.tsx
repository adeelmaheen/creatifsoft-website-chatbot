import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  className?: string
  titleClassName?: string
  subtitleClassName?: string
}

export function SectionHeader({ title, subtitle, className, titleClassName, subtitleClassName }: SectionHeaderProps) {
  return (
    <div className={cn("space-y-4 text-center", className)}>
      <h2 className={cn("text-3xl md:text-4xl lg:text-5xl font-bold text-balance", titleClassName)}>{title}</h2>
      {subtitle && (
        <p
          className={cn(
            "text-base md:text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed",
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
