import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { Check, ChevronDown, Copy, RotateCcw, Sparkles, Upload } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  ALL_COMPONENT_NAMES,
  COLOR_SWATCHES,
  computeStudioVars,
  DESIGN_CLAUDE_MCP_CMD,
  DESIGN_MCP_JSON,
  DESIGN_MCP_URL,
  generateCssVariables,
  generateDesignSystemPrompt,
  generateStudioJson,
  isDefaultStudio,
  parseImportedStudio,
  SEMANTIC_HUE_OPTIONS,
  STUDIO_PRESETS,
  type StudioConfig,
  type StudioDensity,
  type StudioPresetId,
} from "@/lib/studio"

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    toast.error("복사하지 못했어요. 브라우저에서 클립보드 권한을 확인해 주세요.")
    return false
  }
}

function useCopyFeedback() {
  const [last, setLast] = useState<{ value: string } | null>(null)
  useEffect(() => {
    if (!last) return
    const timer = window.setTimeout(() => setLast(null), 1500)
    return () => window.clearTimeout(timer)
  }, [last])

  async function copy(value: string, message: string) {
    const ok = await copyText(value)
    setLast(ok ? { value } : null)
    if (ok) toast.success(message)
  }
  return { last: last?.value, copy }
}

export function CopyButton({
  text,
  ariaLabel,
  label = "복사",
  toastMessage = "복사했어요",
  size = "sm",
  variant = "outline",
  className = "",
}: {
  text: string
  ariaLabel?: string
  label?: string
  toastMessage?: string
  size?: "xs" | "sm" | "default"
  variant?: "default" | "outline" | "secondary" | "soft" | "ghost"
  className?: string
}) {
  const { last, copy } = useCopyFeedback()
  const copied = last === text
  return (
    <Button
      aria-label={ariaLabel}
      size={size}
      variant={variant}
      className={className}
      onClick={() => void copy(text, toastMessage)}
    >
      {copied ? <Check /> : <Copy />}
      <span>{copied ? "복사됨" : label}</span>
    </Button>
  )
}

