# Goed Bezig

Hollandaca kalıpları dinlemek, ezberlemek, sesli üretmek ve aralıklı tekrar yapmak için kullanılan bir web uygulamasıdır. Aynı depoda iki ayrı kurulum bulunur.

| | Ana uygulama | Personal |
|---|---|---|
| Açılış sayfası | [index.html](index.html) | [personal/index.html](personal/index.html) |
| Kayıtlar | Profil ve Firebase eşitlemesi | Cihazda tek yerel profil |
| Ses | Çevrimiçi ses hizmeti | Paylaşılan Edge TTS hizmeti |
| Kurulum ve çevrimdışı kullanım | [manifest.json](manifest.json), [sw.js](sw.js) | [personal/manifest.json](personal/manifest.json), [personal/sw.js](personal/sw.js) |
| Ekrandaki sürüm | v54 | v54 Personal |
| Uygulama önbelleği | `goed-bezig-v55-study-average` | `goed-bezig-personal-v54-speak-badge-study-average` |

## Çalıştırma ve bakım

Depo kökünü statik bir web sunucusunda aç. Örneğin Python kuruluysa kökte `python -m http.server 8000` çalıştır. Tarayıcıda ana uygulama için `http://localhost:8000/`, Personal için `http://localhost:8000/personal/` adresine git. Personal kökteki ortak ikonları kullanır. Yayında dizin yapısını koru ve PWA kurulumu için HTTPS kullan.

Ortak bir özellik değiştiğinde iki açılış sayfasındaki karşılığını kontrol et. Güncellenen uygulamanın service worker dosyasında önbellek adını ve önceden indirilen dosyaları gözden geçir. Ekrandaki sürüm etiketi HTML'de, çevrimdışı kopyayı yenileyen anahtar ilgili service worker'da tanımlıdır.

## Güncelleme sonrası kontrol

1. İki uygulamayı da çevrimiçiyken aç. İlk kurulum tamamlandıktan sonra çevrimdışı yeniden açıp doğru uygulamanın yüklendiğini kontrol et.
2. Gecikmiş konuşma tekrarı olan bir profilde Konuş rozetini kontrol et. Dar ekranda cümle kartının eylemlerine erişilebildiğini doğrula.
3. İlerleme ekranında günlük ortalamayı süre kaydı olan günlerle karşılaştır. Örneğin iki günde 10 ve 20 dakika kaydedildiyse ortalama 15 dakikadır. Süre kaydı bulunmadığında ekranda “Henüz süre kaydı yok” görünür.

[Tasarım ve davranış kuralları](DESIGN.md) · [Son değişiklikler](CHANGELOG.md)
