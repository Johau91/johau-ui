import { readFileSync } from "node:fs"
import http from "node:http"
import path from "node:path"
import { fileURLToPath } from "node:url"

const PORT = Number(process.env.PORT || 3171)
const HOST = process.env.HOST || "127.0.0.1"
const REGISTRY_DIR = process.env.REGISTRY_DIR || fileURLToPath(new URL("../public/r/", import.meta.url))
const REGISTRY_BASE = "https://ui.jhu.kr/r"
function endpointUrl() {
  return process.env.MCP_URL || `http://127.0.0.1:${server.address().port}/mcp`
}
const MAX_BODY_BYTES = 64 * 1024
const SUPPORTED_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"]

const CORS_HEADERS = {
  get "Access-Control-Allow-Origin"() { return new URL(endpointUrl()).origin },
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
}

const TOOLS = [
  {
    name: "get_design_system",
    description:
      "johau-ui 디자인 시스템 전체 스펙(OKLCH 라이트/다크 토큰, 글꼴, Base UI render={} 규칙, 금지 패턴, 설치 명령, 전체 부품 목록)을 반환합니다.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "list_components",
    description: "johau-ui 레지스트리에 등록된 모든 부품·훅 이름, 의존성, 설치 명령 목록을 반환합니다.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_component",
    description: "특정 부품(예: button, dialog, card)의 전체 React/Tailwind 소스와 의존성·설치 명령을 반환합니다.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "부품 이름 (소문자·숫자·하이픈만 허용, 예: button, alert-dialog)",
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
  },
  {
    name: "search_components",
    description: "키워드로 johau-ui 부품을 검색합니다 (이름, 의존성, 소스 코드 내용 검색).",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "검색어 (예: modal, form, badge, base-ui)",
        },
      },
      required: ["query"],
      additionalProperties: false,
    },
  },
]

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, "utf8"))
}

function listRegistryItems() {
  const { items } = readJson(path.join(REGISTRY_DIR, "registry.json"))
  return items.filter((item) => /^[a-z0-9-]+$/.test(item.name))
}

function formatCssBlock(obj) {
  return Object.entries(obj || {})
    .map(([k, v]) => `  --${k}: ${v};`)
    .join("\n")
}

function buildDesignSystemDoc() {
  const theme = readJson(path.join(REGISTRY_DIR, "johau-theme.json"))
  const items = listRegistryItems()
  const uiItems = items.filter((it) => it.type === "registry:ui")
  const hookItems = items.filter((it) => it.type === "registry:hook")
  const lightCss = formatCssBlock(theme?.cssVars?.light)
  const darkCss = formatCssBlock(theme?.cssVars?.dark)
  const themeVars = formatCssBlock(theme?.cssVars?.theme)

  return [
    "# DESIGN.md — johau-ui",
    "",
    "## 스택 & 설치",
    "- 스택: TanStack Start + React 19 + Tailwind CSS v4 + shadcn (Base UI, preset nova)",
    `- 별칭(@johau) 등록: components.json 에 \`"registries": { "@johau": "${REGISTRY_BASE}/{name}.json" }\` 추가 후 \`npx shadcn@latest add @johau/<이름>\``,
    `- 직접 테마 설치: \`npx shadcn@latest add ${REGISTRY_BASE}/johau-theme.json\``,
    `- 직접 부품 설치: \`npx shadcn@latest add ${REGISTRY_BASE}/<이름>.json\``,
    `- 원격 MCP: ${endpointUrl()}`,
    "",
    "## AI 작업 규칙",
    "- 색상은 시맨틱 토큰(`bg-primary`, `bg-surface-subtle`, `text-muted-foreground`, `bg-success/12`)만 사용. 임의 hex/`bg-white` 하드코딩 금지.",
    "- Base UI에서 태그를 바꿀 때 `asChild` 대신 `render={<a href=\"...\" />}` 사용 (링크 버튼은 `nativeButton={false}`).",
    "- Glass 사용 시 유리 중첩 금지·유리 안쪽 버튼은 평면 유지·모달은 scrim 기준으로 블러 경감.",
    "- 숫자·점수·날짜에는 `tabular-nums`, 한글 본문은 `word-break: keep-all`, 제목은 `font-style: normal` + `text-wrap: balance`.",
    "- 보라 그라디언트 히어로, 카드 중첩(card-in-card), `transition-all`, 지어낸 통계·후기 금지.",
    "",
    "## OKLCH 토큰 (CSS 변수)",
    "```css",
    `@theme inline {\n${themeVars}\n}`,
    "",
    `:root {\n${lightCss}\n}`,
    "",
    `.dark {\n${darkCss}\n}`,
    "```",
    "",
    `## 등록된 부품 (${uiItems.length}개 UI · ${hookItems.length}개 훅)`,
    uiItems.map((it) => `- \`${it.name}\`: ${REGISTRY_BASE}/${it.name}.json`).join("\n"),
  ].join("\n")
}

