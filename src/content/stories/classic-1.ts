import type { Story } from '../types'

export const CLASSIC_1: readonly Story[] = [
  {
    id: 's1', category: 'Hikâye', title: 'Kıyıdaki Eski Deniz Feneri',
    text: "Ege kıyısındaki sarp kayalığın ucunda duran eski deniz feneri, kırk yıldır aynı sabırlı ritimle geceleri yarıyordu. Fenerin bekçisi İhsan Usta, her akşam güneş batmadan önce merdivenleri ağır ağır tırmanır, pirinç lambanın camlarını titizlikle silerdi. O gece kasım fırtınası beklenenden erken bastırmıştı. Rüzgâr ahşap kepenkleri dövüyor, dalgalar kayalıklara çarptıkça beyaz köpükler pencereye kadar sıçrıyordu. İhsan Usta dürbününü kaldırıp karanlık ufka baktı. Uzakta, ışıkları zayıfça yanıp sönen küçük bir balıkçı teknesi vardı. Kaptan rotayı şaşırmış görünüyordu. Usta hiç tereddüt etmeden fenerin mekanizmasını yeniden kontrol etti ve yedek gaz lambasını hazır tuttu. Saatler geçtikçe rüzgârın uğultusu arttı ama fenerin ışığı bir saniye bile kesilmedi. Her sekiz saniyede bir denizin üstünde dönen o sıcak ışık çizgisi, kayıp tekneye sessiz bir rehber oldu. Sabaha karşı fırtına nihayet dindiğinde tekne limana sağ salim yanaştı. Genç denizci ıslak yağmurluğuyla tepeye çıktı, İhsan Usta'nın elini sıktı ve yalnızca tek bir cümle kurdu: 'Karanlıkta insanı evine götüren şey büyük sözler değil, hiç sönmeyen küçük bir ışıktır.'",
    questions: [
      { text: "İhsan Usta'nın her akşam güneş batmadan önce yaptığı alışkanlık nedir?", options: ['Fener camlarını titizlikle silmek', 'Limanda balık tutmak', 'Tekneyi boyamak'], answer: 0 },
      { text: 'Fenerin ışığı denizde hangi aralıkla dönüyordu?', options: ['Her 2 saniyede bir', 'Her 8 saniyede bir', 'Her 30 saniyede bir'], answer: 1 },
      { text: 'Hikâyenin sonunda genç denizcinin vurguladığı mesaj nedir?', options: ['Fırtınada yola çıkılmamalıdır', 'Karanlıkta hiç sönmeyen küçük bir ışık yol gösterir', 'Büyük tekneler daha güvenlidir'], answer: 1 },
    ],
  },
  {
    id: 's2', category: 'Hikâye', title: "İstanbul'un Tersine İşleyen Saati",
    text: "Karaköy'ün dar bir ara sokağında, vitrini pirinç dişlilerle dolu küçük bir saatçi dükkânı vardı. Usta Cevdet Bey, elli yıldır bozuk saatleri dinleyerek tamir eder, kulağını gövdeye dayadığında hangi yayın yorulduğunu hemen anlardı. Bir cuma akşamı içeriye uzun paltolu bir yabancı girdi ve tezgâhın üstüne ağır bir gümüş cep saati bıraktı. Saatin kadranında rakamlar alışılmışın tersine dizilmişti. 'Bu saat ileri gitmiyor, hep geriye dönüyor' dedi yabancı. Cevdet Bey büyütecini takıp kapağı açınca içinde küçücük bir pusula iğnesi ve solmuş bir tarih notu gördü. Notun üzerinde kırk yıl öncesinin bir günü yazılıydı. Usta saatini eline alıp dikkatle incelediğinde, bu mekanizmanın bozuk olmadığını, tam tersine yalnızca özel bir anıyı korumak için tersine kurulduğunu fark etti. Ertesi gün saat tamir edilmiş ama yine tersine dönen haliyle sahibine teslim edildi. Yabancı gülümseyip teşekkür etti. Çünkü bazı saatler zamanı ölçmek için değil, insanın kalbinde unutmak istemediği bir akşamı canlı tutmak için çalışırdı.",
    questions: [
      { text: 'Cevdet Bey saatlerdeki arızayı nasıl anlıyordu?', options: ['Kulağını gövdeye dayayıp dinleyerek', 'Bilgisayar programıyla', 'Su dolu kaba batırarak'], answer: 0 },
      { text: 'Gümüş cep saatinin kadranındaki tuhaflık neydi?', options: ['Hiç akrebi yoktu', 'Rakamlar tersine dizilmişti', 'Camı tamamen siyahtı'], answer: 1 },
      { text: 'Cevdet Bey saatin aslında ne amaçla kurulduğunu anladı?', options: ['Özel bir anıyı korumak için', 'Hızlı koşmak için', 'Sadece süs olması için'], answer: 0 },
    ],
  },
  {
    id: 's3', category: 'Hikâye', title: 'Yağmurlu Günler Sahaflığı',
    text: "Nisan yağmuru aniden bastırınca Defne, şemsiyesini kapatıp Beyoğlu'nun yan sokağındaki küçük bir sahafa sığındı. İçerisi eski kâğıt, sedir ağacı ve demli çay kokuyordu. Raflar tavana kadar uzanıyor, her kitabın sırtı başka bir dönemin rengini taşıyordu. Defne rastgele uzandığı bez ciltli bir şiir kitabının sayfalarını çevirirken arasından sararmış, köşeleri kıvrılmış bir mektup zarfı düştü. Zarfın üzerinde tarih olarak tam yüz yıl öncesinin baharı yazılıydı. Sahaf Ahmet Amca gülümseyerek mektubu okumasına izin verdi. Satırlarda genç bir öğretmenin uzak bir kasabaya giderken geride bıraktığı arkadaşına yazdığı sade ama umut dolu sözler vardı. Mektup bir yol tarifinden çok, okuma sevgisinin ve sabrın iki insanı mesafelerden bağımsız nasıl bir arada tuttuğunu anlatıyordu. Yağmur dindiğinde Defne o kitabı satın aldı ve mektubu eski yerine koydu. Eve yürürken şehrin gürültüsü aynıydı ama elindeki kitap ona yüzyıl önceki bir dostluktan emanet kalan sessiz bir selam gibi geliyordu.",
    questions: [
      { text: 'Defne sahafa neden girdi?', options: ['Ödev teslim etmek için', 'Aniden bastıran yağmurdan kaçmak için', 'Arkadaşıyla buluşmak için'], answer: 1 },
      { text: 'Kitabın arasından düşen zarfın özelliği neydi?', options: ['Yüz yıl öncesinin tarihini taşıması', 'İçinde para olması', 'Yeni basılmış bir fiş olması'], answer: 0 },
      { text: 'Mektuptaki satırlar temel olarak neyi anlatıyordu?', options: ['Savaş stratejilerini', 'Okuma sevgisi ve sabrın dostluğu koruduğunu', 'Yemek tariflerini'], answer: 1 },
    ],
  },
  {
    id: 's4', category: 'Bilim', title: 'Dikkatin Ekonomisi: Beyin Neden Yorulur?',
    text: 'Gün içinde telefon ekranına gelen her küçük bildirim, zihnimizde görünmez bir kesinti yaratır. İnsan beyni bir işten başka bir işe geçtiğinde, dikkatin yeniden aynı derinliğe ulaşması zaman alır; bazı gözlemlerde bu süre on beş ila yirmi dakikayı bulmuştur. Çoğu kişi aynı anda birden fazla görevi yürüttüğünde verimli olduğunu düşünür; oysa bilişsel bilim bunun aslında hızlı bir görev değiştirme yarışı olduğunu gösterir. Sürekli bölünen dikkat, hem okuduğunu anlama oranını düşürür hem de gün sonunda sebebi anlaşılmayan bir zihinsel yorgunluk bırakır. Bu tabloyu tersine çevirmek için karmakarışık yöntemlere gerek yoktur. Çalışmaya başlamadan önce telefonu sessize almak, tek seferde yalnızca bir göreve odaklanmak ve yirmi beş dakikalık blokların ardından kısa bir göz dinlendirme molası vermek belirgin bir rahatlama sağlar. Dikkat, düzenli kullanıldığında güçlenen değerli bir kaynaktır. Onu korumayı öğrenen kişi, daha az zamanda daha berrak düşünür ve okuduğu her metni çok daha kalıcı biçimde kavrar.',
    questions: [
      { text: 'Bir kesintiden sonra dikkatin aynı derinliğe dönmesi ortalama ne kadar sürer?', options: ['5 saniye', '15–20 dakika', '2 saat'], answer: 1 },
      { text: 'Aynı anda çoklu görev yapmak beyinde neye yol açar?', options: ['Sürekli görev değiştirme ve zihinsel yorgunluğa', 'Hafızayı iki kat güçlendirmeye', 'Hiçbir etki yaratmaz'], answer: 0 },
      { text: 'Metinde önerilen basit çözümlerden biri nedir?', options: ['Daha sık bildirim açmak', 'Tek seferde yalnızca bir göreve odaklanmak', 'Molaları tamamen kaldırmak'], answer: 1 },
    ],
  },
  {
    id: 's5', category: 'Doğa', title: 'Bambunun Beş Yıllık Sabrı',
    text: "Doğu Asya'da anlatılan eski bir bambu hikâyesi, sabır üzerine en çarpıcı derslerden birini verir. Çiftçi tohumu toprağa eker, düzenli olarak sular ve güneş görmesini sağlar. İlk yıl toprağın üstünde hiçbir hareket görülmez. İkinci yıl yine sessizlik vardır. Üçüncü ve dördüncü yıllarda da dışarıdan bakan biri toprağın boş olduğunu sanabilir. Oysa o dört yıl boyunca bambu, görünmeyen derinliklerde güçlü ve yaygın bir kök ağı örerek kendini büyük bir yükselişe hazırlar. Beşinci yıl geldiğinde ise mucizevi bir değişim yaşanır: bitki yalnızca altı hafta içinde metrelerce uzayarak çevresindeki diğer bitkileri geride bırakır. İnsanların yeni bir alışkanlık kazanması da buna çok benzer. Her gün on dakikalık diksiyon, nefes veya hızlı okuma çalışması ilk hafta büyük bir sıçrama yaratmayabilir. Ancak görünmeden kurulan bu temel, bir süre sonra akıcı konuşma ve hızlı kavrama olarak kendiliğinden ortaya çıkar.",
    questions: [
      { text: 'Bambu tohumu ilk dört yıl boyunca ne yapar?', options: ['Tamamen kurur', 'Toprağın altında güçlü bir kök ağı örer', 'Kış uykusuna yatar'], answer: 1 },
      { text: 'Beşinci yılda bambu ne kadar sürede hızla uzar?', options: ['Altı hafta içinde', 'Üç gün içinde', 'On yıl içinde'], answer: 0 },
      { text: 'Yazar bambunun büyümesini neye benzetiyor?', options: ['Şans oyunlarına', 'Günlük düzenli çalışma alışkanlığına', 'Hava durumuna'], answer: 1 },
    ],
  },
  {
    id: 's6', category: 'Bilim', title: 'Göz Nasıl Okur, Hız Nereden Gelir?',
    text: 'Birçok kişi okurken gözünün satır boyunca su gibi kesintisiz kaydığını sanır. Gerçekte göz kısa sıçramalar yapar ve her sıçramanın ardından saniyenin dörtte biri kadar durur. Görüntü beyne bu duraklamalarda ulaşır. Yine de göz hareketleri toplam okuma süresinin yalnızca küçük bir bölümünü oluşturur; zamanın büyük kısmını kelimeleri tanımak ve cümleyi anlamak alır. Bu yüzden gözü daha hızlı oynatmak tek başına okumayı hızlandırmaz. Araştırmalar, hızla anlama arasında bir alışveriş olduğunu gösteriyor: hız iki üç katına çıktığında anlama belirgin biçimde düşer. Geriye dönüp bir cümleyi yeniden okumak da her zaman kötü bir alışkanlık değildir; çoğu zaman kaçırdığımız anlamı onarır. Peki okuma nasıl gelişir? Düzenli okumak, kelime dağarcığını büyütmek ve konuya aşina olmak kelimelerin daha çabuk tanınmasını sağlar. Bir de amaca göre hız seçmek gerekir. Aradığın tek bir bilgiyse metne göz gezdirmek yeterlidir. Ayrıntı önemliyse yavaşlamak en hızlı yoldur, çünkü aynı sayfayı ikinci kez okumaktan kurtarır.',
    questions: [
      { text: 'Okuma süresinin büyük kısmını ne alır?', options: ['Kelimeleri tanımak ve anlamak', 'Gözün satır değiştirmesi', 'Sayfayı çevirmek'], answer: 0 },
      { text: 'Hız iki üç katına çıktığında ne olur?', options: ['Anlama değişmez', 'Anlama belirgin biçimde düşer', 'Göz daha az yorulur'], answer: 1 },
      { text: 'Metne göre geriye dönüp okumak neden yararlı olabilir?', options: ['Göz kaslarını çalıştırdığı için', 'Kaçırılan anlamı onardığı için', 'Sayfa sayısını azalttığı için'], answer: 1 },
    ],
  },
]
