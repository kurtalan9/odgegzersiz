import { useState } from 'react'
import { FocusLayout, Loading, Segmented } from '../../components/ui'
import { useSettings } from '../../data/hooks'
import { wordCount } from '../../domain/reading'
import { useWakeLock } from '../../services/wake-lock'
import { PacerView, RsvpView } from '../exercises/flow-views'

const MAX_CHARS = 20_000
const MIN_WORDS = 5
/** Yapıştırılan metin saklanmaz ve sonuç olarak kaydedilmez. */
export function OwnTextPage() {
  const settings = useSettings()
  const [text, setText] = useState('')
  const [mode, setMode] = useState<'pacer' | 'rsvp'>('pacer')
  const [isReading, setReading] = useState(false)
  useWakeLock()
  if (!settings) return <Loading />
  const View = mode === 'pacer' ? PacerView : RsvpView
  const count = wordCount(text)
  return (
    <FocusLayout exit="/okuma" title="Kendi metnin">
      {isReading ? <View text={text} speed={settings.targetWpm} onEnd={() => { window.scrollTo(0, 0); setReading(false) }} /> : (
        <>
          <div className="grid flex-1 content-start gap-4">
            <label className="grid gap-2"><span>Metni yapıştır</span><textarea className="reading min-h-64 rounded-2xl border-2 border-line bg-surface p-4" value={text} maxLength={MAX_CHARS} onChange={(e) => setText(e.target.value)} /></label>
            <p className="text-sm text-muted">{count} kelime, en çok {MAX_CHARS.toLocaleString('tr-TR')} karakter. Metin kaydedilmez.</p>
            <Segmented label="Nasıl okunsun?" value={mode} options={[['pacer', 'Ritimli'], ['rsvp', 'Akan kelimeler']]} onChange={setMode} />
          </div>
          <div className="action-bar"><button type="button" className="btn btn-main" disabled={count < MIN_WORDS} onClick={() => setReading(true)}>Oku</button></div>
        </>
      )}
    </FocusLayout>
  )
}
