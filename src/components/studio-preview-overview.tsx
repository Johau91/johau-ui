import {
  BadgeCheck,
  Edit3,
  FilePlus2,
  Info,
  KeyRound,
  Mail,
  MessageSquare,
  Rocket,
  Save,
  Sparkles,
  Trash2,
  X, PanelsTopLeft as StudioMark } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { ProgressCircle } from "@/components/ui/progress-circle"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tag, TagGroup } from "@/components/ui/tag-group"
import { ALL_COMPONENT_NAMES, STUDIO_PRESETS } from "@/lib/studio"

const regionItems = [
  { value: "seoul", label: "서울" },
  { value: "gyeonggi", label: "경기" },
  { value: "busan", label: "부산" },
  { value: "daejeon", label: "대전" },
  { value: "jeju", label: "제주" },
]

export function OverviewPreview({ onSearch }: { onSearch: (query: string) => void }) {
  const [price, setPrice] = useState(250000)
  const [period, setPeriod] = useState("1d")
  const [channel, setChannel] = useState("chats")
  const [otp, setOtp] = useState("4320")
  const [notifyOn, setNotifyOn] = useState(true)
  const [inlineSwitch, setInlineSwitch] = useState(true)
  const [selectedTags, setSelectedTags] = useState<string[]>(["디자인", "Base UI"])
  const [clickCount, setClickCount] = useState(0)
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 3))

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="studio-samples">
      <div className="studio-sample-grid grid items-start gap-5">
        {/* Column 1 */}
        <div className="flex min-w-0 flex-col gap-4">
          <Card>
            <CardHeader className="text-center">
              <CardTitle>기본 정보</CardTitle>
              <CardDescription>이메일과 거주 지역을 입력해 주세요.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Field>
                <FieldLabel htmlFor="ov-email">
                  이메일 <span className="text-destructive">*</span>
                </FieldLabel>
                <Input id="ov-email" type="email" placeholder="hello@example.com" />
                <FieldDescription>이메일은 외부에 공유하지 않아요.</FieldDescription>
              </Field>

              <Field>
                <FieldLabel>
                  지역 <span className="text-destructive">*</span>
                </FieldLabel>
                <Select items={regionItems}>
                  <SelectTrigger className="w-full" aria-label="지역 선택">
                    <SelectValue placeholder="하나를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {regionItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <Checkbox aria-label="미선택 체크박스" />
                <Checkbox defaultChecked aria-label="선택된 체크박스" />
                <Switch checked={inlineSwitch} onCheckedChange={setInlineSwitch} aria-label="실시간 스위치" />
                <RadioGroup defaultValue="on" className="flex w-auto items-center gap-3">
                  <RadioGroupItem value="off" aria-label="라디오 미선택" />
                  <RadioGroupItem value="on" aria-label="라디오 선택" />
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">가격</span>
                  <span className="font-mono text-xs font-semibold tabular-nums">
                    ₩{price.toLocaleString("ko-KR")}
                  </span>
                </div>
                <Slider
                  size="lg"
                  min={50000}
                  max={500000}
                  step={10000}
                  value={[price]}
                  onValueChange={(next) => setPrice(Array.isArray(next) ? next[0] : next)}
                  aria-label="가격 범위"
                />
              </div>

              <Tabs value={period} onValueChange={setPeriod}>
                <div className="max-w-full overflow-x-auto pb-0.5">
                  <TabsList className="w-full min-w-max">
                    {[
                      ["1d", "1일"],
                      ["7d", "7일"],
                      ["1m", "1개월"],
                      ["1y", "1년"],
                      ["all", "전체"],
                    ].map(([val, label]) => (
                      <TabsTrigger key={val} value={val} className="px-2.5 text-xs">
                        {label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
              </Tabs>

              <Tabs value={channel} onValueChange={setChannel}>
                <TabsList className="w-full">
                  <TabsTrigger value="chats" className="text-xs">
                    <MessageSquare className="size-3.5" aria-hidden />
                    채팅
                  </TabsTrigger>
                  <TabsTrigger value="emails" className="text-xs">
                    <Mail className="size-3.5" aria-hidden />
                    메일
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <span className="px-1 text-[11px] font-medium text-muted-foreground">작업</span>
                <button
                  type="button"
                  onClick={() => toast.success("새 파일을 만들었어요")}
                  className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <span className="flex items-center gap-2.5">
                    <FilePlus2 className="size-4 text-muted-foreground" aria-hidden />
                    <span>
                      <span className="block text-sm font-medium">새 파일</span>
                      <span className="block text-xs text-muted-foreground">새 파일 만들기</span>
                    </span>
                  </span>
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>N</Kbd>
                  </KbdGroup>
                </button>
                <button
                  type="button"
                  onClick={() => toast.success("편집 모드를 열었어요")}
                  className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <span className="flex items-center gap-2.5">
                    <Edit3 className="size-4 text-muted-foreground" aria-hidden />
                    <span>
                      <span className="block text-sm font-medium">파일 수정</span>
                      <span className="block text-xs text-muted-foreground">내용 변경하기</span>
                    </span>
                  </span>
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>E</Kbd>
                  </KbdGroup>
                </button>
              </div>

              <Separator />

              <div className="flex flex-col gap-1">
                <span className="px-1 text-[11px] font-medium text-muted-foreground">위험 영역</span>
                <button
                  type="button"
                  onClick={() => toast.error("파일 삭제 확인이 필요해요")}
                  className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-destructive transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40 focus-visible:outline-none"
                >
                  <span className="flex items-center gap-2.5">
                    <Trash2 className="size-4" aria-hidden />
                    <span>
                      <span className="block text-sm font-medium">파일 삭제</span>
                      <span className="block text-xs opacity-80">휴지통으로 이동</span>
                    </span>
                  </span>
                  <KbdGroup>
                    <Kbd>⌘</Kbd>
                    <Kbd>⇧</Kbd>
                    <Kbd>D</Kbd>
                  </KbdGroup>
                </button>
              </div>

              <Separator />

              <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                <AvatarGroup>
                  {["조", "하", "유", "민"].map((initial) => (
                    <Avatar key={initial} size="sm">
                      <AvatarFallback>{initial}</AvatarFallback>
                    </Avatar>
                  ))}
                  <AvatarGroupCount className="size-6 text-[10px]">+5</AvatarGroupCount>
                </AvatarGroup>

                <TagGroup aria-label="주제 태그">
                  {["디자인", "웹", "Base UI"].map((tag) => (
                    <Tag key={tag} selected={selectedTags.includes(tag)} onSelect={() => toggleTag(tag)}>
                      {tag}
                    </Tag>
                  ))}
                </TagGroup>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 2 */}
        <div className="flex min-w-0 flex-col gap-4">
          <Card>
            <CardHeader className="text-center">
              <CardTitle>계정 인증</CardTitle>
              <CardDescription>a****@example.com로 인증 코드를 보냈어요.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
              <div className="max-w-full overflow-x-auto pb-0.5">
                <InputOTP maxLength={6} value={otp} onChange={setOtp}>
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
              <p className="text-xs text-muted-foreground">
                코드를 못 받으셨나요?{" "}
                <button
                  type="button"
                  onClick={() => toast.success("인증 코드를 다시 보냈어요")}
                  className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                >
                  재전송
                </button>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>버튼 변형</span>
                <span className="font-mono tabular-nums">클릭 {clickCount}회</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Button size="sm" onClick={() => setClickCount((c) => c + 1)}>
                  기본
                </Button>
                <Button size="sm" variant="secondary" onClick={() => setClickCount((c) => c + 1)}>
                  보조
                </Button>
                <Button size="sm" variant="outline" onClick={() => setClickCount((c) => c + 1)}>
                  테두리
                </Button>
                <Button size="sm" variant="destructive" onClick={() => setClickCount((c) => c + 1)}>
                  위험
                </Button>
                <Button size="sm" variant="soft" onClick={() => setClickCount((c) => c + 1)}>
                  소프트
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setClickCount((c) => c + 1)}>
                  고스트
                </Button>
              </div>

              <Separator />

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "SEO", value: 86, variant: "success" as const },
                  { label: "AEO", value: 72, variant: "warning" as const },
                  { label: "GEO", value: 91, variant: "default" as const },
                ].map((metric) => (
                  <div key={metric.label} className="flex flex-col items-center gap-1.5 rounded-xl bg-surface-subtle p-2.5">
                    <ProgressCircle value={metric.value} size="sm" variant={metric.variant} />
                    <span className="text-[11px] font-medium text-muted-foreground">{metric.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="brand-mark size-10">
                  <StudioMark aria-hidden className="size-full text-primary" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold">johau.ui</span>
                    <BadgeCheck className="size-4 text-primary" aria-hidden />
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">@johau_ui</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                TanStack Start와 Base UI로 만드는 디자인 시스템. 코드가 프로젝트로 복사되어 자유롭게 다듬습니다.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
                <span>
                  <strong className="font-semibold text-foreground">{ALL_COMPONENT_NAMES.length}</strong>{" "}
                  <span className="text-muted-foreground">부품</span>
                </span>
                <span>
                  <strong className="font-semibold text-foreground">{Object.keys(STUDIO_PRESETS).length}</strong>{" "}
                  <span className="text-muted-foreground">프리셋</span>
                </span>
                <span>
                  <strong className="font-semibold text-foreground">MIT</strong>{" "}
                  <span className="text-muted-foreground">라이선스</span>
                </span>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-muted-foreground">
                  <Info className="size-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">남은 크레딧 2회</p>
                  <p className="truncate text-xs text-muted-foreground">요금제를 올려 더 많이 실행하세요</p>
                </div>
              </div>
              <Button size="sm" variant="secondary" onClick={() => toast.info("예시 업그레이드 버튼이에요")}>
                업그레이드
              </Button>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <label htmlFor="ov-notify" className="block cursor-pointer text-sm font-semibold">
                  알림 허용
                </label>
                <p className="truncate text-xs text-muted-foreground">새 부품과 업데이트 소식 받기</p>
              </div>
              <Switch id="ov-notify" checked={notifyOn} onCheckedChange={setNotifyOn} />
            </CardContent>
          </Card>
        </div>

        {/* Column 3 */}
        <div className="flex min-w-0 flex-col gap-4">
          <Card>
            <CardHeader className="text-center">
              <CardTitle>계정 만들기</CardTitle>
              <CardDescription>7일 무료 체험을 시작해 보세요. 카드 등록은 필요 없어요.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Button className="w-full" onClick={() => toast.success("무료 체험 시작하기 예시예요")}>
                시작하기
              </Button>

              <div className="flex items-center gap-3 py-1">
                <Separator className="flex-1" />
                <span className="text-[11px] font-medium text-muted-foreground">또는</span>
                <Separator className="flex-1" />
              </div>

              <Button
                variant="secondary"
                className="w-full"
                onClick={() => toast.info("패스키 인증 예시예요")}
              >
                <KeyRound className="size-4" aria-hidden />
                패스키로 계속하기
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => toast.info("이메일 링크 인증 예시예요")}
              >
                <Mail className="size-4" aria-hidden />
                이메일 링크로 계속하기
              </Button>
            </CardContent>
          </Card>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
            <Card size="sm">
              <CardContent className="flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Rocket className="size-5" aria-hidden />
                  </span>
                  <p className="text-sm font-semibold">인디 메이커</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    런칭 기록과 실험 로그, 솔직한 개발기를 함께 나눠요.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                  <Avatar size="sm">
                    <AvatarFallback>지</AvatarFallback>
                  </Avatar>
                  <span>지훈</span>
                </div>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                    <Sparkles className="size-5" aria-hidden />
                  </span>
                  <p className="text-sm font-semibold">AI 빌더스</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    에이전트, 모델, 자동화 워크플로우를 매주 함께 만들어요.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                  <Avatar size="sm">
                    <AvatarFallback>서</AvatarFallback>
                  </Avatar>
                  <span>서연</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-warning/20 text-warning-foreground dark:bg-warning/16 dark:text-warning">
                  <Save className="size-4" aria-hidden />
                </span>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="알림 닫기"
                  onClick={() => toast.info("닫기 버튼 예시예요")}
                >
                  <X />
                </Button>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-semibold">저장하지 않은 변경 사항</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  지금까지의 변경 내용을 저장하거나 되돌릴 수 있어요.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Button variant="secondary" size="sm" onClick={() => toast.info("변경 사항을 되돌렸어요")}>
                  버리기
                </Button>
                <Button size="sm" onClick={() => toast.success("변경 사항을 저장했어요")}>
                  변경 저장
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="flex flex-col gap-2.5">
              <SearchField
                aria-label="부품 이름으로 찾기"
                placeholder="부품 이름으로 찾기"
                shortcut="Ctrl / ⌘ K"
                onSubmit={onSearch}
              />
              <DatePicker value={date} onValueChange={setDate} className="w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