/** 채워진 막대형 조절 셀 (Base UI Slider 기반). */
function CellSliderRow({
  label,
  value,
  displayValue,
  min,
  max,
  step,
  ariaLabel,
  onValueChange,
}: {
  label: string
  value: number
  displayValue: string
  min: number
  max: number
  step: number
  ariaLabel: string
  onValueChange: (value: number) => void
}) {
  return (
    <SliderPrimitive.Root
      min={min}
      max={max}
      step={step}
      value={[value]}
      thumbAlignment="edge"
      aria-label={ariaLabel}
      onValueChange={(next) => {
        const v = Array.isArray(next) ? next[0] : next
        onValueChange(v)
      }}
      className="w-full"
    >
      <SliderPrimitive.Control className="studio-range relative flex h-11 w-full cursor-ew-resize touch-none items-center overflow-hidden rounded-xl bg-surface-subtle/90 ring-1 ring-inset ring-border/65 transition-[box-shadow,background-color] duration-150 select-none hover:ring-border focus-within:ring-2 focus-within:ring-ring/45">
        <SliderPrimitive.Track className="relative h-full w-full overflow-hidden rounded-xl">
          <SliderPrimitive.Indicator className="h-full bg-primary/15 dark:bg-primary/25" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          getAriaLabel={() => ariaLabel}
          className="h-5 w-0.5 rounded-full bg-primary/50 opacity-0 focus-visible:opacity-100"
        />
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-3.5">
          <span className="text-[13px] font-medium text-foreground">{label}</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">{displayValue}</span>
        </div>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export function StyleInspector({
  config,
  dark,
  onChange,
  onReset,
  onOpenExport,
  onOpenImport,
}: {
  config: StudioConfig
  dark: boolean
  onChange: (next: StudioConfig) => void
  onReset: () => void
  onOpenExport: () => void
  onOpenImport?: () => void
}) {
  const [panelTab, setPanelTab] = useState<"style" | "vars">("style")
  const [themeMenuOpen, setThemeMenuOpen] = useState(false)
  const [semanticOpen, setSemanticOpen] = useState<"success" | "warning" | "danger" | null>(null)
  const { last: copiedVar, copy } = useCopyFeedback()

  const dirty = !isDefaultStudio(config)
  const isMono = config.accentChroma <= 0.005
  const activePreset = STUDIO_PRESETS[config.preset]
  const liveVars = Object.entries(computeStudioVars(config, dark))

  const applyPreset = (id: StudioPresetId) => {
    onChange({ ...STUDIO_PRESETS[id].config, density: config.density, gapScale: config.gapScale })
    setThemeMenuOpen(false)
  }

  return (
    <div className="studio-controls flex flex-col gap-5">
      {/* 상단 세그먼트 전환 */}
      <div className="grid grid-cols-2 rounded-xl bg-surface-subtle p-1">
        {(
          [
            ["style", "스타일"],
            ["vars", "변수"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={panelTab === id}
            onClick={() => setPanelTab(id)}
            className={`min-h-10 rounded-lg text-sm font-semibold transition-[background-color,color,box-shadow] duration-150 ${
              panelTab === id
                ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {panelTab === "style" ? (
        <>
          {/* 테마 선택 셀 */}
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              aria-expanded={themeMenuOpen}
              onClick={() => setThemeMenuOpen((v) => !v)}
              className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-surface-subtle/90 px-3.5 text-[13px] ring-1 ring-inset ring-border/65 transition-[background-color,box-shadow] duration-150 hover:ring-border focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
            >
              <span className="font-medium text-foreground">테마</span>
              <span className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{activePreset.label}</span>
                <span
                  className={`size-4 shrink-0 ring-1 ring-inset ring-foreground/15 ${activePreset.id === "brutal" ? "rounded-[3px]" : "rounded-full"}`}
                  style={{
                    background:
                      activePreset.id === "glass"
                        ? "linear-gradient(135deg, oklch(0.76 0.14 162), oklch(0.84 0.1 195))"
                        : activePreset.config.accentChroma === 0
                          ? "var(--foreground)"
                          : `oklch(0.62 ${activePreset.config.accentChroma} ${activePreset.config.accentHue})`,
                  }}
                  aria-hidden
                />
                <ChevronDown
                  className={`size-3.5 transition-transform duration-150 ${themeMenuOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </span>
            </button>

            {themeMenuOpen && (
              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                {(Object.keys(STUDIO_PRESETS) as StudioPresetId[]).map((id) => {
                  const p = STUDIO_PRESETS[id]
                  const active = config.preset === id
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => applyPreset(id)}
                      className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium ring-1 ring-inset transition-[background-color,color,box-shadow] duration-150 ${
                        active
                          ? "bg-accent text-accent-foreground ring-primary/40"
                          : "bg-surface-subtle/75 text-foreground ring-border/60 hover:bg-surface-subtle"
                      }`}
                    >
                      <span
                        className={`size-3 shrink-0 ring-1 ring-inset ring-foreground/15 ${p.id === "brutal" ? "rounded-[3px]" : "rounded-full"}`}
                        style={{
                          background:
                            p.id === "glass"
                              ? "linear-gradient(135deg, oklch(0.76 0.14 162), oklch(0.84 0.1 195))"
                              : p.config.accentChroma === 0
                                ? "var(--foreground)"
                                : `oklch(0.6 ${p.config.accentChroma} ${p.config.accentHue})`,
                        }}
                        aria-hidden
                      />
                      <span className="truncate">{p.label}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* 색상 그룹 */}
          <div className="flex flex-col gap-1.5">
            <p className="px-0.5 pb-1 text-sm font-semibold">색상</p>
            <div className="studio-palette">
              <span className="text-[13px] font-medium text-foreground">대표 색</span>
              <div className="flex items-center gap-1.5">
                {COLOR_SWATCHES.map((s) => {
                  const active =
                    s.chroma === 0
                      ? isMono
                      : !isMono &&
                        Math.abs(config.accentHue - s.hue) < 8 &&
                        Math.abs(config.accentChroma - s.chroma) < 0.03
                  return (
                    <button
                      key={s.label}
                      type="button"
                      title={s.label}
                      aria-pressed={active}
                      aria-label={`${s.label} 색 선택`}
                      onClick={() =>
                        onChange({
                          ...config,
                          accentHue: s.hue,
                          accentChroma: s.chroma,
                        })
                      }
                      className={`size-4.5 rounded-full transition-transform duration-150 ${
                        active
                          ? "scale-115 ring-2 ring-foreground ring-offset-2 ring-offset-surface-subtle"
                          : "ring-1 ring-foreground/15 hover:scale-105"
                      }`}
                      style={{
                        background: s.chroma === 0 ? "var(--foreground)" : `oklch(0.62 ${s.chroma} ${s.hue})`,
                      }}
                    />
                  )
                })}
              </div>
            </div>

            <CellSliderRow
              label="색상 각도"
              ariaLabel="색상 각도"
              min={0}
              max={360}
              step={1}
              value={config.accentHue}
              displayValue={`${Math.round(config.accentHue)}°`}
              onValueChange={(v) => onChange({ ...config, accentHue: v })}
            />

            <CellSliderRow
              label="채도"
              ariaLabel="채도"
              min={0}
              max={0.22}
              step={0.01}
              value={config.accentChroma}
              displayValue={config.accentChroma.toFixed(2)}
              onValueChange={(v) => onChange({ ...config, accentChroma: v })}
            />

            {(
              [
                {
                  key: "success",
                  label: "성공",
                  hue: config.successHue,
                  options: SEMANTIC_HUE_OPTIONS.success,
                  swatchBg: `oklch(${dark ? "0.72 0.15" : "0.51 0.145"} ${Math.round(config.successHue)})`,
                  onPick: (h: number) => onChange({ ...config, successHue: h }),
                },
                {
                  key: "warning",
                  label: "주의",
                  hue: config.warningHue,
                  options: SEMANTIC_HUE_OPTIONS.warning,
                  swatchBg: `oklch(${dark ? "0.82 0.145" : "0.76 0.155"} ${Math.round(config.warningHue)})`,
                  onPick: (h: number) => onChange({ ...config, warningHue: h }),
                },
                {
                  key: "danger",
                  label: "위험",
                  hue: config.dangerHue,
                  options: SEMANTIC_HUE_OPTIONS.danger,
                  swatchBg: `oklch(${dark ? "0.7 0.19" : "0.53 0.2"} ${Math.round(config.dangerHue)})`,
                  onPick: (h: number) => onChange({ ...config, dangerHue: h }),
                },
              ] as const
            ).map((sem) => {
              const open = semanticOpen === sem.key
              return (
                <div key={sem.key} className="flex flex-col gap-1.5">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setSemanticOpen((cur) => (cur === sem.key ? null : sem.key))}
                    className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-surface-subtle/90 px-3.5 text-[13px] ring-1 ring-inset ring-border/65 transition-[background-color,box-shadow] duration-150 hover:ring-border focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                  >
                    <span className="font-medium text-foreground">{sem.label}</span>
                    <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground tabular-nums">
                      <span>{Math.round(sem.hue)}°</span>
                      <span
                        className="size-4 shrink-0 rounded-full ring-1 ring-inset ring-foreground/15"
                        style={{ background: sem.swatchBg }}
                        aria-hidden
                      />
                    </span>
                  </button>
                  {open && (
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-surface-subtle/60 px-3 py-2 ring-1 ring-inset ring-border/50">
                      <span className="text-[11px] text-muted-foreground">{sem.label} 색상</span>
                      <div className="flex items-center gap-1.5">
                        {sem.options.map((opt) => {
                          const selected = Math.abs(sem.hue - opt.hue) < 3
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              title={opt.label}
                              aria-label={`${sem.label} ${opt.label}`}
                              onClick={() => sem.onPick(opt.hue)}
                              className={`size-4.5 rounded-full transition-transform duration-150 ${
                                selected
                                  ? "scale-115 ring-2 ring-foreground ring-offset-2 ring-offset-surface-subtle"
                                  : "ring-1 ring-foreground/15 hover:scale-105"
                              }`}
                              style={{ background: `oklch(0.64 0.16 ${opt.hue})` }}
                            />
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* 타이포그래피 그룹 */}
          <div className="flex flex-col gap-1.5">
            <p className="px-0.5 pb-1 text-sm font-semibold">타이포그래피</p>
            <CellSliderRow
              label="글꼴 크기"
              ariaLabel="글꼴 크기"
              min={0.9}
              max={1.12}
              step={0.02}
              value={config.fontScale}
              displayValue={`${Math.round(config.fontScale * 100)}%`}
              onValueChange={(v) => onChange({ ...config, fontScale: v })}
            />
            <CellSliderRow
              label="줄간격"
              ariaLabel="줄간격"
              min={1.25}
              max={1.85}
              step={0.05}
              value={config.lineHeight}
              displayValue={config.lineHeight.toFixed(2)}
              onValueChange={(v) => onChange({ ...config, lineHeight: v })}
            />
            <CellSliderRow
              label="자간"
              ariaLabel="자간"
              min={-0.03}
              max={0.05}
              step={0.005}
              value={config.letterSpacing}
              displayValue={`${config.letterSpacing >= 0 ? "+" : ""}${config.letterSpacing.toFixed(3)}em`}
              onValueChange={(v) => onChange({ ...config, letterSpacing: v })}
            />
          </div>

          {/* 표면 · 여백 그룹 */}
          <div className="flex flex-col gap-1.5">
            <p className="px-0.5 pb-1 text-sm font-semibold">표면 · 여백</p>
            <CellSliderRow
              label="Glass 블러"
              ariaLabel="Glass 블러"
              min={0}
              max={32}
              step={2}
              value={config.glassBlur}
              displayValue={`${config.glassBlur}px`}
              onValueChange={(v) => onChange({ ...config, glassBlur: v })}
            />

            {config.glassBlur > 0 && (
              <>
                <CellSliderRow
                  label="광원 각도"
                  ariaLabel="광원 각도"
                  min={0}
                  max={360}
                  step={5}
                  value={config.lightAngle}
                  displayValue={`${Math.round(config.lightAngle)}°`}
                  onValueChange={(v) => onChange({ ...config, lightAngle: v })}
                />
                <CellSliderRow
                  label="유리 테두리 광"
                  ariaLabel="유리 테두리 광"
                  min={0}
                  max={1.6}
                  step={0.1}
                  value={config.glassRim}
                  displayValue={config.glassRim.toFixed(1)}
                  onValueChange={(v) => onChange({ ...config, glassRim: v })}
                />
              </>
            )}

            <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-subtle/90 px-3.5 ring-1 ring-inset ring-border/65">
              <span className="text-[13px] font-medium text-foreground">여백 밀도</span>
              <div className="inline-flex rounded-lg bg-background/70 p-0.5 ring-1 ring-inset ring-border/50">
                {(
                  [
                    ["compact", "좁게"],
                    ["default", "보통"],
                    ["relaxed", "여유"],
                  ] as [StudioDensity, string][]
                ).map(([d, label]) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={config.density === d}
                    onClick={() => onChange({ ...config, density: d })}
                    className={`min-h-8 rounded-md px-2 text-xs font-medium transition-[background-color,color,box-shadow] duration-150 ${
                      config.density === d
                        ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <CellSliderRow
              label="요소 간격"
              ariaLabel="요소 간격"
              min={0.5}
              max={1.5}
              step={0.05}
              value={config.gapScale}
              displayValue={`${Math.round(config.gapScale * 100)}%`}
              onValueChange={(v) => onChange({ ...config, gapScale: v })}
            />
          </div>

          {/* 모서리 그룹 */}
          <div className="flex flex-col gap-1.5">
            <p className="px-0.5 pb-1 text-sm font-semibold">모서리</p>
            <CellSliderRow
              label="카드 모서리"
              ariaLabel="카드 모서리 반경"
              min={0}
              max={1.25}
              step={0.05}
              value={config.radius}
              displayValue={config.radius.toFixed(2)}
              onValueChange={(v) => onChange({ ...config, radius: v })}
            />

            <CellSliderRow
              label="입력 · 버튼"
              ariaLabel="입력 버튼 모서리 반경"
              min={0}
              max={1.25}
              step={0.05}
              value={config.fieldRadius}
              displayValue={config.fieldRadius.toFixed(2)}
              onValueChange={(v) => onChange({ ...config, fieldRadius: v })}
            />
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-1.5">
          <p className="px-0.5 pb-1 text-sm font-semibold">누르면 CSS 변수명이 복사돼요</p>
          {liveVars.map(([name, val]) => {
            const isColor = val.startsWith("oklch(")
            return (
              <button
                key={name}
                type="button"
                onClick={() => void copy(`var(${name})`, `var(${name}) 복사했어요`)}
                className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-surface-subtle/90 px-3.5 text-left ring-1 ring-inset ring-border/65 transition-[background-color,box-shadow] duration-150 hover:ring-border focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
              >
                <span className="truncate font-mono text-xs font-medium text-foreground">{name}</span>
                <span className="flex shrink-0 items-center gap-1.5">
                  {isColor && (
                    <span
                      className="size-3.5 shrink-0 rounded-full ring-1 ring-inset ring-foreground/15"
                      style={{ background: val }}
                      aria-hidden
                    />
                  )}
                  <span className="max-w-[120px] truncate font-mono text-[11px] text-muted-foreground tabular-nums">
                    {copiedVar === `var(${name})` ? "복사됨" : val}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* 하단 액션 */}
      <div className="flex flex-col gap-1.5 pt-1">
        <Button className="w-full" onClick={onOpenExport}>
          <Sparkles /> AI 프롬프트 · 코드 보기
        </Button>
        {onOpenImport && (
          <Button variant="outline" size="sm" className="w-full" onClick={onOpenImport}>
            <Upload /> 테마 가져오기
          </Button>
        )}
        {dirty && (
          <Button variant="ghost" size="sm" className="w-full" onClick={onReset}>
            <RotateCcw /> 기본값으로 되돌리기
          </Button>
        )}
      </div>
    </div>
  )
}

export function ExportStudioDialog({
  open,
  onOpenChange,
  config,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  config: StudioConfig
}) {
  const promptText = generateDesignSystemPrompt(config, ALL_COMPONENT_NAMES)
  const cssText = generateCssVariables(config)
  const jsonText = generateStudioJson(config)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="studio-dialog grid-cols-1 max-h-[88dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>스타일 내보내기</DialogTitle>
          <DialogDescription>
            편집한 테마를 코드나 프롬프트로 복사하고, MCP로 디자인 시스템을 연결할 수 있어요.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="prompt" className="min-w-0">
            <TabsList className="w-full">
              <TabsTrigger value="prompt">AI 프롬프트</TabsTrigger>
              <TabsTrigger value="css">CSS 변수</TabsTrigger>
              <TabsTrigger value="json">JSON</TabsTrigger>
              <TabsTrigger value="mcp">MCP 연결</TabsTrigger>
            </TabsList>

          <TabsContent value="prompt" className="flex flex-col gap-3 pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">AI 도구에 붙여 넣는 DESIGN.md</span>
              <CopyButton
                text={promptText}
                label="프롬프트 복사"
                toastMessage="AI 디자인 프롬프트를 복사했어요"
                variant="default"
              />
            </div>
            <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-surface-subtle p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
              <code>{promptText}</code>
            </pre>
          </TabsContent>

          <TabsContent value="css" className="flex flex-col gap-3 pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">src/styles.css의 :root와 .dark에 적용</span>
              <CopyButton
                text={cssText}
                label="CSS 복사"
                toastMessage="OKLCH CSS 변수를 복사했어요"
                variant="default"
              />
            </div>
            <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-surface-subtle p-4 font-mono text-xs leading-relaxed text-foreground">
              <code>{cssText}</code>
            </pre>
          </TabsContent>

          <TabsContent value="json" className="flex flex-col gap-3 pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">다시 불러올 수 있는 테마 설정</span>
              <CopyButton
                text={jsonText}
                label="JSON 복사"
                toastMessage="스튜디오 설정 JSON을 복사했어요"
                variant="default"
              />
            </div>
            <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-surface-subtle p-4 font-mono text-xs leading-relaxed text-foreground">
              <code>{jsonText}</code>
            </pre>
          </TabsContent>

          <TabsContent value="mcp" className="flex flex-col gap-4 pt-3">
            <div className="flex flex-col gap-1.5 rounded-xl border border-border bg-surface-subtle p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-foreground">원격 MCP 주소</span>
                <CopyButton text={DESIGN_MCP_URL} label="주소 복사" size="xs" />
              </div>
              <code className="font-mono text-muted-foreground">{DESIGN_MCP_URL}</code>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium">Claude Code 등록 명령</span>
                <CopyButton text={DESIGN_CLAUDE_MCP_CMD} label="명령 복사" size="xs" />
              </div>
              <pre className="overflow-x-auto rounded-xl border border-border bg-surface-subtle p-3 font-mono text-xs">
                <code>{DESIGN_CLAUDE_MCP_CMD}</code>
              </pre>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium">Cursor · Antigravity · OpenBot JSON</span>
                <CopyButton text={DESIGN_MCP_JSON} label="JSON 복사" size="xs" />
              </div>
              <pre className="overflow-x-auto rounded-xl border border-border bg-surface-subtle p-3 font-mono text-xs">
                <code>{DESIGN_MCP_JSON}</code>
              </pre>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

export function ImportStudioDialog({
  open,
  onOpenChange,
  currentConfig,
  onImport,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentConfig: StudioConfig
  onImport: (next: StudioConfig) => void
}) {
  const [raw, setRaw] = useState("")
  const [error, setError] = useState<string | null>(null)

  const handleApply = () => {
    const res = parseImportedStudio(raw, currentConfig)
    if ("error" in res) {
      setError(res.error)
      return
    }
    setError(null)
    onImport(res.config)
    toast.success(res.summary)
    setRaw("")
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setError(null)
        onOpenChange(nextOpen)
      }}
    >
      <DialogContent className="studio-dialog grid-cols-1 max-h-[88dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>테마 설정 가져오기</DialogTitle>
          <DialogDescription>
            내보낸 CSS 변수 블록이나 스튜디오 JSON을 붙여 넣으면 현재 화면에 바로 반영됩니다.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">JSON 또는 :root CSS 변수 지원</span>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => {
                setRaw(generateStudioJson(currentConfig))
                setError(null)
              }}
            >
              현재 설정 채우기
            </Button>
          </div>
          <Textarea
            value={raw}
            onChange={(e) => {
              setRaw(e.target.value)
              if (error) setError(null)
            }}
            placeholder={`{\n  "preset": "ocean",\n  "accentHue": 238,\n  "radius": 0.75\n}`}
            className="min-h-44 font-mono text-xs"
            aria-label="가져올 테마 CSS 또는 JSON"
          />
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            취소
          </Button>
          <Button type="button" onClick={handleApply}>
            적용하기
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
