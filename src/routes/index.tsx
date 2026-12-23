import { createFileRoute } from "@tanstack/react-router"
import {
  SwatchBook as StudioSwatches,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Briefcase,
  Code2,
  Columns3,
  LayoutDashboard,
  LayoutGrid,
  Mail,
  MessageSquare,
  Moon,
  PanelRight,
  Redo2,
  RotateCcw,
  Settings,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Undo2,
  Upload,
  Wallet, PanelsTopLeft as StudioMark } from "lucide-react"
import { lazy, Suspense, useCallback, useEffect, useState } from "react"

import {
  ExportStudioDialog,
  ImportStudioDialog,
  StyleInspector,
} from "@/components/studio-inspector"
import { OverviewPreview } from "@/components/studio-preview-overview"
import { useTheme } from "@/components/theme"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  ALL_COMPONENT_NAMES,
  computeStudioVars,
  isDefaultStudio,
  isSameStudioConfig,
  PREVIEW_VIEWS,
  randomizeStudioConfig,
  STUDIO_PRESETS,
  type PreviewViewId,
  type StudioConfig,
} from "@/lib/studio"

export const Route = createFileRoute("/")({ component: Home })

// Load each example family only when the visitor opens it.
const CatalogTab = lazy(() =>
  import("@/components/studio-catalog").then((m) => ({ default: m.CatalogTab }))
)
const CrmPreview = lazy(() =>
  import("@/components/studio-preview-apps").then((m) => ({
    default: m.CrmPreview,
  }))
)
const DashboardPreview = lazy(() =>
  import("@/components/studio-preview-apps").then((m) => ({
    default: m.DashboardPreview,
  }))
)
const FinancesPreview = lazy(() =>
  import("@/components/studio-preview-apps").then((m) => ({
    default: m.FinancesPreview,
  }))
)
const AuthStatesPreview = lazy(() =>
  import("@/components/studio-preview-extra").then((m) => ({
    default: m.AuthStatesPreview,
  }))
)
const KanbanPreview = lazy(() =>
  import("@/components/studio-preview-extra").then((m) => ({
    default: m.KanbanPreview,
  }))
)
const LandingPreview = lazy(() =>
  import("@/components/studio-preview-extra").then((m) => ({
    default: m.LandingPreview,
  }))
)
const ChatPreview = lazy(() =>
  import("@/components/studio-preview-workspace").then((m) => ({
    default: m.ChatPreview,
  }))
)
const MailPreview = lazy(() =>
  import("@/components/studio-preview-workspace").then((m) => ({
    default: m.MailPreview,
  }))
)
const SettingsPreview = lazy(() =>
  import("@/components/studio-preview-workspace").then((m) => ({
    default: m.SettingsPreview,
  }))
)
const McpGuideTab = lazy(() =>
  import("@/components/studio-system").then((m) => ({ default: m.McpGuideTab }))
)
const SystemSheetTab = lazy(() =>
  import("@/components/studio-system").then((m) => ({
    default: m.SystemSheetTab,
  }))
)

type StudioTab = "preview" | "system" | "catalog" | "mcp"

const PREVIEW_ICONS: Record<PreviewViewId, typeof LayoutGrid> = {
  overview: LayoutGrid,
  dashboard: LayoutDashboard,
  crm: Briefcase,
  mail: Mail,
  chat: MessageSquare,
  finances: Wallet,
  settings: Settings,
  landing: Sparkles,
  kanban: Columns3,
  auth: ShieldCheck,
}

const STUDIO_VAR_KEYS = [
  "--radius",
  "--radius-field",
  "--studio-blur",
  "--studio-light-angle",
  "--studio-glass-rim",
  "--studio-font-scale",
  "--studio-line-height",
  "--studio-letter-spacing",
  "--studio-gap-scale",
  "--primary",
  "--primary-foreground",
  "--ring",
  "--accent",
  "--accent-foreground",
  "--success",
  "--warning",
  "--destructive",
  "--background",
  "--card",
  "--surface-subtle",
  "--surface-raised",
  "--popover",
  "--border",
] as const

const MAX_HISTORY = 30
const STUDIO_TABS = [
  ["preview", "미리보기"],
  ["catalog", "부품"],
  ["system", "디자인 시스템"],
  ["mcp", "MCP · 스킬"],
] as const

function focusCatalog() {
  const field = document.querySelector<HTMLInputElement>("#catalog-search")
  field?.focus({ preventScroll: true })
  field?.select()
  window.scrollTo({ top: 0, behavior: "instant" })
}

