import { Download, Upload } from 'lucide-react'
import { type ChangeEvent, useRef, useState } from 'react'
import { exportAll, importAll } from '../../data/db'
import { saveSettings } from '../../data/repo'
import { type BackupData, parseBackup, serializeBackup } from '../../domain/backup'
import { dayKey } from '../../domain/day'
import { saveFile } from '../../services/device'

const dateText = (iso: string) => new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

export function BackupPanel({ lastBackupAt }: { lastBackupAt: string }) {
  const file = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<{ data: BackupData; exportedAt: string } | null>(null)
  const [message, setMessage] = useState<{ text: string; isError: boolean } | null>(null)
  const attempt = async (action: () => Promise<void>, failure: string) => {
    try {
      await action()
    } catch (error) {
      setMessage({ text: `${failure} (${error instanceof Error ? error.message : 'bilinmeyen hata'})`, isError: true })
    }
  }
  const download = () => attempt(async () => {
    const now = new Date()
    if (!(await saveFile(`odg-yedek-${dayKey(now)}.json`, serializeBackup(await exportAll(), now), 'application/json'))) return
    await saveSettings({ lastBackupAt: now.toISOString() })
    setMessage({ text: 'Yedek hazırlandı. Dosyayı güvenli bir yerde sakla.', isError: false })
  }, 'Yedek oluşturulamadı.')
  const choose = (event: ChangeEvent<HTMLInputElement>) => attempt(async () => {
    const chosen = event.target.files?.[0]
    event.target.value = ''
    if (!chosen) return
    const parsed = parseBackup(await chosen.text())
    setPending(parsed.ok ? parsed : null)
    setMessage(parsed.ok ? null : { text: parsed.error, isError: true })
  }, 'Dosya okunamadı.')
  const restore = () => attempt(async () => {
    if (!pending) return
    await importAll(pending.data)
    setPending(null)
    setMessage({ text: 'Yedek yüklendi.', isError: false })
  }, 'Yedek yüklenemedi; eski verilerin duruyor.')
  return (
    <section className="grid content-start gap-3">
      <h2 className="text-2xl">Yedek</h2>
      <p className="text-muted">İlerlemen yalnızca bu cihazda durur. {lastBackupAt ? `Son yedek: ${dateText(lastBackupAt)}.` : 'Henüz yedek almadın.'} Ses kayıtları yedeğe girmez.</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-soft" onClick={download}><Download aria-hidden size={20} />Yedek indir</button>
        <button type="button" className="btn btn-line" onClick={() => file.current?.click()}><Upload aria-hidden size={20} />Yedekten yükle</button>
        <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={choose} aria-label="Yedek dosyası seç" />
      </div>
      {pending && (
        <div className="grid gap-3 rounded-2xl bg-warn-bg p-4">
          <p><strong>{dateText(pending.exportedAt)}</strong> tarihli yedekte {pending.data.results.length} çalışma kaydı var. Yüklersen bu cihazdaki ilerlemenin yerine geçer.</p>
          <div className="flex gap-2"><button type="button" className="btn btn-main" onClick={restore}>Yerine yükle</button><button type="button" className="btn btn-line" onClick={() => setPending(null)}>Vazgeç</button></div>
        </div>
      )}
      <p role="status" className={`empty:hidden ${message?.isError ? 'text-warn' : 'text-read-text'}`}>{message?.text}</p>
    </section>
  )
}
