import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { X } from "lucide-react"

/** 태그 묶음 컨테이너. */
function TagGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="tag-group"
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  )
}

const tagVariants = cva(
  "inline-flex h-7 items-center gap-1 rounded-full border px-2.5 text-xs font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3",
  {
    variants: {
      variant: {
        default: "border-border bg-surface-subtle text-foreground",
        soft: "border-primary/20 bg-accent text-accent-foreground",
        outline: "border-border bg-card text-foreground",
        success: "border-success/25 bg-success/12 text-success",
        warning:
          "border-warning/35 bg-warning/20 text-warning-foreground dark:border-warning/25 dark:bg-warning/16 dark:text-warning",
        destructive: "border-destructive/25 bg-destructive/10 text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** 선택·제거가 가능한 태그 칩. 중첩 버튼을 피하기 위해 제거 버튼은 형제로 배치한다. */
function Tag({
  className,
  variant = "default",
  selected = false,
  onSelect,
  onRemove,
  removeLabel = "제거",
  children,
  ...props
}: Omit<React.ComponentProps<"span">, "onSelect"> &
  VariantProps<typeof tagVariants> & {
    selected?: boolean
    onSelect?: () => void
    onRemove?: () => void
    removeLabel?: string
  }) {
  const resolvedVariant = selected && variant === "default" ? "soft" : variant

  return (
    <span
      data-slot="tag"
      data-selected={selected || undefined}
      className={cn(
        tagVariants({ variant: resolvedVariant }),
        selected && "ring-1 ring-primary/30",
        onRemove && "pr-1",
        onSelect && !onRemove && "p-0",
        onSelect && onRemove && "pl-0",
        className
      )}
      {...props}
    >
      {onSelect ? (
        <button
          type="button"
          aria-pressed={selected}
          onClick={onSelect}
          className={cn(
            "inline-flex h-full items-center gap-1 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.97]",
            onRemove ? "pr-0.5 pl-2.5" : "px-2.5"
          )}
        >
          {children}
        </button>
      ) : (
        <span className="inline-flex items-center gap-1">{children}</span>
      )}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="inline-flex size-4.5 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.94]"
        >
          <X className="size-3" />
        </button>
      )}
    </span>
  )
}

export { TagGroup, Tag, tagVariants }
