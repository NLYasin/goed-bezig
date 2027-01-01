# Goed Bezig

Hollandaca kalıpları dinlemek, ezberlemek, sesli üretmek ve aralıklı tekrar yapmak için kullanılan bir web uygulamasıdır. Aynı depoda iki ayrı kurulum bulunur.

| | Ana uygulama | Personal |
|---|---|---|
| Açılış sayfası | [index.html](index.html) | [personal/index.html](personal/index.html) |
| Kayıtlar | Profil ve Firebase eşitlemesi | Cihazda tek yerel profil |
| Ses | Çevrimiçi ses hizmeti | Paylaşılan Edge TTS hizmeti |
| Kurulum ve çevrimdışı kullanım | [manifest.json](manifest.json), [sw.js](sw.js) | [personal/manifest.json](personal/manifest.json), [personal/sw.js](personal/sw.js) |
| Ekrandaki sürüm | v65 | v54 Personal |
| Uygulama önbelleği | `goed-bezig-v65-geri-gunluk` | `goed-bezig-personal-v58-vaste-voorzetsels` |

Ana uygulamada Ayarlar → Tasarım stili bölümünden Sade (varsayılan), Sıcak, Canlı veya Klasik seçilebilir. Klasik önceki görünümü geri getirir. Stil ve desen tercihi tarayıcıya özeldir ve profiller arasında paylaşılır.

Günlük plan halkası, tüm bölümlerdeki tamamlanan görev sayısını toplam görev sayısına böler. Bölüm sayısı ayrıca gösterilir. Ayarlar → Tasarım stili altında kartlar veya kısa liste, başlık ve kalıp yazısı ve yazı stilleri seçilebilir. Klasik görünüm bu seçenekleri geçici olarak devre dışı bırakır.

## v65 · Geri tuşu ve günlük çalışma bağlantısı

Günlük plan hedefleri gün başında sabit kalır. Kartlar hangi ekranda çalışılırsa çalışılsın ilgili günlük hedefe katkı sağlar. Her satır gerçek farklı kart/alıştırma sayısını ve hedefte tamamlanan sayıyı ayrı gösterir. Aynı kartın tekrarlı dinlenmesi bir farklı kalıp olarak sayılır. Dinleme, sadece gerçekten oynatılan kalıpları kaydeder. Hafıza tekrarı için kullanıcı onayı korunur; plan dışında dinlenen zamanı gelen kartlar da onaylanabilir.

Tarayıcı geri tuşu konuşma, dönüştür, dinleme oynatıcı ve seçenekleri, kayıtlı kartlar, bugünkü kayıtlar, hızlı tekrar ve kalıp çalışma ekranlarından çıkar. Oynatıcıdan geri dönüş sesi durdurur, dinlenen kartların kaydı korunur. Başka oturumlar ileri tuşuyla otomatik başlatılmaz.

`node check-daily-repeat.cjs` ile 40 plan dışı dinleme, plan dışı dönüştürme ve konuşma, atlanan/hatalı ses, tekrar onayı ve ekran geçmişini kontrol et. Telefonda dinleme seçenekleri → oynatıcı → geri → seçenekler → geri akışını ve farklı sekmelerden çalışıp Bugün ekranına dönüşü dene.

## v64 günlük plan

Bugün ekranında Dinle ve tekrarla ile Dönüştür, o gün planlı kart olmasa da açılır. Yeni kalıp hedefi ve planın kalan görevleri ayrı gösterilir. Haftalık gelişim başlığına dokunarak ayrıntıları açabilirsin. Dinlenen uygun kartları onayla tekrar sayma ve Personal sürümü korunur.

`node check-daily-repeat.cjs` ile dinleme, atlama, ses hatası, kullanıcı onayı, tekrar tarihi, kalan sayı ve boş plan senaryolarını kontrol et.

## v61 ana ekranı

Ayarlar → Görünüm ve kişiselleştirme bölümünde Günlük, Kontrol paneli, Minimal veya Özel düzen seçilir. Özel düzende kartlar sürüklenebilir veya oklarla taşınabilir. Sabitle, Tam satır ve Gizle seçenekleri bulunur. Sıfırlama bu menüdeki tercihleri geri alır. Klasik görünüm eski ana ekranı kullanır. Odak dersim seçimi profil başına bu tarayıcıda saklanır.

Haftalık gelişim bugünü içeren yedi günü önceki yedi günle karşılaştırır. Takılma ve akıcılık sayaçları v61 ile başlar. Aynı gün birden fazla cihazda çevrimdışı çalışılırsa mevcut eşitleme mantığı günlük toplamların büyüğünü alır. Gecikme bilgisi tekrar takvimine dayanır.

## Çalıştırma ve bakım

Depo kökünü statik bir web sunucusunda aç. Örneğin Python kuruluysa kökte `python -m http.server 8000` çalıştır. Tarayıcıda ana uygulama için `http://localhost:8000/`, Personal için `http://localhost:8000/personal/` adresine git. Personal kökteki ortak ikonları kullanır. Yayında dizin yapısını koru ve PWA kurulumu için HTTPS kullan.

Ortak bir özellik değiştiğinde iki açılış sayfasındaki karşılığını kontrol et. Güncellenen uygulamanın service worker dosyasında önbellek adını ve önceden indirilen dosyaları gözden geçir. Ekrandaki sürüm etiketi HTML'de, çevrimdışı kopyayı yenileyen anahtar ilgili service worker'da tanımlıdır.

## Güncelleme sonrası kontrol

1. İki uygulamayı da çevrimiçiyken aç. İlk kurulum tamamlandıktan sonra çevrimdışı yeniden açıp doğru uygulamanın yüklendiğini kontrol et.
2. Gecikmiş konuşma tekrarı olan bir profilde Konuş rozetini kontrol et. Dar ekranda cümle kartının eylemlerine erişilebildiğini doğrula.
3. İlerleme ekranında günlük ortalamayı süre kaydı olan günlerle karşılaştır. Örneğin iki günde 10 ve 20 dakika kaydedildiyse ortalama 15 dakikadır. Süre kaydı bulunmadığında ekranda “Henüz süre kaydı yok” görünür.

[Tasarım ve davranış kuralları](DESIGN.md) · [Son değişiklikler](CHANGELOG.md)
