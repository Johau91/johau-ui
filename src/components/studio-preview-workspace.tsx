import {
  Archive,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  FileCode2,
  FileText,
  Inbox,
  MailPlus,
  MessageSquarePlus,
  Monitor,
  Paperclip,
  RotateCcw,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader } from "@/components/ui/message"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { ProgressCircle } from "@/components/ui/progress-circle"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tag, TagGroup } from "@/components/ui/tag-group"
import { Textarea } from "@/components/ui/textarea"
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

/* -------------------------------------------------------------------------- */
/* 1. MailPreview                                                             */
/* -------------------------------------------------------------------------- */

type MailLabel = "업무" | "개인" | "결제" | "긴급"

type MailThread = {
  id: string
  sender: string
  initial: string
  avatarTone: string
  email: string
  time: string
  subject: string
  preview: string
  body: string[]
  folder: "inbox" | "sent" | "archive"
  label: MailLabel
  unread: boolean
  starred: boolean
  attachment?: { name: string; size: string }
  replies: { id: string; text: string; time: string }[]
}

const MAIL_LABEL_DOT: Record<MailLabel, string> = {
  업무: "bg-primary",
  개인: "bg-muted-foreground",
  결제: "bg-warning",
  긴급: "bg-destructive",
}

const initialMailThreads: MailThread[] = [
  {
    id: "m1",
    sender: "이도현",
    initial: "도",
    avatarTone: "bg-primary/15 text-primary",
    email: "dohyun@example.com",
    time: "오전 10:21",
    subject: "런칭 체크리스트 + 최종 확인",
    preview: "화요일 24시 배포 전까지 꼭 점검해야 할 세 가지 항목을 정리했습니다.",
    body: [
      "안녕하세요 하유님,",
      "이번 주 화요일 배포 일정에 맞춰 디자인 토큰, 모바일 가로 넘침, 그리고 정적 프리렌더 결과를 모두 확인했습니다.",
      "첨부한 체크리스트 문서 확인 후 승인 주시면 바로 배포 스크립트를 실행하겠습니다.",
    ],
    folder: "inbox",
    label: "업무",
    unread: true,
    starred: true,
    attachment: { name: "launch-checklist-v2.pdf", size: "1.4 MB" },
    replies: [],
  },
  {
    id: "m2",
    sender: "클라우드 결제팀",
    initial: "결",
    avatarTone: "bg-warning/20 text-warning-foreground dark:text-warning",
    email: "billing@cloud.example",
    time: "어제",
    subject: "청구서 INV-0241 결제 예정 안내",
    preview: "이번 달 사용 요금 ₩245,000이 내일 자동 결제될 예정입니다.",
    body: [
      "안녕하세요,",
      "청구서 번호 INV-0241(₩245,000)의 자동 이체가 내일 오전 9시에 진행됩니다.",
      "세금계산서 또는 영수증 PDF는 대시보드 결제 내역에서 내려받으실 수 있습니다.",
    ],
    folder: "inbox",
    label: "결제",
    unread: true,
    starred: false,
    attachment: { name: "INV-0241.pdf", size: "420 KB" },
    replies: [],
  },
  {
    id: "m3",
    sender: "박서연",
    initial: "서",
    avatarTone: "bg-destructive/15 text-destructive",
    email: "seoyeon@example.com",
    time: "11월 29일",
    subject: "모바일 화면 320px 간격 리뷰 요청",
    preview: "작은 화면에서 탭 메뉴가 줄바꿈되지 않도록 스크롤 래퍼를 적용해 두었어요.",
    body: [
      "하유님, 안녕하세요!",
      "320px·375px 폭에서 버튼과 탭 바가 두 줄로 깨지지 않게 정리했습니다.",
      "시간 되실 때 스튜디오 프리뷰에서 한 번 확인해 주세요.",
    ],
    folder: "inbox",
    label: "긴급",
    unread: false,
    starred: true,
    replies: [],
  },
  {
    id: "m4",
    sender: "정우진",
    initial: "우",
    avatarTone: "bg-success/15 text-success",
    email: "woojin@example.com",
    time: "11월 27일",
    subject: "PR #242 디자인 토큰 정리 리뷰 요청",
    preview: "Tailwind v4 변수 매핑과 다크 모드 명도 대비 점검 결과를 공유합니다.",
    body: [
      "PR #242에서 시맨틱 변수 네이밍을 정리했습니다.",
      "라이트·다크 모드 모두 글자 대비 4.5:1 이상 확인했습니다.",
    ],
    folder: "inbox",
    label: "업무",
    unread: true,
    starred: false,
    replies: [],
  },
  {
    id: "m5",
    sender: "최수아",
    initial: "수",
    avatarTone: "bg-accent text-accent-foreground",
    email: "sua@example.com",
    time: "11월 25일",
    subject: "주간 디자인 시스템 작업 요약",
    preview: "완료된 항목 8건과 다음 주 확정 예정인 3건을 묶어 보냅니다.",
    body: [
      "이번 주 완료 항목 8건, 다음 주 예정 항목 3건을 정리했습니다.",
      "월요일 오전 10시 30분 15분 싱크에서 우선순위를 맞춰 보겠습니다.",
    ],
    folder: "inbox",
    label: "개인",
    unread: false,
    starred: false,
    replies: [],
  },
  {
    id: "m6",
    sender: "김민지",
    initial: "민",
    avatarTone: "bg-secondary text-secondary-foreground",
    email: "minji@example.com",
    time: "11월 24일",
    subject: "요청하신 SVG 아이콘 세트 전달",
    preview: "24px 격자 기준 선 굵기 1.75px로 맞춘 아이콘 파일 묶음입니다.",
    body: [
      "요청하신 신규 컴포넌트용 아이콘 12종 전달드립니다.",
      "currentColor 기준으로 정리해 다크 모드에서도 별도 수정 없이 동작합니다.",
    ],
    folder: "archive",
    label: "업무",
    unread: false,
    starred: false,
    replies: [],
  },
]

