# ODG Egzersiz

Her gün çalışılan diksiyon ve hızlı okuma PWA'sı. Hedef cihaz: iPhone (ana ekrana ekli). Gerekçeler: `RESEARCH.md`.

## Komutlar

`npm run dev`, `npm run typecheck`, `npm test`, `npm run lint`, `npm run build`, `npm run e2e -- [görüntü klasörü] [akış,akış]`

## Kısıtlar

- Backend, analitik, harici font veya CDN yok. Kullanıcıya görünen metin Türkçe, kod İngilizce.
- GitHub Pages, GitHub Actions ile yayınlanır: `base: '/odgegzersiz/'`, hash yönlendirme.
- Mantık `src/domain/` içinde saf fonksiyondur; React, Dexie ve tarayıcı API'si içe aktarmaz. Önce test.
- Kalıcı veri IndexedDB'de (Dexie). Şema değişirse sürüm yükselt. Yedek Zod ile doğrulanır.
- İçerik `id` değerleri kalıcıdır; ilerleme bunlara bağlıdır.

## Yeni alıştırma eklemek

`KINDS` ve `MINUTES` (`src/domain/plan.ts`), bileşen (`ExerciseProps`), `registry.ts`, e2e akışı. Bileşen `onDone` ile tek sonuç bildirir; kaydı `ExerciseRunner` yapar.

## İlkeler

- `why` metninde kanıttan fazlasını söyleme. Hız hiçbir yerde anlamadan ayrı ödüllendirilmez.
- Mikrofon ve ses kaydı yok; kullanıcı istemiyor. Tekerlemede süre ölçülmez, tek dokunuşla ilerlenir.
- Göz ve dikkat (`focus`) alıştırmaları `FullScreen` içinde bütün ekranı kullanır; küçük kutuya sıkıştırma.
- Yol kipi (`isOnRoad`) en az dokunuşla akar; ölçüm ve ek adım eklenmez.
- Renkler: `voice` diksiyon, `read` okuma, `focus` dikkat. Başka anlam için kullanma.
- Üst bar opak; dokunma hedefi en az 44 px; giriş yazısı en az 16 px; `prefers-reduced-motion` desteklenir.
- `speak()` ve `unlockSound()` dokunma olayında, öncesinde `await` olmadan çağrılır.