function callTool(name, args) {
  if (name === "get_design_system") {
    return { content: [{ type: "text", text: buildDesignSystemDoc() }] }
  }

  if (name === "list_components") {
    const items = listRegistryItems()
    const lines = items.map((it) => {
      const deps = Array.isArray(it.dependencies) && it.dependencies.length ? ` [deps: ${it.dependencies.join(", ")}]` : ""
      return `- ${it.name} (${it.type || "registry:ui"})${deps} — npx shadcn@latest add ${REGISTRY_BASE}/${it.name}.json`
    })
    return { content: [{ type: "text", text: `총 ${items.length}개 항목:\n` + lines.join("\n") }] }
  }

  if (name === "get_component") {
    const rawName = typeof args.name === "string" ? args.name.trim() : ""
    if (!/^[a-z0-9-]+$/.test(rawName)) {
      return {
        content: [{ type: "text", text: "부품 이름은 소문자·숫자·하이픈만 허용됩니다 (예: button, alert-dialog)." }],
        isError: true,
      }
    }
    const targetPath = path.join(REGISTRY_DIR, `${rawName}.json`)
    let data
    try {
      if (!listRegistryItems().some((item) => item.name === rawName)) {
        return { isError: true, content: [{ type: "text", text: "목록에 없는 부품입니다." }] }
      }
      data = readJson(targetPath)
    } catch {
      return {
        content: [{ type: "text", text: `부품 '${rawName}' 을(를) 찾을 수 없습니다. list_components 로 목록을 확인하세요.` }],
        isError: true,
      }
    }

    const parts = [
      `# ${data.name}`,
      `- 설치 명령: \`npx shadcn@latest add ${REGISTRY_BASE}/${data.name}.json\``,
      data.dependencies?.length ? `- npm 의존성: ${data.dependencies.join(", ")}` : null,
      data.registryDependencies?.length ? `- 레지스트리 의존성: ${data.registryDependencies.join(", ")}` : null,
    ].filter(Boolean)

    if (Array.isArray(data.files)) {
      for (const f of data.files) {
        parts.push("", `## ${f.path}`, "```tsx", f.content || "", "```")
      }
    }
    if (data.cssVars) {
      parts.push("", "## cssVars", "```json", JSON.stringify(data.cssVars, null, 2), "```")
    }
    return { content: [{ type: "text", text: parts.join("\n") }] }
  }

  if (name === "search_components") {
    const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : ""
    if (!query || query.length > 100) {
      return {
        content: [{ type: "text", text: "검색어(query)를 1~100자 이내로 입력해 주세요." }],
        isError: true,
      }
    }
    const items = listRegistryItems()
    const matches = []
    for (const it of items) {
      let fullItem = it
      try {
        fullItem = readJson(path.join(REGISTRY_DIR, `${it.name}.json`))
      } catch {
        // ignore missing individual file
      }
      const haystack = JSON.stringify({
        name: fullItem.name,
        title: fullItem.title,
        description: fullItem.description,
        dependencies: fullItem.dependencies,
        // Keep notices in returned code, but out of keyword matches.
        files: fullItem.files?.map((file) => ({
          ...file,
          content: file.content?.split("\n/*! @license\n", 1)[0],
        })),
      }).toLowerCase()
      if (haystack.includes(query)) {
        matches.push(`- ${fullItem.name}: npx shadcn@latest add ${REGISTRY_BASE}/${fullItem.name}.json`)
      }
    }
    const text = matches.length
      ? `'${query}' 검색 결과 (${matches.length}건):\n` + matches.join("\n")
      : `'${query}' 에 해당하는 부품이 없습니다.`
    return { content: [{ type: "text", text }] }
  }

  return null
}

function rpcOk(id, result) {
  return { jsonrpc: "2.0", id, result }
}

function rpcErr(id, code, message) {
  return { jsonrpc: "2.0", id, error: { code, message } }
}

