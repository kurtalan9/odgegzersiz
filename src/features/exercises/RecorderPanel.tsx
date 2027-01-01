import { Mic, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { saveRecording } from '../../data/repo'
import type { VoiceReport } from '../../domain/recording'
import { type ActiveRecording, canRecord, measure, recordingError, startRecording } from '../../services/recorder'
import { stopSpeaking } from '../../services/sound'

/** Sıradan konuşma temposu için kaba aralık; kural değil, yön gösterir. */
const SLOW = 3.5
const FAST = 6.5
/** Bunun üstü, metnin tamamının okunmadığını gösterir. */
const PARTIAL = 12
function paceText(rate: number): string {
  if (rate > PARTIAL) return 'Metnin tamamı okunmamış görünüyor, tempo hesaplanmadı.'
  const measured = `Saniyede ${rate.toFixed(1)} hece.`
  if (rate < SLOW) return `${measured} Ağır tempo. Alıştırma için iyi; günlük konuşmada biraz hızlanabilirsin.`
  return `${measured} ${rate > FAST ? 'Hızlı tempo. Hece sonları yutuluyorsa yavaşla.' : 'Rahat anlaşılır tempo.'}`
}
function Report({ report, hasText }: { report: VoiceReport; hasText: boolean }) {
  if (report.isQuiet) return <p className="text-warn">Ses çok kısık geldi. Telefonu ağzına bir karış yaklaştır.</p>
  return (
    <p>{report.seconds.toFixed(0)} saniye, {report.pauses} duraklama{report.pauses > 0 ? ` (en uzunu ${report.longestPause.toFixed(1)} sn)` : ''}.
      {hasText && ` ${paceText(report.syllablesPerSecond)}`}
    </p>
  )
}

/** syllables 0 ise metin yoktur, tempo hesaplanmaz. */
export function RecorderPanel({ title, day, syllables, onReport, onBusy }: { title: string; day: string; syllables: number; onReport?: (r: VoiceReport) => void; /** Kayıt sürerken üst bileşen ilerlemeyi kapatır. */ onBusy: (isBusy: boolean) => void }) {
  const active = useRef<ActiveRecording | null>(null)
  const isMounted = useRef(true)
  const [status, setStatus] = useState<'idle' | 'starting' | 'recording' | 'working'>('idle')
  const [clip, setClip] = useState<{ blob: Blob; url: string; isSaved: boolean } | null>(null)
  const [report, setReport] = useState<VoiceReport | null>(null)
  const [error, setError] = useState('')
  const [isKeeping, setKeeping] = useState(false)
  useEffect(() => { onBusy(status !== 'idle') }, [status, onBusy])
  useEffect(() => {
    isMounted.current = true
    return () => { isMounted.current = false; active.current?.cancel() }
  }, [])
  const url = clip?.url
  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])
  if (!canRecord()) return <p className="text-sm text-muted">Bu tarayıcı ses kaydını desteklemiyor; alıştırmayı kayıtsız yapabilirsin.</p>

  const start = async () => {
    setError('')
    setStatus('starting')
    stopSpeaking()
    try {
      const recording = await startRecording()
      if (!isMounted.current) return recording.cancel()
      active.current = recording
      setClip(null)
      setReport(null)
      setStatus('recording')
    } catch (e) {
      setError(recordingError(e))
      setStatus('idle')
    }
  }
  const stop = async () => {
    setStatus('working')
    try {
      const blob = await active.current?.stop()
      active.current = null
      if (!blob || !isMounted.current) return
      setClip({ blob, url: URL.createObjectURL(blob), isSaved: false })
      const measured = await measure(blob, syllables).catch(() => null)
      if (!isMounted.current) return
      setReport(measured)
      if (measured && !measured.isQuiet) onReport?.(measured)
    } catch (e) {
      setError(recordingError(e))
    } finally {
      if (isMounted.current) setStatus('idle')
    }
  }
  const keep = async () => {
    if (!clip || isKeeping) return
    setKeeping(true)
    try {
      await saveRecording(title, clip.blob, day)
      setClip({ ...clip, isSaved: true })
    } catch {
      setError('Kayıt saklanamadı; cihazda yer kalmamış olabilir.')
    } finally {
      setKeeping(false)
    }
  }
  return (
    <section className="grid gap-3 rounded-2xl bg-surface p-4" aria-label="Ses kaydı">
      {status === 'recording'
        ? <button type="button" className="btn bg-voice text-on-tone" onClick={stop}><Square aria-hidden size={18} />Kaydı bitir</button>
        : <button type="button" className="btn btn-soft" disabled={status !== 'idle'} onClick={start}><Mic aria-hidden size={20} />{clip ? 'Yeniden kaydet' : 'Kendini kaydet'}</button>}
      {clip && <audio controls src={clip.url} className="w-full"><track kind="captions" /></audio>}
      {report && <Report report={report} hasText={syllables > 0} />}
      {clip && <button type="button" className="btn btn-line" disabled={clip.isSaved || isKeeping} onClick={keep}>{clip.isSaved ? 'Ses günlüğünde' : 'Ses günlüğüne koy'}</button>}
      {error && <p role="alert" className="text-sm text-warn">{error}</p>}
      {!clip && !error && <p className="text-sm text-muted">İsteğe bağlı. Ses bu cihazdan çıkmaz.</p>}
    </section>
  )
}
