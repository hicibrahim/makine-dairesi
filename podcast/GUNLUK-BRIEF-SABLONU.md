# Makine Dairesi · Günlük Brief Şablonu

**Format:** Günün gelişmeleri · tek sunucu · üç kısa başlık · yaklaşık 5 dakika (~700 kelime, dakikada ~145 kelime)
**Yayın:** Pazartesi, Salı, Çarşamba, Cuma (Perşembe konuklu bölüm günü) 12.00 · **Dosya adı:** `podcast/gunluk/YYYY-AA-GG.md`
**Kaynak:** O sabah 08:00'de siteye giren 9 haber (`data/haberler.json`). Her başlıktan en önemli 1–2 haber anlatılır; kalanlar tek cümleyle anılır ya da siteye bırakılır.

## Bölüm bilgileri
- Başlık formatı: `<GG Ay> · <günün tek cümlelik teması> | Makine Dairesi: Yapay Zekada Bugün`
- Açıklama: günün cümlesi + "Bugünün haberleri" listesi: 9 haberin sitedeki başlığı, kaynak adı ve linki (olumlu / olumsuz / gelişmeler gruplarında)

---

## METİN BİÇİMİ (kullanıcının onayladığı biçim, 23 Aralık 2026 örneği: `podcast/gunluk/2026-12-23.md`)
**Her kategoride EN FAZLA 2 haber anlatılır** (siteye 3 haber girse bile; en önemli 2'si seçilir, 3.'sü podcast metnine ve sondaki listeye alınmaz). **Renk kuralı:** Metin içinde `{{...}}` ile işaretli yerler **DEĞİŞKEN** (PDF'te kırmızı), işaretsiz yerler **SABİT** (siyah) metindir. Sabit cümleler her gün aynen kalır; yalnızca kırmızılar yeniden yazılır. Haberleri anlatan paragraflar (kaynak adıyla) günün haberlerinden yazılır.

```
# Makine Dairesi Yapay Zekada Bugün · {{GG Ay GünAdı}} (günlük brief)

{{Günün tek cümlelik teması / sloganı}}

Makine Dairesi'ne hoş geldiniz. Ben İbrahim. {{Tarih + "üç kısa başlıkta, birkaç dakikada özetliyoruz" gibi 1–2 cümlelik güncel açılış}} Bugünün başlıkları şöyle:

{{Bugünün 8–9 haberinin başlıklarını 2–3 gruplu tek paragrafta say, ; ile ayır}} Detaylara inelim:

**[0:00 OLUMLU]**            ← başlık satırı: **[zaman BAŞLIK]**, mavi kalın çıkar; zaman = önceki kelime sayısı ÷ 145 dk
İyi haberlerle başlayalım.                         (SABİT)
<haber paragrafları: en önemli 1–2 haber 4–6 cümle, kalan haber 1–2 cümle; her birinde kaynak adı sesli geçer>
{{Bölüm sonu yorumu: bu haberler bize ne gösteriyor, 1–2 cümle}}

**[0:00 OLUMSUZ]**
Şimdi madalyonun diğer yüzüne çevirelim yüzümüzü.   (SABİT)
<haber paragrafları>
{{Bölüm sonu yorumu}}

**[0:00 GELİŞMELER]**
Ne iyi ne kötü, ama izlemeye değer olanlar.         (SABİT)
<haber paragrafları>
{{Bölüm sonu yorumu / "Gündelik hayattaki karşılığı" çıkarımı}}

**[0:00 Kapanış]**
Makine dairesinde yapay zekada bugünkü gelişmeleri aktardık. {{Bir sonraki bölüme gönderme: Perşembe → "Yarın konuklu bölümde görüşmek üzere." gibi}} Dinlediğiniz için teşekkürler. Tekrar görüşmek üzere hoşçakalın.   (kırmızı cümle dışındakiler SABİT)

---

## Bugünün haberleri (sitedeki başlıklar)
**Olumlu** / **Olumsuz** / **Gelişmeler** altında: - Başlık — Kaynak: link
```

Notlar:
- Toplam ~550–650 kelime (≈4–4,5 dk; kategori başına 2 haber). Zaman damgası: başlıktan önceki kelime sayısı ÷ 145 × 60 sn.
- "Bölüm açıklaması", başlık önerisi ve "Durum/Not" satırları dosyaya yazılmaz (kullanıcı biçimi yalnızca yukarıdakileri içerir). Eksik kategori vb. uyarılar görev özetinde ve e-posta gövdesinde söylenir.
- PDF üretimi: `python3 -I scripts/brief_pdf.py podcast/gunluk/GGGG-AA-GG.md`.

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
