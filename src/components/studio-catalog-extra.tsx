import { ko } from "date-fns/locale"
import {
  CheckCircle2,
  FileCode2,
  FileText,
  Home,
  LayoutDashboard,
  Paperclip,
  Search,
  Settings,
  Sparkles,
  Terminal,
} from "lucide-react"
import { useRef, useState } from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { toast } from "sonner"

import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import { CheckboxGroup } from "@/components/ui/checkbox-group"
import { ColorPicker } from "@/components/ui/color-picker"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker"
import { DirectionProvider, useDirection } from "@/components/ui/direction"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Field, FieldLabel } from "@/components/ui/field"
import { Fieldset, FieldsetLegend } from "@/components/ui/fieldset"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadList,
  type UploadedFileItem,
} from "@/components/ui/file-upload"
import { Form } from "@/components/ui/form"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { Meter, MeterLabel, MeterValue } from "@/components/ui/meter"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/components/ui/number-field"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire"
import { ProgressCircle } from "@/components/ui/progress-circle"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { SearchField } from "@/components/ui/search-field"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/stepper"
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
import { createToastManager, Toaster as BaseToaster } from "@/components/ui/toast"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

const frameworks = ["TanStack Start", "Next.js 16", "React Router", "Vite + React"]
const sitePresets = ["jhu.kr", "ui.jhu.kr", "seo.jhu.kr", "utilpick.com", "joyban.com"]

const chartData = [
  { name: "SEO", sample: 92, target: 85 },
  { name: "AEO", sample: 68, target: 80 },
  { name: "GEO", sample: 85, target: 80 },
  { name: "키워드", sample: 78, target: 75 },
]

const chartConfig = {
  sample: { label: "예시 점수", color: "var(--chart-1)" },
  target: { label: "권장 기준", color: "var(--chart-2)" },
} satisfies ChartConfig

const codeSample = `import { Button } from "@/components/ui/button"\n\nexport function SaveAction() {\n  return <Button size="sm">저장하기</Button>\n}`

const localToastManager = createToastManager()

