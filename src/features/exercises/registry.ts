import type { ComponentType } from 'react'
import type { Tone } from '../../components/ui'
import type { Kind } from '../../domain/plan'
import { Saccade, Schulte, Span } from './Attention'
import { Breath } from './Breath'
import { Linking, Pronunciation, Stress } from './Drills'
import { EyeTour } from './EyeTour'
import { Pacer, Rsvp } from './Flow'
import { Repeated, Scan } from './RepeatedScan'
import { Syllables } from './Syllables'
import { Timed } from './Timed'
import { Twisters } from './Twisters'
import type { ExerciseProps } from './types'
import { Prosody, Speech } from './Voice'
import { Warmup } from './Warmup'

export interface ExerciseInfo { title: string; tone: Tone; short: string; why: string; how: string; component: ComponentType<ExerciseProps> }

/** why: araştırmanın desteklediğinden fazlasını söyleme. Kaynaklar RESEARCH.md içinde. */
export const EXERCISES: Readonly<Record<Kind, ExerciseInfo>> = {
  breath: { title: 'Nefes', tone: 'voice', short: 'Uzun ve eşit nefes ver', why: 'Cümlenin sonunda sesin sönmesi çoğu zaman nefesin yetmemesindendir.', how: 'Otur ya da ayakta dur. Omuzların sabit, karnın hareketli olsun. Başın dönerse bırak.', component: Breath },
  warmup: { title: 'Yüz ve ses ısınması', tone: 'voice', short: 'Çene, dudak, dil', why: 'Gevşek çene ve hareketli dudak, sesleri net çıkarmayı kolaylaştırır.', how: 'Sekiz kısa hareket kendiliğinden ilerler. Ağrı duyarsan atla.', component: Warmup },
  syllables: { title: 'Hece dizileri', tone: 'voice', short: 'Metronomla boğumlama', why: 'Günün sesini sözcükten ayırıp tek başına çalışırsın.', how: 'Her vuruşta bir hece söyle. Net kaldığın sürece hızı artır.', component: Syllables },
  twister: { title: 'Tekerleme', tone: 'voice', short: 'On tekerleme, süre yok', why: 'Abartılı ve ağır boğumlama, araştırmalarda anlaşılırlığı en çok artıran yönergedir. Hız en son gelir.', how: 'Oku, “Okudum” de, sıradaki gelsin. Önce ağır ve abartılı söyle, istersen hızlanarak yinele.', component: Twisters },
  pron: { title: 'Telaffuz', tone: 'voice', short: 'Sık yanlış söylenenler', why: 'Yerleşmiş yanlışlar fark edilmeden düzelmez.', how: 'Doğru biçimi seç, sonra üç kez sesli söyle.', component: Pronunciation },
  stress: { title: 'Hece vurgusu', tone: 'voice', short: 'Güçlü heceyi bul', why: 'Yanlış hecedeki vurgu, doğru sesleri bile yabancı duyurur; bazen anlamı değiştirir.', how: 'Sözcüğü sesli söyle, güçlü çıkan heceye dokun.', component: Stress },
  linking: { title: 'Ulama', tone: 'voice', short: 'Sözcükleri bağla', why: 'Ulama konuşmayı akıtır, kesik kesik okumayı önler.', how: 'Birbirine bağlanacak sözcüklerin arasına dokun.', component: Linking },
  prosody: { title: 'Durak ve tonlama', tone: 'voice', short: 'İşaretli metin okuma', why: 'Doğru yerde susmak ve sesi değiştirmek dinlenmeyi sağlar.', how: 'İşaretleri izleyerek sesli oku. İki kez yinele.', component: Prosody },
  speech: { title: 'Hazırlıksız konuşma', tone: 'voice', short: 'Bir dakika, bir konu', why: 'Diksiyon okurken değil, düşünürken konuştuğunda işe yarar.', how: 'Otuz saniye hazırlan, bir dakika konuş.', component: Speech },
  timed: { title: 'Ölçümlü okuma', tone: 'read', short: 'Hız ve anlama ölçümü', why: 'Anlamadan hızlanmak okumak değildir. Etkin hız ikisini birlikte ölçer.', how: 'Metni oku, üç soruyu yanıtla.', component: Timed },
  pacer: { title: 'Ritimli okuma', tone: 'read', short: 'Hedef hızda ilerle', why: 'Ritim dalgınlığı azaltır. Hedefin yalnız anlama iyiyken artar.', how: 'Vurgulanan kelimeleri izle, sonunda soruları yanıtla.', component: Pacer },
  rsvp: { title: 'Akan kelimeler', tone: 'read', short: 'Tek noktada okuma', why: 'Odak ve tempo alıştırmasıdır. Geri dönemediğin için anlama düşebilir; gerçek okumanın yerine geçmez.', how: 'Renkli harfe bak. Kaçırırsan geri al.', component: Rsvp },
  repeated: { title: 'Tekrarlı sesli okuma', tone: 'read', short: 'Aynı parça, üç tur', why: 'Aynı parçayı yeniden okumak akıcılık için en çok denenmiş yöntemlerdendir; kanıtı daha çok öğrencilerden gelir.', how: 'Parçayı üç kez sesli oku. Netliği hız için feda etme.', component: Repeated },
  scan: { title: 'Göz gezdirme', tone: 'read', short: 'Aradığını çabuk bul', why: 'Her metni baştan sona okumak gerekmez; aradığını bulmak ayrı bir beceridir.', how: 'Yukarıdaki sözcüğü metinde bul ve dokun. Süre hemen başlar.', component: Scan },
  schulte: { title: 'Schulte tablosu', tone: 'focus', short: 'Sayıları sırayla bul', why: 'Görsel arama ve dikkat alıştırmasıdır. Okuma hızını artırdığı kanıtlanmış değildir.', how: '1’den başlayıp sırayla dokun. İki tablo var, süre hemen başlar.', component: Schulte },
  span: { title: 'Yan görüş flaşı', tone: 'focus', short: 'Bir bakışta iki yan', why: 'Tek bakışta daha çok şey yakalamayı dener. Okumaya etkisi kişiden kişiye değişir.', how: 'Ekranın ortasındaki artıya bak, kenarlarda beliren çifti seç. Süre sana göre ayarlanır.', component: Span },
  saccade: { title: 'Göz sıçraması', tone: 'focus', short: 'R harflerini say', why: 'Kısa bir dikkat molasıdır; hız vaadi yoktur.', how: 'Harfler ekranın her yerinde belirir. Başın sabit, R’leri say. Gözün yorulursa bırak.', component: Saccade },
  eyes: { title: 'Göz turu', tone: 'focus', short: 'Sekiz hareket, tam ekran', why: 'Yakına uzun süre bakan göze hareket ve uzağa bakma molası verir. Görmeyi keskinleştirdiği kanıtlanmış değildir.', how: 'Telefonu yüzünün karşısında tut, başını oynatma. Baş dönmesi ya da ağrı olursa bırak. Yürürken ya da araç kullanırken yapma.', component: EyeTour },
}
