import { expect, test } from 'vitest'
import { type EyePath, eyePoint } from './eye-path'

const PATHS: readonly EyePath[] = ['horizontal', 'vertical', 'diagonal', 'circle', 'eight', 'corners']
const walk = (path: EyePath) => Array.from({ length: 1001 }, (_, i) => eyePoint(path, i / 1000, 4))

test.each(PATHS)('%s: ekranda kalır ve ekranın iki ucuna ulaşır', (path) => {
  const points = walk(path)
  for (const p of points) for (const v of [p.x, p.y]) { expect(v).toBeGreaterThanOrEqual(-1e-9); expect(v).toBeLessThanOrEqual(1 + 1e-9) }
  const spread = (key: 'x' | 'y') => Math.max(...points.map((p) => p[key])) - Math.min(...points.map((p) => p[key]))
  if (path !== 'vertical') expect(spread('x')).toBeGreaterThan(0.98)
  if (path !== 'horizontal') expect(spread('y')).toBeGreaterThan(0.98)
})
test.each(PATHS.filter((p) => p !== 'corners'))('%s: nokta sıçramaz', (path) => {
  walk(path).forEach((p, i, all) => { const q = all[i - 1]; if (q) expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeLessThan(0.05) })
})
