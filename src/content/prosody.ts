import type { ProsodyText } from './types'

export const PROSODY: readonly ProsodyText[] = [
  { id: 'ps-haber', title: 'Haber bülteni', style: 'Tarafsız, tok, dengeli', tip: 'Her cümleyi alçalan tonla kapat. Sayıları acele etmeden söyle.',
    text: 'İyi *akşamlar*. ↘ || Kent merkezinde bu sabah başlayan *yağış* | öğle saatlerinde etkisini artırdı. ↘ || Yetkililer, | sürücüleri *dikkatli* olmaları konusunda uyardı. ↘ || Yağışın | *yarın* akşama kadar sürmesi bekleniyor. ↘' },
  { id: 'ps-sunum', title: 'Sunum açılışı', style: 'Güvenli, sıcak', tip: 'Sorudan sonra iki saniye bekle; dinleyici düşünsün.',
    text: 'Size tek bir *soru* sorarak başlamak istiyorum. ↘ || En son ne zaman | *telefonunuza* bakmadan | bir saat geçirdiniz? ↗ || Bugün | dikkatimizi *neden* kaybettiğimizi | ve onu *nasıl* geri alacağımızı konuşacağız. ↘' },
  { id: 'ps-masal', title: 'Masal anlatımı', style: 'Yumuşak, merak uyandıran', tip: 'Merak anından önce sesini alçalt ve yavaşla.',
    text: 'Bir *varmış*, | bir *yokmuş*. ↘ || Uzak bir dağın tepesinde | *hiç* uyumayan bir saatçi yaşarmış. ↘ || Her gece | saatlerini *tek tek* kurar, | sonra pencereye gidip | sessizce *beklermiş*. ↘ || Peki, | *kimi* beklermiş? ↗' },
  { id: 'ps-duyuru', title: 'Yolcu duyurusu', style: 'Net, yavaş, açık', tip: 'Yer adını ve saati ayrı birer parça gibi söyle.',
    text: 'Sayın *yolcularımız*, ↗ || *Eskişehir* yönüne gidecek tren | saat *on dörtte* | *üçüncü* perondan hareket edecektir. ↘ || Lütfen | sarı çizginin *gerisinde* bekleyiniz. ↘' },
  { id: 'ps-itiraz', title: 'Nazik itiraz', style: 'Sakin, kararlı', tip: "'Ama' sözcüğünü yükseltme; vurguyu gerekçeye ver.",
    text: 'Görüşünüzü *anlıyorum*. ↘ || Ancak | ben bu konuda *farklı* düşünüyorum. ↘ || Süreyi kısaltırsak | *hata* payımız artar. ↘ || Bir hafta *daha* çalışırsak | işi *bir kez* yapar, | geri dönmek zorunda kalmayız. ↘' },
  { id: 'ps-tesekkur', title: 'Teşekkür konuşması', style: 'İçten, ağır', tip: 'Adı ya da grubu söyledikten sonra kısa bir durak ver.',
    text: 'Bu akşam burada *tek başıma* durmuyorum. ↘ || Arkamda | sabaha kadar *çalışan* bir ekip, | sabırla *bekleyen* bir aile var. ↘ || Bu ödül | *onların*. ↘ || *Hepinize* | yürekten teşekkür ederim. ↘' },
  { id: 'ps-siir', title: 'Betimleme', style: 'Görüntü çizen, ritimli', tip: 'Her görüntüden sonra dinleyiciye onu kurması için zaman ver.',
    text: 'Sabah, | denizin üstüne *ince* bir sis inmişti. ↘ || Kayıklar | *kıpırtısız*, | martılar *suskun*. ↘ || Derken | uzaktan bir *düdük* duyuldu, ↗ | ve şehir | *yavaşça* uyandı. ↘' },
  { id: 'ps-yonerge', title: 'Yol tarifi', style: 'Adım adım, anlaşılır', tip: 'Her adım tek nefes; adımlar arasında uzun dur.',
    text: '*Önce* | köprüyü geçin. ↘ || *Sonra* | ikinci ışıktan *sağa* dönün. ↘ || Yaklaşık *iki yüz* metre ileride | sarı bir bina göreceksiniz. ↘ || *Giriş*, | binanın *arka* tarafında. ↘' },
  { id: 'ps-ikna', title: 'İkna', style: 'Canlı, yükselen enerji', tip: 'Üçlü sıralamada son öğeyi en güçlü söyle.',
    text: 'Bunu *daha ucuza* yapabiliriz. ↗ || Bunu *daha hızlı* yapabiliriz. ↗ || Ama asıl önemlisi, | bunu *daha iyi* yapabiliriz! ↘ || Gereken tek şey | bugün *karar* vermek. ↘' },
  { id: 'ps-soru', title: 'Sorular', style: 'Soru tonlarını ayıran', tip: "Soru sözcüğü varsa vurgu ondadır; 'mi' varsa ondan önceki sözcüktedir.",
    text: '*Nereye* gidiyorsun? ↘ || *Yarın* mı gidiyorsun? ↗ || Yarın *sen* mi gidiyorsun? ↗ || Yarın *İzmir’e* mi gidiyorsun? ↗ || *Kimle* gidiyorsun | ve *ne zaman* döneceksin? ↘' },
]
