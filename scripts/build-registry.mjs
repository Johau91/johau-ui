// registry.json 을 src/ 에서 자동으로 만든다. 그다음 `shadcn build` 가 public/r/*.json 을 만든다.
// 다른 프로젝트: npx shadcn@latest add https://ui.jhu.kr/r/<이름>.json
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"

const BASE = "https://ui.jhu.kr/r"
const css = readFileSync("src/styles.css", "utf8")
const pkg = JSON.parse(readFileSync("package.json", "utf8"))
const pkgDeps = new Set(Object.keys(pkg.dependencies || {}))
pkgDeps.delete("react")
pkgDeps.delete("react-dom")

function vars(selector) {
  const block = css.match(new RegExp(`(?:^|\\n)${selector.replace(".", "\\.")} \\{([\\s\\S]*?)\\n\\}`))?.[1] ?? ""
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
}

function extractSpecifiers(src) {
  const specs = new Set()
  for (const m of src.matchAll(/\bfrom\s+["']([^"']+)["']/g)) specs.add(m[1])
  for (const m of src.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) specs.add(m[1])
  for (const m of src.matchAll(/^\s*import\s+["']([^"']+)["']/gm)) specs.add(m[1])
  return [...specs]
}

function toNpmPkg(spec) {
  if (!spec || spec.startsWith(".") || spec.startsWith("@/") || spec.startsWith("node:")) return null
  if (spec.startsWith("@")) {
    const [scope, name] = spec.split("/")
    return scope && name ? `${scope}/${name}` : null
  }
  return spec.split("/")[0]
}

function resolveLibFile(libImport) {
  const rel = libImport.replace(/^@\//, "src/")
  for (const ext of ["", ".ts", ".tsx"]) {
    if (existsSync(`${rel}${ext}`)) return `${rel}${ext}`
  }
  return null
}

const light = vars(":root")
const radius = light.radius
delete light.radius
delete light["studio-blur"]
const theme = {
  "font-sans": '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  "font-mono": 'ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace',
  radius,
  "color-surface-subtle": "var(--surface-subtle)",
  "color-surface-raised": "var(--surface-raised)",
  "color-success": "var(--success)",
  "color-success-foreground": "var(--success-foreground)",
  "color-warning": "var(--warning)",
  "color-warning-foreground": "var(--warning-foreground)",
}

const items = [
  {
    name: "johau-theme",
    type: "registry:theme",
    title: "johau 테마",
    description: "johau 초록 대표색, Pretendard 글꼴, 둥근 모서리, 성공·주의 색. 다크 모드 포함.",
    dependencies: ["pretendard"],
    cssVars: { theme, light, dark: vars(".dark") },
    css: {
      '@import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css"': {},
      "@layer base": {
        body: { "word-break": "keep-all" },
        "h1, h2, h3": { "text-wrap": "balance" },
      },
    },
    files: [{ path: "src/components/theme.tsx", type: "registry:component", target: "components/theme.tsx" }],
  },
]

if (existsSync("src/hooks")) {
  for (const file of readdirSync("src/hooks").sort()) {
    if (!/\.(ts|tsx)$/.test(file)) continue
    const name = file.replace(/\.(ts|tsx)$/, "")
    const hookPath = `src/hooks/${file}`
    const hookSrc = readFileSync(hookPath, "utf8")
    const specs = extractSpecifiers(hookSrc)
    const files = [{ path: hookPath, type: "registry:hook" }]
    const allSpecs = [...specs]

    for (const s of specs) {
      if (s.startsWith("@/lib/")) {
        const libPath = resolveLibFile(s)
        if (libPath) {
          files.push({ path: libPath, type: "registry:lib" })
          allSpecs.push(...extractSpecifiers(readFileSync(libPath, "utf8")))
        }
      }
    }

    const dependencies = [...new Set(allSpecs.map(toNpmPkg).filter((p) => p && pkgDeps.has(p)))].sort()
    items.push({
      name,
      type: "registry:hook",
      title: name,
      ...(dependencies.length ? { dependencies } : {}),
      files,
    })
  }
}

for (const file of readdirSync("src/components/ui").sort()) {
  if (!file.endsWith(".tsx")) continue
  const name = file.replace(/\.tsx$/, "")
  const src = readFileSync(`src/components/ui/${file}`, "utf8")
  const specs = extractSpecifiers(src)
  const dependencies = [...new Set(specs.map(toNpmPkg).filter((p) => p && pkgDeps.has(p)))].sort()
  const registryDependencies = []

  for (const s of specs) {
    if (s.startsWith("@/components/ui/")) {
      const target = s.split("/").pop()
      if (target && target !== name) registryDependencies.push(`${BASE}/${target}.json`)
    } else if (s.startsWith("@/hooks/")) {
      const target = s.split("/").pop()
      if (target) registryDependencies.push(`${BASE}/${target}.json`)
    } else if (s === "@/components/theme") {
      registryDependencies.push(`${BASE}/johau-theme.json`)
    }
  }

  items.push({
    name,
    type: "registry:ui",
    title: name,
    dependencies,
    ...(registryDependencies.length ? { registryDependencies: [...new Set(registryDependencies)] } : {}),
    files: [{ path: `src/components/ui/${file}`, type: "registry:ui" }],
  })
}

writeFileSync(
  "registry.json",
  JSON.stringify(
    { $schema: "https://ui.shadcn.com/schema/registry.json", name: "johau", homepage: "https://ui.jhu.kr", items },
    null,
    2
  ) + "\n"
)
console.log(`registry.json: ${items.length} items`)
