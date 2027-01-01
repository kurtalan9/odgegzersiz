import type { Story } from '../types'

export const CLASSIC_2: readonly Story[] = [
  {
    id: 's7', category: 'Kültür', title: 'Sümer Tabletlerinden Dijital Ekranlara Yazı',
    text: "Bilginin kuşaktan kuşağa aktarılması, insanlık tarihinin en büyük dönüm noktalarından biridir. Yaklaşık beş bin yıl önce Sümerler, yumuşak kil tabletlerin üzerine kamış kalemlerle çivi yazısını kazıyarak ilk kalıcı kayıtları oluşturdular. Bu tabletler ağırdı ama fırınlandığında yüzyıllarca bozulmadan dayanabiliyordu. Ardından Mısırlılar papirüs bitkisinden hafif rulolar üretti, Anadolu'da ise çok daha sağlam olan parşömen geliştirildi. Parşömen sayfaların dikilip ciltlenmesiyle bugünkü kitap biçimine benzeyen kodeksler doğdu. Matbaanın icadıyla bilgi artık yalnızca seçkinlerin değil, geniş halk kitlelerinin ulaşabildiği ortak bir hazineye dönüştü. Bugünse kütüphanelerin sığmayacağı kadar büyük bir bilgi evrenini avucumuzun içindeki ince ekranlarda taşıyoruz. Araçlar sürekli değişse de değişmeyen tek gerçek şudur: bilgiyi hızlı, dikkatli ve anlayarak okuyabilen insan her çağda bir adım öndedir.",
    questions: [
      { text: 'İlk kalıcı kayıtlar Sümerler tarafından neyin üzerine yazıldı?', options: ['Papirüs', 'Yumuşak kil tablet', 'Cam levha'], answer: 1 },
      { text: 'Bugünkü kitap biçimine benzeyen kodeksler nasıl oluştu?', options: ['Parşömen sayfaların dikilip ciltlenmesiyle', 'Kil tabletlerin üst üste dizilmesiyle', 'Taşların boyanmasıyla'], answer: 0 },
      { text: 'Metnin ana fikrine göre her çağda değişmeyen gerçek nedir?', options: ['Kâğıdın rengi', 'Bilgiyi anlayarak okuyabilen insanın avantajlı olması', 'Matbaanın boyutu'], answer: 1 },
    ],
  },
  {
    id: 's8', category: 'Hikâye', title: "Boğaz'da Sabah Sisi ve İlk Vapur",
    text: "Sabahın altısında Karaköy iskelesi henüz yarı uykuluydu. Boğaz'ın üstüne ince, gümüş rengi bir sis çökmüş, karşı kıyıdaki siluetler yumuşak çizgilerle kaybolmuştu. İlk vapurun düdüğü derin ve tanıdık bir sesle yankılandığında iskelede bekleyen az sayıdaki yolcu ağır adımlarla güverteye geçti. Emir, her zamanki gibi üst kattaki rüzgârlı ama huzurlu sıraya oturdu ve ince belli bardakta sıcak çayını yudumlamaya başladı. Peşlerinden süzülen martılar simit kırıntılarını havada yakalıyor, motorun düzenli uğultusu şehrin gürültüsünü geride bırakıyordu. On beş dakikalık bu kısa yolculuk, Emir için günün en berrak molasıydı. Telefonunu cebinden bile çıkarmaz, nefesini yavaşlatıp sadece suyu ve uzaklaşan ışıkları izlerdi. Vapur Kadıköy'e yaklaşırken sis yavaş yavaş dağıldı ve güneş minarelerin ucunda parladı. Emir ayağa kalktığında henüz iş günü başlamamıştı ama zihni çoktan tazelenmiş ve güne sakin bir güçle hazırlanmıştı.",
    questions: [
      { text: 'Emir vapurda hangi köşeyi tercih ederdi?', options: ['Alt kattaki kapalı salonu', 'Üst kattaki rüzgârlı sırayı', 'Kaptan köşkünü'], answer: 1 },
      { text: 'On beş dakikalık bu yolculukta Emir ne yapmazdı?', options: ['Çay içmezdi', 'Telefonunu cebinden çıkarmazdı', 'Martıları izlemezdi'], answer: 1 },
      { text: "Vapur Kadıköy'e yaklaşırken hava nasıl değişti?", options: ['Sis dağılıp güneş parladı', 'Kar yağmaya başladı', 'Fırtına çıktı'], answer: 0 },
    ],
  },
  {
    id: 's9', category: 'Kültür', title: 'Gölge Tiyatrosundan Modern Diksiyona',
    text: 'Anadolu ve Osmanlı kültüründe hikâye anlatıcılığı, yüzyıllar boyunca sesin büyüsüne dayanmıştır. Karagöz oynatıcısı ya da meddah, sahnede tek başına olmasına rağmen yalnızca ses rengini, vurgusunu ve duraklama süresini değiştirerek onlarca farklı karakteri canlandırırdı. Dinleyiciler gözlerinin önünde hareket eden tek bir perdeye bakarken aslında zihinlerinde kocaman bir mahalle ve canlı sokaklar kurardı. Bu ustalığın temelinde doğru nefes kontrolü, net ünsüz telaffuzu ve yerinde sessizlik kullanmak vardı. Günümüzün modern dünyasında ise sunum yaparken, bir toplantıda fikir anlatırken veya video çekerken aynı ilkeler hâlâ geçerlidir. Çok hızlı ve nefessiz konuşan bir anlatıcı dinleyicinin dikkatini çabuk kaybeder. Oysa kelimeleri özenle seçip nefesini dengeleyen, vurguyu doğru heceye koyan bir konuşmacı, en sade konuyu bile ilgi çekici ve güven verici kılabilir.',
    questions: [
      { text: 'Meddah tek başına onlarca karakteri nasıl canlandırırdı?', options: ['Kostüm değiştirerek', 'Ses rengi, vurgu ve duraklamaları değiştirerek', 'Işık gösterisiyle'], answer: 1 },
      { text: 'Metne göre hızlı ve nefessiz konuşmanın sonucu nedir?', options: ['Dinleyicinin dikkatini çabuk kaybetmesi', 'Daha ikna edici olması', 'Hiçbir fark olmaması'], answer: 0 },
      { text: 'Modern sunumlarda geçerliliğini koruyan ilke hangisidir?', options: ['Nefes kontrolü ve doğru vurgu', 'Sesini olabildiğince kısmak', 'Hiç duraksamamak'], answer: 0 },
    ],
  },
  {
    id: 's10', category: 'Hikâye', title: 'Dağ Köyündeki Son Taş Köprü',
    text: "Genç mimar Selin, yüz elli yıllık taş kemer köprüyü incelemek için dar dağ yolundan köye ulaştı. Elinde modern ölçüm cihazları ve çizim defteri vardı. Köprünün başında onu köyün en yaşlı duvar ustası Kerim Dede karşıladı. Selin ölçümleri alırken bir yandan da bu yapının büyük selleri nasıl aştığını merak ediyordu. Kerim Dede gülümseyip eğildi ve kemerin kilit taşına parmağıyla dokundu. 'Kızım, bu köprüde çimento yok. Her taş kendi yanındakine yaslanır. Birini bile aceleyle koysaydın bütün denge bozulurdu' dedi. Selin cihazlarını çantasına koyup ustayı dikkatle dinledi. Usta taşları seçerken günlerce güneşe ve suya karşı denediklerini, her kavisin akıntının hızına göre sabırla yontulduğunu anlattı. Dönüş yolunda Selin yalnızca mimari bir rapor değil, modern çağın unuttuğu büyük bir hayat dersi de götürüyordu: kalıcı olan her şey aceleyle değil, doğru sırayla ve özenle kurulur.",
    questions: [
      { text: "Selin'in köye gelme amacı neydi?", options: ['Yüz elli yıllık taş kemer köprüyü incelemek', 'Köy okulunu boyamak', 'Yol yapmak'], answer: 0 },
      { text: "Kerim Dede'ye göre köprüde çimento olmamasına rağmen nasıl ayakta kalmıştır?", options: ['Demir direklerle', 'Her taşın yanındakine dengeli yaslanmasıyla', 'Hiç yağmur yağmadığı için'], answer: 1 },
      { text: "Selin'in dönüş yolunda öğrendiği hayat dersi nedir?", options: ['Kalıcı olan her şey sabır ve özenle kurulur', 'Eski yapılar hemen yıkılmalıdır', 'Yalnızca hız önemlidir'], answer: 0 },
    ],
  },
  {
    id: 's11', category: 'Bilim', title: 'Uyku, Hafıza ve Öğrenmenin Görünmeyen Bağı',
    text: 'Çoğu insan öğrenmenin yalnızca masanın başında, kitap açıkken gerçekleştiğini düşünür. Oysa beyin araştırmaları, asıl düzenleme işinin biz uyurken yapıldığını göstermektedir. Gün içinde okuduğumuz bilgiler, çözdüğümüz alıştırmalar ve tekrar ettiğimiz kelimeler ilk olarak kısa süreli hafızada tutulur. Gece derin uyku ve rüya evresine geçtiğimizde beyin bu yeni verileri gözden geçirir, gereksiz olanları eler ve önemli bağlantıları uzun süreli hafızaya aktarır. Yetersiz uyku alan bir zihnin ertesi gün dikkatini toplaması güçleşir, okuma hızı düşer ve okuduğu paragrafları hatırlaması zorlaşır. Bu nedenle düzenli bir uyku saati oluşturmak, yatmadan önce parlak ekranlardan uzaklaşmak ve öğrenilen bilgileri uyumadan kısa süre önce hafifçe gözden geçirmek öğrenme kalitesini doğrudan artırır. İyi bir uyku tembellik değil, beynin en verimli bakım saatidir.',
    questions: [
      { text: 'Gün içinde öğrenilen bilgiler ilk olarak nerede tutulur?', options: ['Kısa süreli hafızada', 'Kaslarda', 'Uzun süreli hafızada hemen sabitlenir'], answer: 0 },
      { text: 'Uyku sırasında beyin hangi önemli işi yapar?', options: ['Tamamen kapanır', 'Bilgileri düzenleyip uzun süreli hafızaya aktarır', 'Sadece rüya üretir'], answer: 1 },
      { text: 'Metne göre iyi bir uyku ne olarak tanımlanıyor?', options: ['Zaman kaybı', 'Beynin en verimli bakım saati', 'Tembellik'], answer: 1 },
    ],
  },
  {
    id: 's12', category: 'Hikâye', title: 'Gece Treninde Karışan Bavul',
    text: "Eskişehir'den İstanbul'a giden gece treni istasyondan ağır ağır ayrıldığında saat on bir buçuğu geçiyordu. Vagon sessizdi, camlardan geçen kasaba ışıkları sarı çizgiler halinde akıp gidiyordu. Murat üst rafa yerleştirdiği lacivert bavulunu alıp erkenden uyumaya hazırlanıyordu. Sabahın erken saatlerinde Pendik'te inip eve geçtiğinde fermuarı açtı ve şaşkınlıkla donakaldı: içinde kendi kazakları yerine kalın bir çizim defteri, suluboya takımı ve eski bir termos vardı. Neyse ki defterin ilk sayfasında bir telefon numarası yazılıydı. Murat hemen aradı; karşıdaki ses gülerek aynı şaşkınlığı yaşadığını söyledi. Meğer karşı kompartımandaki genç ressamla aynı marka lacivert bavulu kullanıyorlarmış. Öğleden sonra bir kitapçıda buluşup bavulları değiştirdiler. Kısa bir kahve sohbeti umulmadık bir dostluğa dönüştü. Murat eve dönerken şunu düşündü: bazen küçük bir karışıklık, planlı bir günden çok daha güzel bir hikâye başlatabilir.",
    questions: [
      { text: 'Gece treni nereden nereye gidiyordu?', options: ["Ankara'dan İzmir'e", "Eskişehir'den İstanbul'a", "Bursa'dan Konya'ya"], answer: 1 },
      { text: 'Murat bavulunu açtığında kendi eşyaları yerine ne buldu?', options: ['Müzik aletleri', 'Çizim defteri, suluboya ve termos', 'Yedek ayakkabı'], answer: 1 },
      { text: 'İki yolcu bavulları nasıl geri değiştirdi?', options: ['Kargo ile', 'Kitapçıda buluşup sohbet ederek', 'Tren istasyonuna bırakarak'], answer: 1 },
    ],
  },
]
