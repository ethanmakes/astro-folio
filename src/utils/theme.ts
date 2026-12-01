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

// 三态主题的唯一应用入口（ThemeCycler 单图标轮换，全站唯一控件）。
// 同步做三件事：存 localStorage、在 <html> 上标 data-theme-mode
// （轮换图标靠它显隐）、把 system 解析成实际明暗应用到 data-theme。
export function applyThemeMode(theme: string) {
  setLocalTheme(theme)
  document.documentElement.setAttribute('data-theme-mode', theme)
  changePageTheme(theme === 'system' ? getSystemTheme() : theme)
}
