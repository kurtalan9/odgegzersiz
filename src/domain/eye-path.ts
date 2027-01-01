/** Göz turundaki noktanın yolu. x ve y, ekranın 0 ile 1 arasındaki oranıdır. */
export type EyePath = 'horizontal' | 'vertical' | 'diagonal' | 'circle' | 'eight' | 'corners'
export interface Point { x: number; y: number }

const wave = (turns: number): number => (1 - Math.cos(turns * 2 * Math.PI)) / 2
const CORNERS: readonly Point[] = [{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 0.5, y: 0 }, { x: 0.5, y: 1 }, { x: 0, y: 0.5 }, { x: 1, y: 0.5 }]

/** progress: hareketin 0 ile 1 arası ilerlemesi, turns: toplam tur sayısı */
export function eyePoint(path: EyePath, progress: number, turns: number): Point {
  const t = progress * turns
  switch (path) {
    case 'horizontal': return { x: wave(t), y: 0.5 }
    case 'vertical': return { x: 0.5, y: wave(t) }
    // Yarısında öteki köşegene geçer; geçişte nokta ortadadır.
    case 'diagonal': {
      const shifted = (1 - Math.sin(t * 2 * Math.PI)) / 2
      return { x: shifted, y: progress < 0.5 ? shifted : 1 - shifted }
    }
    // Yarısında yön değiştirir.
    case 'circle': {
      const angle = (progress < 0.5 ? t : turns - t) * 2 * Math.PI
      return { x: 0.5 + Math.cos(angle) / 2, y: 0.5 + Math.sin(angle) / 2 }
    }
    case 'eight': return { x: 0.5 + Math.sin(t * 2 * Math.PI) / 2, y: 0.5 + Math.sin(t * 4 * Math.PI) / 2 }
    case 'corners': return CORNERS[Math.floor(t * CORNERS.length) % CORNERS.length] ?? { x: 0.5, y: 0.5 }
  }
}
