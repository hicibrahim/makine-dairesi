# Makine Dairesi: Yapay Zekada Bugün

Yapay zekada olumlu, olumsuz ve gelişmeleri tek ekranda gösteren site + Türkçe podcast (**Makine Dairesi: Yapay Zekada Bugün**).

## Yerelde çalıştır
```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Otomasyon nasıl çalışır
Hafta içi (Pzt–Cum) her sabah **08:00 (İstanbul)** Claude masaüstü uygulamasındaki zamanlanmış görev (`yzn-gunluk-guncelleme`) çalışır:
1. Önceki günün haberlerini `data/arsiv/GGGG-AA-GG.json` olarak arşive alır, `data/arsiv/index.json` yenilenir (`python3 -I scripts/haber_topla.py --arsivle`). Site altındaki **Arşiv** bağlantısı (`arsiv.html`) bu günleri gösterir.
2. `scripts/kaynaklar.json` akışlarını ve web aramasını tarar, 9 haber seçer (kategori başına 3), tüm linkleri açıp doğrular. Arşivdeki haberler tekrar seçilmez.
3. `data/haberler.json` (tek kaynak) güncellenir; Konuk günü (Perşembe) hariç günlük brief metni `podcast/gunluk/GGGG-AA-GG.md` yazılır.
4. Her hafta içi sabah metnin PDF'i `introvertist1@gmail.com` ve `hc685@georgetown.edu` adreslerine mail atılır (Perşembe: konuklu bölüm hazırlık metni).
5. Kontroller geçerse doğrudan `main`'e commit edilip push edilir; **PR onayı yoktur, yayın otomatiktir** (23 Aralık 2026'dan itibaren). Sorun çıkarsa `git revert` ile geri alınır. Uygulama açık ve bilgisayar uyanık olmalı.

Elle çalıştırma: `python3 -I scripts/haber_topla.py --llm-yok` (adaylar), `--arsivle` (arşive al), `--arsiv-urller` (arşivdeki linkler).
`ANTHROPIC_API_KEY` tanımlıysa betik seçim/özeti kendisi de yapabilir (şu an kullanılmıyor).

## Yapı
- `index.html`, `assets/` — site (saf HTML/CSS/JS)
- `data/haberler.json` — haber verisi (tek kaynak; site ve podcast buradan beslenir)
- `arsiv.html`, `assets/arsiv.js`, `data/arsiv/` — gün gün haber arşivi
- `podcast/` — künye ve yayın düzeni, günlük brief ve konuklu bölüm şablonları, `gunluk/` ve `konuklu/` metinleri, kaynaklar
- `metodoloji.html` — sınıflandırma ölçütleri

## Ritim
Site her sabah 08:00'de yenilenir · Per 12.00 konuklu bölüm (25–30 dk) · Pzt, Sal, Çar, Cum 12.00 günlük brief (~5 dk). Hafta sonu yok.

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
- [x] GitHub Actions akışı (`.github/workflows/haber-topla.yml`): artık yalnızca elle (workflow_dispatch); otomasyon zamanlanmış görevde
- [x] Her sabah önceki gün `data/arsiv/` altına arşivlenir; sitede Arşiv sayfası
- [ ] **Sen:** repo ayarında Actions'ın PR açmasına izin ver (aşağıya bak)
- [ ] **Sen (isteğe bağlı):** `ANTHROPIC_API_KEY` sırrını ekle (yoksa sadece aday listesi gelir)
- [x] Günlük brief metni her sabah otomatik hazırlanır

### Faz 3 — Podcast
- [ ] **Sen:** Spotify for Creators hesabı, kapak görseli (3000×3000)
- [ ] Pilot bölüm 1–3
- [ ] Sitede "Günün bölümü" oynatıcısı

### Faz 4 — Cila
- [ ] Favicon, sosyal paylaşım görseli (OG image)
- [ ] Erişilebilirlik testi, mobil test
- [ ] Analitik (gizlilik dostu), e-posta bülteni
