export type StudioPresetId =
  | "johau"
  | "glass"
  | "mono"
  | "ocean"
  | "warm"
  | "mint"
  | "lavender"
  | "rose"
  | "brutal"
export type StudioDensity = "compact" | "default" | "relaxed"

export type PreviewViewId =
  | "overview"
  | "dashboard"
  | "crm"
  | "mail"
  | "chat"
  | "finances"
  | "settings"
  | "landing"
  | "kanban"
  | "auth"

export const PREVIEW_VIEWS: {
  id: PreviewViewId
  label: string
  description: string
}[] = [
  { id: "overview", label: "오버뷰", description: "인증·폼·메뉴·배너·확인창 핵심 UI/UX 위젯 모음" },
  { id: "dashboard", label: "대시보드", description: "지표 카드·매출 실적·유입 채널·구성원 관리 화면" },
  { id: "crm", label: "CRM", description: "영업 파이프라인·스파크라인·퍼널·거래처/기회 관리" },
  { id: "mail", label: "메일", description: "폴더·검색 목록·빠른 탐색·본문·답장 3단 메일함" },
  { id: "chat", label: "AI 채팅", description: "대화 기록·추론 과정·코드 블록·도구 승인 워크스페이스" },
  { id: "finances", label: "금융", description: "포트폴리오 추이·보유 자산 추세선·거래 내역 화면" },
  { id: "settings", label: "설정 · 결제", description: "프로필·보안 알림·요금제 비교·사용량 게이지" },
  { id: "landing", label: "랜딩", description: "히어로·기능 그리드·단계 가이드·FAQ 마케팅 페이지" },
  { id: "kanban", label: "칸반", description: "우선순위 필터·단계 이동·활동 타임라인 보드" },
  { id: "auth", label: "인증 · 상태", description: "로그인·가입 온보딩·404/403/빈 화면 상태 모음" },
]

export type StudioConfig = {
  preset: StudioPresetId
  accentHue: number
  accentChroma: number
  successHue: number
  warningHue: number
  dangerHue: number
  radius: number
  fieldRadius: number
  glassBlur: number
  lightAngle: number
  glassRim: number
  fontScale: number
  lineHeight: number
  letterSpacing: number
  /** 요소 간격(gap-*) 배율. 1 = 원래 값. */
  gapScale: number
  density: StudioDensity
}

const DEFAULT_EXTRAS = {
  successHue: 152,
  warningHue: 75,
  dangerHue: 25,
  fontScale: 1,
  lineHeight: 1.5,
  letterSpacing: 0,
  gapScale: 1,
} as const

export const STUDIO_PRESETS: Record<
  StudioPresetId,
  {
    id: StudioPresetId
    label: string
    hint: string
    config: StudioConfig
  }
> = {
  johau: {
    id: "johau",
    label: "johau 기본",
    hint: "에메랄드 · 선명한 종이 질감",
    config: { preset: "johau", accentHue: 162, accentChroma: 0.145, ...DEFAULT_EXTRAS, radius: 0.75, fieldRadius: 0.75, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "default" },
  },
  glass: {
    id: "glass",
    label: "Glass",
    hint: "방향성 반사광 · 반투명 유리 레이어",
    config: { preset: "glass", accentHue: 162, accentChroma: 0.135, ...DEFAULT_EXTRAS, radius: 0.95, fieldRadius: 0.95, glassBlur: 18, lightAngle: 340, glassRim: 1.1, density: "default" },
  },
  mono: {
    id: "mono",
    label: "Mono",
    hint: "무채색 잉크 · 높은 대비",
    config: { preset: "mono", accentHue: 160, accentChroma: 0, ...DEFAULT_EXTRAS, radius: 0.5, fieldRadius: 0.5, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "default" },
  },
  ocean: {
    id: "ocean",
    label: "Ocean",
    hint: "딥 블루 · 차분한 도구 느낌",
    config: { preset: "ocean", accentHue: 238, accentChroma: 0.15, ...DEFAULT_EXTRAS, radius: 0.75, fieldRadius: 0.75, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "default" },
  },
  warm: {
    id: "warm",
    label: "Warm",
    hint: "테라코타 · 따뜻한 에디토리얼",
    config: { preset: "warm", accentHue: 36, accentChroma: 0.15, ...DEFAULT_EXTRAS, radius: 0.85, fieldRadius: 0.9, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "default" },
  },
  mint: {
    id: "mint",
    label: "Mint",
    hint: "민트 · 청량한 산뜻함",
    config: { preset: "mint", accentHue: 174, accentChroma: 0.13, ...DEFAULT_EXTRAS, radius: 0.85, fieldRadius: 0.85, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "default" },
  },
  lavender: {
    id: "lavender",
    label: "Lavender",
    hint: "라벤더 · 부드러운 스튜디오",
    config: { preset: "lavender", accentHue: 282, accentChroma: 0.135, ...DEFAULT_EXTRAS, radius: 0.95, fieldRadius: 0.95, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "default" },
  },
  rose: {
    id: "rose",
    label: "Rose",
    hint: "로즈 · 선명한 포인트",
    config: { preset: "rose", accentHue: 12, accentChroma: 0.165, ...DEFAULT_EXTRAS, radius: 0.75, fieldRadius: 0.75, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "default" },
  },
  brutal: {
    id: "brutal",
    label: "Brutal",
    hint: "각진 모서리 · 고대비 모노",
    config: { preset: "brutal", accentHue: 160, accentChroma: 0, ...DEFAULT_EXTRAS, radius: 0, fieldRadius: 0, glassBlur: 0, lightAngle: 340, glassRim: 1, density: "compact" },
  },
}

