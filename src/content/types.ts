import type { SoundGroup } from '../domain/plan'

export interface Twister { id: string; group: SoundGroup; level: 1 | 2 | 3; text: string; tip: string }
export interface PronItem { id: string; right: string; wrong: string; note: string }
/** at: vurgulu hecenin sırası. meaning: aynı yazılan sözcükleri ayırmak için */
export interface StressItem { id: string; parts: readonly string[]; at: number; rule: string; meaning?: string }
export interface LinkItem { id: string; text: string }
export interface Question { text: string; options: readonly string[]; answer: number }
export interface Story { id: string; category: 'Hikâye' | 'Bilim' | 'Doğa' | 'Kültür' | 'Yaşam'; title: string; text: string; questions: readonly Question[] }
/** İşaretler: | kısa durak, || uzun durak, *vurgu*, ↗ yükselen, ↘ alçalan ton */
export interface ProsodyText { id: string; title: string; style: string; tip: string; text: string }
