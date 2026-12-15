import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Bold,
  ChartColumn,
  Check,
  CheckCircle2,
  ChevronsUpDown,
  FileInput,
  FolderOpen,
  Info,
  Italic,
  Layers,
  MessagesSquare,
  MousePointerClick,
  PanelsTopLeft,
  Pin,
  Plus,
  Search,
  Settings,
  Trash2,
  Underline,
  XCircle,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"

import {
  AiChatSectionGrid,
  DataExtraGrid,
  FormsExtraCards,
  LayoutExtraGrid,
  OverlaysExtraItems,
} from "@/components/studio-catalog-extra"
import { CopyButton } from "@/components/studio-inspector"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SearchField } from "@/components/ui/search-field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tag, TagGroup } from "@/components/ui/tag-group"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "@/components/ui/toolbar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { ALL_COMPONENT_NAMES, REGISTRY_BASE } from "@/lib/studio"

const plans = [
  { value: "starter", label: "스타터" },
  { value: "pro", label: "프로" },
  { value: "team", label: "팀" },
]

const sites = [
  { name: "jhu.kr", score: 86, state: "양호", checked: "방금" },
  { name: "utilpick.com", score: 74, state: "양호", checked: "1시간 전" },
  { name: "ieumpli.com", score: 58, state: "주의", checked: "어제" },
  { name: "joyban.com", score: 41, state: "위험", checked: "3일 전" },
] as const

const faqs = [
  ["코드는 어디에 들어가나요?", "shadcn 처럼 내 프로젝트 components/ui 폴더로 복사됩니다. 마음껏 고쳐 써도 됩니다."],
  ["다크 모드는 따로 설정하나요?", "johau 테마를 넣으면 같은 색 이름에 어두운 값이 함께 들어옵니다."],
  ["움직임 줄이기 설정도 따르나요?", "기기에서 동작 줄이기를 켜면 모든 전환과 애니메이션이 꺼집니다."],
] as const

const changes = Array.from({ length: 14 }, (_, i) => `v0.${14 - i}.0 — 부품 ${i + 3}개 다듬음`)

const categories = {
  buttons: { label: "버튼 · 토글 · 툴바", short: "버튼", icon: MousePointerClick },
  forms: { label: "입력 · 폼", short: "입력", icon: FileInput },
  data: { label: "날짜 · 차트 · 데이터", short: "데이터", icon: ChartColumn },
  layout: { label: "탐색 · 레이아웃", short: "탐색", icon: PanelsTopLeft },
  overlays: { label: "창 · 메뉴 · 알림", short: "창 · 알림", icon: Bell },
  cards: { label: "펼치기 · 카드 · 상태", short: "카드", icon: Layers },
  ai: { label: "AI 채팅 UI", short: "AI 채팅", icon: MessagesSquare },
}

type CategoryId = keyof typeof categories
type ComponentName = (typeof ALL_COMPONENT_NAMES)[number]

const categoryIds = Object.keys(categories) as CategoryId[]
const filters = ["all", ...categoryIds] as const