export const SEMANTIC_HUE_OPTIONS = {
  success: [
    { label: "그린", hue: 152 },
    { label: "에메랄드", hue: 162 },
    { label: "리프", hue: 142 },
    { label: "틸", hue: 175 },
  ],
  warning: [
    { label: "앰버", hue: 75 },
    { label: "골드", hue: 85 },
    { label: "오렌지", hue: 62 },
    { label: "코랄", hue: 50 },
  ],
  danger: [
    { label: "레드", hue: 25 },
    { label: "버밀리온", hue: 15 },
    { label: "크림슨", hue: 355 },
    { label: "로즈", hue: 340 },
  ],
} as const

const RANDOM_HUES = [162, 174, 210, 238, 268, 282, 345, 12, 36, 145] as const
const RANDOM_RADII = [0, 0.5, 0.75, 0.95, 1.1] as const
const RANDOM_GLASS = [0, 0, 18] as const

export function randomizeStudioConfig(current: StudioConfig): StudioConfig {
  const presetIds = Object.keys(STUDIO_PRESETS) as StudioPresetId[]
  const otherPresets = presetIds.filter((id) => id !== current.preset)
  const pickedPreset = otherPresets[Math.floor(Math.random() * otherPresets.length)] ?? "johau"
  const base = STUDIO_PRESETS[pickedPreset].config
  const otherHues = RANDOM_HUES.filter((h) => Math.abs(h - current.accentHue) >= 12)
  const hue = otherHues[Math.floor(Math.random() * otherHues.length)] ?? base.accentHue
  const radius = RANDOM_RADII[Math.floor(Math.random() * RANDOM_RADII.length)] ?? base.radius
  const glassBlur =
    pickedPreset === "glass"
      ? 18
      : pickedPreset === "brutal"
        ? 0
        : (RANDOM_GLASS[Math.floor(Math.random() * RANDOM_GLASS.length)] ?? 0)
  const isAchromatic = pickedPreset === "mono" || pickedPreset === "brutal"

  return {
    ...base,
    accentHue: isAchromatic ? base.accentHue : hue,
    accentChroma: isAchromatic ? 0 : base.accentChroma,
    radius,
    fieldRadius: radius,
    glassBlur,
    density: current.density,
    gapScale: current.gapScale,
  }
}

export const COLOR_SWATCHES = [
  { label: "에메랄드", hue: 162, chroma: 0.145 },
  { label: "민트", hue: 175, chroma: 0.11 },
  { label: "블루", hue: 238, chroma: 0.15 },
  { label: "인디고", hue: 268, chroma: 0.15 },
  { label: "테라코타", hue: 36, chroma: 0.15 },
  { label: "모노", hue: 160, chroma: 0 },
] as const

