import * as React from "react"
import { cn } from "cn"
import { Search, X } from "lucide-react"

import { Kbd } from "@/components/ui/kbd"

/** 지우기 버튼과 단축키 배지를 포함한 검색 입력 필드. */
function SearchField({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  placeholder = "검색…",
  shortcut,
  clearLabel = "검색어 지우기",
  disabled,
  className,
  inputClassName,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "onSubmit"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSubmit?: (value: string) => void
  shortcut?: string
  clearLabel?: string
  inputClassName?: string
}) {
  const [innerValue, setInnerValue] = React.useState(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : innerValue

  const updateValue = (next: string) => {
    if (!controlled) setInnerValue(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="search-field"
      className={cn(
        "group/search-field relative flex h-9 w-full min-w-0 items-center rounded-[var(--radius-field,var(--radius))] border border-input/85 bg-card shadow-[var(--shadow-field)] transition-[border-color,background-color,box-shadow] duration-150 hover:border-foreground/25 focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/35 dark:border-border dark:bg-surface-subtle/90",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <Search
        className="pointer-events-none ml-3 size-4 shrink-0 text-muted-foreground"
        aria-hidden
      />
      <input
        type="search"
        value={current}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => updateValue(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e)
          if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            onSubmit?.(current)
          }
        }}
        className={cn(
          "h-full w-full min-w-0 flex-1 bg-transparent px-2 text-base text-foreground outline-none placeholder:text-muted-foreground/80 md:text-sm [&::-webkit-search-cancel-button]:hidden",
          inputClassName
        )}
        {...props}
      />
      {current ? (
        <button
          type="button"
          aria-label={clearLabel}
          disabled={disabled}
          onClick={() => updateValue("")}
          className="mr-1.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.94]"
        >
          <X className="size-3.5" />
        </button>
      ) : shortcut ? (
        <span className="mr-2 shrink-0">
          <Kbd>{shortcut}</Kbd>
        </span>
      ) : null}
    </div>
  )
}

export { SearchField }
