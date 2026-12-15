import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  FolderOpen,
  KeyRound,
  Lock,
  Mail,
  Plus,
  SearchX,
  ShieldAlert,
  Sparkles,
  Terminal, PanelsTopLeft as StudioMark } from "lucide-react"
import { Fragment, useState } from "react"
import { toast } from "sonner"

import { CopyButton } from "@/components/studio-inspector"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { ColorPicker } from "@/components/ui/color-picker"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadList,
  type UploadedFileItem,
} from "@/components/ui/file-upload"
import { Input } from "@/components/ui/input"
import { SearchField } from "@/components/ui/search-field"
import { Separator } from "@/components/ui/separator"
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/stepper"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tag, TagGroup } from "@/components/ui/tag-group"
import { TimeField } from "@/components/ui/time-field"
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineHeader,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"
import { ALL_COMPONENT_NAMES, REGISTRY_BASE, STUDIO_PRESETS } from "@/lib/studio"

/* -------------------------------------------------------------------------- */
/* 1. LandingPreview                                                          */
/* -------------------------------------------------------------------------- */

const landingSteps = [
  {
    title: "새 프로젝트 생성",
    desc: "TanStack Start + Base UI 프리셋 초기화",
    cmd: "npx shadcn@latest init -t start -b base -p nova",
    detail: "Base UI와 Tailwind CSS v4가 연결된 깨끗한 스타터 구조를 만듭니다.",
  },
  {
    title: "johau 테마 설치",
    desc: "OKLCH 색 변수와 다크 모드·Pretendard 추가",
    cmd: `npx shadcn@latest add ${REGISTRY_BASE}/johau-theme.json`,
    detail: "다크 모드 스크립트와 시맨틱 색 토큰이 프로젝트에 바로 복사됩니다.",
  },
  {
    title: "원하는 부품 조립",
    desc: "버튼·입력창·차트 등 필요한 부품만 선택 추가",
    cmd: `npx shadcn@latest add ${REGISTRY_BASE}/button.json ${REGISTRY_BASE}/card.json`,
    detail: "외부 구독이나 런타임 종속성 없이 내 저장소 안에서 자유롭게 다듬을 수 있어요.",
  },
] as const

const landingFaqs = [
  [
    "패키지 의존성이 무거워지지는 않나요?",
    "아니요. shadcn 레지스트리 방식이라 필요한 컴포넌트 소스 파일만 내 프로젝트로 복사됩니다.",
  ],
  [
    "다크 모드와 모션 줄이기 설정도 지원하나요?",
    "네. .dark 토큰과 prefers-reduced-motion 미디어 쿼리가 기본 테마에 함께 들어 있습니다.",
  ],
  [
    "AI 코딩 도구에서 바로 불러 쓸 수 있나요?",
    "https://ui.jhu.kr/mcp 원격 MCP 서버를 등록하면 부품 목록과 소스를 바로 조회해 생성합니다.",
  ],
] as const

