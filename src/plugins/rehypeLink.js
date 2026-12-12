import { h } from 'hastscript'
import { visit } from 'unist-util-visit'

// 外链：补 rel/target 并追加外链图标（原行为）。
// 站内根相对链接（以 / 开头）：统一拼上部署 base 前缀，与全站 withBase() 口径一致，
// 内容作者继续写 /posts/... 的根相对地址即可，不需要感知子路径。
export function rehypeLink(options = {}) {
  const base = (options.base || '').replace(/\/$/, '')
  return (tree) => {
    visit(tree, { tagName: 'a' }, (node, index, parent) => {
      const href = node.properties.href
      if (typeof href !== 'string') return
      const isExternal = /^https?:\/\//i.test(href)
      if (isExternal) {
        node.properties = {
          ...node.properties,
          rel: 'noopener noreferrer',
          target: '_blank',
        }
        parent.children[index] = node
        const icon = h('i', { class: 'iconfont icon-external-link' })
        parent.children.splice(index + 1, 0, icon)
      } else if (href.startsWith('/')) {
        const [rawPath, rest = ''] = href.split(/(?=[?#])/)
        const hasExt = /\.[a-z0-9]+$/i.test(rawPath)
        const withSlash = rawPath.endsWith('/') || hasExt ? rawPath : `${rawPath}/`
        const prefixed =
          base && withSlash !== `${base}/` && !withSlash.startsWith(`${base}/`)
            ? `${base}${withSlash}`
            : withSlash
        node.properties = { ...node.properties, href: `${prefixed}${rest}` }
        parent.children[index] = node
      }
    })
  }
}
