import { ArrowRight, Globe, Heart, Home, Inbox, Lock, Mail, Plug, Search, Sparkles, Terminal, User, PanelsTopLeft as StudioMark } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { CopyButton } from "@/components/studio-inspector"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Meter, MeterLabel, MeterValue } from "@/components/ui/meter"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ALL_COMPONENT_NAMES,
  computeStudioVars,
  DESIGN_CLAUDE_MCP_CMD,
  DESIGN_CODEX_MCP_CMD,
  DESIGN_MCP_JSON,
  DESIGN_MCP_URL,
  generateDesignSystemPrompt,
  PREVIEW_VIEWS,
  REGISTRY_ALIAS_JSON,
  REGISTRY_BASE,
  STUDIO_PRESETS,
  type PreviewViewId,
  type StudioConfig,
} from "@/lib/studio"

const radiusScale = [
  { name: "sm", scale: 0.6 },
  { name: "md", scale: 0.8 },
  { name: "lg", scale: 1 },
  { name: "xl", scale: 1.4 },
  { name: "2xl", scale: 1.8 },
] as const

const aiRules = [
  "색은 시맨틱 토큰(bg-primary, bg-surface-subtle, text-muted-foreground)만 쓰고 임의 hex 하드코딩을 피합니다.",
  "Base UI에서 태그를 바꿀 때는 asChild 대신 render={<a href=\"...\" />} + nativeButton={false}를 씁니다.",
  "숫자·점수·날짜 열에는 tabular-nums, 한글 본문에는 word-break: keep-all을 적용합니다.",
  "보라 그라디언트 히어로, 카드·유리 중첩(유리 위 안쪽 버튼은 평면 유지), transition-all, 지어낸 통계는 넣지 않습니다.",
] as const

