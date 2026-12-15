"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const DEFAULT_COLOR_SWATCHES = [
  { label: "에메랄드", value: "#109878" },
  { label: "민트", value: "#0f9f8e" },
  { label: "블루", value: "#3465d9" },
  { label: "인디고", value: "#6842d6" },
  { label: "라벤더", value: "#8a5cf5" },
  { label: "로즈", value: "#e14756" },
  { label: "테라코타", value: "#d6772a" },
  { label: "잉크", value: "#1f2422" },
] as const

/** 미리 정한 색상 칩 목록에서 하나를 고르는 스와치 선택기. */
function ColorSwatchPicker({
  colors = DEFAULT_COLOR_SWATCHES,
  value,
  onValueChange,
  className,
}: {
  colors?: readonly { label: string; value: string }[]
  value: string
  onValueChange: (value: string) => void
  className?: string
}) {
  const normalized = value.trim().toLowerCase()
  return (
    <div
      role="group"
      aria-label="추천 색상 칩"
      data-slot="color-swatch-picker"
      className={cn("flex flex-wrap items-center gap-2", className)}
    >
      {colors.map((item) => {
        const selected = item.value.toLowerCase() === normalized
        return (
          <button
            key={item.value}
            type="button"
            title={item.label}
            aria-label={`${item.label} (${item.value})`}
            aria-pressed={selected}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "size-6 shrink-0 rounded-full ring-1 ring-inset ring-foreground/15 transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.94]",
              selected
                ? "scale-110 ring-2 ring-foreground ring-offset-2 ring-offset-popover"
                : "hover:scale-105"
            )}
            style={{ backgroundColor: item.value }}
          />
        )
      })}
    </div>
  )
}

function isHexColor(raw: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(raw.trim())
}

/** 스와치 칩, HEX 입력, 시스템 색상 피커를 한 팝오버로 제공하는 색상 선택기. */
function ColorPicker({
  value,
  defaultValue = "#109878",
  onValueChange,
  colors = DEFAULT_COLOR_SWATCHES,
  label,
  disabled = false,
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  colors?: readonly { label: string; value: string }[]
  label?: string
  disabled?: boolean
  className?: string
}) {
  const [innerColor, setInnerColor] = React.useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : innerColor
  const [draft, setDraft] = React.useState(current)

  React.useEffect(() => {
    setDraft(current)
  }, [current])

  const commitColor = (next: string) => {
    if (!controlled) setInnerColor(next)
    setDraft(next)
    onValueChange?.(next)
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            data-slot="color-picker"
            className={cn("justify-between gap-2.5", className)}
          />
        }
      >
        <span className="flex items-center gap-2">
          <span
            className="size-4 shrink-0 rounded-full ring-1 ring-inset ring-foreground/15"
            style={{ backgroundColor: current }}
            aria-hidden
          />
          {label && <span className="text-xs font-medium">{label}</span>}
        </span>
        <span className="font-mono text-xs text-muted-foreground uppercase">{current}</span>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 gap-3">
        <ColorSwatchPicker colors={colors} value={current} onValueChange={commitColor} />
        <div className="flex items-center gap-2">
          <input
            type="color"
            aria-label="색상 선택"
            value={isHexColor(current) ? current : "#109878"}
            onChange={(e) => commitColor(e.target.value)}
            className="h-9 w-10 shrink-0 cursor-pointer rounded-[var(--radius-field,var(--radius))] border border-border bg-card p-1"
          />
          <Input
            aria-label="HEX 색상 코드"
            value={draft}
            onChange={(e) => {
              const v = e.target.value
              setDraft(v)
              if (isHexColor(v)) commitColor(v)
            }}
            placeholder="#109878"
            className="font-mono text-xs uppercase"
          />
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { ColorPicker, ColorSwatchPicker }
