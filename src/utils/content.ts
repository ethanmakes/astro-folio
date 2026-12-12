import { getCollection, render } from 'astro:content'

// 获取所有文章
async function getAllPosts() {
  const allPosts = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? data.draft !== true : true
  })

  return allPosts
}

// 获取所有文章，发布日期升序（最旧在前）
async function getOldestPosts() {
  const allPosts = await getAllPosts()

  return allPosts.sort((a, b) => {
    return a.data.date.valueOf() - b.data.date.valueOf()
  })
}

// 获取所有文章，发布日期降序（最新在前）
export async function getNewestPosts() {
  const allPosts = await getAllPosts()

  return allPosts.sort((a, b) => {
    return b.data.date.valueOf() - a.data.date.valueOf()
  })
}

// 获取所有文章，置顶优先，发布日期降序
export async function getSortedPosts() {
  const allPosts = await getAllPosts()

  return allPosts.sort((a, b) => {
    if (a.data.sticky !== b.data.sticky) {
      return b.data.sticky - a.data.sticky
    } else {
      return b.data.date.valueOf() - a.data.date.valueOf()
    }
  })
}

// 获取所有文章的字数
export async function getAllPostsWordCount() {
  const allPosts = await getAllPosts()

  const promises = allPosts.map((post) => {
    return render(post)
  })

  const res = await Promise.all(promises)

  const wordCount = res.reduce((count, cur) => {
    return count + cur.remarkPluginFrontmatter.words
  }, 0)

  return wordCount
}

// 转换为 URL 安全的 slug：保留 # / + 语义（# → sharp，+ → plus），去点、空白与 URL 保留符转短横线、小写
export function slugify(text: string) {
  return text
    .replace(/#/g, '-sharp')
    .replace(/\+/g, '-plus')
    .replace(/\./g, '')
    .replace(/[\s/?&\\]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
}

// 获取所有分类
export async function getAllCategories() {
  const oldestPosts = await getOldestPosts()

  const allCategories = oldestPosts.reduce<{ slug: string; name: string; count: number }[]>(
    (acc, cur) => {
      if (cur.data.category) {
        const slug = slugify(cur.data.category)
        if (!slug) {
          throw new Error(`分类「${cur.data.category}」生成的 slug 为空（文章：${cur.id}）`)
        }
        const index = acc.findIndex((category) => category.slug === slug)
        if (index === -1) {
          acc.push({
            slug,
            name: cur.data.category,
            count: 1,
          })
        } else {
          if (acc[index].name !== cur.data.category) {
            throw new Error(
              `分类 slug 冲突：「${acc[index].name}」与「${cur.data.category}」均生成了 "${slug}"（文章：${cur.id}）`,
            )
          }
          acc[index].count += 1
        }
      }
      return acc
    },
    [],
  )

  return allCategories
}

// 获取所有标签
export async function getAllTags() {
  const oldestPosts = await getOldestPosts()

  const allTags = oldestPosts.reduce<{ slug: string; name: string; count: number }[]>(
    (acc, cur) => {
      cur.data.tags.forEach((tag) => {
        const slug = slugify(tag)
        if (!slug) {
          throw new Error(`标签「${tag}」生成的 slug 为空（文章：${cur.id}）`)
        }
        const index = acc.findIndex((t) => t.slug === slug)
        if (index === -1) {
          acc.push({
            slug,
            name: tag,
            count: 1,
          })
        } else {
          if (acc[index].name !== tag) {
            throw new Error(
              `标签 slug 冲突：「${acc[index].name}」与「${tag}」均生成了 "${slug}"（文章：${cur.id}）`,
            )
          }
          acc[index].count += 1
        }
      })
      return acc
    },
    [],
  )

  return allTags
}

// 获取热门标签
export async function getHotTags(len = 5) {
  const allTags = await getAllTags()

  return allTags
    .sort((a, b) => {
      return b.count - a.count
    })
    .slice(0, len)
}
