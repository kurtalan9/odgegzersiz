import type { EyePath } from '../domain/eye-path'
import type { SoundGroup } from '../domain/plan'

export interface BreathPattern { id: string; name: string; purpose: string; cycles: number; phases: readonly { label: string; seconds: number; scale: number; /** Sesli yönlendirmede söylenen söz */ say: string }[] }
export const BREATHS: readonly BreathPattern[] = [
  { id: 'konusma', name: 'Konuşma nefesi', purpose: 'Kısa al, uzun ver. Cümle sonunda nefesin tükenmesin.', cycles: 6, phases: [
    { label: 'Burundan al', seconds: 4, scale: 1, say: 'Al' }, { label: 'Tut', seconds: 2, scale: 1, say: 'Tut' }, { label: '“Sss” ile ver', seconds: 8, scale: 0.45, say: 'Ver' }] },
  { id: 'diyafram', name: '4-4-6-2', purpose: 'Karnın şişsin, omuzların kıpırdamasın.', cycles: 6, phases: [
    { label: 'Al', seconds: 4, scale: 1, say: 'Al' }, { label: 'Tut', seconds: 4, scale: 1, say: 'Tut' }, { label: 'Ver', seconds: 6, scale: 0.45, say: 'Ver' }, { label: 'Bekle', seconds: 2, scale: 0.45, say: 'Bekle' }] },
  { id: 'sakin', name: '4-7-8', purpose: 'Konuşmadan önce sakinleşmek için. Başın dönerse bırak.', cycles: 4, phases: [
    { label: 'Al', seconds: 4, scale: 1, say: 'Al' }, { label: 'Tut', seconds: 7, scale: 1, say: 'Tut' }, { label: 'Ver', seconds: 8, scale: 0.45, say: 'Ver' }] },
]

export const WARMUPS: readonly { title: string; how: string; seconds: number }[] = [
  { title: 'Omuz ve boyun', how: 'Omuzlarını kulaklarına çek, bırak. Başını yavaşça sağa ve sola çevir.', seconds: 15 },
  { title: 'Çene gevşetme', how: 'Avuçlarınla yanaklarını aşağı doğru sıvazla, çeneni serbest bırak.', seconds: 15 },
  { title: 'Dudak titretme', how: 'Dudaklarını “brrr” diye titret. Sesini alçaktan yükseğe kaydır.', seconds: 15 },
  { title: 'Öpücük ve gülümseme', how: 'Dudaklarını öne uzat, sonra geniş gülümse. Abartarak değiştir.', seconds: 15 },
  { title: 'Dil çevirme', how: 'Ağzın kapalı, dilini dişlerinin önünde daire çizerek dolaştır. Yarısında yön değiştir.', seconds: 15 },
  { title: 'Dil ucu', how: '“La la la”, sonra “ta da ta da”. Çenen sabit, yalnız dilin çalışsın.', seconds: 15 },
  { title: 'Mırıldanma', how: 'Dudakların kapalı “mmm” de. Titreşimi dudaklarında ve burnunda hisset.', seconds: 15 },
  { title: 'Büyük ünlüler', how: '“A, e, ı, i, o, ö, u, ü” de. Her birinde ağzının biçimini abart.', seconds: 15 },
]

/** Hece dizileri: ünsüz, sekiz ünlüyle birleşir. */
export const SYLLABLE_SOUNDS: Readonly<Record<SoundGroup, readonly string[]>> = {
  'R/L': ['r', 'l', 'rl'], 'Ş/S/Z/Ç': ['s', 'ş', 'z', 'ç'], 'P/B/M': ['p', 'b', 'm'], 'F/V/H': ['f', 'v', 'h'],
  'K/G/T/D': ['k', 'g', 't', 'd'], Ünlüler: ['', 'y', 'm'], Karışık: ['tr', 'br', 'kr', 'str'],
}
export const VOWEL_ORDER = ['a', 'e', 'ı', 'i', 'o', 'ö', 'u', 'ü'] as const

