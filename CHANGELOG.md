# Goed Bezig değişiklik geçmişi

## v63 · Günlük plan ve dinlenen hafıza kartları

- Dinleme ve hafıza takvimi ayrı kalır. Bugün kayda geçen, henüz sayılmamış ve planın zamanı gelen hafıza kartları için günlük planda onay düğmesi gösterilir. Onaydan sonra tekrar tarihleri ve ana ekran sayacı güncellenir.
- Dinleme bitişindeki toplu sayım yalnızca gerçekten çalınmış kartları kapsar. İleri atlanan veya seslendirilemeyen kartlar dahil edilmez. Aynı gün iki kez sayılmaz.
- Mevcut dinleme kayıtları kullanılır; geçmiş tekrar verisi değiştirilmez. Yeni dış GitHub bağımlılığı yok. `node check-daily-repeat.cjs` ile regresyon senaryoları doğrulanır.

## v62 · Hazır görünümler ve canlı önizleme

Ayarlar → Görünüm ve kişiselleştirme. Modern görünümde Panel günlük hedefi genişletir ve haftalık gelişimi tam satır gösterir. Odak sade ana sayfayı kullanır. Dinleyicinin geçmiş kayıtları korunur.

- Odak, Profesyonel, Yaratıcı, Defter, Gece ve Panel. Örnek kartın anlamı çalışma kaydı oluşturmadan açılır. Gece koyu temayı açar.
- Ana sekmeler tarayıcının geri ve ileri düğmelerine bağlandı. Hareket azaltma ve görünür klavye odağı desteklenir.
- İlk profil seçiminden önceki ayarlar cihazda gb-before62 anahtarına kaydedilir. İlk seçimden önceki görünüme dön düğmesi bu kaydı kullanır. Tam sürüm geri dönüşü için ilgili birleştirme commitini geri alıp önbellek numarasını yenile. Öğrenme verisini temizleme.

## Ana uygulama · v55–v61

[Ayrıntılı proje hafızası ve GitHub kaynakları](MEMORY.md)

- [v61 · PR #5](https://github.com/NLYasin/goed-bezig/pull/5) — Kişiselleştirilebilir ana ekran, görsel ayarlar, haftalık karşılaştırmalar ve öğrenme yolu. v57–v60 çalışma başlıkları bu pakette birleşti.
- [v56 · PR #4](https://github.com/NLYasin/goed-bezig/pull/4) — Günlük görev halkası, simgeler, kart ve liste düzenleri, yazı tipi seçimi.
- [v55 · PR #3](https://github.com/NLYasin/goed-bezig/pull/3) — Sade, Sıcak, Canlı ve Klasik görünümler ile desen ayarı.

## Önceki uygulama değişiklikleri

- Ana ve Personal sürümlerinde mobil kart işlemleri sadeleştirildi. İkonlara erişilebilir adlar eklendi. Bugün çalıştıklarım penceresi klavye odağını açılışta Kapat düğmesine, kapanışta pencereyi açan düğmeye taşıyor.

- Ana uygulamaya ve Personal’a süre kaydı bulunan günler üzerinden günlük çalışma ortalaması eklendi. [81033728](https://github.com/NLYasin/goed-bezig/commit/81033728)
- Ana uygulamada Konuş sekmesine gecikmiş tekrar rozeti eklendi. [3b2d076d](https://github.com/NLYasin/goed-bezig/commit/3b2d076d)
- Aynı rozet Personal’a eklendi ve ekrandaki etiket v54 Personal olarak güncellendi. [9206309b](https://github.com/NLYasin/goed-bezig/commit/9206309b)
- Ana uygulamada cümle kartı ikonları tek satırda hizalandı. [9dddba01](https://github.com/NLYasin/goed-bezig/commit/9dddba01)
- Personal’da kart eylemleri tek satırda toplandı. [1ef0397c](https://github.com/NLYasin/goed-bezig/commit/1ef0397c)
- Personal’da Firebase gerektirmeden paylaşılan Edge TTS ile seslendirme sağlandı. [bf7f018a](https://github.com/NLYasin/goed-bezig/commit/bf7f018a)
- Tek yerel profille çalışan Personal uygulaması eklendi. [cd61ef11](https://github.com/NLYasin/goed-bezig/commit/cd61ef11)

[Önceki değişiklikler ve tam commit geçmişi](https://github.com/NLYasin/goed-bezig/commits/main/)
