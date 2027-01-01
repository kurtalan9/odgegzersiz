export const isStandalone = (): boolean =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

/** iPadOS kendini Mac olarak tanıtır; dokunma noktası sayısı ayırır. */
export const isIos = (): boolean =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)

export const isStoragePersistent = async (): Promise<boolean> => (await navigator.storage?.persisted?.()) ?? false
export async function askPersistence(): Promise<void> {
  if (!(await isStoragePersistent())) await navigator.storage?.persist?.()
}

/** iPhone'da paylaşım sayfasını, diğerlerinde indirmeyi kullanır. Vazgeçilirse false döner. */
export async function saveFile(name: string, content: string, type: string): Promise<boolean> {
  const file = new File([content], name, { type })
  if (isIos() && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return true
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return false
      // Ana ekran uygulamasında indirme güvenilir değil; alınmamış yedek alınmış sayılmasın.
      throw new Error('paylaşım penceresi açılamadı, düğmeye yeniden dokun')
    }
  }
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return true
}