export function SystemSheetTab({
  config,
  dark,
  densityClass,
  onGoPreview,
  onGoCatalog,
  onGoMcp,
  onOpenExport,
}: {
  config: StudioConfig
  dark: boolean
  densityClass: string
  onGoPreview?: (view: PreviewViewId) => void
  onGoCatalog: () => void
  onGoMcp: () => void
  onOpenExport: () => void
}) {
  const vars = computeStudioVars(config, dark)
  const promptText = generateDesignSystemPrompt(config, ALL_COMPONENT_NAMES)
  const [liveSwitch, setLiveSwitch] = useState(true)
  const [liked, setLiked] = useState(false)
  const [activeNav, setActiveNav] = useState<"home" | "inbox" | "search" | "user">("home")
  const [sliderVal, setSliderVal] = useState(82)
  const [copiedVar, setCopiedVar] = useState<string | null>(null)

  const copyToken = async (cssVar: string) => {
    await navigator.clipboard.writeText(`var(${cssVar})`)
    setCopiedVar(cssVar)
    toast.success(`var(${cssVar}) 복사했어요`)
    setTimeout(() => setCopiedVar(null), 1300)
  }

  return (
    <div className={`flex flex-col ${densityClass}`}>
      {/* Identity */}
      <section className="flex flex-col gap-3.5" aria-labelledby="sys-identity">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="sys-identity" className="text-lg font-bold tracking-tight">
            Identity
          </h2>
          <Badge variant="soft" className="font-mono text-[11px]">
            {STUDIO_PRESETS[config.preset].label}
          </Badge>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[200px_minmax(0,1fr)]">
          <Card className="justify-between">
            <CardContent className="flex flex-col items-start gap-3">
              <div className="flex items-center gap-3">
                <span className="brand-mark size-10">
                  <StudioMark aria-hidden className="size-full text-primary" />
                </span>
                <div className="flex flex-col">
                  <span className="text-base font-extrabold tracking-tight">
                    johau<span className="text-primary">.</span> ui
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">Base UI · MIT</span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                조하유가 만드는 모든 웹 서비스에 공통으로 쓰는 디자인 시스템
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
            <Card size="sm">
              <CardContent className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Globe className="size-3.5" aria-hidden />
                  <span className="font-mono">ui.jhu.kr</span>
                </div>
                <p className="text-sm font-semibold tracking-tight">내 사이트마다 같은 손맛을.</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  패키지에 묶이지 않고 프로젝트 안으로 복사되어, 구독이나 잠금 없이 자유롭게 다듬을 수 있어요.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-3">
              <Card size="sm">
                <CardContent className="flex flex-col gap-1">
                  <span className="text-xs font-semibold">대상</span>
                  <p className="text-xs leading-relaxed text-muted-foreground">TanStack Start 웹 앱 · 개인 서비스</p>
                </CardContent>
              </Card>
              <Card size="sm">
                <CardContent className="flex flex-col gap-1">
                  <span className="text-xs font-semibold">보이스 & 톤</span>
                  <p className="text-xs leading-relaxed text-muted-foreground">쉬운 한국어 · 동작 중심 문구</p>
                </CardContent>
              </Card>
              <Card size="sm">
                <CardContent className="flex flex-col gap-1">
                  <span className="text-xs font-semibold">금지 패턴</span>
                  <p className="text-xs leading-relaxed text-muted-foreground">보라 그라디언트 · 카드 중첩 · 가짜 통계</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Colors */}
      <section className="flex flex-col gap-3.5" aria-labelledby="sys-colors">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="sys-colors" className="text-lg font-bold tracking-tight">
            Colors
          </h2>
          <span className="text-xs text-muted-foreground">색 카드를 누르면 CSS 변수명이 복사돼요</span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* Primary featured tile */}
          <button
            type="button"
            onClick={() => copyToken("--primary")}
            className="flex min-h-44 flex-col justify-between rounded-2xl bg-primary p-5 text-left text-primary-foreground shadow-[var(--shadow-button)] ring-1 ring-inset ring-foreground/10 transition-[opacity,transform] duration-150 hover:opacity-95 active:scale-[0.985] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div className="flex w-full items-start justify-between gap-2">
              <div>
                <p className="text-base font-bold">Primary</p>
                <p className="text-xs opacity-80">대표 강조</p>
              </div>
              {copiedVar === "--primary" && (
                <span className="rounded-md bg-background/20 px-2 py-0.5 text-[11px] font-medium">복사됨</span>
              )}
            </div>
            <div className="flex flex-col gap-0.5 font-mono text-xs opacity-90">
              <span>--primary</span>
              <span className="truncate text-[11px] opacity-80">{vars["--primary"]}</span>
            </div>
          </button>

          {/* Accent soft + Secondary */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
            <button
              type="button"
              onClick={() => copyToken("--accent")}
              className="studio-glass-tile flex flex-col justify-between gap-3 rounded-2xl bg-accent p-4 text-left text-accent-foreground ring-1 ring-inset ring-border transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.985] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
            >
              <div className="flex w-full items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">Accent Soft</p>
                  <p className="text-xs opacity-75">옅은 강조 · 선택 배경</p>
                </div>
                {copiedVar === "--accent" && <span className="text-[11px] font-medium">복사됨</span>}
              </div>
              <span className="font-mono text-xs opacity-85">--accent</span>
            </button>

            <button
              type="button"
              onClick={() => copyToken("--secondary")}
              className="studio-glass-tile flex flex-col justify-between gap-3 rounded-2xl bg-secondary p-4 text-left text-secondary-foreground ring-1 ring-inset ring-border transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.985] focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
            >
              <div className="flex w-full items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">Secondary</p>
                  <p className="text-xs opacity-75">보조 버튼 · 칩</p>
                </div>
                {copiedVar === "--secondary" && <span className="text-[11px] font-medium">복사됨</span>}
              </div>
              <span className="font-mono text-xs opacity-85">--secondary</span>
            </button>
          </div>

          {/* Surfaces ladder */}
          <div className="studio-glass-tile flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
            <div className="border-b border-border px-4 py-2.5">
              <p className="text-xs font-semibold">Backgrounds & Surfaces</p>
            </div>
            <div className="flex flex-1 flex-col divide-y divide-border">
              {(
                [
                  ["--background", "배경 바탕", "bg-background"],
                  ["--surface-subtle", "안쪽 표면", "bg-surface-subtle"],
                  ["--card", "카드 표면", "bg-card"],
                  ["--surface-raised", "올라온 표면", "bg-surface-raised"],
                ] as const
              ).map(([cssVar, label, cls]) => (
                <button
                  key={cssVar}
                  type="button"
                  onClick={() => copyToken(cssVar)}
                  className={`flex flex-1 items-center justify-between gap-2 px-4 py-2.5 text-left text-xs transition-colors hover:opacity-90 ${cls}`}
                >
                  <span className="font-medium text-foreground">{label}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {copiedVar === cssVar ? "복사됨" : cssVar}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Semantic colors */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(
            [
              ["--success", "성공 · 양호", "bg-success"],
              ["--warning", "주의 · 검토", "bg-warning"],
              ["--destructive", "위험 · 삭제", "bg-destructive"],
              ["--border", "선 · 경계", "bg-border"],
            ] as const
          ).map(([cssVar, label, dotCls]) => (
            <button
              key={cssVar}
              type="button"
              onClick={() => copyToken(cssVar)}
              className="studio-glass-tile flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5 text-left shadow-[var(--shadow-card)] transition-[border-color,transform] duration-150 hover:border-foreground/25 active:scale-[0.985]"
            >
              <span className={`size-5 shrink-0 rounded-md ring-1 ring-inset ring-foreground/15 ${dotCls}`} aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold">{label}</p>
                <p className="truncate font-mono text-[11px] text-muted-foreground">
                  {copiedVar === cssVar ? "복사됨" : cssVar}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Typography & Radius */}
      <section className="flex flex-col gap-3.5" aria-labelledby="sys-type">
        <h2 id="sys-type" className="text-lg font-bold tracking-tight">
          Typography & Corners
        </h2>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)]">
          <Card size="sm">
            <CardContent className="flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Heading</p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight">Aa Bb 가나다</p>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Pretendard Variable</span>
                <span className="font-mono">700–800</span>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Body & Mono</p>
                <p className="mt-2 text-sm leading-relaxed">어절을 지키는 본문 (keep-all)</p>
                <p className="mt-1 font-mono text-sm text-primary tabular-nums">86 / 100 · 0.42s</p>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Pretendard · Monospace</span>
                <span className="font-mono">tabular-nums</span>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>모서리 (--radius / --radius-field)</span>
                <span className="font-mono tabular-nums">
                  {config.radius.toFixed(2)} / {config.fieldRadius.toFixed(2)}rem
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {radiusScale.map((r) => (
                  <div key={r.name} className="flex flex-col items-center gap-1">
                    <div
                      className="size-9 border border-primary/40 bg-accent/80"
                      style={{ borderRadius: `${(config.radius * r.scale).toFixed(2)}rem` }}
                      aria-hidden
                    />
                    <span className="font-mono text-[10px] text-muted-foreground">{r.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* UI Styling Live Preview */}
      <section className="flex flex-col gap-3.5" aria-labelledby="sys-preview">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="sys-preview" className="text-lg font-bold tracking-tight">
            UI Styling
          </h2>
          <Button size="sm" variant="ghost" onClick={onGoCatalog}>
            부품 {ALL_COMPONENT_NAMES.length}개 전체 보기 <ArrowRight />
          </Button>
        </div>

        <div className="specimen-canvas rounded-[22px] border border-border/75 p-4 sm:p-5">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Card>
              <CardHeader>
                <CardTitle>버튼 · 조작 · 폼</CardTitle>
                <CardDescription>오른쪽 스타일 패널을 움직이면 즉시 바뀝니다</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-[152px_minmax(0,1fr)]">
                  <div className="flex flex-col gap-2.5">
                    <Button className="w-full">기본</Button>
                    <Button variant="secondary" className="w-full">
                      보조
                    </Button>
                    <Button variant="outline" className="w-full">
                      테두리
                    </Button>
                    <Button className="w-full" disabled>
                      <Spinner /> 저장 중
                    </Button>
                    <Button variant="secondary" className="w-full" disabled>
                      비활성
                    </Button>
                    <Button
                      variant={liked ? "soft" : "outline"}
                      className="w-full"
                      aria-pressed={liked}
                      onClick={() => setLiked((v) => !v)}
                    >
                      <Heart className={liked ? "fill-current text-primary" : ""} />
                      <span>좋아요</span>
                    </Button>
                  </div>

                  <div className="flex min-w-0 flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-subtle px-4 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <Lock className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                        <div className="min-w-0">
                          <label
                            htmlFor="sys-live-sw"
                            className="block cursor-pointer text-[13px] font-medium text-foreground"
                          >
                            실시간 반영
                          </label>
                          <p className="truncate text-xs text-muted-foreground">토큰 변경 즉시 적용</p>
                        </div>
                      </div>
                      <Switch id="sys-live-sw" checked={liveSwitch} onCheckedChange={setLiveSwitch} />
                    </div>

                    <InputGroup className="h-10">
                      <InputGroupAddon className="pr-2">
                        <span className="flex items-center border-r border-border/75 pr-2.5">
                          <Mail className="size-4" aria-hidden />
                        </span>
                      </InputGroupAddon>
                      <InputGroupInput placeholder="hello@example.com" aria-label="이메일 예시" />
                    </InputGroup>

                    <Slider
                      size="lg"
                      value={[sliderVal]}
                      onValueChange={(next) => setSliderVal(Array.isArray(next) ? next[0] : next)}
                      aria-label="강도 조절"
                    />

                    <div className="grid grid-cols-4 gap-1" role="group" aria-label="하단 탐색 예시">
                      {(
                        [
                          ["home", "홈", Home],
                          ["inbox", "알림", Inbox],
                          ["search", "검색", Search],
                          ["user", "설정", User],
                        ] as const
                      ).map(([id, label, Icon]) => {
                        const active = activeNav === id
                        return (
                          <button
                            key={id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setActiveNav(id)}
                            className="group flex flex-col items-center gap-1.5 rounded-xl py-1 text-center focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                          >
                            <span
                              className={`flex size-9 items-center justify-center rounded-full transition-[background-color,color,box-shadow] duration-150 ${
                                active
                                  ? "bg-surface-subtle text-foreground shadow-[var(--shadow-control)] ring-1 ring-border/75"
                                  : "text-muted-foreground group-hover:bg-surface-subtle/60 group-hover:text-foreground"
                              }`}
                            >
                              <Icon className="size-4" aria-hidden />
                            </span>
                            <span
                              className={`text-[11px] font-medium ${active ? "text-foreground" : "text-muted-foreground"}`}
                            >
                              {label}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                      <Checkbox aria-label="미선택 체크박스" />
                      <Checkbox defaultChecked aria-label="선택된 체크박스" />
                      <Switch checked={liveSwitch} onCheckedChange={setLiveSwitch} aria-label="상태 스위치 예시" />
                      <RadioGroup defaultValue="on" className="flex w-auto items-center gap-3">
                        <RadioGroupItem value="off" aria-label="라디오 미선택" />
                        <RadioGroupItem value="on" aria-label="라디오 선택" />
                      </RadioGroup>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>표면 · 계층 · 상태</CardTitle>
                <CardDescription>시맨틱 배지 · 진행률 · 표면 깊이 연동</CardDescription>
                <CardAction>
                  <Badge variant="soft">Base UI</Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge>기본</Badge>
                  <Badge variant="soft">강조</Badge>
                  <Badge variant="success">양호</Badge>
                  <Badge variant="warning">주의</Badge>
                  <Badge variant="destructive">위험</Badge>
                </div>

                <Progress value={liveSwitch ? sliderVal : 25} aria-label="반영 진행률">
                  <ProgressLabel className="text-xs">반영 진행률</ProgressLabel>
                  <ProgressValue className="text-xs" />
                </Progress>

                <Meter value={sliderVal} max={100} aria-label="강도 계측">
                  <MeterLabel className="text-xs">강도 계측</MeterLabel>
                  <MeterValue className="text-xs" />
                </Meter>

                <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-surface-subtle p-3.5">
                    <p className="text-xs font-semibold">jhu.kr 허브</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      운영 중인 서비스를 모아 보여 주는 메인 허브입니다.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface-subtle p-3.5">
                    <p className="text-xs font-semibold">seo.jhu.kr</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      SEO·AEO·GEO 27개 항목을 진단하고 AI에 복사합니다.
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-between">
                <span className="text-xs text-muted-foreground">{ALL_COMPONENT_NAMES.length}개 부품 공통 토큰</span>
                <Button size="sm" variant="outline" onClick={onOpenExport}>
                  코드 내보내기
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        {onGoPreview && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-card px-4 py-3 shadow-[var(--shadow-card)]">
            <span className="text-xs font-semibold text-muted-foreground">실전 UI/UX 화면에서 바로 보기</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {PREVIEW_VIEWS.map((view) => (
                <Button
                  key={view.id}
                  size="xs"
                  variant="outline"
                  onClick={() => onGoPreview(view.id)}
                  className="rounded-full"
                >
                  {view.label}
                </Button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* AI Rules */}
      <section className="flex flex-col gap-3.5" aria-labelledby="sys-rules">
        <h2 id="sys-rules" className="text-lg font-bold tracking-tight">
          Design rules for AI
        </h2>
        <Card>
          <CardContent className="flex flex-col gap-4">
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2">
              {aiRules.map((rule, idx) => (
                <li
                  key={rule}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-surface-subtle px-3.5 py-2.5 text-xs leading-relaxed"
                >
                  <span className="font-mono font-bold text-primary tabular-nums">0{idx + 1}</span>
                  <span className="text-foreground/90">{rule}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
              <CopyButton
                text={promptText}
                label="DESIGN.md AI 프롬프트 복사"
                toastMessage="DESIGN.md 프롬프트를 복사했어요"
                variant="default"
              />
              <Button variant="outline" size="sm" onClick={onGoMcp}>
                <Plug /> MCP와 디자인 스킬 보기
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

export function McpGuideTab({ config, densityClass }: { config: StudioConfig; densityClass: string }) {
  const skillExample = "기존 버튼과 여백을 살려 프로필 편집창을 만들어 줘."
  const promptText = generateDesignSystemPrompt(config, ALL_COMPONENT_NAMES)
  const curlExample = `curl -s ${DESIGN_MCP_URL} \\\n  -H "Content-Type: application/json" \\\n  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"button"}}}'`

  return (
    <div className={`flex flex-col ${densityClass}`}>
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-semibold tracking-tight">
              <Sparkles className="size-4 text-primary" aria-hidden />
              조하유 UI 디자인 스킬
            </h2>
            <a
              href="https://github.com/Johau91/johau-ui/blob/main/skills/johau-ui-design/SKILL.md"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              GitHub에서 스킬 읽기 <ArrowRight className="size-4" aria-hidden />
            </a>
          </div>
          <CardDescription>
            AI가 기존 화면의 버튼과 여백을 참고하고 한글 줄바꿈과 모바일 화면까지 점검하도록 안내해요.
            MCP 연결은 선택 사항이며 UI 부품은 별도로 설치해요.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm">프로젝트 폴더에서 아래 명령을 실행하고 사용할 도구를 선택하세요. Node.js 24를 권장해요.</p>
          <SnippetBox title="스킬 설치 명령" text="npx skills add Johau91/johau-ui --skill johau-ui-design -p" />
          <div className="grid gap-3 sm:grid-cols-2">
            <SnippetBox title="Codex 요청 예시" text={`$johau-ui-design ${skillExample}`} />
            <SnippetBox title="Claude Code 요청 예시" text={`/johau-ui-design ${skillExample}`} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Plug className="size-4 text-primary" aria-hidden />
                johau-ui 원격 MCP 서버
              </CardTitle>
              <CardDescription className="mt-1">
                AI 코딩 도구에 한 번 연결해 두면 디자인 토큰, AI 규칙, {ALL_COMPONENT_NAMES.length}개 부품 소스를 바로
                조회해 씁니다.
              </CardDescription>
            </div>
            <CopyButton text={DESIGN_MCP_URL} label="주소 복사" toastMessage="MCP 주소를 복사했어요" />
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5 sm:grid-cols-2">
            {[
              ["get_design_system", "현재 OKLCH 토큰, 글꼴, Base UI 규칙, 전체 설치 가이드 반환"],
              ["list_components", `레지스트리에 등록된 ${ALL_COMPONENT_NAMES.length}개 부품 목록과 의존성 반환`],
              ["get_component", "특정 부품의 전체 React + Tailwind 소스와 설치 명령 반환"],
              ["search_components", "키워드로 알맞은 부품 검색 (예: modal, form, badge)"],
            ].map(([name, desc]) => (
              <div key={name} className="rounded-xl border border-border bg-surface-subtle p-3">
                <p className="font-mono text-xs font-semibold text-primary">{name}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>

          <Tabs defaultValue="codex">
            <div className="max-w-full overflow-x-auto pb-0.5">
              <TabsList>
                <TabsTrigger value="codex">Codex</TabsTrigger>
                <TabsTrigger value="claude">Claude Code</TabsTrigger>
                <TabsTrigger value="json">JSON</TabsTrigger>
                <TabsTrigger value="curl">curl</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="codex" className="pt-2">
              <SnippetBox title="터미널 명령" text={DESIGN_CODEX_MCP_CMD} />
            </TabsContent>
            <TabsContent value="claude" className="pt-2">
              <SnippetBox title="터미널 명령" text={DESIGN_CLAUDE_MCP_CMD} />
            </TabsContent>
            <TabsContent value="json" className="pt-2">
              <SnippetBox title="mcpServers 설정" text={DESIGN_MCP_JSON} />
            </TabsContent>
            <TabsContent value="curl" className="pt-2">
              <SnippetBox title="Streamable HTTP JSON-RPC 테스트" text={curlExample} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" aria-hidden />
                현재 스튜디오 AI 프롬프트 (DESIGN.md)
              </CardTitle>
              <CardDescription className="mt-1">
                MCP 없이 웹 채팅형 AI에게 바로 붙여넣어 쓸 때 사용하세요.
              </CardDescription>
            </div>
            <CopyButton
              text={promptText}
              label="프롬프트 복사"
              toastMessage="DESIGN.md AI 프롬프트를 복사했어요"
              variant="default"
            />
          </div>
        </CardHeader>
        <CardContent>
          <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-surface-subtle p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
            <code>{promptText}</code>
          </pre>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Terminal className="size-4 text-primary" aria-hidden />
            shadcn CLI 설치 (별칭 @johau 권장)
          </CardTitle>
          <CardDescription>터미널에서 내 프로젝트로 코드를 직접 복사해 옵니다.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <SnippetBox title="01 · 새 TanStack Start 프로젝트 생성" text="npx shadcn@latest init -t start -b base -p nova" />
          <SnippetBox title="02 · components.json 에 @johau 레지스트리 등록" text={REGISTRY_ALIAS_JSON} />
          <SnippetBox
            title="03 · 짧은 이름으로 테마·부품 한 번에 설치"
            text="npx shadcn@latest add @johau/johau-theme @johau/button @johau/input @johau/card"
          />
          <SnippetBox title="참고 · 별칭 없이 URL 로 바로 설치" text={`npx shadcn@latest add ${REGISTRY_BASE}/johau-theme.json`} />
        </CardContent>
      </Card>
    </div>
  )
}

function SnippetBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-subtle">
      <div className="flex items-center justify-between gap-2 border-b border-border px-3.5 py-2">
        <span className="font-mono text-xs text-muted-foreground">{title}</span>
        <CopyButton text={text} ariaLabel={`${title} 복사`} size="xs" variant="ghost" />
      </div>
      <pre className="p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap break-keep text-foreground [overflow-wrap:anywhere]">
        <code>{text}</code>
      </pre>
    </div>
  )
}
