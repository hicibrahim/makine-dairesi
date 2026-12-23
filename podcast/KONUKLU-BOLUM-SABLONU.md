# Makine Dairesi · Konuklu Bölüm Şablonu

**Format:** Haftanın konuklu bölümü · tek konu · ses ve video · 25–30 dakika
**Yayın:** Her Perşembe 12.00 (konuk uygun değilse haftada başka bir gün; o gün brief yapılır, konuklu bölüm kayar) · **Sıklık:** Haftada en az 1 konuk
**Dosya adı:** `podcast/konuklu/YYYY-AA-GG-konuk-adi.md`

## Bölüm bilgileri
- Konuk: __ (unvan, kurum)
- Konu başlığı (tek konu): __
- Konu alanı: Gündelik hayat · Türkiye · Medya · Hukuk ve etik · Güvenlik
- Kayıt tarihi: __ · Yayın tarihi: __
- Başlık formatı: `<Konuk Adı>: <konunun tek cümlesi> | Makine Dairesi: Yapay Zekada Bugün`

## Hazırlık (Sefa Şengül + Claude taslağı)
- [ ] Konuğun kısa biyografisi (3 cümle) ve konuşmak istemediği konular
- [ ] Konuyla ilgili son haftanın 2–3 haberi (`data/haberler.json` ve arşivden; kaynak adlarıyla)
- [ ] 10–12 soru (aşağıdaki akışa göre), 3'ü yedek
- [ ] Teknik kontrol: mikrofonlar, video, bağlantı yedeği

## AKIŞ (25–30 dk)

**[0:00 Açılış, 1 dk]** (sunucu)
Merhaba, ben Halil İbrahim Ciğer. Makine Dairesi: Yapay Zekada Bugün'ün konuklu bölümüne hoş geldiniz. Bugün {{KONU}} üzerine konuşacağız. Konuğum {{KONUK, UNVAN}}. Hoş geldiniz.

**[1:00 Konuk kendini tanıtır, 2 dk]**
- Ne iş yapıyorsunuz, yapay zekayla yolunuz nasıl kesişti?

**[3:00 Konuya giriş, 5 dk]** (genel dinleyici için)
- {{KONU}} dediğimizde tam olarak neyden bahsediyoruz? Bir örnekle anlatır mısınız?
- Bu hafta/ay bu alanda sizi en çok ne şaşırttı? (Gerekirse bu haftanın haberlerinden bir tanesine bağla.)

**[8:00 Derinleşme, 10 dk]**
- Bugün işleyen ve işlemeyen taraflar neler?
- Türkiye'de durum ne: {{TÜRKİYE'YE ÖZEL SORU}}
- Sık yapılan yanlış anlama ya da abartı nedir?

**[18:00 Etki ve risk, 5 dk]**
- Bir çalışan, öğrenci ya da sıradan kullanıcı bugün ne yapmalı?
- Dikkat edilmesi gereken riskler.

**[23:00 Hızlı sorular, 2 dk]**
- Bir yıl içinde ne değişir? · Tavsiye edeceğiniz tek kaynak? · Tek cümlelik mesaj?

**[25:00 Kapanış, 1 dk]** (sunucu)
Konuğumuza teşekkür ederiz. Konuşulanlarla ilgili kaynaklar bölüm açıklamasında. Yarın günlük briefte görüşmek üzere.

## PERŞEMBE SABAHI OTOMATİK HAZIRLIK
Görev her Perşembe 08:00'de bu akışa göre `podcast/konuklu/GGGG-AA-GG-hazirlik.md` dosyasını yazar (konu önerisi + yedekler, açılış/kapanış, o haftanın haberlerine bağlı 10–12 soru, kaynaklı haber bağlamı; konuk adı/biyografisi uydurulmaz, `{{KONUK}}` kalır), PDF'ini üretip `introvertist1@gmail.com` ve `hc685@georgetown.edu` adreslerine mail atar. Konuk dosyası önceden varsa ezilmez.

## KURALLAR
- Konuğun söylediği iddialar konuğa atfedilir; doğrulanamayan rakam yayına alınmaz ya da "konuğumuzun tahmini" diye belirtilir.
- Konu başlığı, brief günlerinin dili gibi sade tutulur; terimler açıklanır.
- Kayıt sonrası: gürültü azaltma, −16 LUFS, video için başlık kartı ve alt yazı.
- Yayın: podcast platformları + YouTube, tanıtım Instagram aasesli hesabından.
