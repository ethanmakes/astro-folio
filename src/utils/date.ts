// 日期工具：语言由调用方传入（服务端从 i18n 的 lang 传，客户端读
// document.documentElement.lang 传）。本模块不 import 词典，避免词典
// 被打进客户端 JS。
import type { Locale } from '@/i18n'

// 获取两个日期的相对时间；超过 10 天返回 null，调用方回落到格式化日期
export function getRelativeTime(
  startDate: Date,
  lang: Locale,
  justNow?: string,
  endDate = new Date(),
) {
  const diffSeconds = Math.floor((endDate.getTime() - startDate.getTime()) / 1000)
  if (diffSeconds < 0) {
    return null
  }
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' })
  const diffMinutes = Math.floor(diffSeconds / 60)
  if (diffMinutes < 10) {
    return justNow || rtf.format(0, 'minute')
  }
  if (diffMinutes < 60) {
    return rtf.format(-diffMinutes, 'minute')
  }
  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) {
    return rtf.format(-diffHours, 'hour')
  }
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 10) {
    return rtf.format(-diffDays, 'day')
  }
  return null
}

// 获取一个格式化的日期，例如 en: Saturday, December 5, 2026；zh-CN: 2026年12月5日星期六
export function getFormattedDate(date: Date, lang: Locale) {
  return date.toLocaleDateString(lang, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })
}

// 数字前补 0
function padZero(number: number, len = 2) {
  return number.toString().padStart(len, '0')
}

// 获取格式化后的日期时间，例如 en: 12/05/2026, 21:40；zh-CN: 2026/12/05 21:40
export function getFormattedDateTime(date: Date, lang: Locale) {
  return date.toLocaleString(lang, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

// 获取两个日期的相差的天数
export function getDiffInDays(startDate: Date, endDate = new Date()) {
  return Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 86400))
}

// 获取一个短的日期，格式为：04-20
export function getShortDate(date: Date) {
  const month = padZero(date.getMonth() + 1)
  const day = padZero(date.getDate())

  return `${month}-${day}`
}

// 获取日期所在的年一共多少天
export function getDaysInYear(date: Date) {
  const year = date.getFullYear()
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return 366
  }
  return 365
}

// 获取日期所在的年的开始日期
export function getStartOfYear(date: Date) {
  const year = date.getFullYear()
  return new Date(year, 0, 1)
}

// 获取日期所在的天的开始日期
export function getStartOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}
