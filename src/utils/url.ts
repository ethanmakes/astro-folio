// 链接生成的单一事实源：所有站内根相对路径统一经此拼上部署 base，
// 并为页面路径补齐尾斜杠（与 astro.config.js 的 trailingSlash: 'always' 一致，
// 避免 GitHub Pages 对目录型路径触发多余 301 重定向；带文件后缀的资源不补斜杠）。
// import.meta.env.BASE_URL 在本版本为 '/astro-folio'（无尾斜杠，根部署时为 '/'），
// 这里先剥尾斜杠归一化，调用方无需关心。
// config.json 与内容数据里的路径保持根相对语义（如 '/posts/guide'），
// 只在最终生成 href/src 的位置调用本函数补前缀，避免双重拼接。
const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, '')

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path
  const [rawPath, rest = ''] = path.split(/(?=[?#])/)
  const hasExt = /\.[a-z0-9]+$/i.test(rawPath)
  const withSlash = rawPath.endsWith('/') || hasExt ? rawPath : `${rawPath}/`
  if (!basePrefix) return `${withSlash}${rest}`
  if (withSlash === `${basePrefix}/` || withSlash.startsWith(`${basePrefix}/`)) {
    return `${withSlash}${rest}`
  }
  return `${basePrefix}${withSlash}${rest}`
}