export const REGISTRY_BASE = "https://ui.jhu.kr/r"
export const REGISTRY_ALIAS_JSON = JSON.stringify(
  {
    registries: {
      "@johau": `${REGISTRY_BASE}/{name}.json`,
    },
  },
  null,
  2,
)
export const DESIGN_MCP_URL = "https://ui.jhu.kr/mcp"
export const DESIGN_CODEX_MCP_CMD = `codex mcp add johau-ui --url ${DESIGN_MCP_URL}`
export const DESIGN_CLAUDE_MCP_CMD = `claude mcp add --transport http johau-ui ${DESIGN_MCP_URL}`
export const DESIGN_MCP_JSON = JSON.stringify(
  {
    mcpServers: {
      "johau-ui": {
        type: "http",
        url: DESIGN_MCP_URL,
      },
    },
  },
  null,
  2,
)

export const ALL_COMPONENT_NAMES = [
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "attachment",
  "autocomplete",
  "avatar",
  "badge",
  "breadcrumb",
  "bubble",
  "button",
  "button-group",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "checkbox-group",
  "code-block",
  "collapsible",
  "color-picker",
  "combobox",
  "command",
  "context-menu",
  "date-picker",
  "dialog",
  "direction",
  "drawer",
  "dropdown-menu",
  "empty",
  "field",
  "fieldset",
  "file-upload",
  "form",
  "hover-card",
  "input",
  "input-group",
  "input-otp",
  "item",
  "kbd",
  "label",
  "marker",
  "menubar",
  "message",
  "message-scroller",
  "meter",
  "native-select",
  "navigation-menu",
  "number-field",
  "pagination",
  "popover",
  "progress",
  "progress-circle",
  "questionnaire",
  "radio-group",
  "resizable",
  "scroll-area",
  "search-field",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "stepper",
  "switch",
  "table",
  "tabs",
  "tag-group",
  "textarea",
  "time-field",
  "timeline",
  "toast",
  "toggle",
  "toggle-group",
  "toolbar",
  "tooltip",
  "trace",
] as const

export function isDefaultStudio(config: StudioConfig): boolean {
  const def = STUDIO_PRESETS.johau.config
  return (
    config.preset === def.preset &&
    Math.abs(config.accentHue - def.accentHue) < 0.1 &&
    Math.abs(config.accentChroma - def.accentChroma) < 0.001 &&
    Math.abs(config.successHue - def.successHue) < 0.5 &&
    Math.abs(config.warningHue - def.warningHue) < 0.5 &&
    Math.abs(config.dangerHue - def.dangerHue) < 0.5 &&
    Math.abs(config.radius - def.radius) < 0.01 &&
    Math.abs(config.fieldRadius - def.fieldRadius) < 0.01 &&
    config.glassBlur === def.glassBlur &&
    Math.abs(config.lightAngle - def.lightAngle) < 0.5 &&
    Math.abs(config.glassRim - def.glassRim) < 0.05 &&
    Math.abs(config.fontScale - def.fontScale) < 0.005 &&
    Math.abs(config.lineHeight - def.lineHeight) < 0.01 &&
    Math.abs(config.letterSpacing - def.letterSpacing) < 0.001 &&
    Math.abs(config.gapScale - def.gapScale) < 0.005 &&
    config.density === def.density
  )
}

export function isSameStudioConfig(a: StudioConfig, b: StudioConfig): boolean {
  return (
    a.preset === b.preset &&
    Math.abs(a.accentHue - b.accentHue) < 0.1 &&
    Math.abs(a.accentChroma - b.accentChroma) < 0.001 &&
    Math.abs(a.successHue - b.successHue) < 0.5 &&
    Math.abs(a.warningHue - b.warningHue) < 0.5 &&
    Math.abs(a.dangerHue - b.dangerHue) < 0.5 &&
    Math.abs(a.radius - b.radius) < 0.01 &&
    Math.abs(a.fieldRadius - b.fieldRadius) < 0.01 &&
    a.glassBlur === b.glassBlur &&
    Math.abs(a.lightAngle - b.lightAngle) < 0.5 &&
    Math.abs(a.glassRim - b.glassRim) < 0.05 &&
    Math.abs(a.fontScale - b.fontScale) < 0.005 &&
    Math.abs(a.lineHeight - b.lineHeight) < 0.01 &&
    Math.abs(a.letterSpacing - b.letterSpacing) < 0.001 &&
    Math.abs(a.gapScale - b.gapScale) < 0.005 &&
    a.density === b.density
  )
}