// 한 번만 등록한 이름으로 검색 결과와 분류별 설치 명령을 함께 만든다.
const catalog: Record<ComponentName, [category: CategoryId, label: string, ...aliases: string[]]> = {
  button: ["buttons", "버튼"],
  "button-group": ["buttons", "버튼 그룹", "버튼 묶음"],
  toggle: ["buttons", "토글"],
  "toggle-group": ["buttons", "토글 그룹", "토글 묶음"],
  toolbar: ["buttons", "툴바", "도구 모음"],
  tooltip: ["buttons", "툴팁", "도움말"],

  input: ["forms", "입력창", "입력 필드", "텍스트 입력"],
  "input-group": ["forms", "입력 그룹", "입력 묶음"],
  "search-field": ["forms", "검색 필드", "검색창", "찾기"],
  "time-field": ["forms", "시간 입력", "시각", "시간 필드"],
  "file-upload": ["forms", "파일 업로드", "파일 첨부"],
  "color-picker": ["forms", "색상 선택기", "컬러 피커", "색 선택"],
  "input-otp": ["forms", "인증번호 입력", "일회용 비밀번호"],
  "number-field": ["forms", "숫자 입력", "숫자 필드"],
  textarea: ["forms", "여러 줄 입력", "텍스트 영역", "메모"],
  select: ["forms", "선택 목록", "셀렉트"],
  "native-select": ["forms", "기본 선택 목록", "네이티브 셀렉트"],
  combobox: ["forms", "콤보박스", "검색 선택"],
  autocomplete: ["forms", "자동 완성"],
  checkbox: ["forms", "체크박스"],
  "checkbox-group": ["forms", "체크박스 그룹", "체크 묶음"],
  switch: ["forms", "스위치", "켜기", "끄기"],
  "radio-group": ["forms", "라디오 그룹", "단일 선택"],
  slider: ["forms", "슬라이더", "범위 조절"],
  field: ["forms", "필드"],
  fieldset: ["forms", "필드셋", "필드 묶음"],
  form: ["forms", "폼", "양식"],
  label: ["forms", "라벨", "레이블"],
  kbd: ["forms", "단축키", "키보드", "keyboard"],

  calendar: ["data", "달력", "캘린더", "날짜"],
  "date-picker": ["data", "날짜 선택기", "기간", "데이트 피커", "date-range-picker"],
  chart: ["data", "차트", "그래프"],
  table: ["data", "표", "테이블"],
  meter: ["data", "측정 막대", "미터", "게이지"],
  progress: ["data", "진행률", "진행 막대", "프로그레스"],
  "progress-circle": ["data", "원형 진행률", "원형 프로그레스"],
  timeline: ["data", "타임라인", "연혁"],
  pagination: ["data", "페이지 이동", "쪽 이동", "페이지네이션", "페이징"],
  carousel: ["data", "캐러셀", "슬라이드"],
  "aspect-ratio": ["data", "화면 비율", "가로세로 비율"],
  item: ["data", "목록 항목", "아이템"],

  sidebar: ["layout", "사이드바", "옆 메뉴"],
  tabs: ["layout", "탭"],
  stepper: ["layout", "단계 표시", "스테퍼"],
  breadcrumb: ["layout", "탐색 경로", "브레드크럼"],
  menubar: ["layout", "메뉴 바"],
  "navigation-menu": ["layout", "내비게이션 메뉴", "네비게이션", "탐색 메뉴"],
  resizable: ["layout", "크기 조절 패널", "리사이즈"],
  separator: ["layout", "구분선", "분리선"],
  "scroll-area": ["layout", "스크롤 영역"],
  direction: ["layout", "읽기 방향", "rtl", "ltr"],

  dialog: ["overlays", "대화상자", "모달", "창 열기", "다이얼로그", "modal"],
  "alert-dialog": ["overlays", "확인 창", "경고 모달", "알림 대화상자", "confirm", "alert-modal"],
  sheet: ["overlays", "옆 창", "시트"],
  drawer: ["overlays", "아래 서랍", "드로어", "바텀 시트"],
  command: ["overlays", "명령 팔레트", "커맨드"],
  popover: ["overlays", "팝오버", "말풍선", "팝업"],
  "hover-card": ["overlays", "호버 카드"],
  "dropdown-menu": ["overlays", "드롭다운 메뉴", "드랍다운"],
  "context-menu": ["overlays", "우클릭 메뉴", "컨텍스트 메뉴"],
  sonner: ["overlays", "Sonner 알림", "소너"],
  toast: ["overlays", "토스트 알림"],
  alert: ["overlays", "알림", "경고"],

  card: ["cards", "카드"],
  badge: ["cards", "배지", "뱃지"],
  "tag-group": ["cards", "태그 그룹", "태그 묶음"],
  avatar: ["cards", "아바타", "프로필"],
  skeleton: ["cards", "스켈레톤", "로딩"],
  accordion: ["cards", "아코디언", "펼치기", "faq"],
  collapsible: ["cards", "접기와 펼치기"],
  empty: ["cards", "빈 화면", "빈 상태", "결과 없음"],
  spinner: ["cards", "스피너", "로딩"],

  message: ["ai", "채팅 메시지", "메세지"],
  bubble: ["ai", "채팅 말풍선", "버블"],
  "message-scroller": ["ai", "메시지 스크롤"],
  "code-block": ["ai", "코드 블록"],
  attachment: ["ai", "첨부 파일"],
  marker: ["ai", "대화 마커"],
  questionnaire: ["ai", "질문지", "설문"],
  trace: ["ai", "실행 추적", "트레이스"],
}

