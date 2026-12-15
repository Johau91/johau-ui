import type * as React from "react"
import { cn } from "cn"

const sizeMap = {
  sm: { px: 36, stroke: 3.5, text: "text-[10px]" },
  default: { px: 52, stroke: 4.5, text: "text-xs" },
  lg: { px: 72, stroke: 5.5, text: "text-sm" },
} as const

const variantStrokeMap = {
  default: "stroke-primary",
  success: "stroke-success",
  warning: "stroke-warning",
  destructive: "stroke-destructive",
} as const

/** 원형 진행률 표시기. */
function ProgressCircle({
  value,
  max = 100,
  size = "default",
  strokeWidth,
  variant = "default",
  showValue = true,
  label,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  value: number
  max?: number
  size?: "sm" | "default" | "lg"
  strokeWidth?: number
  variant?: "default" | "success" | "warning" | "destructive"
  showValue?: boolean
  label?: React.ReactNode
}) {
  const safeMax = max > 0 ? max : 100
  const clamped = Math.min(Math.max(value, 0), safeMax)
  const ratio = clamped / safeMax
  const percent = Math.round(ratio * 100)

  const spec = sizeMap[size]
  const sw = strokeWidth ?? spec.stroke
  const center = spec.px / 2
  const radius = Math.max(center - sw / 2, 1)
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - ratio)

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      data-slot="progress-circle"
      data-size={size}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center select-none",
        className
      )}
      style={{ width: spec.px, height: spec.px }}
      {...props}
    >
      <svg
        width={spec.px}
        height={spec.px}
        viewBox={`0 0 ${spec.px} ${spec.px}`}
        className="-rotate-90"
        aria-hidden
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={sw}
          className="stroke-surface-subtle dark:stroke-surface-raised"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          strokeWidth={sw}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn(
            "transition-[stroke-dashoffset] duration-300",
            variantStrokeMap[variant]
          )}
        />
      </svg>
      {(label !== undefined || showValue) && (
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center font-semibold tracking-tight text-foreground tabular-nums",
            spec.text
          )}
        >
          {label !== undefined ? label : `${percent}%`}
        </span>
      )}
    </div>
  )
}

export { ProgressCircle }
