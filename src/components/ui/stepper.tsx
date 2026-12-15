"use client"

import * as React from "react"
import { cn } from "cn"
import { Check } from "lucide-react"

type StepStatus = "completed" | "active" | "upcoming"

const StepperContext = React.createContext<{
  value: number
  orientation: "horizontal" | "vertical"
  onValueChange?: (step: number) => void
}>({
  value: 0,
  orientation: "horizontal",
})

const StepperItemContext = React.createContext<{
  step: number
  status: StepStatus
}>({
  step: 0,
  status: "upcoming",
})

/** 다단계 흐름을 표시하고 단계 전환을 돕는 스텝퍼 컨테이너. */
function Stepper({
  value = 0,
  onValueChange,
  orientation = "horizontal",
  className,
  children,
  ...props
}: React.ComponentProps<"ol"> & {
  value?: number
  onValueChange?: (step: number) => void
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <StepperContext.Provider value={{ value, orientation, onValueChange }}>
      <ol
        data-slot="stepper"
        data-orientation={orientation}
        className={cn(
          "flex w-full min-w-0",
          orientation === "vertical"
            ? "flex-col gap-3"
            : "flex-col gap-3 sm:flex-row sm:items-center sm:gap-2",
          className
        )}
        {...props}
      >
        {children}
      </ol>
    </StepperContext.Provider>
  )
}

function StepperItem({
  step,
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { step: number }) {
  const { value, orientation } = React.useContext(StepperContext)
  const status: StepStatus =
    step < value ? "completed" : step === value ? "active" : "upcoming"

  return (
    <StepperItemContext.Provider value={{ step, status }}>
      <li
        data-slot="stepper-item"
        data-state={status}
        className={cn(
          "group/step relative flex min-w-0",
          orientation === "vertical"
            ? "items-start gap-3"
            : "flex-1 items-center gap-2 sm:flex-col sm:items-stretch",
          className
        )}
        {...props}
      >
        {children}
      </li>
    </StepperItemContext.Provider>
  )
}

function StepperTrigger({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const { onValueChange } = React.useContext(StepperContext)
  const { step, status } = React.useContext(StepperItemContext)

  return (
    <button
      type="button"
      data-slot="stepper-trigger"
      aria-current={status === "active" ? "step" : undefined}
      onClick={(e) => {
        onClick?.(e)
        onValueChange?.(step)
      }}
      className={cn(
        "flex min-w-0 items-center gap-2.5 rounded-xl p-1 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98]",
        onValueChange ? "cursor-pointer hover:bg-surface-subtle/80" : "cursor-default",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

function StepperIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  const { step, status } = React.useContext(StepperItemContext)

  return (
    <span
      data-slot="stepper-indicator"
      className={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors duration-150",
        status === "completed" && "bg-primary text-primary-foreground",
        status === "active" && "bg-accent text-accent-foreground ring-2 ring-primary/45",
        status === "upcoming" && "bg-surface-subtle text-muted-foreground ring-1 ring-border",
        className
      )}
      {...props}
    >
      {children ?? (status === "completed" ? <Check className="size-3.5" /> : step + 1)}
    </span>
  )
}

function StepperTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="stepper-title"
      className={cn(
        "block truncate text-xs font-semibold text-foreground group-data-[state=upcoming]/step:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function StepperDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="stepper-description"
      className={cn("block truncate text-[11px] text-muted-foreground", className)}
      {...props}
    />
  )
}

function StepperSeparator({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = React.useContext(StepperContext)
  const { status } = React.useContext(StepperItemContext)

  return (
    <div
      data-slot="stepper-separator"
      aria-hidden
      className={cn(
        "transition-colors duration-150",
        orientation === "vertical"
          ? "ml-3.5 h-5 w-px"
          : "hidden h-px flex-1 sm:block",
        status === "completed" ? "bg-primary" : "bg-border",
        className
      )}
      {...props}
    />
  )
}

export {
  Stepper,
  StepperItem,
  StepperTrigger,
  StepperIndicator,
  StepperTitle,
  StepperDescription,
  StepperSeparator,
}
