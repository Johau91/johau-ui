import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { readdirSync, readFileSync } from "node:fs"
import { test } from "node:test"

const read = (path) => readFileSync(path, "utf8")
const item = (name) => JSON.parse(read(`public/r/${name}.json`))

test("every component resolves its dependencies and ships with notices", () => {
  const items = item("registry").items
  const names = new Set(items.map((entry) => entry.name))
  const ui = readdirSync("src/components/ui").filter((file) => file.endsWith(".tsx"))
  assert.equal(names.size, items.length)
  assert.equal(items.filter((entry) => entry.type === "registry:ui").length, ui.length)
  for (const file of ui) assert(names.has(file.slice(0, -4)))
  for (const name of names) {
    const entry = item(name)
    assert.equal(entry.name, name)
    for (const url of entry.registryDependencies ?? []) {
      const dependency = new URL(url).pathname.split("/").pop().replace(/\.json$/, "")
      assert(names.has(dependency), url)
    }
    assert(entry.files.length > 0)
    for (const file of entry.files) {
      const [source, notice, ...extra] = file.content.split("\n/*! @license\n")
      assert.equal(source.trim(), read(file.path).trim(), file.path)
      assert.equal(extra.length, 0)
      assert.match(notice, /Copyright \(c\) 2026 Johau/)
      assert.match(notice, /Copyright .*shadcn/i)
      assert.match(notice, /Permission is hereby granted/)
    }
  }
})

test("MCP responds to discovery and all four read-only tools", { timeout: 15000 }, async (t) => {
  const child = spawn(process.execPath, ["mcp-server/server.mjs"], {
    env: { ...process.env, PORT: "0", HOST: "127.0.0.1", MCP_URL: "", REGISTRY_DIR: "" },
    stdio: ["ignore", "pipe", "inherit"],
  })
  t.after(() => child.kill())
  const url = await new Promise((resolve, reject) => {
    child.on("error", reject)
    child.once("exit", () => reject(new Error("MCP exited before startup")))
    child.stdout.once("data", (data) => resolve(data.toString().match(/http:\/\/127\.0\.0\.1:\d+\/mcp/)?.[0]))
  })
  assert(url)
  const rpc = async (method, params = {}) => {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    })
    assert.equal(response.status, 200)
    const data = await response.json()
    assert.equal(data.error, undefined)
    return data.result
  }
  const invalid = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: {}, method: "ping" }),
  })
  const rejected = await invalid.json()
  assert.equal(rejected.id, null)
  assert.equal(rejected.error.code, -32600)
  const call = (name, args = {}) => rpc("tools/call", { name, arguments: args })
  assert.equal((await rpc("initialize", { protocolVersion: "2025-06-18" })).serverInfo.name, "johau-ui")
  assert.deepEqual((await rpc("tools/list")).tools.map((tool) => tool.name).sort(),
    ["get_component", "get_design_system", "list_components", "search_components"])
  assert.match((await call("get_design_system")).content[0].text, /--primary:/)
  assert.match((await call("list_components")).content[0].text, /button\.json/)
  assert.match((await call("search_components", { query: "dialog" })).content[0].text, /dialog\.json/)
  assert.doesNotMatch((await call("search_components", { query: "permission is hereby" })).content[0].text, /button\.json/)
  const button = (await call("get_component", { name: "button" })).content[0].text
  assert(button.includes(item("button").files[0].content))
  assert.equal((await call("get_component", { name: "not-registered" })).isError, true)
  assert.equal((await fetch(url, { headers: { Origin: "https://example.org" } })).status, 403)
})
