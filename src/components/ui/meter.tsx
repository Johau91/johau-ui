"use client"

import { Meter as MeterPrimitive } from "@base-ui/react/meter"
import { cn } from "cn"

function Meter({
  className,
  indicatorClassName,
  children,
  value,
  ...props
}: MeterPrimitive.Root.Props & { indicatorClassName?: string }) {
  return (
    <MeterPrimitive.Root
      value={value}
      data-slot="meter"
      className={cn("flex flex-wrap gap-2.5", className)}
      {...props}
    >
      {children}
      <MeterTrack>
        <MeterIndicator className={indicatorClassName} />
      </MeterTrack>
    </MeterPrimitive.Root>
  )
}

function MeterTrack({ className, ...props }: MeterPrimitive.Track.Props) {
  return (
    <MeterPrimitive.Track
      data-slot="meter-track"
      className={cn(
        "relative flex h-2 w-full items-center overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border/60",
        className,
      )}
      {...props}
    />
  )
}

function MeterIndicator({ className, ...props }: MeterPrimitive.Indicator.Props) {
  return (
    <MeterPrimitive.Indicator
      data-slot="meter-indicator"
      className={cn("h-full rounded-full bg-primary transition-[width] duration-300", className)}
      {...props}
    />
  )
}

function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function MeterValue({ className, ...props }: MeterPrimitive.Value.Props) {
  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      className={cn("ml-auto font-mono text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue }
