# Goed Bezig · Proje hafızası

## v63 · Günlük plan ve dinlenen hafıza kartları

- Dinleme ve hafıza takvimi ayrı kalır. Bugün kayda geçen, henüz sayılmamış ve planın zamanı gelen hafıza kartları için günlük planda onay düğmesi gösterilir. Onaydan sonra tekrar tarihleri ve ana ekran sayacı güncellenir.
- Dinleme bitişindeki toplu sayım yalnızca gerçekten çalınmış kartları kapsar. İleri atlanan veya seslendirilemeyen kartlar dahil edilmez. Aynı gün iki kez sayılmaz.
- Mevcut dinleme kayıtları kullanılır; geçmiş tekrar verisi değiştirilmez. Yeni dış GitHub bağımlılığı yok. `node check-daily-repeat.cjs` ile regresyon senaryoları doğrulanır.

## v62 · Hazır görünümler ve canlı önizleme

Ayarlar → Görünüm ve kişiselleştirme. Modern görünümde Panel günlük hedefi genişletir ve haftalık gelişimi tam satır gösterir. Odak sade ana sayfayı kullanır. Dinleyicinin geçmiş kayıtları korunur.

- Odak, Profesyonel, Yaratıcı, Defter, Gece ve Panel. Örnek kartın anlamı çalışma kaydı oluşturmadan açılır. Gece koyu temayı açar.
- Ana sekmeler tarayıcının geri ve ileri düğmelerine bağlandı. Hareket azaltma ve görünür klavye odağı desteklenir.
- İlk profil seçiminden önceki ayarlar cihazda gb-before62 anahtarına kaydedilir. İlk seçimden önceki görünüme dön düğmesi bu kaydı kullanır. Tam sürüm geri dönüşü için ilgili birleştirme commitini geri alıp önbellek numarasını yenile. Öğrenme verisini temizleme.

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ile sade ekran, görsel öncelik, boşluk ve katmanlı kart örneklerini değerlendirdik. [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) ve [denetim kuralları](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) klavye odağı, hareket ve gezinme için referanstır. Uygulama bu depolardan uzaktan kod çalıştırmaz.

## Tasarım güncellemeleri · v54–v61

Bu kayıt ana uygulamayı kapsar. [Önceki değişiklikler](CHANGELOG.md) · [Tasarım kuralları](DESIGN.md) · [Kurulum ve bakım](README.md)

**Sürüm sırası** v54 → v55 → v56 → v61. v57–v60 planlama sırasında kullanılan başlıklardır. Bu numaralarla ayrı uygulama sürümleri yayımlanmadı. Dört başlık v61’de birleştirildi. Aşağıdaki bağlantılar GitHub ana dalındaki kaynak kodunu gösterir. Canlı dağıtım kaydı değildir.

### v54 · Başlangıç durumu

[Kaynak kodu](https://github.com/NLYasin/goed-bezig/tree/eaeeacdd2c04dcc6142bae14a66ede38e2306ba9) · Ana uygulama ve Personal ayrı kurulumlardı. Açık/koyu görünüm, yazı boyutu, Tabler simgeleri, günlük plan, konuşma tekrarı rozeti, çalışma süresi grafiği ve dinleme dalgası zaten vardı. Sonraki üç tasarım güncellemesi Personal dosyalarını değiştirmedi.

### v55 · Tasarım stilleri

[PR #3](https://github.com/NLYasin/goed-bezig/pull/3) · [f1cbed29](https://github.com/NLYasin/goed-bezig/commit/f1cbed29cc43812f2392045b3d1b275a4786281e)

- Ayarlar → Tasarım stili bölümüne Sade (varsayılan), Sıcak, Canlı ve Klasik eklendi.
- Tema renkleri, kart kenarları, düğmeler, başlıklar ve kapatılabilir CSS desenleri değişti. Mevcut açık/koyu mod ve yazı boyutu korundu.
- Stil ve desen seçimleri bu tarayıcıda `gb-main-look-v1` altında saklanır. Klasik, önceki görünüme dönmek içindir.
- Ana önbellek anahtarı `goed-bezig-v58-design-styles`.

### v56 · Günlük plan ve okuma seçenekleri

[PR #4](https://github.com/NLYasin/goed-bezig/pull/4) · [339567ae](https://github.com/NLYasin/goed-bezig/commit/339567ae412a3e87d1819351380fd8f5bf5b70c4)

- Görev sayısına göre ilerleme halkası, ayrı bölüm sayacı, sıradaki çalışma ve boş plan mesajı eklendi. Örneğin 10 görevin 5’i bittiyse halka %50 gösterir.
- Kartlar ve kısa liste düzenleri, renkli kabartmalı görev simgeleri, Dönüştür simgesi ve Ezberle → Söyle → Uyarla adımlarının görsel bağlantıları eklendi.
- Mevcut Manrope ve Fraunces arasında seçim sağlandı. Düzen, yazı ve kabartma tercihleri aynı yerel ayar kaydına eklendi.
- Ana önbellek anahtarı `goed-bezig-v59-plan-design`.

### v61 · Birleşik güncelleme

[PR #5](https://github.com/NLYasin/goed-bezig/pull/5) · [76c46a73](https://github.com/NLYasin/goed-bezig/commit/76c46a73fe26dcc42b4a96895c1712d2a95bc580)

| Plan başlığı | v61’e giren değişiklikler |
| --- | --- |
| v57 · Ana ekran | Günlük, Kontrol paneli, Minimal ve Özel düzenler. Özel düzende sürükleme veya oklarla sıralama, üste sabitleme, gizleme ve tam satır. Otomatik, tek veya çift sütun. Çift sütun 840 pikselden itibaren uygulanır. |
| v58 · Merkezi ayarlar | Ayarlar → Görünüm ve kişiselleştirme. Kart gölgesi, köşe biçimi, yoğunluk, zemin, vurgu rengi, hareket, kılavuz ve sıfırlama. Inter ve Nunito seçenekleri. |
| v59 · Simgeler ve hareket | Çizgisel, renkli ve kabartmalı simgeler, ders başlığına göre emoji, anlam açılma efekti, geçişler, başarı rozeti ve çeviri yükleme efekti. Kabartma CSS ile sağlanır. Gerçek 3B model veya Fluent Emoji dosyası eklenmedi. |
| v60 · İstatistikler | Bugün dahil son 7 gün ile önceki 7 günün çalışma süresi, konuşma denemeleri ve akıcı işaretlenen denemeleri karşılaştırılır. Son notu Takıldım veya Yavaş olan kalıplar yeniden çalışılabilir. |
| v61 · Öğrenme yolu | Günlük hedef ve seri, yarım kalan kalıba dönüş, kısayollar, ezber ve tekrar aşamaları, geciken ve bugünkü tekrarlar, ders bazında ilerleme, profil bazlı Odak dersim. Gecikme hesabı mevcut tekrar takvimine dayanır. |

- Düzen ayarları `gb-main-studio-61` içinde cihazdaki profiller arasında ortaktır. Odak dersi `gb-target-lesson-<profil>` anahtarıyla profil bazında bu tarayıcıda tutulur.
- `prodData[key].studioStuck`, `prodLog[gün].studioRated` ve `studioFluent` v61’den itibaren sayılır. Önceki denemelerin tek tek notları geriye dönük üretilmedi. Süreye ortak çalışmalar da dahildir. Konuşma sayıları seçili profile aittir. Aynı gün çevrimdışı çalışan cihazlarda günlük sayaçların büyüğü alınır.
- Ana önbellek anahtarı `goed-bezig-v60-home-studio`. Önbellek numarası uygulama sürümünden bağımsızdır.

## GitHub kaynakları ve gerçek kullanım

| Kaynak | Kullanım şekli |
| --- | --- |
| [NLYasin/goed-bezig](https://github.com/NLYasin/goed-bezig) | Geliştirme yapılan depo. v55, v56 ve v61’de ana dizindeki `index.html`, `sw.js` ve `README.md` değişti. Arayüz, sıralama, grafikler ve efektler yerel HTML, CSS ve JavaScript ile yazıldı. |
| [tabler/tabler-icons](https://github.com/tabler/tabler-icons) | [DESIGN.md](DESIGN.md) mevcut arayüz ikonlarının kaynağını Tabler (MIT) olarak belirtir. Gömülü SVG simgeleri yeniden kullanıldı. Yeni ikon paketi kurulmadı. |
| [google/fonts](https://github.com/google/fonts) | Manrope ve Fraunces önceden vardı. v56’da seçim, v61’de Inter ve Nunito eklendi. Dosyalar GitHub’dan kopyalanmadı, Google Fonts CSS hizmeti kullanılıyor. |
| [firebase/firebase-js-sdk](https://github.com/firebase/firebase-js-sdk) | Ana uygulamanın önceden var olan profil eşitleme altyapısı. gstatic üzerinden 10.12.2 compat yükleniyor. v61 yeni sayaçları mevcut kayıt yapılarına ekledi. |

### Araştırılan veya önerilen, uygulamaya dahil edilmeyen repolar

Bu bağlantılar ileride değerlendirme içindir. Bunlardan paket, kod veya görsel aktarılmadı.

- Kaynak kataloğu ve renkler — [Design Resources](https://github.com/bradtraversy/design-resources-for-developers), [Pattern Monster](https://github.com/catchspider2002/svelte-svg-patterns), [Leonardo](https://github.com/adobe/leonardo), [Color Thief](https://github.com/lokesh/color-thief).
- İkon ve çizimler — [Iconify](https://github.com/iconify/icon-sets), [Lucide](https://github.com/lucide-icons/lucide), [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), [Rough.js](https://github.com/rough-stuff/rough), [Excalidraw](https://github.com/excalidraw/excalidraw).
- Yerleşim, hareket ve grafik — [SortableJS](https://github.com/SortableJS/Sortable), [GridStack](https://github.com/gridstack/gridstack.js), [Motion](https://github.com/motiondivision/motion), [AutoAnimate](https://github.com/formkit/auto-animate), [Apache ECharts](https://github.com/apache/echarts), [Driver.js](https://github.com/kamranahmedse/driver.js).
- Tasarım yönetimi ve diğer platformlar — [Style Dictionary](https://github.com/style-dictionary/style-dictionary), [Tokens Studio](https://github.com/tokens-studio/figma-plugin), [Canva Apps SDK](https://github.com/canva-sdks/canva-apps-sdk-starter-kit).

## Kontrol ve geri dönüş

- JavaScript sözdizimi, tercih saklama, örnek ilerleme verileri, düzen sıralama, gizleme, sıfırlama ve odak dersi kod testlerinde kontrol edildi. Canlı dağıtım, gerçek cihazdaki görünüm ve çevrimdışı kullanım ayrıca doğrulanmalı.
- Klasik seçimi görsel geri dönüş sağlar. Yerleşim sıfırlama yalnızca ilgili ayarları sıfırlar. İkisi de sürüm kodunu geri almaz.
- v61’i kod düzeyinde geri almak gerekirse önce güncel kullanıcı verilerini yedekle ve sonraki değişiklikleri kontrol et. Sonra yalnızca ilgili birleştirme commit’ini geri alan yeni bir değişiklik hazırla. v56 yeni sayaçları tanımadığından kayıt uyumluluğunu ve önbelleği ayrıca kontrol et.