const componentNames = Object.keys(catalog) as ComponentName[]

function normalizeName(value: string) {
  return value.normalize("NFKC").toLowerCase().replace(/[\s·_\p{Dash_Punctuation}]/gu, "")
}

function findComponents(query: string) {
  if (!query) return componentNames
  if (query === "ai" || query === "채팅") return componentNames.filter((name) => catalog[name][0] === "ai")
  const matches = componentNames.filter((name) => {
    const [, label, ...aliases] = catalog[name]
    return [name, label, ...aliases].some((term) => normalizeName(term).includes(query))
  })
  if (!matches.length) {
    return componentNames.filter((name) => normalizeName(categories[catalog[name][0]].label).includes(query))
  }
  const exact = matches.find((name) => normalizeName(name) === query || normalizeName(catalog[name][1]) === query)
  return exact ? [exact, ...matches.filter((name) => name !== exact)] : matches
}

function installCommand(names: ComponentName[]) {
  return `npx shadcn@latest add ${names.map((name) => `${REGISTRY_BASE}/${name}.json`).join(" ")}`
}

export function CatalogTab({ densityClass, initialQuery }: { densityClass: string; initialQuery?: string }) {
  const [cat, setCat] = useState<CategoryId | "all">("all")
  const [query, setQuery] = useState(initialQuery ?? "")
  const searchRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (initialQuery !== undefined) {
      searchRef.current?.focus({ preventScroll: true })
      searchRef.current?.select()
    }
  }, [initialQuery])
  const [selectedTags, setSelectedTags] = useState<string[]>(["Base UI", "OKLCH"])
  const [removableTags, setRemovableTags] = useState<string[]>(["TanStack Start", "Tailwind v4", "Pretendard"])

  const normalized = normalizeName(query)
  const matches = findComponents(normalized)
  const visible = matches.filter((name) => cat === "all" || catalog[name][0] === cat)
  const show = (id: CategoryId) => visible.some((name) => catalog[name][0] === id)
  const results = normalized ? visible : null

  function updateQuery(value: string) {
    setQuery(value)
    if (!value) searchRef.current?.focus()
  }

  return (
    <div className={`@container/catalog flex min-w-0 flex-col ${densityClass}`}>
      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-col gap-4 @2xl/catalog:flex-row @2xl/catalog:items-center @2xl/catalog:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">부품 찾기</h1>
              <span id="catalog-count" role="status" className="text-sm font-semibold text-primary tabular-nums">
                {results ? "검색 결과 " : ""}
                {visible.length}개
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {results ? "필요한 부품의 설치 명령을 복사하세요." : "부품 이름을 누르면 설치 명령이 복사돼요."}
            </p>
          </div>
          <SearchField
            ref={searchRef}
            id="catalog-search"
            aria-label="부품 이름 검색"
            aria-keyshortcuts="Meta+K Control+K"
            aria-describedby="catalog-count"
            shortcut="Ctrl / ⌘ K"
            placeholder="버튼, 날짜, date-picker 검색"
            autoComplete="off"
            spellCheck={false}
            className="h-12 scroll-mt-40 rounded-xl shadow-none @2xl/catalog:max-w-xs [&>button]:size-9 [&>svg]:size-5 @max-sm/catalog:[&>span]:hidden"
            inputClassName="md:text-[15px]"
            value={query}
            onValueChange={updateQuery}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing || !query) return
              if (event.key === "Escape") {
                event.preventDefault()
                updateQuery("")
              }
              if (event.key === "Enter" && results?.length) {
                event.preventDefault()
                document.getElementById(`install-${results[0]}`)?.querySelector("button")?.focus()
              }
            }}
          />
        </div>

        <div
          role="group"
          aria-label="부품 분류"
          className="grid grid-cols-4 gap-1 border-b border-border pb-3 @xl/catalog:flex @xl/catalog:flex-wrap"
        >
          {filters.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={cat === id}
              title={id === "all" ? "전체" : categories[id].label}
              onClick={() => setCat(id)}
              className="min-h-10 rounded-lg px-1 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-accent aria-pressed:font-semibold aria-pressed:text-accent-foreground @xl/catalog:px-3"
            >
              {id === "all" ? "전체" : categories[id].short}
            </button>
          ))}
        </div>
      </div>

      {!visible.length && (
        <Empty className="py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Search aria-hidden />
            </EmptyMedia>
            <EmptyTitle>{matches.length ? "이 분류에는 일치하는 부품이 없어요" : "찾는 부품이 없어요"}</EmptyTitle>
            <EmptyDescription>
              {matches.length
                ? `다른 분류에서 부품 ${matches.length}개를 찾았어요.`
                : "버튼, 달력, dialog처럼 한글이나 영문 이름으로 검색해 보세요."}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="soft"
              onClick={() => {
                setCat("all")
                if (!matches.length) setQuery("")
                searchRef.current?.focus()
              }}
            >
              {matches.length ? "전체 분류에서 보기" : "전체 보기"}
            </Button>
          </EmptyContent>
        </Empty>
      )}

      {show("buttons") && (
        <CatalogSection id="buttons" results={results}>
          <Stage className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button>기본</Button>
              <Button variant="secondary">보조</Button>
              <Button variant="outline">테두리</Button>
              <Button variant="ghost">고스트</Button>
              <Button variant="destructive">
                <Trash2 /> 삭제
              </Button>
              <Button variant="link">링크</Button>
            </div>
            <Separator />
            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="sm">작게</Button>
              <Button>보통</Button>
              <Button size="lg">
                크게 <ArrowRight data-icon="inline-end" />
              </Button>
              <Tooltip>
                <TooltipTrigger render={<Button size="icon" variant="outline" aria-label="추가" />}>
                  <Plus />
                </TooltipTrigger>
                <TooltipContent>추가하기</TooltipContent>
              </Tooltip>
              <Toggle variant="outline" aria-label="고정하기">
                <Pin /> 고정
              </Toggle>
              <Button disabled>비활성</Button>
              <ButtonGroup aria-label="글자 꾸밈" className="sm:ml-auto">
                <Button variant="outline" size="icon" aria-label="굵게">
                  <Bold />
                </Button>
                <Button variant="outline" size="icon" aria-label="기울임">
                  <Italic />
                </Button>
                <Button variant="outline" size="icon" aria-label="밑줄">
                  <Underline />
                </Button>
              </ButtonGroup>
            </div>
            <Separator />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Toolbar aria-label="편집 툴바" className="min-w-0">
                <ToolbarGroup>
                  <ToolbarButton>
                    <Bold /> 굵게
                  </ToolbarButton>
                  <ToolbarButton>
                    <Italic /> 기울임
                  </ToolbarButton>
                </ToolbarGroup>
                <ToolbarSeparator />
                <ToolbarInput className="min-w-0 max-w-full" placeholder="찾기…" aria-label="툴바 검색" />
                <ToolbarSeparator />
                <ToolbarLink href="#cat-buttons">안내</ToolbarLink>
              </Toolbar>

              <ToggleGroup variant="outline" defaultValue={["work"]}>
                <ToggleGroupItem value="work">업무</ToggleGroupItem>
                <ToggleGroupItem value="ai">AI</ToggleGroupItem>
                <ToggleGroupItem value="tools">도구</ToggleGroupItem>
              </ToggleGroup>
            </div>
          </Stage>
        </CatalogSection>
      )}

      {show("forms") && (
        <CatalogSection id="forms" results={results}>
          <Stage className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>기본 설정 폼</CardTitle>
                  <CardDescription>input · select · textarea · checkbox · switch</CardDescription>
                </CardHeader>
                <CardContent>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="cat-site">사이트 주소</FieldLabel>
                      <Input id="cat-site" placeholder="example.com" inputMode="url" />
                      <FieldDescription>https:// 는 빼도 됩니다.</FieldDescription>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="cat-plan">요금제</FieldLabel>
                      <Select items={plans} defaultValue="pro">
                        <SelectTrigger id="cat-plan" className="w-full sm:w-48">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {plans.map((plan) => (
                            <SelectItem key={plan.value} value={plan.value}>
                              {plan.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="cat-memo">메모</FieldLabel>
                      <Textarea id="cat-memo" placeholder="남길 말을 적어 주세요" />
                    </Field>
                    <div className="flex flex-wrap gap-6 pt-1">
                      <Field orientation="horizontal">
                        <Checkbox id="cat-agree" defaultChecked />
                        <FieldLabel htmlFor="cat-agree">소식 받기</FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <Switch id="cat-notify" defaultChecked />
                        <FieldLabel htmlFor="cat-notify">알림 켜기</FieldLabel>
                      </Field>
                    </div>
                  </FieldGroup>
                </CardContent>
              </Card>

              <div className="flex min-w-0 flex-col gap-5">
                <Card>
                  <CardHeader>
                    <CardTitle>보고서 주기와 소리</CardTitle>
                    <CardDescription>radio-group · slider</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-5">
                    <RadioGroup defaultValue="weekly" aria-label="보고서 주기" className="flex flex-col gap-2.5">
                      {[
                        ["daily", "매일 아침"],
                        ["weekly", "매주 월요일"],
                        ["monthly", "매달 1일"],
                      ].map(([value, label]) => (
                        <Field key={value} orientation="horizontal">
                          <RadioGroupItem value={value} id={`cat-cycle-${value}`} />
                          <FieldLabel htmlFor={`cat-cycle-${value}`}>{label}</FieldLabel>
                        </Field>
                      ))}
                    </RadioGroup>
                    <Separator />
                    <VolumeSlider />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>입력 묶음과 단축키</CardTitle>
                    <CardDescription>input-group · kbd</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-3.5">
                    <InputGroup>
                      <InputGroupAddon>
                        <Search />
                      </InputGroupAddon>
                      <InputGroupInput placeholder="사이트 찾기" aria-label="사이트 찾기 예시" />
                      <InputGroupAddon align="inline-end">
                        <KbdGroup>
                          <Kbd>⌘</Kbd>
                          <Kbd>K</Kbd>
                        </KbdGroup>
                      </InputGroupAddon>
                    </InputGroup>
                    <InputGroup>
                      <InputGroupAddon>
                        <span className="text-muted-foreground">https://</span>
                      </InputGroupAddon>
                      <InputGroupInput placeholder="example.com" aria-label="도메인 주소" />
                      <InputGroupAddon align="inline-end">
                        <InputGroupButton variant="secondary" onClick={() => toast.success("분석을 시작했어요")}>
                          분석
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                  </CardContent>
                </Card>
              </div>
            </div>

            <FormsExtraCards />
          </Stage>
        </CatalogSection>
      )}

      {show("data") && (
        <CatalogSection id="data" results={results}>
          <div className="flex flex-col gap-5">
            <Stage>
              <DataExtraGrid />
            </Stage>

            <Card>
              <CardHeader>
                <CardTitle>진행률 · 표 · 쪽 이동</CardTitle>
                <CardDescription>progress · table · pagination</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <div className="flex flex-col gap-3">
                  <ScoreRow label="SEO" value={86} />
                  <ScoreRow label="AEO" value={62} />
                  <ScoreRow label="GEO" value={41} />
                </div>

                <div className="overflow-hidden rounded-xl border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>사이트</TableHead>
                        <TableHead className="text-right">점수</TableHead>
                        <TableHead>상태</TableHead>
                        <TableHead className="text-right">검사</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sites.map((site) => (
                        <TableRow key={site.name}>
                          <TableCell className="font-medium">{site.name}</TableCell>
                          <TableCell className="text-right font-semibold tabular-nums">{site.score}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                site.state === "양호"
                                  ? "success"
                                  : site.state === "주의"
                                    ? "warning"
                                    : "destructive"
                              }
                            >
                              {site.state}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right text-muted-foreground">{site.checked}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="overflow-x-auto">
                  <Pagination className="min-w-fit">
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#cat-data" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#cat-data">1</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#cat-data" isActive>
                          2
                        </PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#cat-data">3</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationEllipsis />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationNext href="#cat-data" />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              </CardContent>
            </Card>
          </div>
        </CatalogSection>
      )}

      {show("layout") && (
        <CatalogSection id="layout" results={results}>
          <div className="flex flex-col gap-5">
            <Stage className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#cat-layout">홈</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink href="#cat-layout">사이트</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>점수 목록</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>

                <Tabs defaultValue="all">
                  <TabsList>
                    <TabsTrigger value="all">전체</TabsTrigger>
                    <TabsTrigger value="seo">SEO</TabsTrigger>
                    <TabsTrigger value="geo">GEO</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all" className="pt-2 text-xs text-muted-foreground">
                    모든 검사 항목 보기
                  </TabsContent>
                  <TabsContent value="seo" className="pt-2 text-xs text-muted-foreground">
                    검색 기본 항목 보기
                  </TabsContent>
                  <TabsContent value="geo" className="pt-2 text-xs text-muted-foreground">
                    AI 인용 항목 보기
                  </TabsContent>
                </Tabs>
              </div>

              <Separator />

              <Card size="sm" className="py-0">
                <ScrollArea className="h-36">
                  <div className="flex flex-col px-4 py-3">
                    <p className="pb-2 text-xs font-semibold text-muted-foreground">스크롤 영역 (ScrollArea)</p>
                    {changes.map((line) => (
                      <p key={line} className="border-t border-border py-2 text-sm text-muted-foreground">
                        {line}
                      </p>
                    ))}
                  </div>
                </ScrollArea>
              </Card>
            </Stage>

            <LayoutExtraGrid />
          </div>
        </CatalogSection>
      )}

      {show("overlays") && (
        <CatalogSection id="overlays" results={results}>
          <div className="flex flex-col gap-5">
            <Stage className="flex flex-wrap items-center gap-2.5">
              <Dialog>
                <DialogTrigger render={<Button variant="outline" />}>창 열기</DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>프로젝트를 지울까요?</DialogTitle>
                    <DialogDescription>지운 프로젝트는 되돌릴 수 없어요.</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>취소</DialogClose>
                    <DialogClose render={<Button variant="destructive" />} onClick={() => toast.success("지웠어요")}>
                      지우기
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <AlertDialog>
                <AlertDialogTrigger render={<Button variant="outline" />}>확인 창</AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogMedia className="bg-destructive/10 text-destructive">
                      <Trash2 />
                    </AlertDialogMedia>
                    <AlertDialogTitle>사이트 4개를 지울까요?</AlertDialogTitle>
                    <AlertDialogDescription>점수 기록도 함께 지워지고 되돌릴 수 없어요.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>취소</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" onClick={() => toast.success("지웠어요")}>
                      지우기
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <Sheet>
                <SheetTrigger render={<Button variant="outline" />}>옆 창 (Sheet)</SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>필터</SheetTitle>
                    <SheetDescription>보고 싶은 사이트만 골라 보세요.</SheetDescription>
                  </SheetHeader>
                  <FieldGroup className="px-4">
                    {["점수 60 미만만", "이번 주 검사한 것만", "알림 켠 사이트만"].map((label, i) => (
                      <Field key={label} orientation="horizontal">
                        <Checkbox id={`cat-filter-${i}`} defaultChecked={i === 0} />
                        <FieldLabel htmlFor={`cat-filter-${i}`}>{label}</FieldLabel>
                      </Field>
                    ))}
                  </FieldGroup>
                  <SheetFooter>
                    <SheetClose render={<Button />}>적용</SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              <Popover>
                <PopoverTrigger render={<Button variant="outline" />}>
                  <Info /> 말풍선
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverHeader>
                    <PopoverTitle>GEO 점수란?</PopoverTitle>
                    <PopoverDescription>
                      ChatGPT·Perplexity 같은 AI 답변에 내 사이트가 인용될 가능성이에요.
                    </PopoverDescription>
                  </PopoverHeader>
                  <Button size="sm" variant="secondary" className="w-fit">
                    더 알아보기
                  </Button>
                </PopoverContent>
              </Popover>

              <DropdownMenu>
                <DropdownMenuTrigger render={<Button variant="outline" />}>
                  <Settings /> 메뉴
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>이름 바꾸기</DropdownMenuItem>
                  <DropdownMenuItem>복제</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">지우기</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="secondary"
                onClick={() => toast("저장했어요", { description: "Sonner 로 띄운 알림입니다." })}
              >
                Sonner 알림
              </Button>

              <OverlaysExtraItems />
            </Stage>

            <div className="grid grid-cols-1 gap-3 @3xl/catalog:grid-cols-2">
              <Alert variant="info">
                <Info />
                <AlertTitle>부품 {ALL_COMPONENT_NAMES.length}개가 등록되어 있어요</AlertTitle>
                <AlertDescription>원하는 부품만 골라 프로젝트로 복사할 수 있어요.</AlertDescription>
              </Alert>
              <Alert variant="success">
                <CheckCircle2 />
                <AlertTitle>저장했어요</AlertTitle>
                <AlertDescription>바뀐 설정은 다음 빌드부터 반영돼요.</AlertDescription>
              </Alert>
              <Alert variant="warning">
                <AlertTriangle />
                <AlertTitle>대비 확인이 필요해요</AlertTitle>
                <AlertDescription>배경과 글자 명도 차이를 4.5:1 이상으로 맞추세요.</AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <XCircle />
                <AlertTitle>연결하지 못했어요</AlertTitle>
                <AlertDescription>주소를 확인하고 다시 시도해 주세요.</AlertDescription>
              </Alert>
            </div>
          </div>
        </CatalogSection>
      )}

      {show("cards") && (
        <CatalogSection id="cards" results={results}>
          <div className="flex flex-col gap-5">
            <Stage>
              <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>배지 · 아바타 · 스켈레톤</CardTitle>
                    <CardDescription>상태 구분과 불러오는 자리 표시</CardDescription>
                    <CardAction>
                      <Badge variant="success">
                        <Check /> 양호
                      </Badge>
                    </CardAction>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      <Badge>기본</Badge>
                      <Badge variant="soft">옅게</Badge>
                      <Badge variant="secondary">보조</Badge>
                      <Badge variant="outline">테두리</Badge>
                      <Badge variant="success">성공</Badge>
                      <Badge variant="warning">주의</Badge>
                      <Badge variant="destructive">위험</Badge>
                    </div>
                    <div className="flex flex-col gap-2">
                      <TagGroup aria-label="태그 선택 예시">
                        {["Base UI", "OKLCH", "Glass"].map((tag) => (
                          <Tag
                            key={tag}
                            selected={selectedTags.includes(tag)}
                            onSelect={() =>
                              setSelectedTags((prev) =>
                                prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
                              )
                            }
                          >
                            {tag}
                          </Tag>
                        ))}
                        {removableTags.map((tag) => (
                          <Tag
                            key={tag}
                            variant="outline"
                            removeLabel={`${tag} 제거`}
                            onRemove={() => setRemovableTags((prev) => prev.filter((t) => t !== tag))}
                          >
                            {tag}
                          </Tag>
                        ))}
                      </TagGroup>
                    </div>
                    <AvatarGroup>
                      {["하", "조", "웹", "+3"].map((name) => (
                        <Avatar key={name}>
                          <AvatarFallback>{name}</AvatarFallback>
                        </Avatar>
                      ))}
                    </AvatarGroup>
                    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-subtle p-3">
                      <Skeleton className="size-10 shrink-0 rounded-full" />
                      <div className="flex flex-1 flex-col gap-2">
                        <Skeleton className="h-3 w-2/3" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="justify-between border-t">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Spinner /> 확인 중…
                    </span>
                    <Button size="sm" variant="outline" disabled>
                      <Spinner /> 저장 중
                    </Button>
                  </CardFooter>
                </Card>

                <Empty className="rounded-2xl bg-card">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <FolderOpen />
                    </EmptyMedia>
                    <EmptyTitle>아직 등록한 사이트가 없어요</EmptyTitle>
                    <EmptyDescription>주소 하나만 넣으면 SEO·AEO·GEO 점수를 바로 볼 수 있어요.</EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button>
                      <Plus /> 사이트 추가
                    </Button>
                  </EmptyContent>
                </Empty>
              </div>
            </Stage>

            <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
              <Card>
                <CardContent>
                  <Accordion defaultValue={["0"]}>
                    {faqs.map(([q, a], i) => (
                      <AccordionItem key={q} value={String(i)}>
                        <AccordionTrigger>{q}</AccordionTrigger>
                        <AccordionContent>{a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  <Collapsible className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold">고칠 곳 3개 더 있어요</p>
                      <CollapsibleTrigger
                        render={<Button variant="ghost" size="icon-sm" aria-label="고칠 곳 펼치기" />}
                      >
                        <ChevronsUpDown />
                      </CollapsibleTrigger>
                    </div>
                    <div className="rounded-lg border border-border bg-surface-subtle px-3.5 py-2.5 text-sm">
                      메타 설명이 너무 길어요
                    </div>
                    <CollapsibleContent className="flex flex-col gap-2">
                      <div className="rounded-lg border border-border bg-surface-subtle px-3.5 py-2.5 text-sm">
                        이미지 3개에 대체 글이 없어요
                      </div>
                      <div className="rounded-lg border border-border bg-surface-subtle px-3.5 py-2.5 text-sm">
                        제목(h1)이 두 개예요
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </CardContent>
              </Card>
            </div>
          </div>
        </CatalogSection>
      )}

      {show("ai") && (
        <CatalogSection id="ai" results={results}>
          <Stage>
            <AiChatSectionGrid />
          </Stage>
        </CatalogSection>
      )}
    </div>
  )
}

function CatalogSection({
  id,
  results,
  children,
}: {
  id: CategoryId
  results: ComponentName[] | null
  children: React.ReactNode
}) {
  const { label, icon: Icon } = categories[id]
  const names = componentNames.filter((name) => catalog[name][0] === id)
  const displayed = results ? results.filter((name) => catalog[name][0] === id) : names
  const groupCopy = (
    <CopyButton
      text={installCommand(names)}
      label={`${names.length}개 설치 명령`}
      ariaLabel={`${label} ${names.length}개 설치 명령 복사`}
      toastMessage={`${label} ${names.length}개 설치 명령을 복사했어요`}
      variant="ghost"
      className="h-9 px-2 text-primary"
    />
  )

  return (
    <section id={`cat-${id}`} className="flex min-w-0 scroll-mt-36 flex-col gap-3 md:scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight sm:text-xl">
          <Icon aria-hidden className="size-5 shrink-0 text-primary" />
          {label}
        </h2>
        {!results && groupCopy}
      </div>
      <ul
        aria-label={`${label} 개별 설치`}
        className={results ? "divide-y divide-border rounded-2xl bg-card px-4 sm:px-5" : "-mx-1 flex flex-wrap gap-1"}
      >
        {displayed.map((name) => (
          <li
            key={name}
            id={`install-${name}`}
            className={results ? "flex min-w-0 scroll-mt-36 items-center justify-between gap-3 py-4" : ""}
          >
            {results && (
              <div className="flex min-w-0 flex-col gap-1 [overflow-wrap:anywhere] @md/catalog:flex-row @md/catalog:items-baseline @md/catalog:gap-3">
                <span className="font-semibold">{catalog[name][1]}</span>
                <code className="text-sm text-muted-foreground">{name}</code>
              </div>
            )}
            <CopyButton
              text={installCommand([name])}
              label={results ? "설치 명령 복사" : name}
              ariaLabel={`${catalog[name][1]} ${name} 설치 명령 복사`}
              toastMessage={`${catalog[name][1]}(${name}) 설치 명령을 복사했어요`}
              variant={results ? "soft" : "ghost"}
              className={
                results ? "h-10 px-2.5" : "h-9 gap-1.5 px-2 font-mono text-xs text-muted-foreground hover:text-primary"
              }
            />
          </li>
        ))}
      </ul>
      {results ? (
        <Collapsible>
          <div className="flex flex-wrap items-center justify-between gap-1">
            <CollapsibleTrigger
              aria-label={`${label} 분류 예시 보기`}
              render={<Button variant="ghost" size="sm" className="h-9 px-2" />}
            >
              <ChevronsUpDown aria-hidden /> 분류 예시 보기
            </CollapsibleTrigger>
            {groupCopy}
          </div>
          <CollapsibleContent className="pt-3">{children}</CollapsibleContent>
        </Collapsible>
      ) : children}
    </section>
  )
}

function Stage({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`specimen-canvas min-w-0 rounded-2xl p-3 @xl/catalog:p-5 ${className}`}>{children}</div>
}

function VolumeSlider() {
  const [value, setValue] = useState(60)
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-sm">
        <span id="cat-alert-volume" className="font-medium">
          알림 소리
        </span>
        <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">{value}%</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(next) => setValue(Array.isArray(next) ? next[0] : next)}
        aria-labelledby="cat-alert-volume"
      />
    </div>
  )
}

function ScoreRow({ label, value }: { label: string; value: number }) {
  const indicatorClass = value >= 80 ? "bg-success" : value >= 50 ? "bg-warning" : "bg-destructive"
  return (
    <div className="flex items-center gap-3">
      <span className="w-10 text-sm font-medium">{label}</span>
      <Progress value={value} className="flex-1" indicatorClassName={indicatorClass} aria-label={`${label} 점수`} />
      <span className="w-8 text-right font-mono text-sm font-semibold tabular-nums">{value}</span>
    </div>
  )
}
