# Makine Dairesi: Yapay Zekada Bugün · Yayın Düzeni

> Kaynak: "Podcast Proje Dosyası" (Aralık 2026). Ayrıntılar için `GUNLUK-BRIEF-SABLONU.md` ve `KONUKLU-BOLUM-SABLONU.md`.

## Künye
| | |
|---|---|
| **Ad** | Makine Dairesi: Yapay Zekada Bugün |
| **Yayıncı** | AA Podcast |
| **Sunucu** | Halil İbrahim Ciğer |
| **Hazırlayan** | Sefa Şengül |
| **Tür / Dil** | Haber, teknoloji · Türkçe |
| **Yayın saati** | Her yayın günü 12.00 |
| **Yayın yeri** | Podcast platformları ve YouTube |
| **Tanıtım** | Instagram, aasesli hesabı |

**Fikir:** Yapay zeka haberleri hızla çoğalıyor ve çoğu teknik bir dille aktarılıyor. Makine Dairesi, öne çıkan gelişmeleri seçip ne olduğunu ve neden önemli olduğunu kısaca, herkesin anlayacağı Türkçeyle anlatır. "Makine dairesi", geminin görünmeyen ama onu yürüten bölümüdür; yayın da yapay zekanın arka planına bakar.

**Kime sesleniyor:** Öğle arasında gelişmeleri takip etmek isteyen genel dinleyici, yapay zekanın kendi mesleğine etkisini izleyen çalışanlar, alana ilgi duyan öğrenciler.

## Haftalık düzen
Haftada 1 konuklu bölüm + 4 günlük brief. **Hafta sonu yayın ve site güncellemesi yok.**

| Gün | 08:00 (İstanbul) | 12:00 yayın | Bölüm türü |
|---|---|---|---|
| **Pazartesi** | Site yenilenir, önceki yayın günü arşive alınır | **Günlük brief** (~5 dk) | Brief |
| **Salı** | aynı | **Günlük brief** | Brief |
| **Çarşamba** | aynı | **Günlük brief** | Brief |
| **Perşembe** | aynı | **Konuklu bölüm** (25–30 dk, ses ve video) | Konuklu |
| **Cuma** | aynı | **Günlük brief** | Brief |
| **Cumartesi–Pazar** | yok | yok | |

- Konuk günü **Perşembe**. Konuk uygun değilse konuklu bölüm başka bir güne kayar ve o gün brief yapılır.
- Site güncellemesi **otomatik yayınlanır** (PR onayı yok). Metinler `podcast/gunluk/` altında sabah hazır olur; kayıt 12.00'den önce yapılır.
- **Her hafta içi sabah (Pzt–Cuma) metnin PDF'i `introvertist1@gmail.com` ve `hc685@georgetown.edu` adreslerine mail atılır.** Pzt/Sal/Çar/Cuma: günlük brief PDF'i. Perşembe: o güne özel konuklu bölüm hazırlık metni (`podcast/konuklu/GGGG-AA-GG-hazirlik.md`: konu önerisi, açılış/kapanış, haberlere bağlı sorular; konuk adı konuk belli olana kadar yer tutucu) PDF'i. PDF: `python3 -I scripts/brief_pdf.py <dosya.md>`.
- Pazartesi sabahı, Cuma'dan sonraki haberler (Cuma–Pazartesi arası) tek günde taranır; arşivde Cuma'nın seti saklanır.
- Brief metinleri `podcast/gunluk/YYYY-AA-GG.md`, konuklu bölüm hazırlıkları `podcast/konuklu/` altında tutulur.

## Roller
- **Claude (otomatik, hafta içi her sabah):** kaynak tarama, 9 haber seçimi, link doğrulama, site verisi, arşiv, günlük brief metni; doğrudan yayına alır.
- **Halil İbrahim Ciğer:** metni okuma/düzeltme, kayıt, yayın.
- **Sefa Şengül:** proje ve program, konuk organizasyonu, konuklu bölüm soruları.

## Konuklu bölümlerde konuşulabilecek konular
| Alan | Örnek |
|---|---|
| Gündelik hayat | İş, eğitim ve sağlıkta yapay zeka |
| Türkiye | Türkçe dil modelleri, yerli girişimler |
| Medya | Sahte görüntü ve ses, haberin doğrulanması |
| Hukuk ve etik | Telif, kişisel veri, sorumluluk |
| Güvenlik | Siber saldırılar, savunma teknolojileri |

## Başlamadan önce (proje dosyasındaki gereksinimler)
- [ ] Yedek sunucunun belirlenmesi
- [ ] İlk dört konuğun netleşmesi
- [ ] Bir deneme bölümünün kaydedilmesi

## Haftalık kontrol listesi
- [ ] Çar: Perşembe konuğu için soru listesi hazır, kayıt planı net
- [ ] Pzt, Sal, Çar, Cum: site 08:00'de yenilendi → brief metni okundu → 12.00'de yayında
- [ ] Per: konuklu bölüm kaydı/yayını
- [ ] Hafta içinde: arşiv sayfası güncel mi (`arsiv.html`)
