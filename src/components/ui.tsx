import { ArrowLeft, Volume2, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { speak, voiceStatus } from '../services/sound'

export type Tone = 'voice' | 'read' | 'focus'
export const TONE_BG: Readonly<Record<Tone, string>> = { voice: 'bg-voice', read: 'bg-read', focus: 'bg-focus' }
export const TONE_TEXT: Readonly<Record<Tone, string>> = { voice: 'text-voice-text', read: 'text-read-text', focus: 'text-focus-text' }

export function PageHeader({ title, back, aside }: { title: string; back?: string; aside?: ReactNode }) {
  return (
    <header className="app-header">
      <div className="mx-auto flex min-h-14 max-w-5xl items-center gap-2 px-4 wide:px-8">
        {back && <Link to={back} aria-label="Geri" className="icon-btn -ml-3"><ArrowLeft aria-hidden /></Link>}
        <h1 className="min-w-0 flex-1 truncate text-xl">{title}</h1>
        {aside}
      </div>
    </header>
  )
}
export const Page = ({ children }: { children: ReactNode }) =>
  <main className="mx-auto grid max-w-5xl gap-9 px-4 py-6 wide:px-8">{children}</main>

/** Sekmesiz, odaklı çalışma ekranı */
export function FocusLayout({ exit, title, aside, children }: { exit: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="app-header">
        <div className="mx-auto flex min-h-14 max-w-2xl items-center gap-2 px-4">
          <Link to={exit} aria-label="Alıştırmadan çık" className="icon-btn -ml-3"><X aria-hidden /></Link>
          <h1 className="min-w-0 flex-1 truncate text-lg">{title}</h1>
          {aside}
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pt-5">{children}</main>
    </div>
  )
}
/** Göz alıştırmaları için bütün ekran; yalnız çıkış düğmesi kalır. */
export function FullScreen({ exit, title, children }: { exit: string; title: string; children: ReactNode }) {
  return (
    <main aria-label={title} className="fixed inset-0 z-30 overflow-hidden bg-bg pt-[max(0.5rem,env(safe-area-inset-top))] pr-[env(safe-area-inset-right)] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[env(safe-area-inset-left)]">
      <div className="relative flex h-full flex-col">
        <Link to={exit} aria-label="Alıştırmadan çık" className="icon-btn absolute top-0 left-2 z-10 bg-raised opacity-80"><X aria-hidden /></Link>
        {children}
      </div>
    </main>
  )
}
export function ProgressBar({ value, label, tone = 'voice' }: { value: number; label: string; tone?: Tone }) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-raised">
      <div className={`h-full origin-left transition-transform duration-300 ${TONE_BG[tone]}`} style={{ transform: `scaleX(${percent / 100})` }} />
    </div>
  )
}
export function Speak({ text, rate }: { text: string; rate?: number }) {
  if (voiceStatus() === 'unsupported') return null
  return <button type="button" className="btn btn-line" onClick={() => speak(text, rate)}><Volume2 aria-hidden size={20} />Örnek dinle</button>
}
export function Segmented<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm text-muted">{label}</legend>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-full bg-raised p-1">
        {options.map(([v, text]) => (
          <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)} className={`min-h-11 rounded-full px-2 text-[0.9375rem] font-semibold ${v === value ? 'bg-text text-bg' : 'text-muted'}`}>{text}</button>
        ))}
      </div>
    </fieldset>
  )
}
export const Loading = () => <p role="status" className="p-6 text-muted">Yükleniyor…</p>
export const Stat = ({ value, name }: { value: ReactNode; name: string }) => (
  <div className="flex flex-col-reverse"><dt className="text-sm text-muted">{name}</dt><dd className="text-4xl font-bold tracking-tight tabular-nums">{value}</dd></div>
)
