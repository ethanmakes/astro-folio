export function changePageTheme(theme: string) {
  document.documentElement.setAttribute('data-theme', theme)
}

export function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const themeKey = 'gyoza-theme'

export function getLocalTheme() {
  const local = localStorage.getItem(themeKey)
  if (local === 'dark' || local === 'light') {
    return local
  } else {
    setLocalTheme('system')
    return 'system'
  }
}

export function setLocalTheme(theme: string) {
  localStorage.setItem(themeKey, theme)
}

const THUMB_POSITIONS: Record<string, number> = { light: 4, system: 36, dark: 68 }

// 三态主题的唯一应用入口：桌面分段滑块（ThemeSwitch）与移动端单图标轮换
// （ThemeCycler）共用。同步做四件事：存 localStorage、在 <html> 上标
// data-theme-mode（轮换图标靠它显隐）、把 system 解析成实际明暗应用到
// data-theme、同步所有分段滑块的滑块位置。
export function applyThemeMode(theme: string) {
  setLocalTheme(theme)
  document.documentElement.setAttribute('data-theme-mode', theme)
  changePageTheme(theme === 'system' ? getSystemTheme() : theme)
  document.querySelectorAll<HTMLElement>('.theme-switch-thumb').forEach((thumb) => {
    thumb.style.transform = `translateX(${THUMB_POSITIONS[theme] ?? 36}px)`
  })
}
