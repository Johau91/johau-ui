import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpDown,
  ArrowUpRight,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CalendarClock,
  Clock,
  Coins,
  CreditCard,
  DollarSign,
  Download,
  Eye,
  FileCode2,
  HelpCircle,
  Home,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Pencil,
  Receipt,
  RefreshCw,
  Settings,
  ShoppingBag,
  Trash2,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  XCircle,
} from "lucide-react"
import { useId, useState } from "react"
import type { DateRange } from "react-day-picker"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts"
import { toast } from "sonner"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { DateRangePicker } from "@/components/ui/date-picker"
import { Progress } from "@/components/ui/progress"
import { ProgressCircle } from "@/components/ui/progress-circle"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

/* -------------------------------------------------------------------------- */
/* Shared MiniSparkline SVG helper                                            */
/* -------------------------------------------------------------------------- */

function MiniSparkline({
  points,
  tone = "primary",
  className = "h-8 w-20",
}: {
  points: readonly number[]
  tone?: "primary" | "success" | "destructive" | "muted"
  className?: string
}) {
  const gradId = useId().replace(/:/g, "")
  const min = Math.min(...points)
  const max = Math.max(...points)
  const span = max - min || 1
  const w = 100
  const h = 36
  const coords = points.map((p, idx) => {
    const x = (idx / Math.max(points.length - 1, 1)) * w
    const y = h - 4 - ((p - min) / span) * (h - 8)
    return { x, y }
  })
  const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ")
  const areaPath = `${linePath} L${w},${h} L0,${h} Z`

  const strokeVar =
    tone === "success"
      ? "var(--success)"
      : tone === "destructive"
        ? "var(--destructive)"
        : tone === "muted"
          ? "var(--muted-foreground)"
          : "var(--primary)"

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sp-${gradId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeVar} stopOpacity={0.28} />
          <stop offset="100%" stopColor={strokeVar} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#sp-${gradId})`} />
      <path d={linePath} fill="none" stroke={strokeVar} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/* 1. DashboardPreview                                                        */
/* -------------------------------------------------------------------------- */

const dashPeriods = [
  { value: "2w", label: "최근 2주" },
  { value: "1m", label: "최근 1개월" },
  { value: "3m", label: "최근 3개월" },
]

const dashStatsByPeriod = {
  "2w": {
    revenue: "₩22,844,100",
    revDelta: "↑ 3.3%",
    expense: "₩2,510,800",
    expDelta: "↓ 1.4%",
    orders: "458",
    ordDelta: "↑ 5.1%",
    profit: "₩20,333,300",
    proDelta: "↑ 4.1%",
    weekly: "₩2,844,100",
    daily: "₩406,300",
    totalCount: "278",
    bars: [
      { slot: "01", amount: 28, expense: 10 },
      { slot: "02", amount: 52, expense: 14 },
      { slot: "03", amount: 34, expense: 11 },
      { slot: "04", amount: 18, expense: 9 },
      { slot: "05", amount: 44, expense: 15 },
      { slot: "06", amount: 24, expense: 11 },
      { slot: "07", amount: 26, expense: 12 },
      { slot: "08", amount: 38, expense: 13 },
      { slot: "09", amount: 12, expense: 8 },
      { slot: "10", amount: 45, expense: 16 },
      { slot: "11", amount: 39, expense: 14 },
      { slot: "12", amount: 32, expense: 12 },
    ],
  },
  "1m": {
    revenue: "₩46,910,000",
    revDelta: "↑ 8.6%",
    expense: "₩5,380,000",
    expDelta: "↑ 2.1%",
    orders: "912",
    ordDelta: "↑ 9.4%",
    profit: "₩41,530,000",
    proDelta: "↑ 9.2%",
    weekly: "₩11,727,500",
    daily: "₩1,563,600",
    totalCount: "912",
    bars: [
      { slot: "01", amount: 32, expense: 12 },
      { slot: "02", amount: 40, expense: 13 },
      { slot: "03", amount: 36, expense: 11 },
      { slot: "04", amount: 48, expense: 15 },
      { slot: "05", amount: 42, expense: 14 },
      { slot: "06", amount: 54, expense: 17 },
      { slot: "07", amount: 47, expense: 15 },
      { slot: "08", amount: 58, expense: 18 },
      { slot: "09", amount: 44, expense: 14 },
      { slot: "10", amount: 52, expense: 16 },
      { slot: "11", amount: 56, expense: 17 },
      { slot: "12", amount: 60, expense: 18 },
    ],
  },
  "3m": {
    revenue: "₩134,520,000",
    revDelta: "↑ 14.2%",
    expense: "₩16,240,000",
    expDelta: "↑ 3.8%",
    orders: "2,640",
    ordDelta: "↑ 12.7%",
    profit: "₩118,280,000",
    proDelta: "↑ 15.1%",
    weekly: "₩33,630,000",
    daily: "₩4,484,000",
    totalCount: "2,640",
    bars: [
      { slot: "01", amount: 26, expense: 9 },
      { slot: "02", amount: 30, expense: 10 },
      { slot: "03", amount: 35, expense: 11 },
      { slot: "04", amount: 40, expense: 13 },
      { slot: "05", amount: 38, expense: 12 },
      { slot: "06", amount: 44, expense: 14 },
      { slot: "07", amount: 49, expense: 15 },
      { slot: "08", amount: 46, expense: 14 },
      { slot: "09", amount: 52, expense: 16 },
      { slot: "10", amount: 56, expense: 17 },
      { slot: "11", amount: 54, expense: 16 },
      { slot: "12", amount: 60, expense: 18 },
    ],
  },
} as const

const dashTrafficData = [
  { month: "1월", organic: 3200, paid: 1800 },
  { month: "2월", organic: 14800, paid: 9600 },
  { month: "3월", organic: 8400, paid: 11200 },
  { month: "4월", organic: 13900, paid: 13600 },
  { month: "5월", organic: 15200, paid: 8100 },
  { month: "6월", organic: 8200, paid: 9300 },
  { month: "7월", organic: 17800, paid: 12100 },
  { month: "8월", organic: 18200, paid: 9800 },
  { month: "9월", organic: 19900, paid: 5400 },
  { month: "10월", organic: 17100, paid: 11800 },
  { month: "11월", organic: 21800, paid: 18100 },
  { month: "12월", organic: 14900, paid: 9100 },
]

const dashMembers = [
  { id: "#4586936", name: "김서윤", email: "seoyun@example.com", role: "프로덕트 매니저", type: "정규직", initial: "서" },
  { id: "#4586937", name: "이도현", email: "dohyun@example.com", role: "시니어 디자이너", type: "정규직", initial: "도" },
  { id: "#4586933", name: "박지훈", email: "jihoon@example.com", role: "프론트엔드 리드", type: "정규직", initial: "지" },
  { id: "#4586932", name: "최수아", email: "sua@example.com", role: "운영 총괄", type: "정규직", initial: "수" },
  { id: "#4586935", name: "정우진", email: "woojin@example.com", role: "백엔드 엔지니어", type: "파트너", initial: "우" },
  { id: "#4586934", name: "한예진", email: "yejin@example.com", role: "그로스 마케터", type: "파트너", initial: "예" },
] as const

const dashBarConfig = {
  amount: { label: "매출", color: "var(--chart-1)" },
  expense: { label: "지출", color: "var(--chart-2)" },
} satisfies ChartConfig

const dashTrafficChartConfig = {
  organic: { label: "자연 유입", color: "var(--chart-1)" },
  paid: { label: "유료 광고", color: "var(--chart-2)" },
} satisfies ChartConfig

export function DashboardPreview() {
  const [nav, setNav] = useState("dashboard")
  const [period, setPeriod] = useState<"2w" | "1m" | "3m">("2w")
  const [viewTab, setViewTab] = useState("overview")
  const [memberQuery, setMemberQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<"all" | "정규직" | "파트너">("all")
  const [sortBy, setSortBy] = useState<"id" | "name">("id")

  const current = dashStatsByPeriod[period]
  const q = memberQuery.trim().toLowerCase()
  const filteredMembers = dashMembers
    .filter((m) => {
      const matchType = typeFilter === "all" || m.type === typeFilter
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q)
      return matchType && matchQuery
    })
    .sort((a, b) => (sortBy === "name" ? a.name.localeCompare(b.name, "ko") : a.id.localeCompare(b.id)))

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[204px_minmax(0,1fr)]">
        <aside className="hidden flex-col justify-between border-r border-border bg-surface-subtle/50 p-3 xl:flex">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
              <Avatar size="sm">
                <AvatarFallback>서</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">김서윤</p>
                <p className="truncate text-[11px] text-muted-foreground">관리자</p>
              </div>
            </div>

            <nav aria-label="대시보드 메뉴" className="flex flex-col gap-1">
              {[
                { id: "dashboard", label: "대시보드", icon: LayoutDashboard },
                { id: "orders", label: "주문", icon: ShoppingBag },
                { id: "tracker", label: "트래커", icon: TrendingUp, badge: "신규" },
                { id: "analytics", label: "분석", icon: BarChart3 },
                { id: "settings", label: "설정", icon: Settings },
              ].map((item) => {
                const Icon = item.icon
                const active = nav === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setNav(item.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="size-3.5" aria-hidden />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <Badge variant="soft" className="h-4 px-1.5 text-[10px]">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-1 border-t border-border pt-3">
            <button
              type="button"
              onClick={() => toast.info("도움말 센터 예시예요")}
              className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-card/60 hover:text-foreground"
            >
              <HelpCircle className="size-3.5" aria-hidden />
              <span>도움말</span>
            </button>
            <button
              type="button"
              onClick={() => toast.info("로그아웃 예시예요")}
              className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-card/60 hover:text-foreground"
            >
              <LogOut className="size-3.5" aria-hidden />
              <span>로그아웃</span>
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold tracking-tight sm:text-lg">안녕하세요, 서윤님</h3>
              <Badge variant="outline" className="text-[11px]">
                예시 데이터
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="icon-sm"
                variant="outline"
                aria-label="알림 보기"
                onClick={() => toast.info("새 알림 2건이 있어요")}
              >
                <Bell />
              </Button>
              <Button size="sm" variant="outline" onClick={() => toast.success("팀원 초대 링크를 복사했어요")}>
                <UserPlus /> 초대
              </Button>
            </div>
          </div>

          {/* Sub toolbar */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <Tabs value={viewTab} onValueChange={setViewTab}>
              <TabsList>
                <TabsTrigger value="overview">개요</TabsTrigger>
                <TabsTrigger value="sales">매출</TabsTrigger>
                <TabsTrigger value="expenses">지출</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="icon-sm"
                variant="outline"
                aria-label="데이터 새로고침"
                onClick={() => toast.success("지표를 새로 불러왔어요")}
              >
                <RefreshCw />
              </Button>
              <Select
                items={dashPeriods}
                value={period}
                onValueChange={(v) => {
                  if (v === "2w" || v === "1m" || v === "3m") setPeriod(v)
                }}
              >
                <SelectTrigger size="sm" className="w-32" aria-label="조회 기간">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {dashPeriods.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="sm" onClick={() => toast.success("리포트를 내려받았어요")}>
                <Download /> 내보내기
              </Button>
            </div>
          </div>

          {/* 4 KPI tiles */}
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              { title: "매출", val: current.revenue, delta: current.revDelta, positive: true },
              { title: "지출", val: current.expense, delta: current.expDelta, positive: false },
              { title: "주문 수", val: current.orders, delta: current.ordDelta, positive: true },
              { title: "순이익", val: current.profit, delta: current.proDelta, positive: true },
            ].map((kpi) => (
              <Card key={kpi.title} size="sm">
                <CardContent className="flex flex-col gap-1.5">
                  <span className="text-xs text-muted-foreground">{kpi.title}</span>
                  <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                    <span className="text-lg font-bold tracking-tight tabular-nums">{kpi.val}</span>
                    <Badge
                      variant={kpi.positive ? "success" : "destructive"}
                      className="h-5 px-1.5 text-[10px] tabular-nums"
                    >
                      {kpi.delta}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 2 Charts */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{viewTab === "expenses" ? "지출 실적" : "매출 실적"}</CardTitle>
                  <Badge variant="outline" className="text-[11px]">
                    {dashPeriods.find((p) => p.value === period)?.label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-sm font-bold tracking-tight tabular-nums">{current.weekly}</p>
                    <p className="text-[11px] text-muted-foreground">주간 매출</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold tracking-tight tabular-nums">{current.daily}</p>
                    <p className="text-[11px] text-muted-foreground">일일 매출</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold tracking-tight tabular-nums">{current.totalCount}건</p>
                    <p className="text-[11px] text-muted-foreground">총 주문</p>
                  </div>
                </div>

                <ChartContainer config={dashBarConfig} className="aspect-auto h-44 w-full">
                  <BarChart data={[...current.bars]}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="slot" tickLine={false} axisLine={false} tickMargin={6} />
                    <YAxis width={28} tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar
                      dataKey={viewTab === "expenses" ? "expense" : "amount"}
                      fill={viewTab === "expenses" ? "var(--color-expense)" : "var(--color-amount)"}
                      radius={[999, 999, 999, 999]}
                      barSize={10}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>유입 채널</CardTitle>
                  <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-chart-1" aria-hidden />
                      자연 유입
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-chart-2" aria-hidden />
                      유료 광고
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div>
                  <p className="text-xl font-bold tracking-tight tabular-nums">231,856</p>
                  <p className="text-[11px] text-muted-foreground">세션 합계</p>
                </div>

                <ChartContainer config={dashTrafficChartConfig} className="aspect-auto h-44 w-full">
                  <LineChart data={dashTrafficData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={6} />
                    <YAxis
                      width={34}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => (v === 0 ? "0" : `${Math.round(Number(v) / 1000)}k`)}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="organic"
                      stroke="var(--color-organic)"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="paid"
                      stroke="var(--color-paid)"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Members table */}
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle>구성원 목록</CardTitle>
                  <Badge variant="outline" className="tabular-nums">
                    {filteredMembers.length}명
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="xs"
                    variant={typeFilter === "all" ? "outline" : "soft"}
                    onClick={() =>
                      setTypeFilter((prev) =>
                        prev === "all" ? "정규직" : prev === "정규직" ? "파트너" : "all"
                      )
                    }
                  >
                    구분: {typeFilter === "all" ? "전체" : typeFilter}
                  </Button>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() => setSortBy((s) => (s === "id" ? "name" : "id"))}
                  >
                    <ArrowUpDown /> {sortBy === "id" ? "사번순" : "이름순"}
                  </Button>
                  <SearchField
                    value={memberQuery}
                    onValueChange={setMemberQuery}
                    placeholder="이름·이메일·역할 검색"
                    className="w-full sm:w-52"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-xl border border-border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>사번</TableHead>
                      <TableHead>구성원</TableHead>
                      <TableHead>역할</TableHead>
                      <TableHead>구분</TableHead>
                      <TableHead className="text-right">작업</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMembers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell className="font-mono text-xs text-muted-foreground tabular-nums">
                          {member.id}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2.5">
                            <Avatar size="sm">
                              <AvatarFallback>{member.initial}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold">{member.name}</p>
                              <p className="text-[11px] text-muted-foreground">{member.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs">{member.role}</TableCell>
                        <TableCell>
                          <Badge variant={member.type === "정규직" ? "soft" : "outline"} className="text-[11px]">
                            {member.type}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="inline-flex items-center gap-1">
                            <Button
                              size="icon-xs"
                              variant="ghost"
                              className="rounded-full"
                              aria-label={`${member.name} 상세 보기`}
                              onClick={() => toast.info(`${member.name} 상세 프로필 예시예요`)}
                            >
                              <Eye />
                            </Button>
                            <Button
                              size="icon-xs"
                              variant="ghost"
                              className="rounded-full"
                              aria-label={`${member.name} 정보 수정`}
                              onClick={() => toast.info(`${member.name} 권한 편집 예시예요`)}
                            >
                              <Pencil />
                            </Button>
                            <Button
                              size="icon-xs"
                              variant="ghost"
                              className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                              aria-label={`${member.name} 삭제`}
                              onClick={() => toast.error("구성원 삭제 확인이 필요해요")}
                            >
                              <Trash2 />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. CrmPreview                                                              */
/* -------------------------------------------------------------------------- */

const crmVelocityData = [
  { date: "11/04", created: 5, closed: 3 },
  { date: "11/10", created: 7, closed: 4 },
  { date: "11/16", created: 4, closed: 5 },
  { date: "11/22", created: 8, closed: 6 },
  { date: "11/28", created: 6, closed: 4 },
  { date: "12/03", created: 9, closed: 7 },
]

const crmDaysToCloseData = [
  { date: "11/04", typical: 22, slow: 38, stalled: 56 },
  { date: "11/10", typical: 20, slow: 34, stalled: 51 },
  { date: "11/16", typical: 26, slow: 41, stalled: 62 },
  { date: "11/22", typical: 23, slow: 36, stalled: 54 },
  { date: "11/28", typical: 19, slow: 33, stalled: 49 },
  { date: "12/03", typical: 21, slow: 35, stalled: 52 },
]

const crmVelocityConfig = {
  created: { label: "신규 기회", color: "var(--chart-1)" },
  closed: { label: "성사 완료", color: "var(--chart-2)" },
} satisfies ChartConfig

const crmDaysConfig = {
  typical: { label: "보통", color: "var(--chart-1)" },
  slow: { label: "지연", color: "var(--chart-3)" },
  stalled: { label: "정체", color: "var(--chart-5)" },
} satisfies ChartConfig

const crmFunnel = [
  { stage: "리드", amount: "₩5,900만", pct: 18 },
  { stage: "검증", amount: "₩1.4억", pct: 42 },
  { stage: "데모", amount: "₩2.3억", pct: 68 },
  { stage: "체험", amount: "₩1.8억", pct: 54 },
  { stage: "제안", amount: "₩2.2억", pct: 64 },
  { stage: "성사", amount: "₩1.0억", pct: 31 },
] as const

const crmAccounts = [
  { name: "한빛클라우드", info: "진행 3건 · 구매 심의", value: "₩8,900만" },
  { name: "넥스트데이터", info: "진행 2건 · 계약 검토", value: "₩7,800만" },
  { name: "페이플로우", info: "진행 2건 · 조건 협상", value: "₩7,200만" },
  { name: "브라이트스튜디오", info: "진행 2건 · 기술 평가", value: "₩6,400만" },
] as const

const crmOpportunities = [
  { title: "관측 통합 대시보드", meta: "한빛클라우드 · 김민지", value: "₩6,100만", badge: "75%" },
  { title: "팀 협업 워크스페이스", meta: "페이플로우 · 이준호", value: "₩5,400만", badge: "60%" },
  { title: "디자인 시스템 구축", meta: "브라이트스튜디오 · 박서연", value: "₩4,950만", badge: "80%" },
  { title: "운영 자동화 도입", meta: "넥스트데이터 · 최현우", value: "₩4,800만", badge: "45%" },
] as const

export function CrmPreview() {
  const [section, setSection] = useState("home")
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 10, 4),
    to: new Date(2026, 11, 3),
  })

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[204px_minmax(0,1fr)]">
        <aside className="hidden flex-col justify-between border-r border-border bg-surface-subtle/50 p-3 xl:flex">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-2 py-1">
              <span className="text-xs font-bold">조하유 팀</span>
              <Badge variant="soft" className="h-5 px-1.5 text-[10px]">
                CRM
              </Badge>
            </div>

            <nav aria-label="CRM 메뉴" className="flex flex-col gap-1">
              {[
                { id: "home", label: "홈", icon: Home },
                { id: "upcoming", label: "예정 업무", icon: CalendarClock },
                { id: "alerts", label: "알림", icon: Bell, count: "2" },
              ].map((item) => {
                const Icon = item.icon
                const active = section === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="size-3.5" aria-hidden />
                      <span>{item.label}</span>
                    </span>
                    {item.count && (
                      <Badge variant="outline" className="h-4 px-1.5 text-[10px] tabular-nums">
                        {item.count}
                      </Badge>
                    )}
                  </button>
                )
              })}

              <p className="mt-3 px-2.5 text-[11px] font-medium text-muted-foreground">기록</p>
              {[
                { id: "accounts", label: "거래처", icon: Building2 },
                { id: "opps", label: "기회", icon: Briefcase },
                { id: "contacts", label: "연락처", icon: Users },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                      section === item.id
                        ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <Icon className="size-3.5" aria-hidden />
                    <span>{item.label}</span>
                  </button>
                )
              })}

              <p className="mt-3 px-2.5 text-[11px] font-medium text-muted-foreground">목록</p>
              {[
                { id: "risk", label: "위험 건", icon: ListChecks },
                { id: "warm", label: "관심 고객", icon: ListChecks },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                      section === item.id
                        ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <Icon className="size-3.5" aria-hidden />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 border-t border-border px-2 pt-3">
            <Avatar size="sm">
              <AvatarFallback>하</AvatarFallback>
            </Avatar>
            <span className="truncate text-xs font-medium">조하유</span>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold tracking-tight sm:text-lg">영업 파이프라인</h3>
                <Badge variant="outline" className="text-[11px]">
                  예시 데이터
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">이번 분기 진행 비중, 속도, 후속 일정 요약</p>
            </div>
            <DateRangePicker value={range} onValueChange={setRange} />
          </div>

          {/* 2x3 KPI Grid with sparklines & micro progress bars */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3.5 sm:grid-cols-2">
            <Card size="sm">
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full bg-surface-subtle text-muted-foreground">
                      <DollarSign className="size-3.5" aria-hidden />
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">파이프라인</span>
                  </div>
                  <Badge variant="success" className="h-5 px-1.5 text-[10px] tabular-nums">
                    ↑ 8%
                  </Badge>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xl font-bold tracking-tight tabular-nums">₩8.4억</p>
                    <p className="text-[11px] text-muted-foreground">진행 20건 · 성사 1억</p>
                  </div>
                  <MiniSparkline points={[48, 52, 50, 58, 55, 63, 66]} tone="primary" />
                </div>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full bg-surface-subtle text-muted-foreground">
                      <CalendarClock className="size-3.5" aria-hidden />
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">오늘 미팅</span>
                  </div>
                  <Badge variant="outline" className="h-5 px-1.5 text-[10px] tabular-nums">
                    5건
                  </Badge>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xl font-bold tracking-tight tabular-nums">5</p>
                    <p className="text-[11px] text-muted-foreground">한빛클라우드 · 페이플로우</p>
                  </div>
                  <MiniSparkline points={[2, 4, 3, 6, 4, 5, 5]} tone="muted" />
                </div>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                      <XCircle className="size-3.5" aria-hidden />
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">분기 이탈</span>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xl font-bold tracking-tight tabular-nums">1건</p>
                    <p className="text-[11px] text-muted-foreground">2,760만원 · 보류 전환</p>
                  </div>
                  <MiniSparkline points={[0, 0, 1, 1, 2, 2, 3]} tone="destructive" />
                </div>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-full bg-success/12 text-success">
                      <TrendingUp className="size-3.5" aria-hidden />
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">성사율</span>
                  </div>
                  <Badge variant="success" className="h-5 px-1.5 text-[10px] tabular-nums">
                    ↑ 4%
                  </Badge>
                </div>
                <p className="text-xl font-bold tracking-tight tabular-nums">67%</p>
                <div className="h-1 w-full overflow-hidden rounded-full bg-surface-subtle">
                  <div className="h-full w-2/3 rounded-full bg-success" />
                </div>
                <p className="text-[11px] text-muted-foreground">성사 2건 · 이탈 1건</p>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-warning/20 text-warning-foreground dark:bg-warning/16 dark:text-warning">
                    <AlertTriangle className="size-3.5" aria-hidden />
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">위험 건</span>
                </div>
                <p className="text-xl font-bold tracking-tight tabular-nums">2건</p>
                <div className="h-1 w-full overflow-hidden rounded-full bg-surface-subtle">
                  <div className="h-full w-1/4 rounded-full bg-warning" />
                </div>
                <p className="text-[11px] text-muted-foreground">5,490만원 지연 예상 · 20건 중 2건</p>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardContent className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <Clock className="size-3.5" aria-hidden />
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">지연 팔로업</span>
                </div>
                <p className="text-xl font-bold tracking-tight tabular-nums">5건</p>
                <div className="h-1 w-full overflow-hidden rounded-full bg-surface-subtle">
                  <div className="h-full w-3/5 rounded-full bg-destructive" />
                </div>
                <p className="text-[11px] text-muted-foreground">브라이트스튜디오 · 한빛클라우드 기한 경과</p>
              </CardContent>
            </Card>
          </div>

          {/* Velocity + Days to close charts */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>신규 vs 성사</CardTitle>
                <CardDescription>주간 기회 생성 대비 완료 추이</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={crmVelocityConfig} className="aspect-auto h-44 w-full">
                  <BarChart data={crmVelocityData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={6} />
                    <YAxis width={24} tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar
                      dataKey="created"
                      fill="var(--color-created)"
                      radius={[999, 999, 999, 999]}
                      barSize={10}
                      isAnimationActive={false}
                    />
                    <Bar
                      dataKey="closed"
                      fill="var(--color-closed)"
                      radius={[999, 999, 999, 999]}
                      barSize={10}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>성사 소요일</CardTitle>
                <CardDescription>보통 · 지연 · 정체 구간별 평균 일수</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={crmDaysConfig} className="aspect-auto h-44 w-full">
                  <LineChart data={crmDaysToCloseData}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={6} />
                    <YAxis width={32} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}일`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="typical"
                      stroke="var(--color-typical)"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="slow"
                      stroke="var(--color-slow)"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="stalled"
                      stroke="var(--color-stalled)"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          {/* Forecast + Funnel */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>가중 예측</CardTitle>
                <CardDescription className="text-lg font-bold text-foreground tabular-nums">₩6.0억</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {[
                  { label: "진행 파이프라인", amount: "₩1.0억", pct: 17 },
                  { label: "최선 목표", amount: "₩2.7억", pct: 44 },
                  { label: "확정 예상", amount: "₩2.3억", pct: 39 },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">{item.label}</span>
                      <span className="font-mono text-muted-foreground tabular-nums">
                        {item.amount} ({item.pct}%)
                      </span>
                    </div>
                    <Progress value={item.pct} aria-label={item.label} />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>파이프라인 퍼널</CardTitle>
                <CardDescription>단계별 예상 금액 및 비중</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2.5">
                {crmFunnel.map((row) => (
                  <div key={row.stage} className="grid grid-cols-[44px_minmax(0,1fr)_84px] items-center gap-3 text-xs">
                    <span className="font-medium">{row.stage}</span>
                    <Progress value={row.pct} aria-label={`${row.stage} 비중`} />
                    <span className="text-right font-mono text-[11px] text-muted-foreground tabular-nums">
                      {row.amount}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Bottom Accounts + Opportunities */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>주요 거래처</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col divide-y divide-border">
                {crmAccounts.map((acc) => (
                  <div key={acc.name} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{acc.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{acc.info}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold tabular-nums">{acc.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>진행 중인 기회</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col divide-y divide-border">
                {crmOpportunities.map((opp) => (
                  <div key={opp.title} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{opp.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{opp.meta}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Badge variant="soft" className="h-5 px-1.5 text-[10px] tabular-nums">
                        {opp.badge}
                      </Badge>
                      <span className="font-mono text-xs font-semibold tabular-nums">{opp.value}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. FinancesPreview                                                         */
/* -------------------------------------------------------------------------- */

const financeSeriesByRange = {
  "1d": [
    { label: "09시", value: 5340 },
    { label: "10시", value: 5368 },
    { label: "11시", value: 5351 },
    { label: "12시", value: 5385 },
    { label: "13시", value: 5374 },
    { label: "14시", value: 5362 },
    { label: "15시", value: 5394 },
    { label: "16시", value: 5380 },
    { label: "17시", value: 5408 },
    { label: "18시", value: 5416 },
    { label: "19시", value: 5399 },
    { label: "20시", value: 5421 },
    { label: "21시", value: 5427 },
  ],
  "1w": [
    { label: "월", value: 5190 },
    { label: "월오후", value: 5235 },
    { label: "화", value: 5212 },
    { label: "화오후", value: 5268 },
    { label: "수", value: 5240 },
    { label: "수오후", value: 5295 },
    { label: "목", value: 5318 },
    { label: "목오후", value: 5289 },
    { label: "금", value: 5354 },
    { label: "토", value: 5392 },
    { label: "일", value: 5427 },
  ],
  "1m": [
    { label: "1일", value: 4920 },
    { label: "3일", value: 5045 },
    { label: "5일", value: 5060 },
    { label: "7일", value: 4910 },
    { label: "9일", value: 5085 },
    { label: "11일", value: 5175 },
    { label: "13일", value: 5120 },
    { label: "15일", value: 5055 },
    { label: "17일", value: 5315 },
    { label: "19일", value: 5340 },
    { label: "21일", value: 5290 },
    { label: "23일", value: 5402 },
    { label: "25일", value: 5330 },
    { label: "27일", value: 5410 },
    { label: "28일", value: 5427 },
  ],
  "3m": [
    { label: "9월초", value: 4380 },
    { label: "9월중", value: 4520 },
    { label: "9월말", value: 4460 },
    { label: "10월초", value: 4710 },
    { label: "10월중", value: 4890 },
    { label: "10월말", value: 4820 },
    { label: "11월초", value: 5040 },
    { label: "11월중", value: 5210 },
    { label: "11월말", value: 5180 },
    { label: "12월초", value: 5427 },
  ],
  "1y": [
    { label: "1월", value: 3620 },
    { label: "2월", value: 3780 },
    { label: "3월", value: 3910 },
    { label: "4월", value: 4180 },
    { label: "5월", value: 4090 },
    { label: "6월", value: 4350 },
    { label: "7월", value: 4590 },
    { label: "8월", value: 4720 },
    { label: "9월", value: 4680 },
    { label: "10월", value: 5040 },
    { label: "11월", value: 5260 },
    { label: "12월", value: 5427 },
  ],
  all: [
    { label: "2023", value: 2150 },
    { label: "2023하", value: 2680 },
    { label: "2024", value: 3340 },
    { label: "2024하", value: 3920 },
    { label: "2025", value: 4610 },
    { label: "2025하", value: 4980 },
    { label: "2026", value: 5427 },
  ],
} as const

const financeDeltaByRange = {
  "1d": "↑ +1.62%",
  "1w": "↑ +4.56%",
  "1m": "↑ +8.16%",
  "3m": "↑ +23.9%",
  "1y": "↑ +49.9%",
  all: "↑ +152.4%",
} as const

const financeChartConfig = {
  value: { label: "평가금액(만원)", color: "var(--chart-1)" },
} satisfies ChartConfig

const financeHoldings = [
  {
    ticker: "BTC",
    name: "비트코인",
    value: "₩12,838,400",
    change: "↑ +2.34%",
    up: true,
    spark: [42, 46, 44, 51, 49, 55, 58],
  },
  {
    ticker: "USDC",
    name: "유에스디코인",
    value: "₩20,872,500",
    change: "↑ +0.01%",
    up: true,
    spark: [49, 51, 50, 51, 50, 52, 51],
  },
  {
    ticker: "ETH",
    name: "이더리움",
    value: "₩10,872,500",
    change: "↓ -1.12%",
    up: false,
    spark: [58, 54, 56, 51, 52, 48, 47],
  },
  {
    ticker: "SOL",
    name: "솔라나",
    value: "₩5,955,400",
    change: "↑ +4.72%",
    up: true,
    spark: [36, 41, 39, 46, 48, 53, 59],
  },
  {
    ticker: "KRW",
    name: "원화 예수금",
    value: "₩3,736,000",
    change: "0.00%",
    up: true,
    spark: [50, 50, 50, 50, 50, 50, 50],
  },
] as const

const financeTxns = [
  {
    id: "0xaa2bf905d3…",
    type: "계약 실행",
    asset: "ETH",
    qty: "0.1231 ETH",
    value: "₩320,650",
    date: "12월 3일 · 12:32",
    order: 4,
  },
  {
    id: "0xbb4e0d712f…",
    type: "입금",
    asset: "USDC",
    qty: "500.00 USDC",
    value: "₩680,000",
    date: "12월 2일 · 11:43",
    order: 3,
  },
  {
    id: "0xcc1a2f4e39…",
    type: "출금",
    asset: "ETH",
    qty: "1.4200 ETH",
    value: "₩3,384,100",
    date: "11월 28일 · 08:14",
    order: 2,
  },
  {
    id: "0xdd6b5a1635…",
    type: "교환",
    asset: "BTC",
    qty: "0.1543 BTC",
    value: "₩9,385,220",
    date: "11월 25일 · 18:21",
    order: 1,
  },
] as const

function renderTxnBadge(type: (typeof financeTxns)[number]["type"]) {
  if (type === "입금") {
    return (
      <Badge variant="success" className="gap-1 text-[11px]">
        <ArrowDownLeft className="size-3" aria-hidden /> {type}
      </Badge>
    )
  }
  if (type === "출금") {
    return (
      <Badge variant="outline" className="gap-1 text-[11px]">
        <ArrowUpRight className="size-3" aria-hidden /> {type}
      </Badge>
    )
  }
  if (type === "교환") {
    return (
      <Badge variant="soft" className="gap-1 text-[11px]">
        <ArrowLeftRight className="size-3" aria-hidden /> {type}
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="gap-1 text-[11px]">
      <FileCode2 className="size-3" aria-hidden /> {type}
    </Badge>
  )
}

export function FinancesPreview() {
  const gradId = useId().replace(/:/g, "")
  const [nav, setNav] = useState("dashboard")
  const [range, setRange] = useState<"1d" | "1w" | "1m" | "3m" | "1y" | "all">("1m")
  const [sortAsc, setSortAsc] = useState(false)

  const sortedTxns = [...financeTxns].sort((a, b) => (sortAsc ? a.order - b.order : b.order - a.order))

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[204px_minmax(0,1fr)]">
        <aside className="hidden flex-col justify-between border-r border-border bg-surface-subtle/50 p-3 xl:flex">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5 rounded-xl px-2 py-1.5">
              <Avatar size="sm">
                <AvatarFallback>민</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">박민수</p>
                <p className="truncate text-[11px] text-muted-foreground">minsu@example.com</p>
              </div>
            </div>

            <nav aria-label="금융 메뉴" className="flex flex-col gap-1">
              {[
                { id: "dashboard", label: "대시보드", icon: Wallet },
                { id: "portfolio", label: "포트폴리오", icon: TrendingUp },
                { id: "spending", label: "지출", icon: CreditCard },
                { id: "txns", label: "거래 내역", icon: Receipt },
                { id: "earn", label: "수익", icon: Coins, badge: "신규" },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setNav(item.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                      nav === item.id
                        ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="size-3.5" aria-hidden />
                      <span>{item.label}</span>
                    </span>
                    {item.badge && (
                      <Badge variant="soft" className="h-4 px-1.5 text-[10px]">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

          <div className="border-t border-border px-2 pt-3 text-[11px] text-muted-foreground">
            연결된 지갑 2개
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
          {/* Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold tracking-tight sm:text-lg">자산 현황</h3>
              <Badge variant="outline" className="text-[11px]">
                예시 데이터
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm" variant="outline" onClick={() => toast.info("자산 교환 화면 예시예요")}>
                <ArrowLeftRight /> 교환
              </Button>
              <Button size="sm" variant="outline" onClick={() => toast.info("입금 주소 복사 예시예요")}>
                <ArrowDownLeft /> 받기
              </Button>
              <Button size="sm" onClick={() => toast.success("보내기 화면 예시예요")}>
                <ArrowUpRight /> 보내기
              </Button>
            </div>
          </div>

          {/* 4 KPI tiles */}
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <Card size="sm">
              <CardContent className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">총 잔액</span>
                <span className="text-base font-bold tracking-tight tabular-nums sm:text-lg">₩54,274,800</span>
                <Badge variant="success" className="h-5 px-1.5 text-[10px] tabular-nums">
                  ↑ +5.32%
                </Badge>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardContent className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">24시간 변동</span>
                <span className="text-base font-bold tracking-tight tabular-nums sm:text-lg">+₩1,201,800</span>
                <Badge variant="success" className="h-5 px-1.5 text-[10px] tabular-nums">
                  ↑ +2.24%
                </Badge>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardContent className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">최고 수익 · SOL</span>
                <span className="text-base font-bold tracking-tight tabular-nums sm:text-lg">+4.72%</span>
                <span className="text-[11px] text-muted-foreground">보유 종목 5개</span>
              </CardContent>
            </Card>
            <Card size="sm">
              <CardContent className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs text-muted-foreground">목표 달성률</span>
                  <p className="mt-1 text-sm font-bold tabular-nums">₩7,000만 목표</p>
                </div>
                <ProgressCircle value={78} size="sm" variant="default" />
              </CardContent>
            </Card>
          </div>

          {/* Chart + Holdings */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Card>
              <CardHeader>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <CardTitle>포트폴리오 추이</CardTitle>
                    <CardDescription className="mt-1 flex items-center gap-2 text-lg font-bold text-foreground tabular-nums">
                      <span>₩54,274,800</span>
                      <Badge variant="success" className="h-5 px-1.5 text-[10px] font-medium">
                        {financeDeltaByRange[range]}
                      </Badge>
                    </CardDescription>
                  </div>
                  <div className="max-w-full overflow-x-auto pb-0.5">
                    <Tabs
                      value={range}
                      onValueChange={(v) => {
                        if (v === "1d" || v === "1w" || v === "1m" || v === "3m" || v === "1y" || v === "all") {
                          setRange(v)
                        }
                      }}
                    >
                      <TabsList>
                        {[
                          ["1d", "1일"],
                          ["1w", "1주"],
                          ["1m", "1개월"],
                          ["3m", "3개월"],
                          ["1y", "1년"],
                          ["all", "전체"],
                        ].map(([id, label]) => (
                          <TabsTrigger key={id} value={id} className="px-2 text-xs">
                            {label}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </Tabs>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ChartContainer config={financeChartConfig} className="aspect-auto h-52 w-full">
                  <AreaChart data={[...financeSeriesByRange[range]]}>
                    <defs>
                      <linearGradient id={`fin-area-${gradId}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} />
                    <YAxis
                      width={42}
                      tickLine={false}
                      axisLine={false}
                      domain={["dataMin - 150", "dataMax + 150"]}
                      tickFormatter={(v) => `${(Number(v) / 100).toFixed(0)}백만`}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="var(--color-value)"
                      fill={`url(#fin-area-${gradId})`}
                      strokeWidth={2}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>보유 자산</CardTitle>
                <CardAction>
                  <Badge variant="outline" className="tabular-nums">
                    5종목
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col divide-y divide-border">
                {financeHoldings.map((asset) => (
                  <div key={asset.ticker} className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-subtle font-mono text-[11px] font-bold">
                        {asset.ticker}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">{asset.name}</p>
                        <p className="font-mono text-[11px] text-muted-foreground">{asset.ticker}</p>
                      </div>
                    </div>

                    <MiniSparkline
                      points={asset.spark}
                      tone={asset.up ? "success" : "destructive"}
                      className="hidden h-7 w-16 shrink-0 sm:block"
                    />

                    <div className="shrink-0 text-right tabular-nums">
                      <p className="text-xs font-semibold">{asset.value}</p>
                      <p className={`text-[11px] font-medium ${asset.up ? "text-success" : "text-destructive"}`}>
                        {asset.change}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>최근 거래 내역</CardTitle>
                <Button size="xs" variant="ghost" onClick={() => setSortAsc((v) => !v)}>
                  <ArrowUpDown /> {sortAsc ? "오래된 순" : "최신 순"}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-xl border border-border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>거래 ID</TableHead>
                      <TableHead>유형</TableHead>
                      <TableHead>종목</TableHead>
                      <TableHead className="text-right">수량 · 금액</TableHead>
                      <TableHead className="text-right">일시</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sortedTxns.map((tx) => (
                      <TableRow key={tx.id}>
                        <TableCell className="font-mono text-xs text-muted-foreground">{tx.id}</TableCell>
                        <TableCell>{renderTxnBadge(tx.type)}</TableCell>
                        <TableCell className="font-mono text-xs font-medium">{tx.asset}</TableCell>
                        <TableCell className="text-right tabular-nums">
                          <span className="block font-mono text-xs font-semibold">{tx.qty}</span>
                          <span className="block font-mono text-[11px] text-muted-foreground">{tx.value}</span>
                        </TableCell>
                        <TableCell className="text-right text-xs text-muted-foreground tabular-nums">{tx.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
