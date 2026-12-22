# Yapay Zeka Nabzı

Yapay zekada olumlu, olumsuz ve gelişmeleri tek ekranda gösteren site + haftalık Türkçe podcast.

## Yerelde çalıştır
```bash
python3 -m http.server 8000
# http://localhost:8000
```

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
- [ ] RSS adreslerini doğrula (`podcast/KAYNAKLAR.md`)
- [ ] GitHub Actions: günlük haber çekme + sınıflama + özet → PR
- [ ] Haftalık arşiv (`data/arsiv/YYYY-MM-DD.json`) ve hafta seçici
- [ ] Bölüm metnini JSON'dan otomatik üretme

### Faz 3 — Podcast
- [ ] **Sen:** Spotify for Creators hesabı, kapak görseli (3000×3000)
- [ ] Pilot bölüm 1–3
- [ ] Sitede "Bu haftanın bölümü" oynatıcısı

### Faz 4 — Cila
- [ ] Favicon, sosyal paylaşım görseli (OG image)
- [ ] Erişilebilirlik testi, mobil test
- [ ] Analitik (gizlilik dostu), e-posta bülteni
