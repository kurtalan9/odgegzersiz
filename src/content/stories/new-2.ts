import type { Story } from '../types'

export const NEW_2: readonly Story[] = [
  {
    id: 's19', category: 'Yaşam', title: 'İki Dakikalık Başlangıç',
    text: 'Yeni yılda spora başlamaya karar veren Kerem, ilk hafta her gün bir saat koştu. İkinci hafta iki gün, üçüncü hafta hiç koşmadı. Sorunu iradesinde aradı. Kardeşi Derya ise hemşireydi ve alışkanlıklara başka türlü bakıyordu. “Hedefin büyük değil, kapın dar” dedi. Ona tuhaf bir kural önerdi: Her akşam yalnızca ayakkabılarını giyip kapının önüne çıkacaktı. İsterse hemen geri dönebilirdi. Kerem bunu saçma buldu, yine de denedi. İlk akşam kapıya çıktı ve eve döndü. Üçüncü akşam sokağın sonuna kadar yürüdü. İkinci haftada yağmur yağarken bile ayakkabılarını giydiğini fark etti. Çünkü karar vermesi gereken şey artık koşmak değil, yalnızca giyinmekti. Bir ay sonra haftada dört gün koşuyordu, ama kuralı değiştirmedi. Yorgun olduğu akşamlar kapıya çıkıp geri dönüyor ve günü yine tamamlanmış sayıyordu. Derya bunu şöyle açıkladı: Alışkanlığı kuran şey süre değil, tekrar edilen başlangıçtır. Uzun çalışmalar güzeldir; fakat zinciri ayakta tutan, kötü günde de atılabilen o küçük adımdır.',
    questions: [
      { text: 'Derya’nın önerdiği kural neydi?', options: ['Her gün bir saat koşmak', 'Ayakkabılarını giyip kapının önüne çıkmak', 'Haftada dört gün dinlenmek'], answer: 1 },
      { text: 'Kerem yorgun akşamlarda ne yapıyordu?', options: ['Kapıya çıkıp geri dönüyordu', 'Günü atlıyordu', 'Ertesi gün iki kat koşuyordu'], answer: 0 },
      { text: 'Metne göre alışkanlığı ne kurar?', options: ['Çalışmanın süresi', 'Güçlü irade', 'Tekrar edilen başlangıç'], answer: 2 },
    ],
  },
  {
    id: 's20', category: 'Bilim', title: 'Duraklamanın Gücü',
    text: 'İyi konuşmacılar dinlenirken insan çoğu zaman sözcüklere hayran olur. Oysa ustalığın önemli bir bölümü sözcüklerin arasındadır. Konuşmada duraklama iki işe yarar. Konuşana nefes ve düşünme payı verir, dinleyene de duyduğunu yerleştirme fırsatı tanır. Yazıda noktalama ne yapıyorsa, sözde durak onu yapar. Kaygılı konuşan kişi sessizliği boşluk sanır ve onu “ııı”, “yani”, “şey” gibi seslerle doldurur. Konuşana uzun gelen bir saniyelik sessizlik, dinleyene çoğu zaman doğal gelir. Bu farkı görmek için kısa bir deneme yeterlidir: Aynı paragrafı iki kez kaydet. İlkinde alıştığın gibi oku, ikincisinde her cümlenin sonunda içinden bire kadar say. Dinlediğinde ikinci kaydın daha yavaş değil, daha kendinden emin duyulduğunu görebilirsin. Önemli bir sözden hemen önceki durak merak uyandırır, hemen sonraki durak ise sözün ağırlığını artırır. Yine de her yerde durmak anlatımı parçalar. Durak, anlam bütünlüğü biten yere konur; rastgele kesilen cümle dinleyiciyi yorar. Kısacası susmak da konuşmanın parçasıdır ve çalışılarak öğrenilir.',
    questions: [
      { text: 'Duraklama yazıdaki neye benzetiliyor?', options: ['Noktalamaya', 'Başlığa', 'Paragraf numarasına'], answer: 0 },
      { text: 'Kaygılı konuşmacı sessizliği nasıl görür?', options: ['Bir dinlenme olarak', 'Doldurulması gereken bir boşluk olarak', 'Bir vurgu aracı olarak'], answer: 1 },
      { text: 'Durak nereye konmalıdır?', options: ['Her sözcükten sonra', 'Nefes bitince', 'Anlam bütünlüğünün bittiği yere'], answer: 2 },
    ],
  },
  {
    id: 's21', category: 'Hikâye', title: 'Son Durak Kütüphanesi',
    text: '42 numaralı otobüsün son durağında, eski bir bekleme kulübesi vardı. Belediye onu yıkmaya karar verdiğinde şoför Yavuz itiraz etti. İçine evden getirdiği üç kitabı koydu ve kapıya bir kâğıt astı: “Al, oku, geri getir ya da başka bir kitap bırak.” İlk hafta iki kitap kayboldu. Yavuz aldırmadı, yerine yenilerini koydu. İkinci ay kulübeye bir raf, üçüncü ay bir lamba geldi; kimin taktığı bilinmiyordu. Yolcular artık otobüsü beklerken saate değil, raflara bakıyordu. Bir kış akşamı küçük bir kız, son sayfası yırtılmış bir romanı Yavuz’a uzattı. “Sonunu bilmiyorum” dedi üzgün bir sesle. Yavuz kitabı direksiyonun yanına koydu ve ertesi gün bütün yolculara sordu. Altıncı seferde yaşlı bir adam romanı tanıdı. Sonunu anlattı, ama kız için değil, bütün otobüs için. O gün kimse durağında inmek istemedi. Belediyeden gelen görevli kulübeyi görünce yıkım kâğıdını cebine geri koydu. Rafta bir boşluk bulup çantasındaki kitabı bıraktı.',
    questions: [
      { text: 'Yavuz ilk kitaplar kaybolunca ne yaptı?', options: ['Kulübeyi kilitledi', 'Yerine yenilerini koydu', 'Yolculardan para istedi'], answer: 1 },
      { text: 'Küçük kızın derdi neydi?', options: ['Romanın sonunu bilmemesi', 'Otobüsü kaçırması', 'Kitabını kaybetmesi'], answer: 0 },
      { text: 'Belediye görevlisi sonunda ne yaptı?', options: ['Kulübeyi yıktı', 'Yavuz’a ceza yazdı', 'Rafa bir kitap bıraktı'], answer: 2 },
    ],
  },
  {
    id: 's22', category: 'Doğa', title: 'Zeytin Ağacı Acele Etmez',
    text: 'Ege’de bir zeytinliğe girdiğinizde gövdesi yarılmış, içi boşalmış ağaçlar görürsünüz. İlk bakışta ölmek üzere sanılırlar, oysa dallarının ucunda taze yapraklar parlar. Zeytin ağacı yüzyıllarca yaşayabilir. Bunun bir sırrı köküdür: Gövde yansa ya da kesilse bile dipten yeni sürgünler çıkar. Yaprakları da kuraklığa hazırdır; küçük, kalın ve alt yüzü gümüş rengidir. Bu yapı su kaybını azaltır. Zeytin genellikle bir yıl bol, ertesi yıl az ürün verir. Çiftçiler buna “var yılı” ve “yok yılı” der. Ağaç, bol meyve verdiği yılın ardından gücünü toplar. Toplanan zeytin dalından koparıldığı gibi yenmez, çünkü çok acıdır. Haftalarca suda ya da tuzda bekletilir ve sabırla tatlandırılır. Yağlık zeytin ise bekletilmeden sıkılırsa daha iyi sonuç verir. Yani aynı meyve bir yerde sabır, başka yerde acele ister. Yaşlı üreticilerin sıkça söylediği bir söz vardır: Bağı kendin için, zeytini torunun için dik. Çünkü bu ağaç, onu diken kişinin takvimine göre yaşamaz.',
    questions: [
      { text: 'Gövdesi kesilen zeytin nasıl yaşamaya devam edebilir?', options: ['Yapraklarından kök salarak', 'Dipten yeni sürgün vererek', 'Başka ağaca tutunarak'], answer: 1 },
      { text: '“Yok yılı” ne demektir?', options: ['Az ürün alınan yıl', 'Ağacın kuruduğu yıl', 'Yağmur yağmayan yıl'], answer: 0 },
      { text: 'Hangi zeytin bekletilmeden işlenmelidir?', options: ['Sofralık', 'Tuzlanacak olan', 'Yağlık'], answer: 2 },
    ],
  },
  {
    id: 's23', category: 'Kültür', title: 'Islıkla Konuşulan Vadi',
    text: 'Giresun’un Çanakçı ilçesine bağlı Kuşköy’de insanlar yüzyıllardır alışılmadık bir yolla haberleşir: ıslıkla. Köyün evleri derin bir vadinin iki yamacına dağılmıştır. Karşı yamaçtaki komşuya ulaşmak için yokuş inip çıkmak gerekir; bağırmak da insanı çabuk yorar. Islık ise vadide bağırmaktan daha uzağa gider. Köylüler yalnızca birkaç işaret kullanmaz, Türkçe cümleleri hece hece ıslığa çevirir. “Çay demlendi, gel” demek de mümkündür, bir aletin ödünç istenmesi de. Ses yüksekliği ve geçişler, sözcüklerdeki seslerin yerini tutar. Araştırmacılar bu dili incelerken dikkat çekici bir bulguya ulaştı: Konuşma dilinde beynin sol yarısı ağır basarken, ıslık dilini anlarken iki yarı daha dengeli çalışıyordu. Cep telefonu yaygınlaştıkça ıslığın kullanımı azaldı. UNESCO, 2017’de ıslık dilini acil koruma gerektiren somut olmayan kültürel miras listesine aldı. Bugün köyde çocuklara ders olarak öğretiliyor ve her yıl bir şenlik düzenleniyor. Bir dilin yaşaması için sözlük yetmez; karşı yamaçta onu duyacak biri gerekir.',
    questions: [
      { text: 'Islık dili neden ortaya çıkmış olabilir?', options: ['Derin vadide uzaktan haberleşmek için', 'Gizli kalmak için', 'Hayvanları eğitmek için'], answer: 0 },
      { text: 'Islık dili nasıl çalışır?', options: ['Yalnız birkaç işaretle', 'Türkçe heceler ıslığa çevrilerek', 'Kuş sesleri taklit edilerek'], answer: 1 },
      { text: 'Kullanımının azalmasında ne etkili oldu?', options: ['Köyün boşaltılması', 'Yasaklanması', 'Cep telefonu'], answer: 2 },
    ],
  },
  {
    id: 's24', category: 'Hikâye', title: 'Sahneye Çıkmadan Bir Dakika Önce',
    text: 'Perdenin arkasında duran Aras, elindeki kâğıdın titrediğini gördü. Üç yüz kişilik salon doluydu ve konuşmasının ilk cümlesi aklından silinmişti. Işıkçı Meral Abla kabloları toplarken durdu, ona baktı. “Kaç yıldır bu sahnedeyim” dedi, “titremeyeni görmedim. Fark, titrerken ne yaptıklarında.” Aras ne yapacağını sordu. Meral Abla üç şey söyledi: Ayaklarını yere bas, nefesini uzun ver, salonda tek bir yüz seç. Aras ayakkabılarının tabanını hissedene kadar bekledi. Dört sayarak aldı, sekiz sayarak verdi. Perde açıldığında ışık gözünü aldı, kimseyi göremedi. Bir saniye sustu. Sonra üçüncü sırada, başını hafifçe eğmiş yaşlı bir kadını seçti ve ona anlatır gibi başladı. İlk cümle, kâğıttaki cümle değildi; daha kısa ve daha sadeydi. Salonun sesi kesildi. On iki dakika sonra alkış geldiğinde ellerinin artık titremediğini fark etti. Kulise döndüğünde Meral Abla bir sonraki konuşmacının yanındaydı. Genç kadın elindeki kâğıda bakıyordu, kâğıt titriyordu. Aras yaklaştı ve alçak sesle “Ayaklarını hisset” dedi.',
    questions: [
      { text: 'Meral Abla’nın üç önerisinden biri hangisidir?', options: ['Metni hızla okumak', 'Gözlerini kapatmak', 'Salonda tek bir yüz seçmek'], answer: 2 },
      { text: 'Aras’ın ilk cümlesi nasıldı?', options: ['Kâğıttakinden kısa ve sade', 'Kâğıttakiyle aynı', 'Bir şakaydı'], answer: 0 },
      { text: 'Hikâyenin sonunda Aras ne yapar?', options: ['Salondan ayrılır', 'Sıradaki konuşmacıya yardım eder', 'Konuşmasını tekrarlar'], answer: 1 },
    ],
  },
]