function PreviewSwitcher({
  value,
  onSelect,
}: {
  value: PreviewViewId
  onSelect: (id: PreviewViewId) => void
}) {
  const index = PREVIEW_VIEWS.findIndex((v) => v.id === value)
  const CurrentIcon = PREVIEW_ICONS[value]
  function changeBy(step: number) {
    const count = PREVIEW_VIEWS.length
    onSelect(PREVIEW_VIEWS[(index + count + step) % count].id)
  }
  return (
    <nav className="studio-views" aria-label="화면 예시">
      <div className="studio-view-list">
        {PREVIEW_VIEWS.map((view) => (
          <button
            type="button"
            key={view.id}
            onClick={() => onSelect(view.id)}
            aria-current={value === view.id ? "true" : undefined}
            title={view.description}
          >
            {view.id === "overview" ? "한눈에 보기" : view.label}
          </button>
        ))}
      </div>
      <div className="studio-view-compact">
        <label>
          <CurrentIcon size={18} aria-hidden />
          <select
            value={value}
            aria-label="화면 예시 선택"
            onChange={(event) =>
              onSelect(event.currentTarget.value as PreviewViewId)
            }
          >
            {PREVIEW_VIEWS.map((view) => (
              <option key={view.id} value={view.id}>
                {view.id === "overview" ? "한눈에 보기" : view.label}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden />
        </label>
        <span>
          {index + 1} / {PREVIEW_VIEWS.length}
        </span>
        <button
          type="button"
          aria-label="이전 예시"
          onClick={() => changeBy(-1)}
        >
          <ChevronLeft size={19} />
        </button>
        <button
          type="button"
          aria-label="다음 예시"
          onClick={() => changeBy(1)}
        >
          <ChevronRight size={19} />
        </button>
      </div>
    </nav>
  )
}

function Home() {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === "dark"

  const [tab, setTab] = useState<StudioTab>("preview")
  const [previewView, setPreviewView] = useState<PreviewViewId>("overview")
  const [catalogQuery, setCatalogQuery] = useState<string>()
  const [studio, setStudio] = useState<{
    config: StudioConfig
    history: StudioConfig[]
    future: StudioConfig[]
  }>({ config: STUDIO_PRESETS.johau.config, history: [], future: [] })
  const { config, history, future } = studio
  const [inspectorOpen, setInspectorOpen] = useState(true)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [urlReady, setUrlReady] = useState(false)

  const dirty = !isDefaultStudio(config)
  function applyConfig(next: StudioConfig) {
    setStudio((prev) =>
      isSameStudioConfig(prev.config, next)
        ? prev
        : {
            config: next,
            history: [...prev.history, prev.config].slice(-MAX_HISTORY),
            future: [],
          }
    )
  }
  const resetConfig = () => applyConfig(STUDIO_PRESETS.johau.config)
  function undo() {
    setStudio((prev) =>
      prev.history.length === 0
        ? prev
        : {
            config: prev.history[prev.history.length - 1],
            history: prev.history.slice(0, -1),
            future: [prev.config, ...prev.future],
          }
    )
  }
  function redo() {
    setStudio((prev) =>
      prev.future.length === 0
        ? prev
        : {
            config: prev.future[0],
            history: [...prev.history, prev.config],
            future: prev.future.slice(1),
          }
    )
  }

  function goToTab(next: StudioTab) {
    if (next === "catalog" && tab !== "catalog") setCatalogQuery(undefined)
    if (next === tab && tab === "preview") setPreviewView("overview")
    setTab(next)
    window.scrollTo({ top: 0, behavior: "instant" })
  }

  const searchCatalog = useCallback((query: string) => {
    setCatalogQuery(query.trim())
    setTab("catalog")
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  useEffect(() => {
    function onShortcut(event: KeyboardEvent) {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k" ||
        event.isComposing ||
        event.altKey ||
        event.shiftKey ||
        event.defaultPrevented ||
        document.querySelector('[role="dialog"], [role="alertdialog"]')
      )
        return
      event.preventDefault()
      if (tab === "catalog") focusCatalog()
      else
        searchCatalog(
          event.target instanceof HTMLInputElement &&
            event.target.type === "search"
            ? event.target.value
            : ""
        )
    }
    window.addEventListener("keydown", onShortcut)
    return () => window.removeEventListener("keydown", onShortcut)
  }, [tab, searchCatalog])

  useEffect(() => {
    const view = new URLSearchParams(window.location.search)
      .get("view")
      ?.toLowerCase()
    if (view === "overview" || view === "components") {
      setTab("preview")
      setPreviewView("overview")
    } else if (
      view === "dashboard" ||
      view === "crm" ||
      view === "mail" ||
      view === "chat" ||
      view === "finances" ||
      view === "settings" ||
      view === "landing" ||
      view === "kanban" ||
      view === "auth"
    ) {
      setTab("preview")
      setPreviewView(view)
    } else if (view === "system" || view === "brand") {
      setTab("system")
    } else if (view === "catalog") {
      setTab("catalog")
    } else if (view === "mcp") {
      setTab("mcp")
    }
    setUrlReady(true)
  }, [])

  useEffect(() => {
    if (!urlReady) return
    const nextView = tab === "preview" ? previewView : tab
    const url = new URL(window.location.href)
    url.searchParams.set("view", nextView)
    window.history.replaceState(window.history.state, "", url.toString())
  }, [tab, previewView, urlReady])

  useEffect(() => {
    const root = document.documentElement
    if (!dirty && config.glassBlur === 0) {
      root.removeAttribute("data-studio-glass")
      for (const k of STUDIO_VAR_KEYS) root.style.removeProperty(k)
      return
    }
    const vars = computeStudioVars(config, dark)
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v)
    if (config.glassBlur > 0) root.setAttribute("data-studio-glass", "true")
    else root.removeAttribute("data-studio-glass")

    return () => {
      root.removeAttribute("data-studio-glass")
      for (const k of STUDIO_VAR_KEYS) root.style.removeProperty(k)
    }
  }, [config, dark, dirty])

  const densityClass =
    config.density === "compact"
      ? "gap-6"
      : config.density === "relaxed"
        ? "gap-14"
        : "gap-10"

  const isOverview = tab === "preview" && previewView === "overview"
  const editor = (
    <>
      <div className="studio-tools">
        <h2>스타일 편집</h2>
        <button
          type="button"
          title="실행 취소"
          aria-label="실행 취소"
          onClick={undo}
          disabled={!history.length}
        >
          <Undo2 />
        </button>
        <button
          type="button"
          title="다시 실행"
          aria-label="다시 실행"
          onClick={redo}
          disabled={!future.length}
        >
          <Redo2 />
        </button>
        <button
          type="button"
          title="랜덤 스타일"
          aria-label="랜덤 스타일"
          onClick={() => applyConfig(randomizeStudioConfig(config))}
        >
          <Shuffle />
        </button>
        <button
          type="button"
          title="스타일 초기화"
          aria-label="스타일 초기화"
          onClick={resetConfig}
          disabled={!dirty}
        >
          <RotateCcw />
        </button>
      </div>
      <StyleInspector
        config={config}
        dark={dark}
        onChange={applyConfig}
        onReset={resetConfig}
        onOpenExport={() => {
          setMobileSheetOpen(false)
          setExportOpen(true)
        }}
        onOpenImport={() => {
          setMobileSheetOpen(false)
          setImportOpen(true)
        }}
      />
    </>
  )

  return (
    <div className="studio-shell">
      <header className="studio-top">
        <div className="studio-bar">
          <a href="/" className="studio-logo" aria-label="조하유 UI 홈">
            <span className="brand-mark">
              <StudioMark aria-hidden className="size-full text-primary" />
            </span>
            <span>
              johau<span className="text-primary">.ui</span>
            </span>
          </a>
          <nav className="studio-nav" aria-label="스튜디오 메뉴">
            {STUDIO_TABS.map(([id, name]) => (
              <button
                type="button"
                key={id}
                aria-current={tab === id ? "page" : undefined}
                onClick={() => goToTab(id)}
              >
                {name}
                {id === "catalog" && <span>{ALL_COMPONENT_NAMES.length}</span>}
              </button>
            ))}
          </nav>
          <div className="studio-actions">
            <a className="hidden xl:inline-flex" href="https://jhu.kr">
              jhu.kr <ArrowUpRight size={15} aria-hidden />
            </a>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label={dark ? "밝게 보기" : "어둡게 보기"}
              title={dark ? "밝게 보기" : "어둡게 보기"}
              onClick={() => setTheme(dark ? "light" : "dark")}
            >
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon-lg"
              className="hidden sm:inline-flex"
              aria-label="테마 가져오기"
              title="테마 가져오기"
              onClick={() => setImportOpen(true)}
            >
              <Upload className="size-[18px]" />
            </Button>
            <Button
              variant="ghost"
              className="h-11 gap-1.5 px-2 lg:hidden"
              aria-label="스타일 편집"
              onClick={() => setMobileSheetOpen(true)}
            >
              <SlidersHorizontal className="size-[18px]" />
              <span className="hidden min-[360px]:inline">스타일</span>
            </Button>
            <Button
              variant={inspectorOpen ? "secondary" : "ghost"}
              className="hidden h-11 lg:inline-flex"
              aria-expanded={inspectorOpen}
              onClick={() => setInspectorOpen((v) => !v)}
            >
              <PanelRight /> 스타일
            </Button>
            <Button
              className="h-11 gap-1.5 px-3 sm:px-4"
              onClick={() => setExportOpen(true)}
            >
              <Code2 />{" "}
              <span>
                코드<span className="hidden sm:inline"> 보기</span>
              </span>
            </Button>
          </div>
        </div>
      </header>
      <div className="studio-body" data-inspector={inspectorOpen}>
        <main className="studio-preview-scope studio-work">
          {!isOverview && tab !== "catalog" && (
            <h1 className="sr-only">조하유 디자인 스튜디오</h1>
          )}
          <Suspense
            fallback={
              <p
                role="status"
                className="py-8 text-center text-muted-foreground"
              >
                화면을 불러오고 있어요.
              </p>
            }
          >
            {tab === "preview" && (
              <div className="studio-preview">
                {isOverview && (
                  <div className="studio-welcome">
                    <div>
                      <h1>디자인 스튜디오</h1>
                      <p>
                        색과 모서리를 바꿔 보세요.
                        <br className="sm:hidden" /> 화면에 바로 반영돼요.
                      </p>
                    </div>
                    <StudioSwatches aria-hidden className="studio-swatches text-primary" strokeWidth={1.25} />
                    <form
                      role="search"
                      aria-label="부품 찾기"
                      onSubmit={(event) => {
                        event.preventDefault()
                        searchCatalog(
                          String(
                            new FormData(event.currentTarget).get("part") ?? ""
                          )
                        )
                      }}
                    >
                      <Search size={20} aria-hidden />
                      <input
                        type="search"
                        name="part"
                        placeholder={`버튼, 달력 등 ${ALL_COMPONENT_NAMES.length}개 부품 검색`}
                        aria-label="부품 검색"
                        aria-keyshortcuts="Meta+K Control+K"
                      />
                      <kbd>Ctrl / ⌘ K</kbd>
                      <button type="submit" aria-label="부품 검색 결과 보기">
                        <ArrowRight size={20} />
                      </button>
                    </form>
                  </div>
                )}
                <PreviewSwitcher
                  value={previewView}
                  onSelect={(view) => {
                    setPreviewView(view)
                    window.scrollTo({ top: 0, behavior: "instant" })
                  }}
                />
                {previewView === "overview" && (
                  <OverviewPreview onSearch={searchCatalog} />
                )}
                {previewView === "dashboard" && <DashboardPreview />}
                {previewView === "crm" && <CrmPreview />}
                {previewView === "mail" && <MailPreview />}
                {previewView === "chat" && <ChatPreview />}
                {previewView === "finances" && <FinancesPreview />}
                {previewView === "settings" && <SettingsPreview />}
                {previewView === "landing" && <LandingPreview />}
                {previewView === "kanban" && <KanbanPreview />}
                {previewView === "auth" && <AuthStatesPreview />}
              </div>
            )}

            {tab === "system" && (
              <SystemSheetTab
                config={config}
                dark={dark}
                densityClass={densityClass}
                onGoPreview={(view) => {
                  setPreviewView(view)
                  goToTab("preview")
                }}
                onGoCatalog={() => goToTab("catalog")}
                onGoMcp={() => goToTab("mcp")}
                onOpenExport={() => setExportOpen(true)}
              />
            )}
            {tab === "catalog" && (
              <CatalogTab
                densityClass={densityClass}
                initialQuery={catalogQuery}
              />
            )}
            {tab === "mcp" && (
              <McpGuideTab config={config} densityClass={densityClass} />
            )}
          </Suspense>
        </main>

        {inspectorOpen && (
          <aside className="studio-editor" aria-label="스타일 편집">
            {editor}
          </aside>
        )}
      </div>

      <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
        <SheetContent
          side="right"
          className="studio-sheet overflow-y-auto data-[side=right]:w-full data-[side=right]:max-w-sm"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>스타일 편집</SheetTitle>
            <SheetDescription>
              스타일을 바꾸면 예시 화면에 바로 적용됩니다.
            </SheetDescription>
          </SheetHeader>
          <div className="px-4 pt-3 pb-8">{editor}</div>
        </SheetContent>
      </Sheet>

      <ExportStudioDialog
        open={exportOpen}
        onOpenChange={setExportOpen}
        config={config}
      />
      <ImportStudioDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        currentConfig={config}
        onImport={applyConfig}
      />

      <footer className="flex flex-wrap justify-center gap-5 border-t p-6 text-sm text-muted-foreground">
        <a href="https://ui.jhu.kr/">johau.ui</a>
        <a href="https://github.com/Johau91/johau-ui">GitHub</a>
        <a href="https://github.com/Johau91/johau-ui/blob/main/THIRD_PARTY_NOTICES.md">오픈소스 라이선스</a>
        <a href="https://glama.ai/mcp/connectors/kr.jhu/ui">Glama MCP</a>
      </footer>
    </div>
  )
}
