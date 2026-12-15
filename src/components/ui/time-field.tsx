"use client"

import * as React from "react"
import { cn } from "cn"
import { Clock } from "lucide-react"

function parseTimeString(raw: string): { hour: number; minute: number } {
  const m = raw.match(/^(\d{1,2}):(\d{1,2})$/)
  if (!m) return { hour: 9, minute: 30 }
  const h = Math.min(23, Math.max(0, Number(m[1])))
  const min = Math.min(59, Math.max(0, Number(m[2])))
  return { hour: Number.isFinite(h) ? h : 9, minute: Number.isFinite(min) ? min : 30 }
}

function formatTimeString(hour: number, minute: number): string {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`
}

/** 시·분과 오전/오후를 키보드·클릭으로 조절하는 시간 입력 필드. */
function TimeField({
  value,
  defaultValue = "09:30",
  onValueChange,
  hourCycle = 12,
  disabled = false,
  className,
  "aria-label": ariaLabel = "시간 입력",
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  hourCycle?: 12 | 24
  disabled?: boolean
  className?: string
  "aria-label"?: string
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : innerValue
  const { hour, minute } = parseTimeString(current)

  const commit = (nextH: number, nextM: number) => {
    const h = ((nextH % 24) + 24) % 24
    const m = ((nextM % 60) + 60) % 60
    const next = formatTimeString(h, m)
    if (!controlled) setInnerValue(next)
    onValueChange?.(next)
  }

  const isPm = hour >= 12
  const displayHour = hourCycle === 12 ? (hour % 12 === 0 ? 12 : hour % 12) : hour

  const handleHourInput = (raw: string) => {
    const digits = raw.replace(/\D/g, "")
    if (!digits) return
    const num = Number(digits.slice(-2))
    if (hourCycle === 12) {
      const clamped = Math.min(12, Math.max(1, num))
      const next24 = isPm ? (clamped === 12 ? 12 : clamped + 12) : clamped === 12 ? 0 : clamped
      commit(next24, minute)
    } else {
      commit(Math.min(23, Math.max(0, num)), minute)
    }
  }

  const handleMinuteInput = (raw: string) => {
    const digits = raw.replace(/\D/g, "")
    if (!digits) return
    const num = Math.min(59, Math.max(0, Number(digits.slice(-2))))
    commit(hour, num)
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-slot="time-field"
      className={cn(
        "inline-flex h-9 w-full min-w-0 items-center gap-1 rounded-[var(--radius-field,var(--radius))] border border-input/85 bg-card px-2.5 text-sm shadow-[var(--shadow-field)] transition-[border-color,background-color,box-shadow] duration-150 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/35 hover:border-foreground/25 dark:border-border dark:bg-surface-subtle/90",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <Clock className="mr-1 size-4 shrink-0 text-muted-foreground" aria-hidden />

      {hourCycle === 12 && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => commit(isPm ? hour - 12 : hour + 12, minute)}
          className="rounded-md bg-surface-subtle px-1.5 py-0.5 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.96]"
          aria-label="오전 오후 전환"
        >
          {isPm ? "오후" : "오전"}
        </button>
      )}

      <input
        type="text"
        inputMode="numeric"
        aria-label="시"
        disabled={disabled}
        value={String(displayHour).padStart(2, "0")}
        onChange={(e) => handleHourInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp") {
            e.preventDefault()
            commit(hour + 1, minute)
          } else if (e.key === "ArrowDown") {
            e.preventDefault()
            commit(hour - 1, minute)
          }
        }}
        className="w-7 rounded-md bg-transparent py-0.5 text-center font-mono text-sm font-medium text-foreground tabular-nums outline-none focus:bg-accent focus:text-accent-foreground"
      />

      <span className="font-mono text-sm text-muted-foreground select-none">:</span>

      <input
        type="text"
        inputMode="numeric"
        aria-label="분"
        disabled={disabled}
        value={String(minute).padStart(2, "0")}
        onChange={(e) => handleMinuteInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp") {
            e.preventDefault()
            commit(hour, minute + 5)
          } else if (e.key === "ArrowDown") {
            e.preventDefault()
            commit(hour, minute - 5)
          }
        }}
        className="w-7 rounded-md bg-transparent py-0.5 text-center font-mono text-sm font-medium text-foreground tabular-nums outline-none focus:bg-accent focus:text-accent-foreground"
      />
    </div>
  )
}

export { TimeField }
