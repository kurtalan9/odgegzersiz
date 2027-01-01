# ODG Egzersiz

Her gün çalışılan diksiyon ve hızlı okuma uygulaması. Sunucusuz, reklamsız, çevrimdışı çalışan bir web uygulaması (PWA). İlerleme yalnızca cihazda durur.

- Günlük program: 10, 15 ya da 25 dakika; dengeli, diksiyon ya da okuma ağırlıklı. Her günün ayrı bir sesi ve farklı adımları var.
- Diksiyon: nefes, yüz ısınması, metronomlu hece dizileri, 55 tekerleme (süre yok, "Okudum" ile ilerler), 58 telaffuz, 57 hece vurgusu, 24 ulama cümlesi, 10 işaretli tonlama metni, hazırlıksız konuşma
- Yolda: nefes ve tekerleme arka arkaya; istersen telefon okur, bekler ve kendisi ilerler
- Göz: tam ekran sekiz hareketlik göz turu, Schulte tablosu, yan görüş flaşı, göz sıçraması
- Okuma: 24 metin ve soruları ile ölçümlü okuma, ritimli okuma, tekrarlı sesli okuma, göz gezdirme, akan kelimeler (RSVP), kendi metnini yapıştırma
- Zorlanılan maddeler ertesi gün, netleşenler 2, 4, 8, 16, 32 gün arayla geri gelir
- Yedek alma ve geri yükleme, takvime günlük hatırlatma

Yöntemlerin dayanakları ve sınırları: `RESEARCH.md`.

## Geliştirme

Node.js 24 veya üstü gerekir.

```bash
npm install
npm run dev        # http://localhost:5173/odgegzersiz/
npm run typecheck
npm test
npm run e2e        # bilgisayardaki Chrome ile uçtan uca test
npm run build
```

## GitHub Pages'te yayınlama

Site `main` dalındaki dosyalardan değil, GitHub Actions'ın ürettiği `dist/` çıktısından yayınlanır.

1. Depoda **Settings → Pages → Build and deployment → Source** alanını **GitHub Actions** yap (bir kez).
2. `main` dalına gönderilen her değişiklik testlerden geçer ve siteyi günceller.
3. Adres: `https://kurtalan9.github.io/odgegzersiz/`

Depo adını değiştirirsen `vite.config.ts` içindeki `REPO_NAME` değerini de değiştir.

## iPhone'a kurma

1. Adresi **Safari** ile aç.
2. **Paylaş → Ana Ekrana Ekle** seç.
3. Uygulamayı ana ekrandaki simgeden aç.

Safari sekmesi ile ana ekrandaki uygulamanın verisi ayrıdır. Safari'de ilerlediysen Profil'den yedek indir, ana ekrandaki uygulamada geri yükle.

Eski tek dosyalık sürümün çalışma günleri, serisi ve zorlanılan maddeleri ilk açılışta kendiliğinden taşınır. Eski hız testi geçmişi taşınmaz; ölçüm yöntemi değişti.

"Örnek dinle" cihazın Türkçe sesini kullanır (**Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Türkçe**). Telefon sessizdeyse metronom duyulmayabilir.

## Bilinmesi gerekenler

- İçerik yapay zekâ ile yazıldı ve otomatik testlerle denetlendi; bir diksiyon eğitmeni onaylamadı. Şüphelendiğin sözcüğü [TDK sözlüklerinden](https://sozluk.gov.tr) doğrula.
- Uygulama telaffuzunun doğru olup olmadığını ölçmez; netliği sen değerlendirirsin.
- Konuşma bozukluğu, ses kısıklığı ya da okuma güçlüğü için bir uzmana başvur.
