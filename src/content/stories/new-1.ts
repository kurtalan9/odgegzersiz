import type { Story } from '../types'

export const NEW_1: readonly Story[] = [
  {
    id: 's13', category: 'Yaşam', title: 'Toplantıda Susan Kadın',
    text: 'Elif, yeni işinin ilk ayında hiçbir toplantıda söz almadı. Fikirleri vardı ama cümleyi zihninde kurana kadar konu değişiyordu. Bir akşam yöneticisi Nalan Hanım onu kahveye çağırdı. Azarlanacağını düşünürken şaşırtıcı bir öneri duydu: “Yarın yalnızca ilk beş dakikada konuş. Ne söylediğin önemli değil, bir soru bile olur.” Elif ertesi sabah elinde küçük bir kâğıtla geldi. Kâğıtta tek bir soru yazıyordu. Toplantı başlar başlamaz elini kaldırdı ve sordu: “Bu projeyi kimin için yapıyoruz?” Oda bir an sessiz kaldı. Sonra herkes farklı bir cevap verdi. O gün toplantı uzadı, çünkü ekip aylardır aynı ürünü ayrı müşteriler için hazırladığını fark etmişti. Elif dönüş yolunda şunu düşündü: Uzun zamandır kusursuz bir cümle beklemişti, oysa gereken şey kusursuzluk değil, zamanında sorulmuş açık bir soruydu. Sonraki hafta kâğıda iki soru yazdı. Üçüncü ayın sonunda artık kâğıt getirmiyordu. Nalan Hanım ise odadaki yeni çalışana bakıp gülümsedi ve onu da kahveye davet etti.',
    questions: [
      { text: 'Nalan Hanım Elif’e ne önerdi?', options: ['Sunum hazırlamasını', 'İlk beş dakikada konuşmasını', 'Toplantı notu tutmasını'], answer: 1 },
      { text: 'Elif’in sorusu neyi ortaya çıkardı?', options: ['Ekibin ayrı müşteriler için çalıştığını', 'Bütçenin yetmediğini', 'Projenin bittiğini'], answer: 0 },
      { text: 'Elif’in çıkardığı ders hangisine yakındır?', options: ['Susmak her zaman güvenlidir', 'Uzun konuşan kazanır', 'Zamanında sorulan açık soru, kusursuz cümleden değerlidir'], answer: 2 },
    ],
  },
  {
    id: 's14', category: 'Bilim', title: 'Kendi Sesimiz Neden Yabancı Gelir?',
    text: 'Ses kaydını ilk kez dinleyen çoğu insan aynı tepkiyi verir: “Bu ben miyim?” Kayıttaki ses daha ince, daha cılız, hatta biraz yabancı gelir. Bunun nedeni kayıt cihazı değildir. Konuşurken kendi sesimizi iki yoldan duyarız. Birinci yol havadır; ses ağzımızdan çıkar, odada yayılır ve kulağımıza ulaşır. İkinci yol kemiktir; ses tellerinin titreşimi kafatasımızdan geçerek iç kulağa varır. Kemik, alçak frekansları daha güçlü taşır. Bu yüzden kendi sesimizi olduğundan daha kalın ve dolgun duyarız. Kayıtta ise yalnızca havadan gelen ses vardır. Yani başkalarının yıllardır duyduğu ses, bize yabancı gelen o sestir. İyi haber şu: Bu yabancılık alışkanlıkla azalır. Kendini düzenli dinleyen kişi önce sesinin renginden rahatsız olur, sonra renge değil içeriğe dikkat etmeye başlar. Hangi heceyi yuttuğunu, nerede gereğinden hızlı gittiğini, cümle sonunda sesinin nasıl söndüğünü fark eder. Bu nedenle kayıt dinlemek, konuşmasını geliştirmek isteyenler için bir aynadır. İlk bakışta rahatsız eder, ama düzeltmenin başladığı yer orasıdır.',
    questions: [
      { text: 'Kendi sesimizi neden daha kalın duyarız?', options: ['Kemik alçak frekansları güçlü taşıdığı için', 'Oda sesi kalınlaştırdığı için', 'Kulağımız ince sesleri süzdüğü için'], answer: 0 },
      { text: 'Kayıttaki ses aslında hangi sestir?', options: ['Cihazın bozduğu ses', 'Başkalarının duyduğu ses', 'İç kulağın duyduğu ses'], answer: 1 },
      { text: 'Kayıt dinlemek metinde neye benzetiliyor?', options: ['Pusulaya', 'Anahtara', 'Aynaya'], answer: 2 },
    ],
  },
  {
    id: 's15', category: 'Hikâye', title: 'Pazarcının Terazisi',
    text: 'Salı pazarının en köşesinde domates satan Hüseyin Dayı, elektronik teraziye bir türlü geçmemişti. Eski kefeli terazisini her sabah bezle siler, ağırlıkları küçükten büyüğe dizerdi. Karşı tezgâhtaki genç satıcı Onur ona takılırdı: “Dayı, müze mi açtın?” Bir gün pazarın elektriği kesildi. Onur’un terazisi sustu, kuyruk uzadı, müşteriler söylenmeye başladı. Hüseyin Dayı hiç konuşmadan kefeli terazisini iki tezgâhın ortasına çekti. Öğleye kadar birlikte tarttılar; biri domates, öteki biber sattı. Elektrik geldiğinde Onur teşekkür etmek istedi, ama yaşlı adam elini salladı. “Ben bunu sana karşı değil, kendime karşı tutuyorum” dedi. “Her tartıda kefeye bir domates fazla koyarım. Makine bunu hata sayar, ben selam sayarım.” Onur o akşam tezgâhını toplarken elektronik terazisine baktı. Ertesi salı ekranda tam bir kilo yazdığında, torbaya bir biber daha attı. Müşterisi şaşırıp sordu. Onur karşı köşeyi işaret etti: “O benim hesabım değil” dedi, “pazarın hesabı.”',
    questions: [
      { text: 'Onur neden zor durumda kaldı?', options: ['Domatesleri bitti', 'Elektrik kesilince terazisi çalışmadı', 'Müşterisi parasını ödemedi'], answer: 1 },
      { text: 'Hüseyin Dayı fazladan koyduğu domatese ne diyor?', options: ['Selam', 'Hata', 'Borç'], answer: 0 },
      { text: 'Hikâyenin sonunda Onur ne yapar?', options: ['Kefeli terazi alır', 'Pazardan ayrılır', 'Torbaya bir biber fazla koyar'], answer: 2 },
    ],
  },
  {
    id: 's16', category: 'Doğa', title: 'Leyleklerin Görünmez Yolu',
    text: 'Her yıl ağustos sonunda İstanbul semalarında binlerce leylek döne döne yükselir. Uzaktan bakınca kararsız görünürler, oysa yaptıkları ince bir hesaptır. Leylek ağır bir kuştur; kanat çırparak uzun süre uçmak ona çok enerji harcatır. Bunun yerine, güneşin ısıttığı karadan yükselen sıcak hava sütunlarını arar. Böyle bir sütun bulunca kanatlarını açar ve çember çizerek yükselir. Yeterince yükseldiğinde süzülür, alçalırken bir sonraki sütuna ulaşır. Deniz üzerinde bu sütunlar zayıftır. Bu yüzden leylekler Akdeniz’i boydan boya geçmek yerine dar boğazları seçer. İstanbul Boğazı işte bu nedenle önemli bir geçit sayılır. Sürüden bakınca yol uzar, ama harcanan enerji azalır. Genç leyleklerin ilk yolculuğu en zorudur; deneyimli kuşların bulunduğu sürüyle uçmak onlara hangi sütunun işe yaradığını gösterir. Gökyüzünde bir harita yoktur, yine de yol her yıl yeniden bulunur. Belki de bu yüzden göç, en kısa yolu değil, en az yoran yolu bilmenin hikâyesidir.',
    questions: [
      { text: 'Leylekler neden sıcak hava sütunlarını arar?', options: ['Az enerjiyle yükselmek için', 'Yağmurdan kaçmak için', 'Avlarını görmek için'], answer: 0 },
      { text: 'Neden denizi boydan boya geçmezler?', options: ['Denizde yiyecek olmadığı için', 'Deniz üzerinde hava sütunları zayıf olduğu için', 'Yönlerini şaşırdıkları için'], answer: 1 },
      { text: 'Metne göre göç hangi bilgidir?', options: ['En kısa yolun', 'En yüksek yolun', 'En az yoran yolun'], answer: 2 },
    ],
  },
  {
    id: 's17', category: 'Kültür', title: 'Kahvenin Kırk Yıllık Hatırı',
    text: 'Kahve, on altıncı yüzyılda İstanbul’a ulaştığında yalnızca bir içecek değildi; yeni bir buluşma biçimiydi. Açılan ilk kahvehanelerde insanlar kitap okur, satranç ve tavla oynar, şairleri dinlerdi. Evin ve çarşının dışında, herkesin oturabileceği üçüncü bir yer doğmuştu. Bu kalabalık sohbetler zaman zaman yöneticileri tedirgin etti ve kahvehaneler birkaç kez kapatıldı. Ama her seferinde yeniden açıldılar. Evlerde ise kahve başka bir dil kurdu. Konuğa ikram edilen fincan, “hoş geldin” demenin sessiz yoluydu. Kız isteme törenlerinde kahve hâlâ baş köşededir. Yanında gelen bir bardak suyun da anlamı vardı; damağı temizler, kahvenin tadını öne çıkarırdı. Hazırlanışı sabır ister: Kahve soğuk suyla karıştırılır, kısık ateşte ağır ağır ısıtılır, köpüğü kaçmadan fincana alınır. Acele edilirse köpük söner. “Bir fincan kahvenin kırk yıl hatırı vardır” sözü de bu ağırlıktan doğmuş gibidir. Hatırlanan kahvenin kendisinden çok, birinin sana ayırdığı zamandır.',
    questions: [
      { text: 'İlk kahvehaneler neden önemliydi?', options: ['Yalnızca tüccarlara açık oldukları için', 'Ev ve çarşı dışında yeni bir buluşma yeri oldukları için', 'Kahveyi ucuza sattıkları için'], answer: 1 },
      { text: 'Köpüğün sönmemesi için ne gerekir?', options: ['Kaynar su kullanmak', 'Çok şeker koymak', 'Kısık ateşte acele etmemek'], answer: 2 },
      { text: 'Yazara göre asıl hatırlanan nedir?', options: ['Ayrılan zaman', 'Fincanın güzelliği', 'Kahvenin sertliği'], answer: 0 },
    ],
  },
  {
    id: 's18', category: 'Hikâye', title: 'Kayıp Anahtarın Düzeni',
    text: 'Apartmanın kapıcısı Salih Efendi otuz yıldır tek bir anahtar kaybetmemişti. Bodrumdaki tahtada altmış dört çivi, her çivide bir anahtar dururdu. Bir pazar sabahı on sekiz numaranın çivisi boş çıktı. Salih Efendi önce ceplerini, sonra bütün merdivenleri aradı. Öğlen olduğunda binada bir söylenti dolaşıyordu. Kimi yönetime haber verelim diyor, kimi kilitleri değiştirmeyi öneriyordu. On sekiz numarada oturan emekli öğretmen Müzeyyen Hanım ise telaşsızdı. Aşağı inip tahtanın karşısına oturdu ve çivilere uzun uzun baktı. Sonra sordu: “Salih Efendi, seksen bir numaralı daire var mı?” Yoktu. Oysa tahtanın en altında, yedek boyaların yanındaki çivide bir anahtar asılıydı ve etiketi 81 gibi görünüyordu. Etiketi çevirince 18 oldu. Anahtar kaybolmamış, yalnızca baş aşağı asılmıştı. Salih Efendi gülmekten yaşlarını sildi. O akşam bütün etiketlerin altına ince bir çizgi çekti. Müzeyyen Hanım merdivende şöyle dedi: “İnsan bir şeyi ararken hep uzağa bakıyor. Bazen yalnızca ters çevirip bakmak yeter.”',
    questions: [
      { text: 'Kaybolduğu sanılan anahtar hangi daireye aitti?', options: ['Altmış dört', 'On sekiz', 'Seksen bir'], answer: 1 },
      { text: 'Anahtar neden bulunamamıştı?', options: ['Etiketi ters döndüğü için', 'Merdivene düştüğü için', 'Kilit değiştiği için'], answer: 0 },
      { text: 'Salih Efendi aynı hatayı önlemek için ne yaptı?', options: ['Yeni bir tahta aldı', 'Anahtarları dağıttı', 'Etiketlerin altına çizgi çekti'], answer: 2 },
    ],
  },
]