export function FormsExtraCards() {
  const nextFileId = useRef(0)
  const [selectedGroups, setSelectedGroups] = useState<string[]>(["seo", "geo"])
  const [otp, setOtp] = useState("123456")
  const [pickedColor, setPickedColor] = useState("#109878")
  const [pickedTime, setPickedTime] = useState("09:30")
  const [files, setFiles] = useState<UploadedFileItem[]>([
    { id: "sample-1", name: "tokens-guide.pdf", size: 840000 },
  ])

  return (
    <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
      <Card className="@container/form">
        <CardHeader>
          <CardTitle>검색 선택 · 자동완성 · 숫자 · 인증번호</CardTitle>
          <CardDescription>combobox · autocomplete · search-field · number-field · input-otp · native-select</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Field>
            <FieldLabel>프레임워크 검색 (Combobox)</FieldLabel>
            <Combobox items={frameworks} defaultValue="TanStack Start">
              <ComboboxInput placeholder="프레임워크 선택" showClear />
              <ComboboxContent>
                <ComboboxEmpty>결과 없음</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>

          <Field>
            <FieldLabel>도메인 자동완성 (Autocomplete)</FieldLabel>
            <Autocomplete items={sitePresets}>
              <AutocompleteInput placeholder="도메인 입력…" />
              <AutocompleteContent>
                <AutocompleteEmpty>일치하는 항목 없음</AutocompleteEmpty>
                <AutocompleteList>
                  {(item) => (
                    <AutocompleteItem key={item} value={item}>
                      {item}
                    </AutocompleteItem>
                  )}
                </AutocompleteList>
              </AutocompleteContent>
            </Autocomplete>
          </Field>

          <Field>
            <FieldLabel htmlFor="cat-search-demo">검색 필드 (SearchField)</FieldLabel>
            <SearchField
              id="cat-search-demo"
              placeholder="프로젝트 이름 검색…"
              clearLabel="예시 검색어 지우기"
              onSubmit={(v) => v && toast.success(`'${v}' 검색했어요`)}
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 @md/form:grid-cols-2">
            <NumberField defaultValue={12} min={1} max={100}>
              <NumberFieldScrubArea>
                <FieldLabel>항목 개수 (NumberField)</FieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup>
                <NumberFieldDecrement />
                <NumberFieldInput />
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>

            <Field>
              <FieldLabel htmlFor="cat-native-select">기본 선택 (NativeSelect)</FieldLabel>
              <NativeSelect id="cat-native-select" defaultValue="kr" className="w-full">
                <NativeSelectOption value="kr">한국어 (ko-KR)</NativeSelectOption>
                <NativeSelectOption value="en">영어 (en-US)</NativeSelectOption>
              </NativeSelect>
            </Field>
          </div>

          <Field>
            <FieldLabel htmlFor="cat-otp">인증번호 6자리 (InputOTP)</FieldLabel>
            <div className="max-w-full overflow-x-auto pb-0.5">
              <InputOTP id="cat-otp" maxLength={6} value={otp} onChange={setOtp}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </Field>
        </CardContent>
      </Card>

      <Card className="@container/form">
        <CardHeader>
          <CardTitle>폼 · 필드셋 · 체크 묶음</CardTitle>
          <CardDescription>form · fieldset · checkbox-group · time-field · color-picker · file-upload</CardDescription>
        </CardHeader>
        <CardContent>
          <Form
            onSubmit={(e) => {
              e.preventDefault()
              toast.success("폼 제출을 확인했어요")
            }}
          >
            <Fieldset>
              <FieldsetLegend>검사 영역 설정</FieldsetLegend>
              <CheckboxGroup value={selectedGroups} onValueChange={setSelectedGroups}>
                {[
                  ["seo", "검색 기본 (SEO)"],
                  ["aeo", "답변 노출 (AEO)"],
                  ["geo", "AI 인용 (GEO)"],
                ].map(([val, label]) => (
                  <Field key={val} orientation="horizontal">
                    <Checkbox value={val} id={`cg-${val}`} />
                    <FieldLabel htmlFor={`cg-${val}`}>{label}</FieldLabel>
                  </Field>
                ))}
              </CheckboxGroup>
            </Fieldset>

            <Field>
              <FieldLabel htmlFor="form-project-name">프로젝트 이름</FieldLabel>
              <Input id="form-project-name" defaultValue="johau-web" required />
            </Field>

            <div className="grid grid-cols-1 gap-4 @md/form:grid-cols-2">
              <Field>
                <FieldLabel>시간 입력 (TimeField)</FieldLabel>
                <TimeField value={pickedTime} onValueChange={setPickedTime} />
              </Field>
              <Field>
                <FieldLabel>색상 선택 (ColorPicker)</FieldLabel>
                <ColorPicker value={pickedColor} onValueChange={setPickedColor} className="w-full" />
              </Field>
            </div>

            <Field>
              <FieldLabel>파일 업로드 (FileUpload)</FieldLabel>
              <FileUpload>
                <FileUploadDropzone
                  onFilesAdded={(added) => {
                    const items = added.map(({ name, size }) => ({ id: `f-${nextFileId.current++}`, name, size }))
                    setFiles((prev) => [...prev, ...items])
                  }}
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
            </Field>

            <Button type="submit" className="self-start">
              설정 저장
            </Button>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}

export function DataExtraGrid() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 3))

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>달력 · 날짜 선택기 (Calendar · DatePicker)</CardTitle>
            <CardDescription>react-day-picker + date-fns 한국어 달력</CardDescription>
          </CardHeader>
          <CardContent className="@container/dates flex flex-col items-center gap-3 overflow-x-auto">
            <div className="flex w-full flex-col gap-2 @md/dates:flex-row">
              <DatePicker value={date} onValueChange={setDate} className="w-full @md/dates:w-auto" />
              <DateRangePicker
                defaultValue={{ from: new Date(2026, 10, 4), to: new Date(2026, 11, 3) }}
                className="w-full min-w-0 @md/dates:flex-1"
              />
            </div>
            <Calendar
              mode="single"
              locale={ko}
              defaultMonth={date}
              selected={date}
              onSelect={setDate}
              className="rounded-xl border border-border"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>막대 차트 · 원형 진행률 (Chart · ProgressCircle)</CardTitle>
            <CardDescription>Recharts + johau 시맨틱 차트 색 토큰 (예시 데이터)</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <ChartContainer config={chartConfig} className="h-44 w-full">
              <BarChart data={chartData}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="sample" fill="var(--color-sample)" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                <Bar dataKey="target" fill="var(--color-target)" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ChartContainer>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface-subtle p-3">
              <div className="flex items-center gap-3">
                <ProgressCircle value={86} size="default" variant="success" />
                <div>
                  <p className="text-xs font-semibold">SEO 점수</p>
                  <p className="text-[11px] text-muted-foreground">예시 데이터</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ProgressCircle value={68} size="default" variant="warning" />
                <div>
                  <p className="text-xs font-semibold">AEO 점수</p>
                  <p className="text-[11px] text-muted-foreground">예시 데이터</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <ProgressCircle value={92} size="default" variant="default" />
                <div>
                  <p className="text-xs font-semibold">GEO 점수</p>
                  <p className="text-[11px] text-muted-foreground">예시 데이터</p>
                </div>
              </div>
            </div>

            <Meter value={72} max={100}>
              <MeterLabel>계측 막대 (Meter · 저장 공간 예시)</MeterLabel>
              <MeterValue />
            </Meter>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>슬라이드 · 비율 틀</CardTitle>
            <CardDescription>carousel · aspect-ratio</CardDescription>
          </CardHeader>
          <CardContent>
            <Carousel className="w-full">
              <CarouselContent>
                {[
                  ["01 · 토큰", "OKLCH 변수로 다크·라이트 자동 대응"],
                  ["02 · Base UI", "접근성과 키보드 탐색 기본 제공"],
                  ["03 · 레지스트리", "shadcn add 한 줄로 프로젝트에 복사"],
                ].map(([title, desc]) => (
                  <CarouselItem key={title}>
                    <AspectRatio ratio={16 / 9} className="flex flex-col justify-between rounded-xl border border-border bg-surface-subtle p-5">
                      <Badge variant="soft" className="w-fit font-mono">
                        {title}
                      </Badge>
                      <p className="text-sm font-medium text-foreground">{desc}</p>
                    </AspectRatio>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>목록 행 (Item)</CardTitle>
            <CardDescription>item · item-group · item-separator</CardDescription>
          </CardHeader>
          <CardContent>
            <ItemGroup>
              <Item variant="outline">
                <ItemMedia>
                  <FileText className="size-4 text-primary" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>johau-theme.json</ItemTitle>
                  <ItemDescription>OKLCH 색·글꼴·다크 모드 테마</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge variant="outline">테마</Badge>
                </ItemActions>
              </Item>
              <ItemSeparator />
              <Item variant="muted">
                <ItemMedia>
                  <FileCode2 className="size-4 text-primary" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>number-field.tsx</ItemTitle>
                  <ItemDescription>Base UI 숫자 증감 입력 부품</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge variant="soft">Base UI</Badge>
                </ItemActions>
              </Item>
            </ItemGroup>

            <div className="mt-4 border-t border-border pt-4">
              <p className="mb-3 text-xs font-semibold text-muted-foreground">타임라인 (Timeline)</p>
              <Timeline>
                <TimelineItem>
                  <TimelineDot variant="success" />
                  <TimelineConnector />
                  <TimelineContent>
                    <TimelineHeader>
                      <TimelineTitle>토큰 생성 완료</TimelineTitle>
                      <TimelineTime>09:42</TimelineTime>
                    </TimelineHeader>
                    <TimelineDescription>johau-theme.json 빌드 확인</TimelineDescription>
                  </TimelineContent>
                </TimelineItem>
                <TimelineItem>
                  <TimelineDot variant="primary" />
                  <TimelineContent>
                    <TimelineHeader>
                      <TimelineTitle>레지스트리 업데이트</TimelineTitle>
                      <TimelineTime>방금</TimelineTime>
                    </TimelineHeader>
                    <TimelineDescription>80개 부품 JSON 반영</TimelineDescription>
                  </TimelineContent>
                </TimelineItem>
              </Timeline>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function DirectionStatus() {
  const dir = useDirection()
  return (
    <Badge variant="outline" className="font-mono">
      dir=&quot;{dir}&quot;
    </Badge>
  )
}

export function LayoutExtraGrid() {
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr")
  const [step, setStep] = useState(1)

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>메뉴 바 · 내비게이션 · 읽기 방향</CardTitle>
            <CardDescription>menubar · navigation-menu · direction</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="max-w-full overflow-x-auto pb-0.5">
              <Menubar>
                <MenubarMenu>
                  <MenubarTrigger>파일</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>
                      새 프로젝트 <MenubarShortcut>⌘N</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>열기</MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>내보내기</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                  <MenubarTrigger>보기</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>시스템 시트</MenubarItem>
                    <MenubarItem>전체 부품</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
              </Menubar>
            </div>

            <div className="max-w-full overflow-x-auto pb-0.5">
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>문서</NavigationMenuTrigger>
                    <NavigationMenuContent className="min-w-52 p-2">
                      <NavigationMenuLink href="#cat-sidebar" className="block rounded-md p-2 text-xs hover:bg-muted">
                        사이드바 미리보기
                      </NavigationMenuLink>
                      <NavigationMenuLink href="#cat-stepper" className="block rounded-md p-2 text-xs hover:bg-muted">
                        단계 표시 미리보기
                      </NavigationMenuLink>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink href="#cat-layout" className={navigationMenuTriggerStyle()}>
                      탐색
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            <DirectionProvider direction={dir}>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle px-3.5 py-2.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-medium">DirectionProvider</span>
                  <DirectionStatus />
                </div>
                <Button size="xs" variant="outline" onClick={() => setDir((d) => (d === "ltr" ? "rtl" : "ltr"))}>
                  {dir === "ltr" ? "RTL 전환" : "LTR 복원"}
                </Button>
              </div>
            </DirectionProvider>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>크기 조절 패널 (Resizable)</CardTitle>
            <CardDescription>가운데 경계선을 좌우로 드래그해 조절합니다</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-44 overflow-hidden rounded-xl border border-border">
              <ResizablePanelGroup orientation="horizontal">
                <ResizablePanel defaultSize={40} minSize={25}>
                  <div className="flex h-full items-center justify-center bg-surface-subtle p-3 text-xs font-medium">
                    왼쪽 패널
                  </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={60} minSize={30}>
                  <div className="flex h-full items-center justify-center bg-card p-3 text-xs text-muted-foreground">
                    본문 영역
                  </div>
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card id="cat-sidebar" className="scroll-mt-36">
        <CardHeader>
          <CardTitle>사이드바 레이아웃 (Sidebar)</CardTitle>
          <CardDescription>대시보드·관리자 화면용 2단 틀 (collapsible=&quot;none&quot; 미리보기)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-60 overflow-hidden rounded-xl border border-border">
            <SidebarProvider
              className="h-full min-h-0"
              style={{ "--sidebar-width": "min(45%, 10.5rem)" } as React.CSSProperties}
            >
              <Sidebar collapsible="none" className="border-r border-border">
                <SidebarContent>
                  <SidebarGroup>
                    <SidebarGroupLabel>메뉴</SidebarGroupLabel>
                    <SidebarGroupContent>
                      <SidebarMenu>
                        <SidebarMenuItem>
                          <SidebarMenuButton isActive>
                            <Home /> 홈
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                          <SidebarMenuButton>
                            <LayoutDashboard /> 분석
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                          <SidebarMenuButton>
                            <Settings /> 설정
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      </SidebarMenu>
                    </SidebarGroupContent>
                  </SidebarGroup>
                </SidebarContent>
              </Sidebar>
              <SidebarInset className="min-h-0 min-w-0 overflow-y-auto bg-background p-3 @xl/catalog:p-4">
                <p className="text-sm font-semibold">본문 작업 공간</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  사이드바 메뉴와 함께 쓰는 대시보드 콘텐츠 영역입니다.
                </p>
              </SidebarInset>
            </SidebarProvider>
          </div>
        </CardContent>
      </Card>

      <Card id="cat-stepper" className="scroll-mt-36">
        <CardHeader>
          <CardTitle>단계 표시 (Stepper)</CardTitle>
          <CardDescription>단계를 눌러 진행 상태를 전환할 수 있어요</CardDescription>
        </CardHeader>
        <CardContent>
          <Stepper value={step} onValueChange={setStep}>
            <StepperItem step={0}>
              <StepperTrigger>
                <StepperIndicator />
                <div>
                  <StepperTitle>기본 정보</StepperTitle>
                  <StepperDescription>이름·주소 입력</StepperDescription>
                </div>
              </StepperTrigger>
            </StepperItem>
            <StepperSeparator />
            <StepperItem step={1}>
              <StepperTrigger>
                <StepperIndicator />
                <div>
                  <StepperTitle>테마 선택</StepperTitle>
                  <StepperDescription>OKLCH 프리셋</StepperDescription>
                </div>
              </StepperTrigger>
            </StepperItem>
            <StepperSeparator />
            <StepperItem step={2}>
              <StepperTrigger>
                <StepperIndicator />
                <div>
                  <StepperTitle>완료</StepperTitle>
                  <StepperDescription>프로젝트 생성</StepperDescription>
                </div>
              </StepperTrigger>
            </StepperItem>
          </Stepper>
        </CardContent>
      </Card>
    </div>
  )
}

export function OverlaysExtraItems() {
  const [cmdOpen, setCmdOpen] = useState(false)

  return (
    <BaseToaster toastManager={localToastManager}>
      <Drawer>
        <DrawerTrigger render={<Button variant="outline" />}>아래 서랍 (Drawer)</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>하단 서랍 (Base UI Drawer)</DrawerTitle>
            <DrawerDescription>모바일에서 아래에서 올라오는 시트입니다.</DrawerDescription>
          </DrawerHeader>
          <div className="px-4 pb-2 text-sm text-muted-foreground">스와이프로 닫거나 아래 버튼을 누를 수 있어요.</div>
          <DrawerFooter>
            <DrawerClose render={<Button />}>닫기</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <Button variant="outline" onClick={() => setCmdOpen(true)}>
        <Terminal /> 명령 팔레트
      </Button>
      <CommandDialog open={cmdOpen} onOpenChange={setCmdOpen}>
        <Command>
          <CommandInput placeholder="이동할 항목 검색…" />
          <CommandList>
            <CommandEmpty>결과가 없어요</CommandEmpty>
            <CommandGroup heading="빠른 이동">
              <CommandItem
                onSelect={() => {
                  setCmdOpen(false)
                  toast.success("시스템 시트로 이동")
                }}
              >
                <Sparkles /> 시스템 토큰
                <CommandShortcut>⌘1</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setCmdOpen(false)
                  toast.success("설치 명령 복사 안내")
                }}
              >
                <Search /> 부품 검색
                <CommandShortcut>⌘2</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>

      <HoverCard>
        <HoverCardTrigger render={<Button variant="outline" />}>호버 카드</HoverCardTrigger>
        <HoverCardContent className="w-72">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold">johau-ui</p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              마우스를 올리거나 포커스하면 요약 카드가 열립니다.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>

      <ContextMenu>
        <ContextMenuTrigger className="inline-flex h-9 items-center rounded-lg border border-dashed border-border bg-card px-3 text-xs text-muted-foreground select-none">
          여기서 우클릭 (ContextMenu)
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={() => toast.success("이름 바꾸기 선택")}>이름 바꾸기</ContextMenuItem>
          <ContextMenuItem onClick={() => toast.success("복제 선택")}>복제</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive">삭제</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <Button
        variant="secondary"
        onClick={() =>
          localToastManager.add({
            title: "Base UI 토스트",
            description: "내장 ToastProvider 로 띄운 알림입니다.",
            type: "success",
          })
        }
      >
        Base 토스트
      </Button>
    </BaseToaster>
  )
}

