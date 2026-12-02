// 剪贴板写入的单一实现（原 CodeCopyButton 内部实现，现三处共用）：
// 优先 Clipboard API，失败（非安全上下文、权限受限）时退回 execCommand。
// 返回是否真的写入成功，调用方据此决定提示文案，避免「实际失败却提示已复制」的假成功。
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // clipboard API 不可用（非安全上下文等）时退回 execCommand
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    ta.remove()
    return ok
  }
}
