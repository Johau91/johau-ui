// shadcn build가 만든 파일 끝에 고지를 넣어 개별 설치와 MCP 복사 시에도 유지한다.
import { readFileSync, writeFileSync } from "node:fs"

const read = (path) => readFileSync(path, "utf8")
const license = read("LICENSE").trim()
const upstream = read("public/licenses/shadcn.txt").trim()
const copyright = upstream.split("\n").find((line) => line.startsWith("Copyright "))
if (!copyright || license.replace("Copyright (c) 2026 Johau", copyright) !== upstream) {
  throw new Error("MIT license texts differ. Review the registry notices.")
}

const combined = license.replace("Copyright (c) 2026 Johau", (line) => line + "\n" + copyright)
const notice = "\n/*! @license\n" + combined + "\n*/\n"
const { items } = JSON.parse(read("public/r/registry.json"))
for (const { name } of items) {
  const path = `public/r/${name}.json`
  const item = JSON.parse(read(path))
  const files = item.files.map((file) => {
    if (!file.content) throw new Error(`Missing source for ${file.path}`)
    if (file.content.endsWith(notice)) return file
    return { ...file, content: file.content + notice }
  })
  writeFileSync(path, JSON.stringify({ ...item, files }, null, 2))
}