export function LandingPreview() {
  const [step, setStep] = useState(0)
  const activeStep = landingSteps[step] ?? landingSteps[0]

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      {/* Minimal editorial navbar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="brand-mark size-7">
            <StudioMark aria-hidden className="size-full text-primary" />
          </span>
          <span className="text-sm font-extrabold tracking-tight">
            johau<span className="text-primary">.</span> ui
          </span>
          <Badge variant="outline" className="text-[10px]">
            랜딩 예시
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button size="xs" variant="ghost" onClick={() => setStep(0)}>
            시작하기
          </Button>
          <Button size="xs" onClick={() => toast.success("레지스트리 안내를 열었어요")}>
            지금 쓰기
          </Button>
        </div>
      </header>

      <div className="flex flex-col gap-10 p-4 sm:p-6 lg:p-8">
        {/* Asymmetric Hero */}
        <section className="grid grid-cols-[minmax(0,1fr)] items-center gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4">
            <Badge variant="soft" className="w-fit font-mono text-[11px]">
              {ALL_COMPONENT_NAMES.length} Components · {Object.keys(STUDIO_PRESETS).length} Presets · MIT
            </Badge>
            <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              내 서비스마다 같은 손맛을 남기는 디자인 시스템
            </h3>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              구독이나 패키지 잠금 없이 프로젝트 안으로 직접 복사되는 TanStack Start + Base UI 컴포넌트 모음입니다.
              오른쪽 스타일 패널로 톤을 맞추고 바로 코드로 옮겨 보세요.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button onClick={() => toast.success("레지스트리 설치 가이드를 확인했어요")}>
                레지스트리 시작하기 <ArrowRight />
              </Button>
              <Button variant="outline" onClick={() => setStep((s) => (s + 1) % landingSteps.length)}>
                단계 미리보기
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Terminal className="size-4 text-primary" aria-hidden />
                한 줄로 프로젝트에 설치
              </CardTitle>
              <CardDescription>필요한 부품만 골라 복사해 소유합니다</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle px-3 py-2.5">
                <code className="truncate font-mono text-xs text-foreground">
                  npx shadcn@latest add @johau/johau-theme
                </code>
                <CopyButton
                  text={`npx shadcn@latest add ${REGISTRY_BASE}/johau-theme.json`}
                  size="xs"
                  label="복사"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="soft">TanStack Start</Badge>
                <Badge variant="outline">Base UI</Badge>
                <Badge variant="outline">OKLCH</Badge>
                <Badge variant="outline">Pretendard</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Asymmetric 12-col feature bento */}
        <section className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>OKLCH 색 공간과 자동 다크 모드</CardTitle>
              <CardDescription>명도와 채도를 일관되게 유지해 어떤 대표 색에서도 대비가 무너지지 않습니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: "배경", cls: "bg-background text-foreground border border-border" },
                  { label: "안쪽", cls: "bg-surface-subtle text-foreground border border-border" },
                  { label: "카드", cls: "bg-card text-foreground border border-border" },
                  { label: "강조", cls: "bg-primary text-primary-foreground" },
                ].map((swatch) => (
                  <div
                    key={swatch.label}
                    className={`flex h-14 items-end rounded-xl p-2.5 text-[11px] font-semibold ${swatch.cls}`}
                  >
                    {swatch.label}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle>Base UI 키보드 접근성</CardTitle>
              <CardDescription>포커스 이동·ESC 닫기·스크린리더 속성을 기본으로 제공합니다.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge variant="success">포커스 링</Badge>
              <Badge variant="soft">IME 조합 안전</Badge>
              <Badge variant="outline">모바일 44px 터치</Badge>
            </CardContent>
          </Card>

          <Card className="lg:col-span-5">
            <CardHeader>
              <CardTitle>원격 MCP 연동</CardTitle>
              <CardDescription>Claude Code나 Cursor에서 토큰과 최신 부품 소스를 바로 조회합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <code className="block truncate rounded-xl border border-border bg-surface-subtle px-3 py-2 font-mono text-xs text-muted-foreground">
                https://ui.jhu.kr/mcp
              </code>
            </CardContent>
          </Card>

          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>라이선스 걱정 없는 코드 소유권</CardTitle>
              <CardDescription>
                외부 패키지 버전에 묶이지 않고 내 코드베이스 안에서 직접 고치고 다듬습니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>components/ui 폴더에 직접 복사</span>
              <Badge variant="outline">MIT License</Badge>
            </CardContent>
          </Card>
        </section>

        {/* Interactive 3-Step Guide using Stepper */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-bold tracking-tight">3단계로 시작하기</h4>
              <p className="text-xs text-muted-foreground">단계를 누르면 아래 설치 명령이 바뀝니다.</p>
            </div>
          </div>

          <Stepper value={step} onValueChange={setStep}>
            {landingSteps.map((s, idx) => (
              <Fragment key={s.title}>
                <StepperItem step={idx}>
                  <StepperTrigger>
                    <StepperIndicator />
                    <div className="min-w-0">
                      <StepperTitle>{s.title}</StepperTitle>
                      <StepperDescription>{s.desc}</StepperDescription>
                    </div>
                  </StepperTrigger>
                </StepperItem>
                {idx < landingSteps.length - 1 && <StepperSeparator />}
              </Fragment>
            ))}
          </Stepper>

          <Card size="sm">
            <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold">{activeStep.detail}</p>
                <code className="mt-1 block truncate font-mono text-xs text-primary">{activeStep.cmd}</code>
              </div>
              <CopyButton text={activeStep.cmd} label="명령 복사" size="xs" className="shrink-0" />
            </CardContent>
          </Card>
        </section>

        {/* FAQ + Closing CTA */}
        <section className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <Card>
            <CardHeader>
              <CardTitle>자주 묻는 질문</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion defaultValue={["0"]}>
                {landingFaqs.map(([q, a], idx) => (
                  <AccordionItem key={q} value={String(idx)}>
                    <AccordionTrigger>{q}</AccordionTrigger>
                    <AccordionContent>{a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card className="justify-between bg-surface-subtle/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" aria-hidden />
                다음 프로젝트를 바로 시작해 보세요
              </CardTitle>
              <CardDescription>
                원하는 프리셋으로 토큰을 맞춘 뒤 DESIGN.md 프롬프트를 복사해 AI에게 전달하면 됩니다.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button className="w-full" onClick={() => toast.success("프로젝트 시작 가이드 복사됨")}>
                프롬프트 복사하고 시작하기
              </Button>
            </CardFooter>
          </Card>
        </section>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. KanbanPreview                                                           */
/* -------------------------------------------------------------------------- */

type KanbanColumnId = "todo" | "doing" | "done"
type KanbanPriority = "높음" | "보통" | "낮음"

type KanbanTask = {
  id: string
  column: KanbanColumnId
  priority: KanbanPriority
  title: string
  tag: string
  checklist: string
  assignee: string
  due: string
}

const initialKanbanTasks: KanbanTask[] = [
  {
    id: "k1",
    column: "todo",
    priority: "높음",
    title: "파일 업로드 드롭존 접근성 검수",
    tag: "컴포넌트",
    checklist: "2/4",
    assignee: "하",
    due: "12.05",
  },
  {
    id: "k2",
    column: "todo",
    priority: "보통",
    title: "모바일 320px 탭 가로 스크롤 점검",
    tag: "반응형",
    checklist: "1/3",
    assignee: "서",
    due: "12.06",
  },
  {
    id: "k3",
    column: "doing",
    priority: "높음",
    title: "스튜디오 Undo · Redo 히스토리 연결",
    tag: "스튜디오",
    checklist: "3/4",
    assignee: "도",
    due: "12.04",
  },
  {
    id: "k4",
    column: "doing",
    priority: "보통",
    title: "CRM 스파크라인 차트 대비 조정",
    tag: "차트",
    checklist: "2/3",
    assignee: "지",
    due: "12.05",
  },
  {
    id: "k5",
    column: "done",
    priority: "낮음",
    title: "OKLCH 시맨틱 토큰 다크 모드 검증",
    tag: "토큰",
    checklist: "4/4",
    assignee: "민",
    due: "12.03",
  },
]

const KANBAN_COLS: { id: KanbanColumnId; label: string }[] = [
  { id: "todo", label: "할 일" },
  { id: "doing", label: "진행 중" },
  { id: "done", label: "완료" },
]

function priorityBadgeVariant(p: KanbanPriority) {
  if (p === "높음") return "destructive" as const
  if (p === "보통") return "warning" as const
  return "outline" as const
}

export function KanbanPreview() {
  const [tasks, setTasks] = useState<KanbanTask[]>(initialKanbanTasks)
  const [query, setQuery] = useState("")
  const [priorityFilter, setPriorityFilter] = useState<"전체" | KanbanPriority>("전체")
  const [newTitle, setNewTitle] = useState("")
  const [activities, setActivities] = useState<
    { id: string; title: string; detail: string; time: string; variant: "primary" | "success" | "default" }[]
  >([
    {
      id: "act-1",
      title: "OKLCH 시맨틱 토큰 다크 모드 검증 완료",
      detail: "민수님이 '완료' 열로 이동",
      time: "10분 전",
      variant: "success",
    },
    {
      id: "act-2",
      title: "스튜디오 Undo · Redo 작업 시작",
      detail: "도현님이 '진행 중' 열로 이동",
      time: "1시간 전",
      variant: "primary",
    },
  ])

  const q = query.trim().toLowerCase()
  const filteredTasks = tasks.filter((t) => {
    const matchPriority = priorityFilter === "전체" || t.priority === priorityFilter
    const matchQuery = !q || t.title.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q)
    return matchPriority && matchQuery
  })

  const moveTask = (id: string, dir: -1 | 1) => {
    const order: KanbanColumnId[] = ["todo", "doing", "done"]
    const targetTask = tasks.find((t) => t.id === id)
    if (!targetTask) return
    const idx = order.indexOf(targetTask.column)
    const nextIdx = idx + dir
    if (idx < 0 || nextIdx < 0 || nextIdx >= order.length) return
    const nextCol = order[nextIdx]
    const colLabel = KANBAN_COLS.find((c) => c.id === nextCol)?.label ?? nextCol

    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, column: nextCol } : t)))
    setActivities((prev) => [
      {
        id: `act-${prev.length + 1}`,
        title: `${targetTask.title}`,
        detail: `'${colLabel}' 열로 이동`,
        time: "방금",
        variant: nextCol === "done" ? "success" : "primary",
      },
      ...prev.slice(0, 4),
    ])
  }

  const addTask = () => {
    const trimmed = newTitle.trim()
    if (!trimmed) return
    const created: KanbanTask = {
      id: `k-${tasks.length + 1}`,
      column: "todo",
      priority: "보통",
      title: trimmed,
      tag: "신규",
      checklist: "0/2",
      assignee: "하",
      due: "12.08",
    }
    setTasks((prev) => [created, ...prev])
    setActivities((prev) => [
      {
        id: `act-${prev.length + 1}`,
        title: trimmed,
        detail: "'할 일' 열에 새 작업 추가",
        time: "방금",
        variant: "primary",
      },
      ...prev.slice(0, 4),
    ])
    setNewTitle("")
    toast.success("할 일에 추가했어요")
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      <div className="flex flex-col gap-5 p-4 sm:p-5">
        {/* Toolbar */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold tracking-tight sm:text-lg">Q4 제품 로드맵</h3>
              <Badge variant="outline" className="text-[11px]">
                예시 데이터
              </Badge>
            </div>
            <TagGroup aria-label="우선순위 필터">
              {(["전체", "높음", "보통", "낮음"] as const).map((p) => (
                <Tag key={p} selected={priorityFilter === p} onSelect={() => setPriorityFilter(p)}>
                  {p}
                </Tag>
              ))}
            </TagGroup>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <SearchField
              value={query}
              onValueChange={setQuery}
              placeholder="작업 제목·태그 검색"
              className="sm:w-60"
            />
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <Input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                    e.preventDefault()
                    addTask()
                  }
                }}
                placeholder="새 작업 제목을 입력하고 Enter…"
                aria-label="새 칸반 작업 제목"
              />
              <Button size="sm" onClick={addTask} disabled={!newTitle.trim()}>
                <Plus /> 추가
              </Button>
            </div>
          </div>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
          {KANBAN_COLS.map((col, colIdx) => {
            const colTasks = filteredTasks.filter((t) => t.column === col.id)
            return (
              <div
                key={col.id}
                className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-surface-subtle/60 p-3"
              >
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold">{col.label}</span>
                  <Badge variant="outline" className="h-5 px-1.5 text-[10px] tabular-nums">
                    {colTasks.length}
                  </Badge>
                </div>

                <div className="flex flex-col gap-2.5">
                  {colTasks.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-border py-6 text-center text-xs text-muted-foreground">
                      작업 없음
                    </p>
                  ) : (
                    colTasks.map((task) => (
                      <Card key={task.id} size="sm">
                        <CardContent className="flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant={priorityBadgeVariant(task.priority)} className="h-5 px-1.5 text-[10px]">
                              {task.priority}
                            </Badge>
                            <Badge variant="outline" className="h-5 px-1.5 text-[10px]">
                              {task.tag}
                            </Badge>
                          </div>

                          <p className="text-xs leading-snug font-semibold text-foreground">{task.title}</p>

                          <div className="flex items-center justify-between gap-2 pt-1">
                            <div className="flex items-center gap-2">
                              <Avatar size="sm">
                                <AvatarFallback>{task.assignee}</AvatarFallback>
                              </Avatar>
                              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                                {task.checklist} · {task.due}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <Button
                                size="icon-xs"
                                variant="ghost"
                                aria-label="이전 단계로 이동"
                                disabled={colIdx === 0}
                                onClick={() => moveTask(task.id, -1)}
                              >
                                <ArrowLeft />
                              </Button>
                              <Button
                                size="icon-xs"
                                variant="ghost"
                                aria-label="다음 단계로 이동"
                                disabled={colIdx === KANBAN_COLS.length - 1}
                                onClick={() => moveTask(task.id, 1)}
                              >
                                <ArrowRight />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Activity Timeline */}
        <Card size="sm">
          <CardHeader>
            <CardTitle>최근 보드 활동</CardTitle>
            <CardDescription>작업을 옮기거나 추가하면 실시간으로 기록됩니다</CardDescription>
          </CardHeader>
          <CardContent>
            <Timeline>
              {activities.map((act) => (
                <TimelineItem key={act.id}>
                  <TimelineDot variant={act.variant} />
                  <TimelineConnector />
                  <TimelineContent>
                    <TimelineHeader>
                      <TimelineTitle>{act.title}</TimelineTitle>
                      <TimelineTime>{act.time}</TimelineTime>
                    </TimelineHeader>
                    <TimelineDescription>{act.detail}</TimelineDescription>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. AuthStatesPreview                                                       */
/* -------------------------------------------------------------------------- */

const initialUploadedFiles: UploadedFileItem[] = [
  { id: "f-init-1", name: "brand-guide-2026.pdf", size: 1480000, type: "application/pdf" },
]

export function AuthStatesPreview() {
  const [authTab, setAuthTab] = useState("login")
  const [onboardStep, setOnboardStep] = useState(0)
  const [brandColor, setBrandColor] = useState("#109878")
  const [notifyTime, setNotifyTime] = useState("09:30")
  const [files, setFiles] = useState<UploadedFileItem[]>(initialUploadedFiles)

  const handleFilesAdded = (added: File[]) => {
    setFiles((prev) => [
      ...prev,
      ...added.map((f, i) => ({
        id: `f-${prev.length + i + 1}`,
        name: f.name,
        size: f.size,
        type: f.type,
      })),
    ])
    toast.success(`파일 ${added.length}개를 추가했어요`)
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      <div className="flex flex-col gap-5 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold tracking-tight sm:text-lg">인증 흐름 · 시스템 상태 화면</h3>
              <Badge variant="outline" className="text-[11px]">
                예시 데이터
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              로그인·가입·온보딩 설정과 404/권한 없음/빈 화면 패턴을 한곳에서 확인합니다.
            </p>
          </div>
        </div>

        <Tabs defaultValue="auth">
          <div className="max-w-full overflow-x-auto pb-0.5">
            <TabsList>
              <TabsTrigger value="auth">인증 · 온보딩</TabsTrigger>
              <TabsTrigger value="states">상태 · 오류 화면</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="auth" className="pt-3">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <Card>
                <CardHeader>
                  <CardTitle>계정 로그인 · 가입</CardTitle>
                  <CardDescription>단독 인증 페이지 표준 폼 패턴</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Tabs value={authTab} onValueChange={setAuthTab}>
                    <TabsList className="w-full">
                      <TabsTrigger value="login">로그인</TabsTrigger>
                      <TabsTrigger value="signup">회원가입</TabsTrigger>
                      <TabsTrigger value="reset">비밀번호 찾기</TabsTrigger>
                    </TabsList>
                  </Tabs>

                  {authTab === "login" && (
                    <div className="flex flex-col gap-3">
                      <Field>
                        <FieldLabel htmlFor="auth-email">이메일</FieldLabel>
                        <Input id="auth-email" type="email" defaultValue="hello@example.com" />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="auth-pw">비밀번호</FieldLabel>
                        <Input id="auth-pw" type="password" defaultValue="••••••••" />
                      </Field>
                      <Field orientation="horizontal">
                        <Checkbox id="auth-keep" defaultChecked />
                        <FieldLabel htmlFor="auth-keep">로그인 상태 유지</FieldLabel>
                      </Field>
                      <Button className="w-full" onClick={() => toast.success("로그인 예시예요")}>
                        로그인
                      </Button>
                    </div>
                  )}

                  {authTab === "signup" && (
                    <div className="flex flex-col gap-3">
                      <Field>
                        <FieldLabel htmlFor="auth-name">이름</FieldLabel>
                        <Input id="auth-name" placeholder="조하유" />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="auth-su-email">업무 이메일</FieldLabel>
                        <Input id="auth-su-email" type="email" placeholder="hello@example.com" />
                      </Field>
                      <Button className="w-full" onClick={() => toast.success("계정 생성 예시예요")}>
                        7일 무료 시작
                      </Button>
                    </div>
                  )}

                  {authTab === "reset" && (
                    <div className="flex flex-col gap-3">
                      <Field>
                        <FieldLabel htmlFor="auth-reset-email">가입한 이메일</FieldLabel>
                        <Input id="auth-reset-email" type="email" placeholder="hello@example.com" />
                      </Field>
                      <Button className="w-full" onClick={() => toast.success("재설정 링크를 보냈어요")}>
                        재설정 메일 보내기
                      </Button>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <Separator className="flex-1" />
                    <span className="text-[11px] text-muted-foreground">또는</span>
                    <Separator className="flex-1" />
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <Button variant="secondary" size="sm" onClick={() => toast.info("패스키 인증 예시예요")}>
                      <KeyRound aria-hidden />
                      패스키
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => toast.info("이메일 링크 인증 예시예요")}>
                      <Mail aria-hidden />
                      이메일 링크
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>새 워크스페이스 온보딩</CardTitle>
                  <CardDescription>Stepper · ColorPicker · TimeField · FileUpload 조합</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Stepper value={onboardStep} onValueChange={setOnboardStep}>
                    <StepperItem step={0}>
                      <StepperTrigger>
                        <StepperIndicator />
                        <div>
                          <StepperTitle>브랜드 색 · 알림</StepperTitle>
                          <StepperDescription>기본 환경 설정</StepperDescription>
                        </div>
                      </StepperTrigger>
                    </StepperItem>
                    <StepperSeparator />
                    <StepperItem step={1}>
                      <StepperTrigger>
                        <StepperIndicator />
                        <div>
                          <StepperTitle>가이드 문서 첨부</StepperTitle>
                          <StepperDescription>참고 파일 업로드</StepperDescription>
                        </div>
                      </StepperTrigger>
                    </StepperItem>
                  </Stepper>

                  {onboardStep === 0 ? (
                    <div className="flex flex-col gap-4">
                      <Field>
                        <FieldLabel>워크스페이스 대표 색</FieldLabel>
                        <ColorPicker
                          label="대표 색"
                          value={brandColor}
                          onValueChange={setBrandColor}
                          className="w-full"
                        />
                      </Field>
                      <Field>
                        <FieldLabel>매일 요약 알림 시간</FieldLabel>
                        <TimeField value={notifyTime} onValueChange={setNotifyTime} />
                      </Field>
                      <div className="flex justify-end">
                        <Button size="sm" onClick={() => setOnboardStep(1)}>
                          다음 단계 <ArrowRight />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <FileUpload>
                        <FileUploadDropzone
                          accept=".pdf,.png,.svg"
                          onFilesAdded={handleFilesAdded}
                        />
                        {files.length > 0 && (
                          <FileUploadList>
                            {files.map((f) => (
                              <FileUploadItem
                                key={f.id}
                                file={f}
                                onRemove={(id) => setFiles((prev) => prev.filter((item) => item.id !== id))}
                              />
                            ))}
                          </FileUploadList>
                        )}
                      </FileUpload>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <Button size="sm" variant="outline" onClick={() => setOnboardStep(0)}>
                          <ArrowLeft /> 이전
                        </Button>
                        <Button size="sm" onClick={() => toast.success("워크스페이스 설정을 완료했어요")}>
                          완료하기
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="states" className="pt-3">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-3 py-6 text-center">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-surface-subtle text-muted-foreground">
                    <SearchX className="size-5" aria-hidden />
                  </span>
                  <Badge variant="outline" className="font-mono">
                    404
                  </Badge>
                  <p className="text-base font-bold">페이지를 찾을 수 없어요</p>
                  <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                    주소가 바뀌었거나 삭제된 페이지입니다. 홈으로 돌아가 다시 탐색해 보세요.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <Button size="sm" onClick={() => toast.info("홈으로 이동 예시")}>
                      홈으로
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => toast.info("이전 페이지 예시")}>
                      이전 페이지
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex flex-col items-center justify-center gap-3 py-6 text-center">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                    <ShieldAlert className="size-5" aria-hidden />
                  </span>
                  <Badge variant="destructive" className="font-mono">
                    403
                  </Badge>
                  <p className="text-base font-bold">접근 권한이 필요해요</p>
                  <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                    이 워크스페이스의 관리자 권한이 있는 멤버만 열 수 있습니다.
                  </p>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => toast.success("관리자에게 권한을 요청했어요")}
                  >
                    <Lock /> 권한 요청하기
                  </Button>
                </CardContent>
              </Card>

              <Empty className="rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <FolderOpen />
                  </EmptyMedia>
                  <EmptyTitle>아직 등록한 프로젝트가 없어요</EmptyTitle>
                  <EmptyDescription>첫 프로젝트를 만들거나 기존 설정 JSON을 불러와 보세요.</EmptyDescription>
                </EmptyHeader>
                <EmptyContent className="flex flex-row flex-wrap justify-center gap-2">
                  <Button size="sm" onClick={() => toast.success("새 프로젝트 만들기 예시")}>
                    <Plus /> 새 프로젝트
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => toast.info("JSON 가져오기 예시")}>
                    가져오기
                  </Button>
                </EmptyContent>
              </Empty>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="size-4 text-warning" aria-hidden />
                      정기 점검 진행 중
                    </CardTitle>
                    <Badge variant="warning">안내</Badge>
                  </div>
                  <CardDescription>예정 시각: 오전 02:00 ~ 03:00 (예시)</CardDescription>
                </CardHeader>
                <CardContent>
                  <Timeline>
                    <TimelineItem>
                      <TimelineDot variant="success" />
                      <TimelineConnector />
                      <TimelineContent>
                        <TimelineHeader>
                          <TimelineTitle>스냅샷 백업 완료</TimelineTitle>
                          <TimelineTime>02:04</TimelineTime>
                        </TimelineHeader>
                        <TimelineDescription>모든 데이터 안전 보관 확인</TimelineDescription>
                      </TimelineContent>
                    </TimelineItem>
                    <TimelineItem>
                      <TimelineDot variant="primary" />
                      <TimelineConnector />
                      <TimelineContent>
                        <TimelineHeader>
                          <TimelineTitle>인덱스 최적화 진행 중</TimelineTitle>
                          <TimelineTime>02:18</TimelineTime>
                        </TimelineHeader>
                        <TimelineDescription>일부 읽기 요청이 잠시 지연될 수 있어요</TimelineDescription>
                      </TimelineContent>
                    </TimelineItem>
                    <TimelineItem>
                      <TimelineDot variant="default" />
                      <TimelineContent>
                        <TimelineHeader>
                          <TimelineTitle>정상 서비스 재개 예정</TimelineTitle>
                          <TimelineTime>03:00</TimelineTime>
                        </TimelineHeader>
                      </TimelineContent>
                    </TimelineItem>
                  </Timeline>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