export function computeStudioVars(config: StudioConfig, dark: boolean): Record<string, string> {
  const h = Math.round(config.accentHue)
  const c = Number(config.accentChroma.toFixed(3))
  const isMono = c <= 0.005
  const isGlass = config.glassBlur > 0
  const lightPrimaryL = h >= 55 && h <= 135 ? 0.48 : 0.515

  const vars: Record<string, string> = {
    "--radius": `${config.radius.toFixed(2)}rem`,
    "--radius-field": `${config.fieldRadius.toFixed(2)}rem`,
    "--studio-blur": `${config.glassBlur}px`,
    "--studio-light-angle": `${Math.round(config.lightAngle)}deg`,
    "--studio-glass-rim": config.glassRim.toFixed(2),
    "--studio-font-scale": config.fontScale.toFixed(2),
    "--studio-line-height": config.lineHeight.toFixed(2),
    "--studio-letter-spacing": `${config.letterSpacing.toFixed(3)}em`,
    "--studio-gap-scale": config.gapScale.toFixed(2),
    "--success": dark
      ? `oklch(0.72 0.15 ${Math.round(config.successHue)})`
      : `oklch(0.51 0.145 ${Math.round(config.successHue)})`,
    "--warning": dark
      ? `oklch(0.82 0.145 ${Math.round(config.warningHue)})`
      : `oklch(0.76 0.155 ${Math.round(config.warningHue)})`,
    "--destructive": dark
      ? `oklch(0.7 0.19 ${Math.round(config.dangerHue)})`
      : `oklch(0.53 0.2 ${Math.round(config.dangerHue)})`,
  }

  if (isMono) {
    if (dark) {
      vars["--primary"] = `oklch(0.94 0 ${h})`
      vars["--primary-foreground"] = `oklch(0.18 0 ${h})`
      vars["--ring"] = `oklch(0.8 0 ${h})`
      vars["--accent"] = `oklch(0.28 0 ${h})`
      vars["--accent-foreground"] = `oklch(0.93 0 ${h})`
    } else {
      vars["--primary"] = `oklch(0.22 0 ${h})`
      vars["--primary-foreground"] = `oklch(0.99 0 ${h})`
      vars["--ring"] = `oklch(0.32 0 ${h})`
      vars["--accent"] = `oklch(0.935 0 ${h})`
      vars["--accent-foreground"] = `oklch(0.22 0 ${h})`
    }
  } else if (dark) {
    vars["--primary"] = `oklch(0.73 ${c} ${h})`
    vars["--primary-foreground"] = `oklch(0.18 ${Math.min(c * 0.2, 0.03).toFixed(3)} ${h})`
    vars["--ring"] = `oklch(0.73 ${c} ${h})`
    vars["--accent"] = `oklch(0.29 ${Math.min(c * 0.35, 0.055).toFixed(3)} ${h})`
    vars["--accent-foreground"] = `oklch(0.91 ${Math.min(c * 0.55, 0.085).toFixed(3)} ${h})`
  } else {
    vars["--primary"] = `oklch(${lightPrimaryL} ${c} ${h})`
    vars["--primary-foreground"] = `oklch(0.99 0.002 ${h})`
    vars["--ring"] = `oklch(${lightPrimaryL} ${c} ${h})`
    vars["--accent"] = `oklch(0.945 ${Math.min(c * 0.25, 0.04).toFixed(3)} ${h})`
    vars["--accent-foreground"] = `oklch(0.34 ${Math.min(c * 0.65, 0.095).toFixed(3)} ${h})`
  }

  if (isGlass) {
    if (dark) {
      vars["--background"] = `oklch(0.11 0.008 ${h})`
      vars["--card"] = `oklch(0.19 0.01 ${h} / 0.46)`
      vars["--surface-subtle"] = `oklch(0.17 0.009 ${h} / 0.42)`
      vars["--surface-raised"] = `oklch(0.24 0.012 ${h} / 0.58)`
      vars["--popover"] = `oklch(0.2 0.01 ${h} / 0.62)`
      vars["--border"] = `oklch(1 0 0 / 0.12)`
    } else {
      vars["--background"] = `oklch(0.965 0.008 ${h})`
      vars["--card"] = `oklch(0.995 0.003 ${h} / 0.56)`
      vars["--surface-subtle"] = `oklch(0.955 0.008 ${h} / 0.48)`
      vars["--surface-raised"] = `oklch(1 0 0 / 0.78)`
      vars["--popover"] = `oklch(0.995 0.003 ${h} / 0.72)`
      vars["--border"] = `oklch(0.2 0.014 ${h} / 0.1)`
    }
  } else {
    if (dark) {
      vars["--background"] = `oklch(0.135 0.006 ${h})`
      vars["--card"] = `oklch(0.185 0.008 ${h})`
      vars["--surface-subtle"] = `oklch(0.175 0.007 ${h})`
      vars["--surface-raised"] = `oklch(0.225 0.009 ${h})`
      vars["--border"] = `oklch(1 0 0 / 8.5%)`
    } else {
      vars["--background"] = `oklch(0.976 0.004 ${h})`
      vars["--card"] = `oklch(0.999 0.001 ${h})`
      vars["--surface-subtle"] = `oklch(0.954 0.005 ${h})`
      vars["--surface-raised"] = `oklch(1 0 0)`
      vars["--border"] = `oklch(0.912 0.007 ${h})`
    }
  }

  return vars
}

