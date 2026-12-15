import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/** 시간순 활동·이력을 세로로 나열하는 타임라인 컨테이너. */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn("flex w-full min-w-0 flex-col", className)}
      {...props}
    />
  )
}

function TimelineItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="timeline-item"
      className={cn("group/tl relative flex gap-3 pb-4 last:pb-0", className)}
      {...props}
    />
  )
}

const timelineDotVariants = cva(
  "relative z-10 mt-1 flex size-2.5 shrink-0 items-center justify-center rounded-full ring-4 ring-background",
  {
    variants: {
      variant: {
        default: "bg-muted-foreground/50",
        primary: "bg-primary",
        success: "bg-success",
        warning: "bg-warning",
        destructive: "bg-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TimelineDot({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof timelineDotVariants>) {
  return (
    <span
      data-slot="timeline-dot"
      className={cn(timelineDotVariants({ variant }), className)}
      {...props}
    />
  )
}

function TimelineConnector({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="timeline-connector"
      className={cn(
        "absolute top-3.5 bottom-0 left-[4.5px] w-px bg-border group-last/tl:hidden",
        className
      )}
      {...props}
    />
  )
}

function TimelineContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  )
}

function TimelineHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="timeline-header"
      className={cn("flex flex-wrap items-center justify-between gap-2", className)}
      {...props}
    />
  )
}

function TimelineTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="timeline-title"
      className={cn("text-xs font-semibold text-foreground", className)}
      {...props}
    />
  )
}

function TimelineTime({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="timeline-time"
      className={cn("font-mono text-[11px] text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

function TimelineDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="timeline-description"
      className={cn("text-xs leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Timeline,
  TimelineItem,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineHeader,
  TimelineTitle,
  TimelineTime,
  TimelineDescription,
}
