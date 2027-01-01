import type { LinkItem } from './types'

/** Bağlanma yerleri elle yazılmaz; `linkPoints` kuralla bulur. */
export const LINKING: readonly LinkItem[] = [
  'Akşam oldu, eve erken dönelim.', 'Bir an önce başlamak iyidir.', 'Söz uçar, yazı kalır.', 'Her akşam evde kitap okurum.', 'Kuş uçtu, güneş açtı.',
  'İnsan insanın yurdudur.', 'Güzel ahlak en büyük servettir.', 'Dün akşam annem aradı.', 'Bahar ayında ağaçlar açar.', 'Kadın elindeki çantayı açtı.',
  'Toplantı saat onda, unutma.', 'Yüksek apartmanların arasından geçtik.', 'Ben onu uzun uzun anlattım.', 'Deniz üstünde ince bir sis vardı.', 'Son otobüs az önce kalktı.',
  'Gel, oturup açık açık konuşalım.', 'Her iş emek ister.', 'Sıcak ekmek aldım, ama az aldım.', 'Çocuklar okuldan erken ayrıldı.', 'Yarın öğlen İzmir otobüsüne bineceğiz.',
  'Bu kitabın ilk üç sayfası eksik.', 'Kalın ve ağır bir defter aradım.', 'Az insan, çok iş; akşam yine uzadı.', 'Türk edebiyatını yeniden okuyorum.',
].map((text, i) => ({ id: `ln-${i + 1}`, text }))