export function generateCssVariables(config: StudioConfig): string {
  const light = computeStudioVars(config, false)
  const dark = computeStudioVars(config, true)
  const formatBlock = (vars: Record<string, string>) =>
    Object.entries(vars)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join("\n")

  return `:root {\n${formatBlock(light)}\n}\n\n.dark {\n${formatBlock(dark)}\n}`
}

export function generateStudioJson(config: StudioConfig): string {
  return JSON.stringify(config, null, 2)
}

function clampNum(v: unknown, min: number, max: number, fallback: number): number {
  if (typeof v !== "number" || !Number.isFinite(v)) return fallback
  return Math.min(max, Math.max(min, v))
}

function extractCssVarValue(css: string, name: string): string | null {
  const match = css.match(new RegExp(`${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*:\\s*([^;\\n}]+)`))
  return match ? match[1].trim() : null
}

function parseOklchValues(raw: string): { l: number; c: number; h: number } | null {
  const m = raw.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/i)
  if (!m) return null
  return { l: Number(m[1]), c: Number(m[2]), h: Number(m[3]) }
}

/** JSON 설정 또는 CSS 변수 블록을 읽어 StudioConfig로 변환한다. */
export function parseImportedStudio(
  raw: string,
  fallback: StudioConfig
): { config: StudioConfig; summary: string } | { error: string } {
  const trimmed = raw.trim()
  if (!trimmed) return { error: "붙여 넣은 내용이 비어 있어요." }

  if (trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown> | null
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { error: "올바른 JSON 객체 형식이 아니에요." }
      }
      const preset =
        typeof parsed.preset === "string" && Object.hasOwn(STUDIO_PRESETS, parsed.preset)
          ? (parsed.preset as StudioPresetId)
          : fallback.preset
      const density =
        parsed.density === "compact" || parsed.density === "default" || parsed.density === "relaxed"
          ? parsed.density
          : fallback.density

      const next: StudioConfig = {
        preset,
        accentHue: clampNum(parsed.accentHue, 0, 360, fallback.accentHue),
        accentChroma: clampNum(parsed.accentChroma, 0, 0.22, fallback.accentChroma),
        successHue: clampNum(parsed.successHue, 0, 360, fallback.successHue),
        warningHue: clampNum(parsed.warningHue, 0, 360, fallback.warningHue),
        dangerHue: clampNum(parsed.dangerHue, 0, 360, fallback.dangerHue),
        radius: clampNum(parsed.radius, 0, 1.25, fallback.radius),
        fieldRadius: clampNum(parsed.fieldRadius, 0, 1.25, fallback.fieldRadius),
        glassBlur: clampNum(parsed.glassBlur, 0, 32, fallback.glassBlur),
        lightAngle: clampNum(parsed.lightAngle, 0, 360, fallback.lightAngle),
        glassRim: clampNum(parsed.glassRim, 0, 1.6, fallback.glassRim),
        fontScale: clampNum(parsed.fontScale, 0.9, 1.12, fallback.fontScale),
        lineHeight: clampNum(parsed.lineHeight, 1.25, 1.85, fallback.lineHeight),
        letterSpacing: clampNum(parsed.letterSpacing, -0.03, 0.05, fallback.letterSpacing),
        gapScale: clampNum(parsed.gapScale, 0.5, 1.5, fallback.gapScale),
        density,
      }
      return { config: next, summary: `JSON 테마(${STUDIO_PRESETS[next.preset].label})를 불러왔어요` }
    } catch {
      return { error: "JSON 구문을 읽지 못했어요. 괄호나 쉼표를 확인해 주세요." }
    }
  }

  let matchedCount = 0
  const next: StudioConfig = { ...fallback }

  const primaryRaw = extractCssVarValue(trimmed, "--primary")
  if (primaryRaw) {
    const parsed = parseOklchValues(primaryRaw)
    if (parsed) {
      next.accentHue = clampNum(parsed.h, 0, 360, next.accentHue)
      next.accentChroma = clampNum(parsed.c, 0, 0.22, next.accentChroma)
      matchedCount++
    }
  }
  const successRaw = extractCssVarValue(trimmed, "--success")
  if (successRaw) {
    const parsed = parseOklchValues(successRaw)
    if (parsed) {
      next.successHue = clampNum(parsed.h, 0, 360, next.successHue)
      matchedCount++
    }
  }
  const warningRaw = extractCssVarValue(trimmed, "--warning")
  if (warningRaw) {
    const parsed = parseOklchValues(warningRaw)
    if (parsed) {
      next.warningHue = clampNum(parsed.h, 0, 360, next.warningHue)
      matchedCount++
    }
  }
  const dangerRaw = extractCssVarValue(trimmed, "--destructive")
  if (dangerRaw) {
    const parsed = parseOklchValues(dangerRaw)
    if (parsed) {
      next.dangerHue = clampNum(parsed.h, 0, 360, next.dangerHue)
      matchedCount++
    }
  }

  const radiusRaw = extractCssVarValue(trimmed, "--radius")
  if (radiusRaw) {
    const num = Number.parseFloat(radiusRaw)
    if (Number.isFinite(num)) {
      next.radius = clampNum(num, 0, 1.25, next.radius)
      matchedCount++
    }
  }
  const fieldRadiusRaw = extractCssVarValue(trimmed, "--radius-field")
  if (fieldRadiusRaw) {
    const num = Number.parseFloat(fieldRadiusRaw)
    if (Number.isFinite(num)) {
      next.fieldRadius = clampNum(num, 0, 1.25, next.fieldRadius)
      matchedCount++
    }
  }
  const blurRaw = extractCssVarValue(trimmed, "--studio-blur")
  if (blurRaw) {
    const num = Number.parseFloat(blurRaw)
    if (Number.isFinite(num)) {
      next.glassBlur = clampNum(num, 0, 32, next.glassBlur)
      matchedCount++
    }
  }
  const fontScaleRaw = extractCssVarValue(trimmed, "--studio-font-scale")
  if (fontScaleRaw) {
    const num = Number.parseFloat(fontScaleRaw)
    if (Number.isFinite(num)) {
      next.fontScale = clampNum(num, 0.9, 1.12, next.fontScale)
      matchedCount++
    }
  }
  const lhRaw = extractCssVarValue(trimmed, "--studio-line-height")
  if (lhRaw) {
    const num = Number.parseFloat(lhRaw)
    if (Number.isFinite(num)) {
      next.lineHeight = clampNum(num, 1.25, 1.85, next.lineHeight)
      matchedCount++
    }
  }
  const lsRaw = extractCssVarValue(trimmed, "--studio-letter-spacing")
  if (lsRaw) {
    const num = Number.parseFloat(lsRaw)
    if (Number.isFinite(num)) {
      next.letterSpacing = clampNum(num, -0.03, 0.05, next.letterSpacing)
      matchedCount++
    }
  }
  const gapRaw = extractCssVarValue(trimmed, "--studio-gap-scale")
  if (gapRaw) {
    const num = Number.parseFloat(gapRaw)
    if (Number.isFinite(num)) {
      next.gapScale = clampNum(num, 0.5, 1.5, next.gapScale)
      matchedCount++
    }
  }

  if (matchedCount === 0) {
    return { error: "CSS 변수(--primary, --radius 등)나 johau-ui JSON 형식을 붙여 넣어 주세요." }
  }
  return { config: next, summary: `CSS 토큰 ${matchedCount}개를 적용했어요` }
}

