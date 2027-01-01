import { CalendarPlus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Loading, Page, PageHeader, Segmented, Stat } from '../../components/ui'
import { useDay, useResults, useSettings } from '../../data/hooks'
import { changeProgram, saveSettings } from '../../data/repo'
import { reminderIcs } from '../../domain/calendar'
import { streak } from '../../domain/day'
import { activeDays, minutesByDay } from '../../domain/stats'
import { isIos, isStandalone, isStoragePersistent, saveFile } from '../../services/device'
import { voiceStatus } from '../../services/sound'
import { BackupPanel } from './BackupPanel'
import { InstallGuide } from './InstallGuide'
import { VoiceDiary } from './VoiceDiary'

const DAYS = 28
function Month({ items }: { items: readonly { day: string; minutes: number }[] }) {
  const max = Math.max(10, ...items.map((i) => i.minutes))
  const total = Math.round(items.reduce((s, i) => s + i.minutes, 0))
  return (
    <figure className="panel grid gap-2">
      <figcaption>Son dört haftada <strong>{total} dakika</strong></figcaption>
      <div role="img" aria-label={`Son ${DAYS} günde ${items.filter((i) => i.minutes > 0).length} gün çalışıldı`} className="flex h-24 items-end gap-0.5">
        {items.map((i) => <span key={i.day} title={`${i.day}: ${Math.round(i.minutes)} dk`} className={`flex-1 rounded-t ${i.minutes > 0 ? 'bg-read' : 'bg-raised'}`} style={{ height: `${Math.max(4, (i.minutes / max) * 100)}%` }} />)}
      </div>
    </figure>
  )
}
function Reminder({ day, minutes }: { day: string; minutes: number }) {
  const [time, setTime] = useState('20:00')
  const [error, setError] = useState('')
  const add = async () => {
    const [hour, minute] = time.split(':').map(Number)
    if (hour === undefined || minute === undefined || Number.isNaN(hour + minute)) return setError('Önce bir saat seç.')
    setError('')
    try {
      await saveFile('odg-hatirlatma.ics', reminderIcs(day, hour, minute, minutes, new Date()), 'text/calendar')
    } catch {
      setError('Takvim dosyası açılamadı. Düğmeye yeniden dokun.')
    }
  }
  return (
    <section className="grid content-start gap-3">
      <h2 className="text-2xl">Günlük hatırlatma</h2>
      <p className="text-muted">Her gün tekrarlanan bir takvim etkinliği oluşturur. Bildirimi takvimin gönderir, oradan değiştirir ya da silersin.</p>
      <div className="flex gap-2">
        <input type="time" aria-label="Hatırlatma saati" className="min-h-12 rounded-full border border-line bg-surface px-4" value={time} onChange={(e) => setTime(e.target.value)} />
        <button type="button" className="btn btn-soft" onClick={add}><CalendarPlus aria-hidden size={20} />Takvime ekle</button>
      </div>
      {error && <p role="alert" className="text-warn">{error}</p>}
    </section>
  )
}
export function ProfilePage() {
  const settings = useSettings()
  const results = useResults()
  const day = useDay()
  const [isPersistent, setPersistent] = useState<boolean | null>(null)
  useEffect(() => { isStoragePersistent().then(setPersistent, () => setPersistent(false)) }, [])
  if (!settings || !results) return <Loading />
  const days = activeDays(results)
  return (
    <>
      <PageHeader title="Profil" />
      <Page>
        <dl className="grid grid-cols-3 gap-3"><Stat value={streak(days, day)} name="günlük seri" /><Stat value={days.size} name="çalışılan gün" /><Stat value={results.length} name="alıştırma" /></dl>
        <Month items={minutesByDay(results, day, DAYS)} />
        <div className="grid gap-9 wide:grid-cols-2">
          <section className="grid content-start gap-4">
            <h2 className="text-2xl">Günlük program</h2>
            <Segmented label="Günde ne kadar?" value={settings.minutes} options={[[10, '10 dk'], [15, '15 dk'], [25, '25 dk']]} onChange={(minutes) => void changeProgram(day, { minutes })} />
            <Segmented label="Ağırlık" value={settings.focus} options={[['balanced', 'Dengeli'], ['diction', 'Diksiyon'], ['reading', 'Okuma']]} onChange={(focus) => void changeProgram(day, { focus })} />
            <h2 className="mt-3 text-2xl">Görünüm</h2>
            <Segmented label="Tema" value={settings.theme} options={[['dark', 'Koyu'], ['light', 'Açık']]} onChange={(theme) => void saveSettings({ theme })} />
            <Segmented label="Çalışma yazısı" value={settings.textSize} options={[['normal', 'Normal'], ['large', 'Büyük']]} onChange={(textSize) => void saveSettings({ textSize })} />
            {voiceStatus() !== 'ready' && <p className="rounded-2xl bg-warn-bg p-4 text-sm text-warn">Cihazda Türkçe okuma sesi bulunamadı; “Örnek dinle” çalışmayabilir. Diğer her şey çalışır.</p>}
          </section>
          <div className="grid content-start gap-9">
            <Reminder day={day} minutes={settings.minutes} />
            <BackupPanel lastBackupAt={settings.lastBackupAt} />
            {isPersistent === false && <p className="text-sm text-muted">Tarayıcı kalıcı depolama izni vermedi. Yer azalırsa veri silinebilir, düzenli yedek al.</p>}
            {isIos() && !isStandalone() && <InstallGuide canDismiss={false} />}
          </div>
        </div>
        <VoiceDiary />
      </Page>
    </>
  )
}