const folderItems = [
  { id: "inbox", label: "받은편지함", icon: Inbox },
  { id: "starred", label: "중요", icon: Star },
  { id: "archive", label: "보관함", icon: Archive },
] as const

export function MailPreview() {
  const [threads, setThreads] = useState<MailThread[]>(initialMailThreads)
  const [folder, setFolder] = useState<"inbox" | "starred" | "archive" | `label-${MailLabel}`>("inbox")
  const [query, setQuery] = useState("")
  const [selectedId, setSelectedId] = useState("m1")
  const [replyText, setReplyText] = useState("")

  const q = query.trim().toLowerCase()
  const filtered = threads.filter((t) => {
    const matchesFolder =
      folder === "starred"
        ? t.starred
        : folder === "inbox"
          ? t.folder === "inbox"
          : folder === "archive"
            ? t.folder === "archive"
            : folder.startsWith("label-")
              ? t.label === folder.replace("label-", "")
              : true
    const matchesQuery =
      !q ||
      t.sender.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q) ||
      t.preview.toLowerCase().includes(q)
    return matchesFolder && matchesQuery
  })

  const activeIndex = Math.max(0, filtered.findIndex((t) => t.id === selectedId))
  const activeThread = filtered.at(activeIndex) ?? threads.at(0)

  const selectThread = (id: string) => {
    setSelectedId(id)
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: false } : t)))
  }

  const toggleStar = (id: string) => {
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)))
  }

  const archiveThread = (id: string) => {
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, folder: "archive" } : t)))
    toast.success("메일을 보관함으로 옮겼어요")
  }

  const stepThread = (delta: -1 | 1) => {
    if (filtered.length <= 1) return
    const nextIdx = Math.min(filtered.length - 1, Math.max(0, activeIndex + delta))
    const target = filtered.at(nextIdx)
    if (target) selectThread(target.id)
  }

  const sendReply = () => {
    const trimmed = replyText.trim()
    if (!trimmed || !activeThread) return
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              replies: [...t.replies, { id: `r-${t.replies.length + 1}`, text: trimmed, time: "방금" }],
            }
          : t
      )
    )
    setReplyText("")
    toast.success("답장을 보냈어요")
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      {/* Mobile / Tablet compact folder bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-border bg-surface-subtle/50 px-3 py-2 lg:hidden">
        {folderItems.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFolder(f.id)}
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              folder === f.id
                ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
        {(["업무", "개인", "결제", "긴급"] as const).map((lbl) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setFolder(`label-${lbl}`)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              folder === `label-${lbl}`
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span className={`size-1.5 rounded-full ${MAIL_LABEL_DOT[lbl]}`} aria-hidden />
            #{lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[184px_276px_minmax(0,1fr)]">
        {/* Left folder rail */}
        <aside className="hidden flex-col justify-between border-r border-border bg-surface-subtle/50 p-3 lg:flex">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5 px-2 py-1">
              <Avatar size="sm">
                <AvatarFallback>하</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">조하유</p>
                <p className="truncate text-[11px] text-muted-foreground">hello@example.com</p>
              </div>
            </div>

            <nav aria-label="메일함 폴더" className="flex flex-col gap-1">
              {folderItems.map((item) => {
                const Icon = item.icon
                const count =
                  item.id === "inbox"
                    ? threads.filter((t) => t.folder === "inbox" && t.unread).length
                    : item.id === "starred"
                      ? threads.filter((t) => t.starred).length
                      : threads.filter((t) => t.folder === "archive").length
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFolder(item.id)}
                    className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition-colors ${
                      folder === item.id
                        ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="size-3.5" aria-hidden />
                      <span>{item.label}</span>
                    </span>
                    {count > 0 && (
                      <span className="font-mono text-[11px] text-muted-foreground tabular-nums">{count}</span>
                    )}
                  </button>
                )
              })}

              <p className="mt-3 px-2.5 text-[11px] font-medium text-muted-foreground">라벨</p>
              {(["업무", "개인", "결제", "긴급"] as const).map((lbl) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setFolder(`label-${lbl}`)}
                  className={`flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    folder === `label-${lbl}`
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  <span className={`size-2 rounded-full ${MAIL_LABEL_DOT[lbl]}`} aria-hidden />
                  <span>{lbl}</span>
                </button>
              ))}
            </nav>
          </div>

          <Button size="sm" className="w-full rounded-full" onClick={() => toast.info("새 메일 작성 창 예시예요")}>
            <MailPlus /> 새 메일
          </Button>
        </aside>

        {/* Thread list */}
        <div className="flex min-w-0 flex-col border-b border-border lg:border-r lg:border-b-0">
          <div className="border-b border-border p-3">
            <SearchField value={query} onValueChange={setQuery} placeholder="메일 검색…" />
          </div>
          <div className="flex flex-col divide-y divide-border">
            {filtered.length === 0 ? (
              <p className="p-6 text-center text-xs text-muted-foreground">해당 조건의 메일이 없어요.</p>
            ) : (
              filtered.map((item) => {
                const selected = activeThread?.id === item.id
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-2.5 p-3 transition-colors ${
                      selected ? "bg-accent/45" : "hover:bg-surface-subtle/70"
                    }`}
                  >
                    <Avatar size="sm" className="mt-0.5 shrink-0">
                      <AvatarFallback className={item.avatarTone}>{item.initial}</AvatarFallback>
                    </Avatar>
                    <button
                      type="button"
                      onClick={() => selectThread(item.id)}
                      className="min-w-0 flex-1 text-left focus-visible:outline-none"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-semibold">{item.sender}</span>
                        <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-muted-foreground tabular-nums">
                          <span>{item.time}</span>
                          {item.unread && (
                            <span className="size-1.5 rounded-full bg-primary" aria-label="안 읽음" />
                          )}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-medium text-foreground">{item.subject}</p>
                      <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                        {item.preview}
                      </p>
                    </button>
                    <button
                      type="button"
                      aria-label={item.starred ? "중요 표시 해제" : "중요 표시"}
                      onClick={() => toggleStar(item.id)}
                      className="mt-0.5 shrink-0 rounded-md p-1 text-muted-foreground hover:bg-surface-subtle hover:text-foreground"
                    >
                      <Star className={`size-3.5 ${item.starred ? "fill-warning text-warning" : ""}`} />
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Reader pane */}
        {activeThread && (
          <div className="flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5">
            <div className="flex flex-col gap-4">
              {/* Top reader toolbar */}
              <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
                <div className="flex items-center gap-1">
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    aria-label="메일 삭제"
                    onClick={() => toast.info("휴지통 이동 예시예요")}
                  >
                    <Trash2 />
                  </Button>
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    aria-label="메일 보관"
                    onClick={() => archiveThread(activeThread.id)}
                  >
                    <Archive />
                  </Button>
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    aria-label="중요 별표 전환"
                    onClick={() => toggleStar(activeThread.id)}
                  >
                    <Star className={activeThread.starred ? "fill-warning text-warning" : ""} />
                  </Button>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {filtered.length > 0 ? `${activeIndex + 1} / ${filtered.length}` : "1 / 1"}
                  </span>
                  <Button
                    size="icon-xs"
                    variant="outline"
                    aria-label="이전 메일"
                    disabled={activeIndex <= 0}
                    onClick={() => stepThread(-1)}
                  >
                    <ArrowLeft />
                  </Button>
                  <Button
                    size="icon-xs"
                    variant="outline"
                    aria-label="다음 메일"
                    disabled={activeIndex >= filtered.length - 1}
                    onClick={() => stepThread(1)}
                  >
                    <ArrowRight />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border pb-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold tracking-tight">{activeThread.subject}</h3>
                    <Badge variant="soft" className="text-[11px]">
                      {activeThread.label}
                    </Badge>
                    <Badge variant="outline" className="text-[11px]">
                      예시 데이터
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5">
                    <Avatar size="sm">
                      <AvatarFallback className={activeThread.avatarTone}>{activeThread.initial}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 text-xs">
                      <span className="font-semibold">{activeThread.sender}</span>{" "}
                      <span className="text-muted-foreground">&lt;{activeThread.email}&gt;</span>
                    </div>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">{activeThread.time}</span>
              </div>

              <div className="flex flex-col gap-3 text-sm leading-relaxed text-foreground/90">
                {activeThread.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {activeThread.attachment && (
                <AttachmentGroup>
                  <Attachment size="sm">
                    <AttachmentMedia>
                      <Paperclip />
                    </AttachmentMedia>
                    <AttachmentContent>
                      <AttachmentTitle>{activeThread.attachment.name}</AttachmentTitle>
                      <AttachmentDescription>{activeThread.attachment.size}</AttachmentDescription>
                    </AttachmentContent>
                  </Attachment>
                </AttachmentGroup>
              )}

              {activeThread.replies.length > 0 && (
                <div className="flex flex-col gap-2 border-t border-border pt-3">
                  {activeThread.replies.map((r) => (
                    <div key={r.id} className="rounded-xl bg-surface-subtle px-3.5 py-2.5 text-xs">
                      <div className="mb-1 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="font-semibold text-foreground">나 (보낸 답장)</span>
                        <span>{r.time}</span>
                      </div>
                      <p className="leading-relaxed text-foreground">{r.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-3">
              <Textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !e.nativeEvent.isComposing) {
                    e.preventDefault()
                    sendReply()
                  }
                }}
                placeholder={`${activeThread.sender}님에게 빠른 답장을 남겨 보세요…`}
                className="min-h-20"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-muted-foreground">⌘ + Enter로 바로 전송</span>
                <Button size="sm" onClick={sendReply} disabled={!replyText.trim()}>
                  <Send /> 답장 보내기
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. ChatPreview                                                             */
/* -------------------------------------------------------------------------- */

const chatCodeSample = `export type ChatStatus = "ready" | "streaming" | "submitted"`

const chatModels = [
  { value: "claude-sonnet", label: "Claude Sonnet" },
  { value: "gpt-5", label: "GPT-5" },
  { value: "gemini-pro", label: "Gemini Pro" },
]

const recentThreads = [
  "AI 채팅 부품 쇼케이스",
  "3분기 런칭 체크리스트",
  "홈페이지 문구 다듬기",
  "주간 팀 업무 요약",
] as const

export function ChatPreview() {
  const highlighted = useHighlightedCode(chatCodeSample, "ts")
  const [activeThread, setActiveThread] = useState<string>(recentThreads[0])
  const [model, setModel] = useState("claude-sonnet")
  const [approval, setApproval] = useState<"pending" | "approved" | "rejected">("pending")
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null)
  const [streamingPreview, setStreamingPreview] = useState(false)
  const [promptInput, setPromptInput] = useState("")
  const [extraMessages, setExtraMessages] = useState<{ id: string; role: "user" | "ai"; text: string }[]>([])

  const sendPrompt = () => {
    const text = promptInput.trim()
    if (!text) return
    const nextIdx = extraMessages.length + 1
    setExtraMessages((prev) => [
      ...prev,
      { id: `u-${nextIdx}`, role: "user", text },
      {
        id: `a-${nextIdx}`,
        role: "ai",
        text: `'${text}' 요청을 확인했어요. 현재 스튜디오 토큰과 Base UI 규칙에 맞춰 바로 조립할 수 있습니다.`,
      },
    ])
    setPromptInput("")
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      <div className="grid grid-cols-[minmax(0,1fr)] xl:grid-cols-[216px_minmax(0,1fr)]">
        <aside className="hidden flex-col justify-between border-r border-border bg-surface-subtle/50 p-3 xl:flex">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 px-1.5 py-1">
              <Avatar size="sm">
                <AvatarFallback>하</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">조하유</p>
                <p className="truncate text-[11px] text-muted-foreground">hello@example.com</p>
              </div>
            </div>

            <Button
              size="sm"
              variant="outline"
              className="w-full"
              onClick={() => {
                setActiveThread("새 대화")
                setExtraMessages([])
              }}
            >
              <MessageSquarePlus /> 새 대화
            </Button>

            <div className="flex flex-col gap-1 pt-1">
              <span className="px-2 text-[11px] font-medium text-muted-foreground">최근 대화</span>
              {recentThreads.map((title) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => setActiveThread(title)}
                  className={`truncate rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    activeThread === title
                      ? "bg-card text-foreground shadow-[var(--shadow-control)]"
                      : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  {title}
                </button>
              ))}
            </div>
          </div>

          <p className="border-t border-border px-2 pt-3 text-[11px] text-muted-foreground">MCP · 레지스트리 연결됨</p>
        </aside>

        <div className="flex min-w-0 flex-col">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-2">
              <h3 className="truncate text-sm font-bold sm:text-base">{activeThread}</h3>
              <Badge variant="outline" className="text-[11px]">
                예시 대화
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="xs"
                variant={streamingPreview ? "soft" : "outline"}
                onClick={() => setStreamingPreview((v) => !v)}
              >
                응답 대기 미리보기
              </Button>
              <Button size="xs" variant="outline" onClick={() => toast.success("대화 링크를 복사했어요")}>
                <Share2 /> 공유
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-5 p-4 sm:p-5">
            <Message align="end">
              <MessageContent>
                <BubbleGroup>
                  <Bubble align="end">
                    <BubbleContent>추론 과정, 코드 블록, 도구 승인 흐름을 한 번에 보여줘.</BubbleContent>
                  </Bubble>
                </BubbleGroup>
              </MessageContent>
            </Message>

            <Message>
              <MessageAvatar className="size-8 self-start translate-y-0!">
                <Avatar className="size-8">
                  <AvatarFallback>AI</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent className="min-w-0 flex-1 gap-3">
                <MessageHeader className="px-0">johau 어시스턴트</MessageHeader>

                <Trace>
                  <TraceCollapsible defaultOpen>
                    <TraceCollapsibleTrigger>
                      <TraceLine>
                        <TraceIcon>
                          <CheckCircle2 className="text-success" />
                        </TraceIcon>
                        <TraceTitle>4초 생각함</TraceTitle>
                        <TraceDescription>토큰·컴포넌트 설계 검토</TraceDescription>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      시맨틱 토큰과 Base UI 접근성 규칙을 확인한 뒤 핵심 부품 3개를 조합했습니다.
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>

                <BubbleGroup>
                  <Bubble variant="secondary">
                    <BubbleContent>
                      상태 타입 정의와 함께 실행 승인 카드·첨부 미리보기를 구성할 수 있어요.
                    </BubbleContent>
                  </Bubble>
                </BubbleGroup>

                <CodeBlock size="sm">
                  <CodeBlockHeader>
                    <CodeBlockTitle>
                      <FileCode2 /> chat-status.ts
                    </CodeBlockTitle>
                    <CodeBlockActions>
                      <CodeBlockCopyButton value={chatCodeSample} />
                    </CodeBlockActions>
                  </CodeBlockHeader>
                  <CodeBlockContent lineNumbers>
                    {highlighted.map((line, index) => (
                      <CodeBlockLine key={index}>{line}</CodeBlockLine>
                    ))}
                  </CodeBlockContent>
                </CodeBlock>

                {/* Interactive tool approval card */}
                <Card size="sm" className="border-border bg-surface-subtle/60">
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold">도구 실행 승인 필요: sendEmail</span>
                      {approval === "approved" && (
                        <Badge variant="success" className="text-[11px]">
                          <Check /> 승인됨
                        </Badge>
                      )}
                      {approval === "rejected" && (
                        <Badge variant="destructive" className="text-[11px]">
                          거절됨
                        </Badge>
                      )}
                    </div>
                    <pre className="overflow-x-auto rounded-lg border border-border bg-card p-2.5 font-mono text-[11px] text-muted-foreground">
                      <code>{`{"to":"team@example.com","subject":"디자인 시스템 업데이트"}`}</code>
                    </pre>
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => {
                          setApproval("rejected")
                          toast.info("도구 실행을 거절했어요")
                        }}
                      >
                        거절
                      </Button>
                      <Button
                        size="xs"
                        onClick={() => {
                          setApproval("approved")
                          toast.success("도구 실행을 승인했어요")
                        }}
                      >
                        승인
                      </Button>
                      {approval !== "pending" && (
                        <Button size="xs" variant="ghost" onClick={() => setApproval("pending")}>
                          초기화
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <AttachmentGroup>
                  <Attachment size="sm">
                    <AttachmentMedia>
                      <FileText />
                    </AttachmentMedia>
                    <AttachmentContent>
                      <AttachmentTitle>dashboard-wireframe.png</AttachmentTitle>
                      <AttachmentDescription>참고 시안 · 840 KB</AttachmentDescription>
                    </AttachmentContent>
                  </Attachment>
                </AttachmentGroup>

                <TagGroup aria-label="참고 출처">
                  <Tag variant="soft">3개 출처</Tag>
                  <Tag variant="outline">button.json</Tag>
                  <Tag variant="outline">trace.json</Tag>
                </TagGroup>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1">
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={async () => {
                        await navigator.clipboard.writeText(chatCodeSample)
                        toast.success("답변 코드를 복사했어요")
                      }}
                    >
                      <Copy /> 복사
                    </Button>
                    <Button
                      size="xs"
                      variant="ghost"
                      onClick={() => toast.info("새 응답을 생성하는 예시예요")}
                    >
                      <RotateCcw /> 다시 생성
                    </Button>
                    <Button
                      size="icon-xs"
                      variant={feedback === "up" ? "soft" : "ghost"}
                      aria-label="도움이 됨"
                      aria-pressed={feedback === "up"}
                      onClick={() => setFeedback((cur) => (cur === "up" ? null : "up"))}
                    >
                      <ThumbsUp />
                    </Button>
                    <Button
                      size="icon-xs"
                      variant={feedback === "down" ? "destructive" : "ghost"}
                      aria-label="아쉬움"
                      aria-pressed={feedback === "down"}
                      onClick={() => setFeedback((cur) => (cur === "down" ? null : "down"))}
                    >
                      <ThumbsDown />
                    </Button>
                  </div>
                  <MessageFooter className="px-0">방금 응답</MessageFooter>
                </div>
              </MessageContent>
            </Message>

            {streamingPreview && (
              <Message>
                <MessageAvatar className="size-8 self-start translate-y-0!">
                  <Avatar className="size-8">
                    <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                </MessageAvatar>
                <MessageContent className="min-w-0 flex-1 gap-2">
                  <MessageHeader className="px-0">응답 작성 중…</MessageHeader>
                  <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface-subtle/70 p-3.5">
                    <Skeleton className="h-3 w-4/5" />
                    <Skeleton className="h-3 w-2/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </MessageContent>
              </Message>
            )}

            {extraMessages.map((msg) =>
              msg.role === "user" ? (
                <Message key={msg.id} align="end">
                  <MessageContent>
                    <BubbleGroup>
                      <Bubble align="end">
                        <BubbleContent>{msg.text}</BubbleContent>
                      </Bubble>
                    </BubbleGroup>
                  </MessageContent>
                </Message>
              ) : (
                <Message key={msg.id}>
                  <MessageAvatar className="size-8">
                    <Avatar className="size-8">
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                  </MessageAvatar>
                  <MessageContent>
                    <MessageHeader>johau 어시스턴트</MessageHeader>
                    <BubbleGroup>
                      <Bubble variant="secondary">
                        <BubbleContent>{msg.text}</BubbleContent>
                      </Bubble>
                    </BubbleGroup>
                  </MessageContent>
                </Message>
              )
            )}
          </div>

          {/* Prompt Composer */}
          <div className="border-t border-border bg-surface-subtle/40 p-3 sm:p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Select items={chatModels} value={model} onValueChange={(v) => v && setModel(v)}>
                <SelectTrigger size="sm" className="w-full sm:w-40" aria-label="AI 모델 선택">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {chatModels.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <Input
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                      e.preventDefault()
                      sendPrompt()
                    }
                  }}
                  placeholder="원하는 UI 조합을 입력해 보세요…"
                  aria-label="채팅 입력"
                />
                <Button size="sm" onClick={sendPrompt} disabled={!promptInput.trim()}>
                  <Send /> 전송
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. SettingsPreview                                                         */
/* -------------------------------------------------------------------------- */

const initialSessions = [
  { id: "s1", device: "macOS Chrome · 서울", active: "현재 접속 중", mobile: false },
  { id: "s2", device: "iOS Safari · 서울", active: "2시간 전", mobile: true },
]

export function SettingsPreview() {
  const [name, setName] = useState("조하유")
  const [email, setEmail] = useState("hello@example.com")
  const [bio, setBio] = useState("TanStack Start + Base UI 기반으로 웹 서비스와 디자인 시스템을 만듭니다.")
  const [roles, setRoles] = useState<string[]>(["디자인", "프론트엔드"])
  const [notifyPush, setNotifyPush] = useState(true)
  const [notifyDigest, setNotifyDigest] = useState(true)
  const [notifyAlert, setNotifyAlert] = useState(false)
  const [sessions, setSessions] = useState(initialSessions)
  const [yearly, setYearly] = useState(true)
  const [activePlan, setActivePlan] = useState("pro")

  const toggleRole = (r: string) => {
    setRoles((prev) => (prev.includes(r) ? prev.filter((item) => item !== r) : [...prev, r]))
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-[var(--shadow-card)]">
      <div className="flex flex-col gap-4 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold tracking-tight sm:text-lg">워크스페이스 설정</h3>
              <Badge variant="outline" className="text-[11px]">
                예시 데이터
              </Badge>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">계정 정보, 보안 알림, 요금제와 사용량을 관리합니다.</p>
          </div>
        </div>

        <Tabs defaultValue="profile">
          <div className="max-w-full overflow-x-auto pb-0.5">
            <TabsList>
              <TabsTrigger value="profile">프로필</TabsTrigger>
              <TabsTrigger value="security">보안 · 알림</TabsTrigger>
              <TabsTrigger value="billing">요금제 · 사용량</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="profile" className="pt-3">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar size="lg">
                    <AvatarFallback>하</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle>{name || "이름 없음"}</CardTitle>
                    <CardDescription>{email}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="set-name">이름</FieldLabel>
                    <Input id="set-name" value={name} onChange={(e) => setName(e.target.value)} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="set-email">이메일</FieldLabel>
                    <Input id="set-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="set-bio">소개</FieldLabel>
                  <Textarea id="set-bio" value={bio} onChange={(e) => setBio(e.target.value)} />
                </Field>

                <Field>
                  <FieldLabel>담당 역할</FieldLabel>
                  <TagGroup aria-label="담당 역할 선택">
                    {["디자인", "프론트엔드", "제품 기획", "운영"].map((role) => (
                      <Tag key={role} selected={roles.includes(role)} onSelect={() => toggleRole(role)}>
                        {role}
                      </Tag>
                    ))}
                  </TagGroup>
                </Field>
              </CardContent>
              <CardFooter className="justify-end">
                <Button size="sm" onClick={() => toast.success("프로필 설정을 저장했어요")}>
                  변경 저장
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="flex flex-col gap-4 pt-3">
            <Alert variant="success">
              <ShieldCheck />
              <AlertTitle>2단계 인증이 켜져 있어요</AlertTitle>
              <AlertDescription>인증 앱으로 로그인을 한 번 더 보호하고 있습니다.</AlertDescription>
            </Alert>

            <Card>
              <CardHeader>
                <CardTitle>알림 수신 설정</CardTitle>
                <CardDescription>중요한 변경과 주간 요약 알림을 조절합니다.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col divide-y divide-border">
                {[
                  {
                    id: "push",
                    title: "실시간 푸시 알림",
                    desc: "멘션과 승인 요청이 오면 바로 알려 드려요",
                    checked: notifyPush,
                    onChange: setNotifyPush,
                  },
                  {
                    id: "digest",
                    title: "주간 리포트 요약",
                    desc: "매주 월요일 아침 주요 지표를 메일로 받아요",
                    checked: notifyDigest,
                    onChange: setNotifyDigest,
                  },
                  {
                    id: "alert",
                    title: "사용량 80% 도달 경고",
                    desc: "할당량 소진 전에 미리 알림을 띄워 드려요",
                    checked: notifyAlert,
                    onChange: setNotifyAlert,
                  },
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <label htmlFor={`set-sw-${item.id}`} className="block cursor-pointer text-sm font-medium">
                        {item.title}
                      </label>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                    <Switch id={`set-sw-${item.id}`} checked={item.checked} onCheckedChange={item.onChange} />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>활성 세션</CardTitle>
                <CardDescription>최근 로그인된 기기 목록입니다.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col divide-y divide-border">
                {sessions.length === 0 ? (
                  <p className="py-2 text-xs text-muted-foreground">열려 있는 다른 기기 세션이 없어요.</p>
                ) : (
                  sessions.map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                      <div className="flex min-w-0 items-center gap-2.5">
                        {s.mobile ? (
                          <Smartphone className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                        ) : (
                          <Monitor className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold">{s.device}</p>
                          <p className="text-[11px] text-muted-foreground">{s.active}</p>
                        </div>
                      </div>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => {
                          setSessions((prev) => prev.filter((item) => item.id !== s.id))
                          toast.success(`${s.device} 세션을 종료했어요`)
                        }}
                      >
                        <Trash2 /> 세션 종료
                      </Button>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing" className="flex flex-col gap-4 pt-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-subtle px-4 py-3">
              <div className="flex items-center gap-2 text-xs">
                <Sparkles className="size-4 text-primary" aria-hidden />
                <span className="font-semibold">결제 주기</span>
                <Badge variant="soft" className="text-[11px]">
                  연간 20% 할인
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className={!yearly ? "font-semibold text-foreground" : "text-muted-foreground"}>월간</span>
                <Switch checked={yearly} onCheckedChange={setYearly} aria-label="연간 결제 전환" />
                <span className={yearly ? "font-semibold text-foreground" : "text-muted-foreground"}>연간</span>
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
              {[
                {
                  id: "starter",
                  name: "스타터",
                  monthly: 0,
                  desc: "개인 사이드 프로젝트 시작용",
                  features: ["프로젝트 3개", "기본 컴포넌트 전체", "커뮤니티 지원"],
                },
                {
                  id: "pro",
                  name: "프로",
                  monthly: 19000,
                  popular: true,
                  desc: "실제 서비스 운영 및 배포",
                  features: ["프로젝트 무제한", "원격 MCP 연동", "우선 빌드 큐"],
                },
                {
                  id: "team",
                  name: "팀",
                  monthly: 49000,
                  desc: "디자이너·개발자 공동 작업",
                  features: ["팀원 10명 포함", "공유 토큰 관리", "전용 감사 로그"],
                },
              ].map((plan) => {
                const price = yearly ? Math.round(plan.monthly * 0.8) : plan.monthly
                const isCurrent = activePlan === plan.id
                return (
                  <Card key={plan.id} className={isCurrent ? "ring-primary/50" : undefined}>
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle>{plan.name}</CardTitle>
                        {plan.popular && <Badge variant="soft">추천</Badge>}
                      </div>
                      <CardDescription>{plan.desc}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                      <p className="text-2xl font-extrabold tracking-tight tabular-nums">
                        ₩{price.toLocaleString("ko-KR")}
                        <span className="text-xs font-normal text-muted-foreground"> / 월</span>
                      </p>
                      <Separator />
                      <ul className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <Check className="size-3.5 text-primary" aria-hidden />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button
                        size="sm"
                        variant={isCurrent ? "secondary" : "default"}
                        className="w-full"
                        onClick={() => {
                          setActivePlan(plan.id)
                          toast.success(`${plan.name} 요금제로 선택했어요`)
                        }}
                      >
                        {isCurrent ? "현재 사용 중" : "이 요금제 선택"}
                      </Button>
                    </CardFooter>
                  </Card>
                )
              })}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>이번 달 사용량</CardTitle>
                <CardDescription>예시 기준 할당량 대비 사용 현황입니다.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
                <div className="flex items-center gap-3">
                  <ProgressCircle value={68} size="lg" variant="default" />
                  <div>
                    <p className="text-sm font-semibold">전체 할당량</p>
                    <p className="text-xs text-muted-foreground tabular-nums">68% 사용 중</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <Progress value={68} aria-label="레지스트리 요청 수">
                    <ProgressLabel className="text-xs">레지스트리 요청</ProgressLabel>
                    <ProgressValue className="text-xs" />
                  </Progress>
                  <Progress value={42} aria-label="저장 공간">
                    <ProgressLabel className="text-xs">에셋 저장 공간</ProgressLabel>
                    <ProgressValue className="text-xs" />
                  </Progress>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