function handleRpcMessage(msg) {
  if (!msg || typeof msg !== "object" || Array.isArray(msg)) {
    return rpcErr(null, -32600, "Invalid Request")
  }
  if (msg.id != null && typeof msg.id !== "string" && !Number.isFinite(msg.id)) {
    return rpcErr(null, -32600, "Invalid Request")
  }
  if (msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return rpcErr(msg.id ?? null, -32600, "Invalid Request")
  }
  const isNotification = msg.id === undefined || msg.id === null
  const id = msg.id ?? null
  if (isNotification || msg.method.startsWith("notifications/")) {
    return null
  }
  const params = msg.params && typeof msg.params === "object" ? msg.params : {}

  switch (msg.method) {
    case "initialize": {
      const requested = typeof params.protocolVersion === "string" ? params.protocolVersion : ""
      const protocolVersion = SUPPORTED_VERSIONS.includes(requested) ? requested : "2025-03-26"
      return rpcOk(id, {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "johau-ui", version: "1.0.0" },
        instructions:
          "johau-ui 디자인 시스템의 OKLCH 토큰·AI 규칙(get_design_system)과 전체 Base UI·shadcn 부품 소스(list_components, get_component, search_components)를 제공합니다.",
      })
    }
    case "ping":
      return rpcOk(id, {})
    case "tools/list":
      return rpcOk(id, { tools: TOOLS })
    case "tools/call": {
      const toolName = typeof params.name === "string" ? params.name : ""
      const toolArgs =
        params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments)
          ? params.arguments
          : {}
      let result
      try {
        result = callTool(toolName, toolArgs)
      } catch {
        return rpcErr(id, -32603, "Registry unavailable. Run npm run registry.")
      }
      if (!result) return rpcErr(id, -32602, `Unknown tool: ${toolName}`)
      return rpcOk(id, result)
    }
    default:
      return rpcErr(id, -32601, `Method not found: ${msg.method}`)
  }
}

function sendJson(res, status, data) {
  res.writeHead(status, { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" })
  res.end(JSON.stringify(data))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let bytes = 0
    req.on("data", (chunk) => {
      bytes += chunk.length
      if (bytes > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Payload too large"), { status: 413 }))
        req.resume()
        return
      }
      chunks.push(chunk)
    })
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")))
    req.on("error", reject)
  })
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0]

  if (req.headers.origin !== undefined && req.headers.origin !== CORS_HEADERS["Access-Control-Allow-Origin"]) {
    res.writeHead(403).end()
    return
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS_HEADERS)
    res.end()
    return
  }

  if (urlPath === "/health" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" })
    res.end("ok")
    return
  }

  if (urlPath !== "/mcp") {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
    res.end("Not Found")
    return
  }

  if (req.method === "GET") {
    const accept = req.headers.accept || ""
    if (accept.includes("text/event-stream")) {
      res.writeHead(405, { ...CORS_HEADERS, Allow: "POST, OPTIONS" })
      res.end("Method Not Allowed")
      return
    }
    sendJson(res, 200, {
      name: "johau-ui",
      transport: "streamable-http",
      endpoint: endpointUrl(),
      tools: TOOLS.map((t) => t.name),
    })
    return
  }

  if (req.method === "POST") {
    let raw
    try {
      raw = await readBody(req)
    } catch (e) {
      if (e && e.status === 413) {
        sendJson(res, 413, rpcErr(null, -32600, "Payload too large (max 64KB)"))
        return
      }
      sendJson(res, 400, rpcErr(null, -32700, "Read error"))
      return
    }

    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch {
      sendJson(res, 400, rpcErr(null, -32700, "Parse error"))
      return
    }

    if (Array.isArray(parsed)) {
      if (parsed.length === 0 || parsed.length > 10) {
        sendJson(res, 400, rpcErr(null, -32600, "Invalid Request"))
        return
      }
      const out = parsed.map(handleRpcMessage).filter((r) => r !== null)
      if (out.length === 0) {
        res.writeHead(202, CORS_HEADERS)
        res.end()
        return
      }
      sendJson(res, 200, out)
      return
    }

    const reply = handleRpcMessage(parsed)
    if (reply === null) {
      res.writeHead(202, CORS_HEADERS)
      res.end()
      return
    }
    sendJson(res, 200, reply)
    return
  }

  res.writeHead(405, { ...CORS_HEADERS, Allow: "GET, POST, OPTIONS" })
  res.end("Method Not Allowed")
})

// Refuse to serve an empty or unbuilt registry.
if (!listRegistryItems().length) throw new Error("Run npm run registry before starting MCP")
server.listen(PORT, HOST, () => {
  console.log(`johau-ui MCP listening on ${endpointUrl()}`)
})
