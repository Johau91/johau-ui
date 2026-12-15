import { useCallback, useSyncExternalStore } from "react"

export type Theme = "light" | "dark" | "system"
const KEY = "theme"

/**
 * 첫 화면이 깜빡이지 않게 <head> 안에서 바로 실행하는 스크립트.
 * 저장한 값이 없으면 기기 설정(밝게/어둡게)을 따른다.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${KEY}");var d=t==="dark"||((!t||t==="system")&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light"}catch(e){}})()`

function apply(theme: Theme) {
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)
  document.documentElement.classList.toggle("dark", dark)
  document.documentElement.style.colorScheme = dark ? "dark" : "light"
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
  const media = matchMedia("(prefers-color-scheme: dark)")
  const onMedia = () => {
    if ((localStorage.getItem(KEY) ?? "system") === "system") apply("system")
  }
  media.addEventListener("change", onMedia)
  return () => {
    observer.disconnect()
    media.removeEventListener("change", onMedia)
  }
}

/** 지금 화면이 어두운지(resolved)와, 바꾸는 함수. next-themes 없이 쓴다. */
export function useTheme() {
  const resolved = useSyncExternalStore<"light" | "dark">(
    subscribe,
    () => (document.documentElement.classList.contains("dark") ? "dark" : "light"),
    () => "light"
  )
  const setTheme = useCallback((theme: Theme) => {
    localStorage.setItem(KEY, theme)
    apply(theme)
  }, [])
  return { resolvedTheme: resolved, setTheme }
}
