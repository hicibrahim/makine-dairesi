# Makine Dairesi · Günlük Brief Şablonu

**Format:** Günün gelişmeleri · tek sunucu · üç kısa başlık · yaklaşık 5 dakika (~700 kelime, dakikada ~145 kelime)
**Yayın:** Pazartesi, Salı, Çarşamba, Cuma (Perşembe konuklu bölüm günü) 12.00 · **Dosya adı:** `podcast/gunluk/YYYY-AA-GG.md`
**Kaynak:** O sabah 08:00'de siteye giren 9 haber (`data/haberler.json`). Her başlıktan en önemli 1–2 haber anlatılır; kalanlar tek cümleyle anılır ya da siteye bırakılır.

## Bölüm bilgileri
- Başlık formatı: `<GG Ay> · <günün tek cümlelik teması> | Makine Dairesi: Yapay Zekada Bugün`
- Açıklama: günün cümlesi + "Bugünün haberleri" listesi: 9 haberin sitedeki başlığı, kaynak adı ve linki (olumlu / olumsuz / gelişmeler gruplarında)

---

## METİN

**[0:00 Açılış, 20 sn]**
Merhaba, ben Halil İbrahim Ciğer. Makine Dairesi: Yapay Zekada Bugün'e hoş geldiniz. Bugün {{GÜN ADI}}, {{GG AY}}. Yapay zekadaki gelişmeleri üç kısa başlıkta, beş dakikada topluyoruz: neler iyi gitti, neler endişe verdi, neler değişiyor.

**[0:20 Günün cümlesi, 15 sn]**
Günün özeti tek cümlede: {{TEMA}}.

**[0:35 Bugünün başlıkları, 20 sn]**
Bugün gündemde şunlar var: {{3–4 başlığı tek cümlede say}}. Hepsinin başlıkları ve kaynakları bölüm açıklamasında.

**[0:55 OLUMLU, ~1,2 dk]**
İyi haberlerle başlayalım.
{{OLUMLU_1: kaynak adı + ne oldu → neden önemli, 3–4 cümle}}
{{OLUMLU_2: 2–3 cümle}}

**[1:50 OLUMSUZ, ~1,2 dk]**
Şimdi dikkat isteyen tarafa bakalım.
{{OLUMSUZ_1}}
{{OLUMSUZ_2}}

**[3:05 GELİŞMELER, ~1,2 dk]**
Ne iyi ne kötü, ama izlemeye değer olanlar.
{{GELISME_1}}
{{GELISME_2}}

**[4:20 "Sana ne?", 25 sn]**
Bunun gündelik hayatta karşılığı ne? {{tek pratik çıkarım}}.

**[4:45 Kapanış, 15 sn]**
Haberlerin kaynak linkleri bölüm açıklamasında. Yarın aynı saatte görüşmek üzere.

---

## YAZIM VE OKUMA KURALLARI
- Kısa cümleler; bir cümlede tek fikir. Teknik terimi ilk geçtiği yerde bir cümleyle açıkla.
- "Siz" hitabı kullanılır (genel dinleyici, kurumsal ton).
- Rakam ve özel isimleri kulakla anlaşılır yaz ("yüzde kırk", "OpenAI").
- Abartı yok: "devrim", "çığır açtı" gibi kelimeler kullanılmaz.
- Her habere kaynak adını söyle ("NPR'ın haberine göre…").
- Doğrulanmamış bilgiyi "iddia ediliyor", "bildirildi" diye ver. Şirketin kendi paylaştığı sonuçları belirt.
- Görüş/yorum içeriği haber gibi sunulmaz.

## ÇEKİM LİSTESİ
- [ ] Sabah 08:00 güncellemesi yayında, site yenilendi
- [ ] Metin bir kez yüksek sesle okundu, rakamlar kaynakla karşılaştırıldı
- [ ] Sessiz oda, mikrofon ağıza 10–15 cm
- [ ] Gürültü azaltma + ses seviyesi normalizasyonu (−16 LUFS)
- [ ] 12.00 için yayın zamanlandı (podcast platformları + YouTube)
