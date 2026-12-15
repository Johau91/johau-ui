"use client"

import * as React from "react"
import { cn } from "cn"
import { FileText, Upload, X } from "lucide-react"

export type UploadedFileItem = {
  id: string
  name: string
  size: number
  type?: string
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** 파일 업로드 루트 컨테이너. */
function FileUpload({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="file-upload"
      className={cn("flex w-full min-w-0 flex-col gap-2.5", className)}
      {...props}
    />
  )
}

/** 드래그 앤 드롭과 파일 선택 창을 지원하는 업로드 영역. */
function FileUploadDropzone({
  onFilesAdded,
  accept,
  multiple = true,
  maxSizeLabel = "최대 10MB",
  hint = "파일을 끌어다 놓거나 클릭해서 고르세요",
  disabled = false,
  className,
}: {
  onFilesAdded?: (files: File[]) => void
  accept?: string
  multiple?: boolean
  maxSizeLabel?: string
  hint?: string
  disabled?: boolean
  className?: string
}) {
  const inputId = React.useId()
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)

  const handleFiles = (list: FileList | null) => {
    if (!list || list.length === 0 || disabled) return
    onFilesAdded?.(Array.from(list))
  }

  return (
    <div
      data-slot="file-upload-dropzone"
      data-dragging={dragging || undefined}
      onDragOver={(e) => {
        e.preventDefault()
        if (!disabled) setDragging(true)
      }}
      onDragLeave={(e) => {
        e.preventDefault()
        setDragging(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handleFiles(e.dataTransfer.files)
      }}
      className={cn(
        "relative flex flex-col items-center justify-center gap-2 rounded-[var(--radius)] border border-dashed border-border bg-surface-subtle/60 px-4 py-5 text-center transition-[border-color,background-color] duration-150",
        !disabled && "hover:border-foreground/30 hover:bg-surface-subtle",
        dragging && "border-primary bg-accent/40",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          handleFiles(e.target.files)
          e.target.value = ""
        }}
      />
      <span className="flex size-9 items-center justify-center rounded-full bg-card text-muted-foreground shadow-[var(--shadow-control)]">
        <Upload className="size-4" aria-hidden />
      </span>
      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={inputId}
          className="cursor-pointer text-xs font-semibold text-foreground hover:text-primary"
        >
          {hint}
        </label>
        <p className="text-[11px] text-muted-foreground">
          {accept ? `${accept} · ` : ""}
          {maxSizeLabel}
        </p>
      </div>
    </div>
  )
}

/** 업로드된 파일 목록 컨테이너. */
function FileUploadList({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="file-upload-list"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  )
}

/** 업로드된 개별 파일 행. */
function FileUploadItem({
  file,
  onRemove,
  removeLabel = "파일 제거",
  className,
}: {
  file: UploadedFileItem
  onRemove?: (id: string) => void
  removeLabel?: string
  className?: string
}) {
  return (
    <li
      data-slot="file-upload-item"
      className={cn(
        "flex items-center justify-between gap-2 rounded-[var(--radius-field,var(--radius))] border border-border bg-card px-3 py-2 text-xs shadow-[var(--shadow-field)]",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-surface-subtle text-primary">
          <FileText className="size-3.5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium text-foreground">{file.name}</p>
          <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
            {formatFileSize(file.size)}
          </p>
        </div>
      </div>
      {onRemove && (
        <button
          type="button"
          aria-label={`${file.name} ${removeLabel}`}
          onClick={() => onRemove(file.id)}
          className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.94]"
        >
          <X className="size-3.5" />
        </button>
      )}
    </li>
  )
}

export { FileUpload, FileUploadDropzone, FileUploadList, FileUploadItem }
