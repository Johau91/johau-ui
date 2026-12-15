"use client"

import * as React from "react"
import { cn } from "cn"
import { format } from "date-fns"
import { ko } from "date-fns/locale"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

/** 단일 날짜 선택기. */
function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "날짜 선택",
  disabled,
  className,
}: {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [innerDate, setInnerDate] = React.useState<Date | undefined>(defaultValue)
  const controlled = value !== undefined
  const selected = controlled ? value : innerDate

  const handleSelect = (next: Date | undefined) => {
    if (!controlled) setInnerDate(next)
    onValueChange?.(next)
    if (next) setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            data-slot="date-picker"
            className={cn(
              "justify-start gap-2 font-normal tabular-nums",
              !selected && "text-muted-foreground",
              className
            )}
          />
        }
      >
        <CalendarIcon className="size-4 text-muted-foreground" aria-hidden />
        <span>
          {selected ? format(selected, "yyyy.MM.dd", { locale: ko }) : placeholder}
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-1">
        <Calendar
          mode="single"
          locale={ko}
          selected={selected}
          defaultMonth={selected}
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  )
}

/** 기간 날짜 선택기. 모바일 폭 안전을 위해 1개월 달력을 사용한다. */
function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "기간 선택",
  disabled,
  className,
}: {
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [innerRange, setInnerRange] = React.useState<DateRange | undefined>(
    defaultValue
  )
  const controlled = value !== undefined
  const range = controlled ? value : innerRange

  const handleSelect = (next: DateRange | undefined) => {
    if (!controlled) setInnerRange(next)
    onValueChange?.(next)
  }

  const labelText = range?.from
    ? range.to
      ? `${format(range.from, "yyyy.MM.dd", { locale: ko })} - ${format(range.to, "yyyy.MM.dd", { locale: ko })}`
      : format(range.from, "yyyy.MM.dd", { locale: ko })
    : placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            data-slot="date-range-picker"
            className={cn(
              "justify-start gap-2 font-normal tabular-nums",
              !range?.from && "text-muted-foreground",
              className
            )}
          />
        }
      >
        <CalendarIcon className="size-4 text-muted-foreground" aria-hidden />
        <span className="truncate">{labelText}</span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto p-1">
        <Calendar
          mode="range"
          locale={ko}
          selected={range}
          defaultMonth={range?.from}
          onSelect={handleSelect}
          numberOfMonths={1}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