export function AiChatSectionGrid() {
  const highlighted = useHighlightedCode(codeSample, "tsx")

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 @3xl/catalog:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>메시지 · 말풍선 · 스크롤 · 마커 · 첨부</CardTitle>
            <CardDescription>message · bubble · message-scroller · marker · attachment</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="h-64 overflow-hidden rounded-xl border border-border bg-surface-subtle p-3">
              <MessageScrollerProvider>
                <MessageScroller>
                  <MessageScrollerViewport>
                    <MessageScrollerContent className="gap-3">
                      <MessageScrollerItem>
                        <Marker variant="separator">
                          <MarkerContent className="text-xs">대화 시작</MarkerContent>
                        </Marker>
                      </MessageScrollerItem>
                      <MessageScrollerItem>
                        <Message align="end">
                          <MessageContent>
                            <BubbleGroup>
                              <Bubble align="end">
                                <BubbleContent>버튼 부품만 따로 설치하려면 어떻게 하나요?</BubbleContent>
                              </Bubble>
                            </BubbleGroup>
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                      <MessageScrollerItem>
                        <Message>
                          <MessageAvatar className="size-8">
                            <Avatar className="size-8">
                              <AvatarFallback>조</AvatarFallback>
                            </Avatar>
                          </MessageAvatar>
                          <MessageContent>
                            <MessageHeader>johau MCP</MessageHeader>
                            <BubbleGroup>
                              <Bubble variant="secondary">
                                <BubbleContent>
                                  아래 명령 한 줄로 프로젝트 안에 복사할 수 있어요.
                                </BubbleContent>
                              </Bubble>
                            </BubbleGroup>
                            <AttachmentGroup>
                              <Attachment size="sm">
                                <AttachmentMedia>
                                  <Paperclip />
                                </AttachmentMedia>
                                <AttachmentContent>
                                  <AttachmentTitle>button.json</AttachmentTitle>
                                  <AttachmentDescription>shadcn 레지스트리</AttachmentDescription>
                                </AttachmentContent>
                              </Attachment>
                            </AttachmentGroup>
                            <MessageFooter>방금 응답</MessageFooter>
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                    </MessageScrollerContent>
                  </MessageScrollerViewport>
                  <MessageScrollerButton />
                </MessageScroller>
              </MessageScrollerProvider>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>코드 블록 · 실행 추적</CardTitle>
            <CardDescription>code-block (shiki) · trace</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>
                  <FileCode2 /> SaveAction.tsx
                </CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={codeSample} />
                </CodeBlockActions>
              </CodeBlockHeader>
              <CodeBlockContent lineNumbers>
                {highlighted.map((line, index) => (
                  <CodeBlockLine key={index}>{line}</CodeBlockLine>
                ))}
              </CodeBlockContent>
            </CodeBlock>

            <Trace>
              <TraceCollapsible defaultOpen>
                <TraceCollapsibleTrigger>
                  <TraceLine>
                    <TraceIcon>
                      <CheckCircle2 className="text-success" />
                    </TraceIcon>
                    <TraceTitle>레지스트리 파일 확인</TraceTitle>
                    <TraceDescription>완료</TraceDescription>
                  </TraceLine>
                </TraceCollapsibleTrigger>
                <TraceCollapsibleContent>
                  public/r/button.json 에서 Base UI 의존성과 소스를 읽어 왔어요.
                </TraceCollapsibleContent>
              </TraceCollapsible>
            </Trace>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>질문지 흐름 (Questionnaire)</CardTitle>
          <CardDescription>AI가 사용자에게 단계별 선택지를 물을 때 쓰는 폼</CardDescription>
        </CardHeader>
        <CardContent>
          <Questionnaire
            items={[
              {
                name: "stack",
                required: true,
                choices: [{ value: "start" }, { value: "next" }],
              },
              {
                name: "theme",
                choices: [{ value: "johau" }, { value: "glass" }],
              },
            ]}
            defaultItem="stack"
            onSubmit={(e) => {
              e.preventDefault()
              toast.success("질문지 응답을 받았어요")
            }}
          >
            <QuestionnaireProgress />
            <QuestionnaireItem name="stack">
              <QuestionnaireTitle>어느 프레임워크에 붙이실 건가요?</QuestionnaireTitle>
              <QuestionnaireDescription>새 프로젝트는 TanStack Start 가 기본입니다.</QuestionnaireDescription>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="start">TanStack Start (추천)</QuestionnaireChoice>
                <QuestionnaireChoice value="next">Next.js 16 (기존 제품)</QuestionnaireChoice>
              </QuestionnaireChoices>
            </QuestionnaireItem>
            <QuestionnaireItem name="theme">
              <QuestionnaireTitle>원하는 기본 프리셋을 고르세요</QuestionnaireTitle>
              <QuestionnaireChoices>
                <QuestionnaireChoice value="johau">johau 기본 (에메랄드)</QuestionnaireChoice>
                <QuestionnaireChoice value="glass">Glass (반투명 유리)</QuestionnaireChoice>
              </QuestionnaireChoices>
            </QuestionnaireItem>
            <QuestionnaireActions>
              <QuestionnairePrevious>이전</QuestionnairePrevious>
              <QuestionnaireNext>다음</QuestionnaireNext>
              <QuestionnaireSubmit>완료</QuestionnaireSubmit>
            </QuestionnaireActions>
          </Questionnaire>
        </CardContent>
      </Card>
    </div>
  )
}
