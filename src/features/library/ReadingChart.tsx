import type { ReadingPoint } from '../../domain/stats'

const W = 320
const H = 120
const PAD = 14
const LIMIT = 20
/** Tek seri: etkin hız. İlk ve son değer doğrudan etiketlenir. */
export function ReadingChart({ points: all }: { points: readonly ReadingPoint[] }) {
  const points = all.slice(-LIMIT)
  if (points.length < 2) return <p className="rounded-2xl bg-surface p-4 text-muted">İkinci ölçümlü okumadan sonra gelişim çizgin burada görünür.</p>
  const values = points.map((p) => p.effective)
  const min = Math.min(...values)
  const range = Math.max(20, Math.max(...values) - min)
  const at = (v: number, i: number) => ({ x: PAD + (i * (W - PAD * 2)) / (points.length - 1), y: H - PAD - ((v - min) / range) * (H - PAD * 2) })
  const dots = values.map(at)
  return (
    <figure className="panel">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Son ${points.length} ölçümde etkin hız ${values[0]} ile başladı, ${values.at(-1)} oldu.`}>
        <line x1={PAD} x2={W - PAD} y1={H - PAD} y2={H - PAD} stroke="var(--line)" />
        <polyline points={dots.map((d) => `${d.x},${d.y}`).join(' ')} fill="none" stroke="var(--read-text)" strokeWidth="2" strokeLinejoin="round" />
        {dots.map((d, i) => <circle key={points[i]?.at} cx={d.x} cy={d.y} r="4" fill="var(--read-text)" stroke="var(--surface)" strokeWidth="2"><title>{`${points[i]?.day}: ${values[i]}`}</title></circle>)}
      </svg>
      <figcaption className="flex justify-between text-sm text-muted tabular-nums"><span>{points[0]?.day.split('-').reverse().join('.')} · {values[0]}</span><span>{points.at(-1)?.day.split('-').reverse().join('.')} · {values.at(-1)}</span></figcaption>
    </figure>
  )
}
