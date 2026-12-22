# Yapay Zeka Nabzı

Yapay zekada olumlu, olumsuz ve gelişmeleri tek ekranda gösteren site + haftalık Türkçe podcast.

## Yerelde çalıştır
```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Otomasyon nasıl çalışır
1. Pzt–Çar sabahı Actions, `scripts/kaynaklar.json` içindeki akışlardan son 7 günün yapay zeka haberlerini çeker → `data/adaylar.json`.
2. `ANTHROPIC_API_KEY` varsa Claude adaylardan seçim yapar, kategori verir, Türkçe özet yazar → `data/haberler.json` (kategori başına en çok 3).
3. Değişiklikler `otomatik/haberler` dalında tek bir Pull Request olarak açılır. **Merge etmeden önce kontrol edilir**; merge edilince site güncellenir.
4. Elle çalıştırmak için: GitHub → Actions → "Haber topla" → Run workflow.

Yerelde deneme: `python3 scripts/haber_topla.py --llm-yok`

### Haftalık hazırlık (Çarşamba, otomatik)
Claude masaüstü uygulamasındaki zamanlanmış görev (`yzn-haftalik-hazirlik`) her Çarşamba 09:00'da: adayları yeniler, 9 haberi (kategori başına 3) seçer (linkler doğrulanır), `data/haberler.json` ve `podcast/bolum-NN.md` dosyalarını hazırlar, `taslak/YYYY-MM-DD` dalına koyar. Dal GitHub'a gidince `taslak-pr.yml` otomatik Pull Request açar. **Onay = PR'ı merge etmek.** Uygulama açık ve bilgisayar uyanık olmalı.

## Yapı
- `index.html`, `assets/` — site (saf HTML/CSS/JS)
- `data/haberler.json` — haber verisi (tek kaynak; site ve podcast buradan beslenir)
- `podcast/` — kaynaklar, bölüm şablonu, haftalık düzen
- `metodoloji.html` — sınıflandırma ölçütleri

## Ritim
Pzt–Çar site güncellenir · Per bölüm yayınlanır · Pzt sabah bülten.

## Yapılacaklar
### Faz 1 — MVP (şimdi)
- [x] Üç bantlı ekran + denge çubuğu
- [x] Veri şeması ve örnek veri
- [x] Metodoloji sayfası
- [ ] **Sen:** GitHub'da yeni repo aç, adresini ver
- [ ] İlk gerçek haberleri gir (örnekleri değiştir)
- [ ] GitHub Pages'i aç ve canlıya al

### Faz 2 — Otomasyon
- [x] RSS adresleri doğrulandı (`scripts/kaynaklar.json`, 16 kaynak)
- [x] Haber çekme + Claude ile sınıflama/özet betiği (`scripts/haber_topla.py`)
- [x] GitHub Actions akışı (`.github/workflows/haber-topla.yml`): Pzt–Çar 09:00 (TR) → PR
- [x] Yeni haftada eski veri `data/arsiv/` altına arşivlenir
- [ ] **Sen:** repo ayarında Actions'ın PR açmasına izin ver (aşağıya bak)
- [ ] **Sen (isteğe bağlı):** `ANTHROPIC_API_KEY` sırrını ekle (yoksa sadece aday listesi gelir)
- [ ] Hafta seçici (arşivden eski haftaları gösterme)
- [ ] Bölüm metnini JSON'dan otomatik üretme

### Faz 3 — Podcast
- [ ] **Sen:** Spotify for Creators hesabı, kapak görseli (3000×3000)
- [ ] Pilot bölüm 1–3
- [ ] Sitede "Bu haftanın bölümü" oynatıcısı

### Faz 4 — Cila
- [ ] Favicon, sosyal paylaşım görseli (OG image)
- [ ] Erişilebilirlik testi, mobil test
- [ ] Analitik (gizlilik dostu), e-posta bülteni
