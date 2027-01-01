import { Minus, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ProgressBar, Segmented } from '../../components/ui'
import { chunk, focusIndex, frameMs, MAX_WPM, MIN_WPM } from '../../domain/reading'

interface FlowProps { text: string; speed: number; onEnd: (speed: number) => void }

/** Grup grup ilerleyen saat; her grubun süresi uzunluğuna ve noktalamaya göre değişir. */
function useFlow(groups: readonly string[], speed: number) {
  const [index, setIndex] = useState(0)
  const [isPlaying, setPlaying] = useState(false)
  const isOver = index >= groups.length
  useEffect(() => {
    const group = groups[index]
    if (!isPlaying || group === undefined) return
    const timer = setTimeout(() => setIndex(index + 1), frameMs(group, speed))
    return () => clearTimeout(timer)
  }, [groups, index, isPlaying, speed])
  return { index, setIndex, isPlaying: isPlaying && !isOver, setPlaying, isOver }
}
function SpeedControl({ speed, onChange }: { speed: number; onChange: (v: number) => void }) {
  const set = (v: number) => onChange(Math.min(MAX_WPM, Math.max(MIN_WPM, v)))
  return (
    <div className="flex items-center justify-between rounded-full bg-raised">
      <button type="button" className="icon-btn" aria-label="Yavaşlat" onClick={() => set(speed - 10)}><Minus aria-hidden /></button>
      <span className="tabular-nums" aria-live="polite">dakikada {speed} kelime</span>
      <button type="button" className="icon-btn" aria-label="Hızlandır" onClick={() => set(speed + 10)}><Plus aria-hidden /></button>
    </div>
  )
}

export function PacerView({ text, speed: initial, onEnd }: FlowProps) {
  const [speed, setSpeed] = useState(initial)
  const [size, setSize] = useState(2)
  const [groups, setGroups] = useState(() => chunk(text, 2))
  const flow = useFlow(groups, speed)
  const active = useRef<HTMLSpanElement>(null)
  // biome-ignore lint/correctness/useExhaustiveDependencies: her yeni grupta görünür alana kaydır
  useEffect(() => { if (flow.isPlaying) active.current?.scrollIntoView({ block: 'center', behavior: 'auto' }) }, [flow.index, flow.isPlaying])
  const resize = (next: number) => { setSize(next); setGroups(chunk(text, next)); flow.setIndex(0); flow.setPlaying(false) }
  return (
    <>
      <p className="reading pb-4">
        {groups.map((g, i) => <span key={`${i}-${g}`} ref={i === flow.index ? active : null} className={i === flow.index ? 'rounded bg-read text-on-tone' : i < flow.index ? 'text-muted' : ''}>{g}{' '}</span>)}
      </p>
      <div className="action-bar">
        {!flow.isPlaying && !flow.isOver && <Segmented label="Bir bakışta" value={size} options={[[1, '1 kelime'], [2, '2 kelime'], [3, '3 kelime']]} onChange={resize} />}
        <SpeedControl speed={speed} onChange={setSpeed} />
        {flow.isOver
          ? <button type="button" className="btn btn-main" onClick={() => onEnd(speed)}>Devam</button>
          : <button type="button" className="btn btn-main" onClick={() => flow.setPlaying(!flow.isPlaying)}>{flow.isPlaying ? 'Duraklat' : flow.index > 0 ? 'Sürdür' : 'Ritmi başlat'}</button>}
      </div>
    </>
  )
}

function FocusWord({ word }: { word: string }) {
  const letters = [...word]
  const at = focusIndex(word)
  return (
    <p className="grid grid-cols-[2fr_auto_3fr] font-read text-[clamp(1.5rem,7.5vw,2.75rem)] leading-none font-semibold">
      <span className="text-right">{letters.slice(0, at).join('')}</span><span className="text-voice-text">{letters[at]}</span><span>{letters.slice(at + 1).join('')}</span>
    </p>
  )
}
export function RsvpView({ text, speed: initial, onEnd }: FlowProps) {
  const [speed, setSpeed] = useState(initial)
  const [groups] = useState(() => chunk(text, 1))
  const flow = useFlow(groups, speed)
  return (
    <>
      <ProgressBar value={flow.index / groups.length} label="Metin" tone="read" />
      <div className="grid flex-1 content-center">
        <div className="grid min-h-40 content-center overflow-hidden rounded-3xl bg-surface px-3"><FocusWord word={groups[Math.min(flow.index, groups.length - 1)] ?? ''} /></div>
      </div>
      <div className="action-bar">
        <button type="button" className="btn btn-soft" disabled={flow.index === 0} onClick={() => flow.setIndex(Math.max(0, flow.index - 10))}>10 kelime geri</button>
        <SpeedControl speed={speed} onChange={setSpeed} />
        {flow.isOver
          ? <button type="button" className="btn btn-main" onClick={() => onEnd(speed)}>Devam</button>
          : <button type="button" className="btn btn-main" onClick={() => flow.setPlaying(!flow.isPlaying)}>{flow.isPlaying ? 'Duraklat' : flow.index > 0 ? 'Sürdür' : 'Akışı başlat'}</button>}
      </div>
    </>
  )
}
