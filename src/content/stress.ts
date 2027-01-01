import type { StressItem } from './types'

const s = (slug: string, split: string, at: number, rule: string, meaning?: string): StressItem =>
  ({ id: `st-${slug}`, parts: split.split('-'), at, rule, ...(meaning ? { meaning } : {}) })

const LAST = 'Türkçe sözcüklerin çoğunda vurgu son hecededir; vurguyu çeken ekler gelince sona kayar.'
const PLACE = 'Yer adlarında vurgu genellikle son heceye gelmez.'
const NEG = 'Olumsuzluk eki -ma/-me vurguyu kendinden önceki heceye atar.'
const PRESENT = 'Şimdiki zaman eki -yor vurgu almaz; vurgu önceki hecededir.'
const ADVERB = 'Birçok zarf ve bağlaçta vurgu ilk hecededir.'
const KIN = 'Bazı akrabalık adlarında vurgu ilk hecededir.'
const LOAN = 'Batı dillerinden gelen bazı sözcüklerde vurgu sondan önceki hecededir.'
const ENCLITIC = 'Bu ek vurgu almaz; vurgu ondan önceki hecede kalır.'

export const STRESS: readonly StressItem[] = [
  s('ankara', 'An-ka-ra', 0, PLACE), s('istanbul', 'İs-tan-bul', 1, PLACE), s('izmir', 'İz-mir', 0, PLACE), s('antalya', 'An-tal-ya', 1, PLACE),
  s('bursa', 'Bur-sa', 0, PLACE), s('samsun', 'Sam-sun', 0, PLACE), s('erzurum', 'Er-zu-rum', 0, PLACE), s('adana', 'A-da-na', 0, PLACE),
  s('turkiye', 'Tür-ki-ye', 0, PLACE), s('almanya', 'Al-man-ya', 1, PLACE), s('fransa', 'Fran-sa', 0, PLACE),
  s('ordu-sehir', 'Or-du', 0, PLACE, 'şehir'), s('ordu-asker', 'or-du', 1, LAST, 'askerî birlik'),
  s('misir-ulke', 'Mı-sır', 0, PLACE, 'ülke'), s('misir-bitki', 'mı-sır', 1, LAST, 'bitki'),
  s('bebek-semt', 'Be-bek', 0, PLACE, 'semt'), s('bebek-cocuk', 'be-bek', 1, LAST, 'küçük çocuk'),
  s('kartal-semt', 'Kar-tal', 0, PLACE, 'ilçe'), s('kartal-kus', 'kar-tal', 1, LAST, 'kuş'),
  s('kitap', 'ki-tap', 1, LAST), s('cicek', 'çi-çek', 1, LAST), s('ogretmen', 'öğ-ret-men', 2, LAST), s('arkadas', 'ar-ka-daş', 2, LAST),
  s('kitaplar', 'ki-tap-lar', 2, LAST), s('okuldan', 'o-kul-dan', 2, LAST), s('guzellik', 'gü-zel-lik', 2, LAST), s('gazeteci', 'ga-ze-te-ci', 3, LAST), s('evlerimiz', 'ev-le-ri-miz', 3, LAST),
  s('gelmedi', 'gel-me-di', 0, NEG), s('okumadim', 'o-ku-ma-dım', 1, NEG), s('konusma-emir', 'ko-nuş-ma', 1, NEG, 'emir: sus'), s('konusma-isim', 'ko-nuş-ma', 2, LAST, 'isim: söylev'),
  s('yazma-emir', 'yaz-ma', 0, NEG, 'emir: yazmayı bırak'), s('yazma-isim', 'yaz-ma', 1, LAST, 'isim: yazma işi'),
  s('yaziyorum', 'ya-zı-yo-rum', 1, PRESENT), s('geliyor', 'ge-li-yor', 1, PRESENT), s('okuyoruz', 'o-ku-yo-ruz', 1, PRESENT),
  s('belki', 'bel-ki', 0, ADVERB), s('simdi', 'şim-di', 0, ADVERB), s('yarin', 'ya-rın', 0, ADVERB, 'gelecek gün'), s('sadece', 'sa-de-ce', 0, ADVERB), s('ancak', 'an-cak', 0, ADVERB), s('henuz', 'he-nüz', 0, ADVERB),
  s('anne', 'an-ne', 0, KIN), s('teyze', 'tey-ze', 0, KIN), s('abla', 'ab-la', 0, KIN),
  s('lokanta', 'lo-kan-ta', 1, LOAN), s('banka', 'ban-ka', 0, LOAN), s('radyo', 'rad-yo', 0, LOAN), s('sinema', 'si-ne-ma', 1, LOAN), s('tiyatro', 'ti-yat-ro', 1, LOAN), s('gazete', 'ga-ze-te', 1, LOAN),
  s('turkce', 'Türk-çe', 0, `-ca/-ce: ${ENCLITIC}`), s('insanca', 'in-san-ca', 1, `-ca/-ce: ${ENCLITIC}`), s('arabayla', 'a-ra-bay-la', 2, `-la/-le: ${ENCLITIC}`),
  s('kosarken', 'ko-şar-ken', 1, `-ken: ${ENCLITIC}`), s('ogretmendir', 'öğ-ret-men-dir', 2, `-dır/-dir: ${ENCLITIC}`),
]