export const SPEECH_FRAMES: readonly { name: string; steps: readonly string[] }[] = [
  { name: 'Görüş', steps: ['Görüşünü tek cümleyle söyle', 'Gerekçeni ver', 'Bir örnek anlat', 'Görüşünü yeniden söyle'] },
  { name: 'Hikâye', steps: ['Nerede ve ne zaman?', 'Ne ters gitti?', 'Ne yaptın?', 'Ne öğrendin?'] },
  { name: 'Açıklama', steps: ['Nedir?', 'Neden önemli?', 'Nasıl yapılır?', 'İlk adım ne?'] },
]
/** frame: SPEECH_FRAMES sırası */
export const TOPICS: readonly { text: string; frame: number }[] = [
  { text: 'Evden çalışmak verimi artırır mı?', frame: 0 }, { text: 'Okullarda telefon yasaklanmalı mı?', frame: 0 }, { text: 'Erken kalkmak abartılıyor mu?', frame: 0 },
  { text: 'Kâğıt kitap mı, ekran mı?', frame: 0 }, { text: 'Haftada dört gün çalışılmalı mı?', frame: 0 }, { text: 'Büyük şehirde mi, küçük kasabada mı yaşamalı?', frame: 0 },
  { text: 'Hediye olarak para verilir mi?', frame: 0 }, { text: 'Herkes yemek yapmayı öğrenmeli mi?', frame: 0 },
  { text: 'Yolunu kaybettiğin bir gün', frame: 1 }, { text: 'Fikrini değiştiren bir konuşma', frame: 1 }, { text: 'Son anda yetiştirdiğin bir iş', frame: 1 },
  { text: 'Bir yabancıdan gördüğün iyilik', frame: 1 }, { text: 'İlk iş günün', frame: 1 }, { text: 'Çocukken inandığın tuhaf bir şey', frame: 1 }, { text: 'Özür dilediğin bir an', frame: 1 },
  { text: 'Sevdiğin bir yemeğin tarifi', frame: 2 }, { text: 'İşini hiç bilmeyen birine anlat', frame: 2 }, { text: 'İyi bir toplantı nasıl yapılır?', frame: 2 },
  { text: 'Yeni bir alışkanlık nasıl kurulur?', frame: 2 }, { text: 'Bir şehri bir günde gezmek', frame: 2 }, { text: 'Bütçe tutmak', frame: 2 }, { text: 'İyi bir soru nasıl sorulur?', frame: 2 },
]
export const FLASH_WORDS = ['göz', 'ses', 'yol', 'deniz', 'kalem', 'sabah', 'nefes', 'ritim', 'kitap', 'bahçe', 'liman', 'rüzgâr', 'pencere', 'yağmur', 'köprü', 'sözcük', 'merdiven', 'karanlık', 'sessizlik', 'gökyüzü', 'yolculuk', 'düşünce'] as const

export interface EyeMove { id: string; title: string; how: string; seconds: number; turns: number; path?: EyePath }
export const EYE_MOVES: readonly EyeMove[] = [
  { id: 'yatay', title: 'Sağa sola', how: 'Başın sabit, yalnız gözlerinle noktayı izle.', seconds: 20, turns: 5, path: 'horizontal' },
  { id: 'dikey', title: 'Yukarı aşağı', how: 'Çeneni oynatma, noktayı gözlerinle izle.', seconds: 20, turns: 5, path: 'vertical' },
  { id: 'capraz', title: 'Çapraz', how: 'Nokta köşeden köşeye gider, yarısında yön değişir.', seconds: 20, turns: 4, path: 'diagonal' },
  { id: 'daire', title: 'Daire', how: 'Ekranın kenarından dön, yarısında ters yöne geç.', seconds: 20, turns: 4, path: 'circle' },
  { id: 'sekiz', title: 'Sekiz çiz', how: 'Noktayı kaçırmadan yumuşakça izle.', seconds: 20, turns: 3, path: 'eight' },
  { id: 'kose', title: 'Köşeden köşeye', how: 'Nokta sıçradıkça gözünle hemen yakala.', seconds: 24, turns: 3, path: 'corners' },
  { id: 'uzak-yakin', title: 'Uzak ve yakın', how: 'Telefonu kol boyu uzakta tut. Yazıya göre noktaya ya da uzağa bak.', seconds: 40, turns: 1 },
  { id: 'dinlen', title: 'Dinlendir', how: 'Gözlerini kapat, gevşet. Ses gelince aç.', seconds: 20, turns: 1 },
]
