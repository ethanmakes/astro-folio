// 构建期校验：src/config.json 的 Zod 校验 + 两份词典的对称性校验。
// 由 astro.config.js 在启动时调用，失败即抛错，阻断 pnpm build / astro check。
import { readFileSync } from 'node:fs'
import { z } from 'astro/zod'

const configSchema = z
  .object({
    site: z
      .object({
        url: z.url({ error: 'site.url 必须是合法的 URL' }),
        lang: z.enum(['en', 'zh-CN']).optional(),
      })
      .loose(),
    content: z
      .object({
        uncategorized: z.string().min(1, 'content.uncategorized 不能为空').optional(),
      })
      .loose()
      .optional(),
    comments: z
      .object({
        enable: z.boolean().optional(),
        giscus: z
          .object({
            repo: z.string().optional(),
            repoId: z.string().optional(),
            category: z.string().optional(),
            categoryId: z.string().optional(),
          })
          .loose()
          .optional(),
      })
      .loose()
      .optional(),
  })
  .loose()
  .superRefine((cfg, ctx) => {
    if (cfg.comments?.enable) {
      const giscus = cfg.comments.giscus
      const fields = ['repo', 'repoId', 'category', 'categoryId'] as const
      for (const field of fields) {
        if (!giscus?.[field]) {
          ctx.addIssue({
            code: 'custom',
            path: ['comments', 'giscus', field],
            message: `comments.enable 为 true 时，comments.giscus.${field} 不能为空`,
          })
        }
      }
    }
  })

export function validateConfig() {
  const raw = JSON.parse(readFileSync(new URL('../config.json', import.meta.url), 'utf-8')) as unknown
  const result = configSchema.safeParse(raw)
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  ${issue.path.join('.')}: ${issue.message}`)
      .join('\n')
    throw new Error(`src/config.json 校验失败，构建已阻断：\n${details}`)
  }
}

type Dict = Record<string, unknown>

// 展平嵌套词典：key -> 占位符集合（如 {count}）
function flatten(obj: Dict, prefix = ''): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>()
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      for (const [k, v] of flatten(value as Dict, path)) out.set(k, v)
    } else if (typeof value === 'string') {
      out.set(path, new Set(value.match(/\{\w+\}/g) ?? []))
    }
  }
  return out
}

export function validateI18nDictionaries() {
  const en = JSON.parse(
    readFileSync(new URL('../i18n/en.json', import.meta.url), 'utf-8'),
  ) as Dict
  const zh = JSON.parse(
    readFileSync(new URL('../i18n/zh-CN.json', import.meta.url), 'utf-8'),
  ) as Dict
  const enKeys = flatten(en)
  const zhKeys = flatten(zh)
  const problems: string[] = []
  for (const key of enKeys.keys()) {
    if (!zhKeys.has(key)) problems.push(`zh-CN 缺少 key: ${key}`)
  }
  for (const key of zhKeys.keys()) {
    if (!enKeys.has(key)) problems.push(`en 缺少 key: ${key}`)
  }
  for (const key of enKeys.keys()) {
    const zhPlaceholders = zhKeys.get(key)
    if (!zhPlaceholders) continue
    const enPlaceholders = enKeys.get(key)!
    const same =
      enPlaceholders.size === zhPlaceholders.size &&
      [...enPlaceholders].every((p) => zhPlaceholders.has(p))
    if (!same) {
      problems.push(
        `占位符不一致: ${key}（en: ${[...enPlaceholders].join(', ') || '无'}；zh-CN: ${[...zhPlaceholders].join(', ') || '无'}）`,
      )
    }
  }
  if (problems.length > 0) {
    throw new Error(`i18n 词典不对称，构建已阻断：\n${problems.join('\n')}`)
  }
}
