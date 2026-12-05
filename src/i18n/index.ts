// 主题文案 i18n：零依赖、构建期翻译。
// 词典只有固定主题文案（导航、搜索、文章、归档、404、页脚等）；
// 用户可定制的值（站点标题/简介、菜单、未分类默认名覆盖等）仍在 src/config.json 里。
// 客户端 JS 绝不直接 import 本模块（会把两份词典打进浏览器）；
// 客户端字符串一律走 data-* 属性 / define:vars / document.documentElement.lang。
import en from './en.json'
import zhCN from './zh-CN.json'
import appConfig from '@/config.json'

export type Locale = 'en' | 'zh-CN'

export const DEFAULT_LOCALE: Locale = 'en'

// site.lang 缺省时默认 en；非法值由 astro.config.js 里的 Zod 校验在构建期拦截。
export const lang: Locale = appConfig.site.lang === 'zh-CN' ? 'zh-CN' : 'en'

// 把嵌套词典展平成 'a.b.c' 形式的 key 联合类型；写错 key 会在 astro check 报错。
export type FlattenKeys<T> = {
  [K in keyof T & string]: T[K] extends Record<string, unknown>
    ? `${K}.${FlattenKeys<T[K]>}`
    : K
}[keyof T & string]

export type I18nKey = FlattenKeys<typeof en>

const dictionaries: Record<Locale, typeof en> = { en, 'zh-CN': zhCN }

function lookup(dict: unknown, key: string): string | undefined {
  const value = key
    .split('.')
    .reduce<unknown>(
      (acc, part) =>
        acc && typeof acc === 'object' ? (acc as Record<string, unknown>)[part] : undefined,
      dict,
    )
  return typeof value === 'string' ? value : undefined
}

// 翻译：当前语言缺 key 时回落到默认语言 en；两边都没有才原样返回 key
//（构建期的对称性校验会先拦截这种情况，页面上不应出现）。
export function t(
  key: I18nKey,
  vars?: Record<string, string | number>,
  locale: Locale = lang,
): string {
  const value = lookup(dictionaries[locale], key) ?? lookup(dictionaries.en, key) ?? key
  if (!vars) return value
  return value.replace(/\{(\w+)\}/g, (_, name: string) =>
    vars[name] !== undefined ? String(vars[name]) : `{${name}}`,
  )
}