export function generateDesignSystemPrompt(config: StudioConfig, components: readonly string[] = ALL_COMPONENT_NAMES): string {
  const presetLabel = STUDIO_PRESETS[config.preset].label
  const css = generateCssVariables(config)
  const densityNote =
    config.density === "compact"
      ? "좁게(compact): 패딩·간격을 한 단계 줄여 정보 밀도를 높임"
      : config.density === "relaxed"
        ? "여유(relaxed): 카드·섹션 여백을 넉넉히 두어 가독성 강조"
        : "보통(default): 4px 격자 기반 표준 균형"

  return [
    `# DESIGN.md — johau-ui (${presetLabel})`,
    "",
    "아래 디자인 시스템 토큰·규칙·레지스트리를 기준으로 UI를 작성해 주세요.",
    "",
    "## 스택 및 설치",
    "- 프레임워크: TanStack Start + React 19 + Tailwind CSS v4 + shadcn(Base UI, preset nova)",
    `- 레지스트리 주소: ${REGISTRY_BASE}/<이름>.json`,
    `- 별칭(@johau) 설치: components.json 에 \`"registries": { "@johau": "${REGISTRY_BASE}/{name}.json" }\` 등록 후 \`npx shadcn@latest add @johau/johau-theme @johau/button @johau/dialog\``,
    `- 원격 MCP: ${DESIGN_MCP_URL}`,
    `- 직접 테마 설치: \`npx shadcn@latest add ${REGISTRY_BASE}/johau-theme.json\``,
    "",
    "## 보이스 & 디자인 원칙",
    "- 문구: 간결하고 쉬운 한국어, 기술 용어보다 동작 중심",
    "- 색 사용: 시맨틱 토큰(`bg-primary`, `text-muted-foreground`, `bg-surface-subtle`, `bg-success/12`)만 사용. 임의 hex/`bg-white`/`text-gray-*` 하드코딩 금지",
    "- Base UI 규칙: 다른 태그로 바꿀 때 `asChild` 대신 `render={<a href=\"...\" />}` (+ 링크 버튼은 `nativeButton={false}`)",
    "- Glass 광학 규칙: Glass 사용 시 한 화면·컨트롤에 한 층만 굴절(유리 안쪽 닫기·액션 버튼은 평면 유지, 모달은 scrim 위에서 블러 경감)",
    "- 금지 패턴: 보라 그라디언트 히어로, 카드 중첩(card-in-card), `transition-all`, 지어낸 통계·후기, 100vw 고정 폭",
    `- 현재 스튜디오 설정: 프리셋 ${presetLabel} · Hue ${Math.round(config.accentHue)}° · Chroma ${config.accentChroma.toFixed(3)} · 상태 색(성공 ${Math.round(config.successHue)}° / 주의 ${Math.round(config.warningHue)}° / 위험 ${Math.round(config.dangerHue)}°) · 글꼴 배율 ${Math.round(config.fontScale * 100)}% · 줄간격 ${config.lineHeight.toFixed(2)} · 자간 ${config.letterSpacing.toFixed(3)}em · 카드 Radius ${config.radius.toFixed(2)}rem · 입력/버튼 Radius ${config.fieldRadius.toFixed(2)}rem · Glass Blur ${config.glassBlur}px${config.glassBlur > 0 ? ` · 광원 각도 ${Math.round(config.lightAngle)}° · 테두리 광 ${config.glassRim.toFixed(1)}` : ""} · 밀도 ${densityNote} · 요소 간격 ${Math.round(config.gapScale * 100)}%(gap-* 에 곱함)`,
    "",
    "## 글꼴 · 타이포그래피",
    '- 본문·제목: `"Pretendard Variable", Pretendard, system-ui, sans-serif`',
    "- 한글 어절 유지: `word-break: keep-all`, 제목은 `text-wrap: balance` + `font-style: normal`",
    "- 숫자·점수·날짜: 반드시 `tabular-nums` 적용",
    "",
    "## OKLCH 토큰 (CSS 변수)",
    "```css",
    css,
    "```",
    "",
    `## 사용 가능한 레지스트리 부품 (${components.length}개)`,
    components.join(", "),
  ].join("\n")
}
