#!/usr/bin/env python3
"""Yapay Zeka Nabzı: haber toplama ve (isteğe bağlı) sınıflama/özet.

1) kaynaklar.json içindeki RSS/Atom akışlarını çeker, son 3 günün yapay zeka haberlerini süzer
   ve data/adaylar.json dosyasına yazar.
2) ANTHROPIC_API_KEY tanımlıysa adaylardan seçim yapıp Türkçe özet çıkarır ve data/haberler.json'a
   ekler (PR olarak insan onayına gider). Anahtar yoksa sadece adaylar yazılır.

Sadece standart kütüphane kullanır.
"""
import argparse
import email.utils
import html
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
KAYNAK_DOSYASI = KOK / "scripts" / "kaynaklar.json"
ADAY_DOSYASI = KOK / "data" / "adaylar.json"
HABER_DOSYASI = KOK / "data" / "haberler.json"
ARSIV_DIZINI = KOK / "data" / "arsiv"

GUN_SAYISI = 3
ISTANBUL = timezone(timedelta(hours=3))  # İstanbul: UTC+3, yaz saati uygulaması yok
EN_FAZLA_ADAY = 40
KATEGORI_BASINA_EN_FAZLA = 3
KATEGORILER = ("olumlu", "olumsuz", "gelisme")
AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz",
         "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]

# yz_ozel olmayan akışlarda başlık/özet bu kelimelerden birini içermeli
ANAHTAR = re.compile(
    r"\b(ai|a\.i\.|artificial intelligence|machine learning|llm|chatbot|openai|anthropic|chatgpt|"
    r"gemini|claude|deepseek|copilot|generative|deepfake|agentic|nvidia|"
    r"yapay zeka|yapay zekâ|yapay zekâ|üretken)\b",
    re.IGNORECASE,
)


def indir(url):
    istek = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 YapayZekaNabzi/1.0"})
    with urllib.request.urlopen(istek, timeout=20) as r:
        return r.read()


def temiz(metin, sinir=500):
    metin = re.sub(r"<[^>]+>", " ", metin or "")
    metin = re.sub(r"\s+", " ", html.unescape(metin)).strip()
    return metin[:sinir]


def tarih_coz(s):
    if not s:
        return None
    s = s.strip()
    try:
        d = email.utils.parsedate_to_datetime(s)
    except (TypeError, ValueError):
        try:
            d = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except ValueError:
            return None
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return d


def etiket(el):
    return el.tag.rsplit("}", 1)[-1]


def akis_oku(kaynak):
    kok = ET.fromstring(indir(kaynak["url"]))
    ogeler = [e for e in kok.iter() if etiket(e) in ("item", "entry")]
    sonuc = []
    for o in ogeler:
        alan = {}
        for c in o:
            t = etiket(c)
            if t == "link":
                alan.setdefault("link", c.get("href") or (c.text or "").strip())
            elif t in ("title", "description", "summary", "pubDate", "published", "updated"):
                alan.setdefault(t, c.text or "")
        link = alan.get("link", "").strip()
        baslik = temiz(alan.get("title"), 300)
        if not link or not baslik:
            continue
        d = tarih_coz(alan.get("pubDate") or alan.get("published") or alan.get("updated"))
        sonuc.append({
            "kaynak": kaynak["ad"],
            "baslik": baslik,
            "link": link,
            "tarih": d,
            "ozet": temiz(alan.get("description") or alan.get("summary")),
        })
    return sonuc


def adaylari_topla():
    kaynaklar = json.loads(KAYNAK_DOSYASI.read_text(encoding="utf-8"))
    sinir = datetime.now(timezone.utc) - timedelta(days=GUN_SAYISI)
    adaylar, hatalar = [], []
    for k in kaynaklar:
        try:
            ogeler = akis_oku(k)
        except Exception as e:  # tek kaynak bozulursa diğerleri devam eder
            hatalar.append(f"{k['ad']}: {type(e).__name__}")
            continue
        for o in ogeler:
            if o["tarih"] is None or o["tarih"] < sinir:
                continue
            if not k.get("yz_ozel") and not ANAHTAR.search(o["baslik"] + " " + o["ozet"]):
                continue
            adaylar.append(o)

    gorulen, benzersiz = set(), []
    for a in sorted(adaylar, key=lambda x: x["tarih"], reverse=True):
        anahtar = re.sub(r"\W+", "", a["baslik"].lower())[:60]
        if a["link"] in gorulen or anahtar in gorulen:
            continue
        gorulen.update([a["link"], anahtar])
        benzersiz.append(a)

    benzersiz = benzersiz[:EN_FAZLA_ADAY]
    for i, a in enumerate(benzersiz):
        a["id"] = i
        a["tarih"] = a["tarih"].date().isoformat()
    return benzersiz, hatalar


def bugun_istanbul():
    return datetime.now(ISTANBUL).date()


def gun_etiketi(d):
    return f"{d.day} {AYLAR[d.month - 1]} {d.year}"


def arsiv_indeksi_yenile():
    """data/arsiv/*.json dosyalarından data/arsiv/index.json özetini (yeniden eskiye) üretir."""
    ARSIV_DIZINI.mkdir(parents=True, exist_ok=True)
    gunler = []
    for f in sorted(ARSIV_DIZINI.glob("????-??-??.json"), reverse=True):
        v = json.loads(f.read_text(encoding="utf-8"))
        gunler.append({"gun": f.stem, "etiket": v.get("gunEtiketi") or gun_etiketi(date.fromisoformat(f.stem)),
                       "tema": v.get("temaCumlesi", ""), "haberSayisi": len(v.get("haberler", []))})
    (ARSIV_DIZINI / "index.json").write_text(
        json.dumps({"gunler": gunler}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return gunler


def eskiyi_arsivle(bugun):
    """haberler.json bugüne ait değilse (gun < bugün) data/arsiv/<gun>.json olarak saklar.
    Dosyanın kendisine dokunmaz (yenisi yazılırken üzerine yazılır). Arşivlenen günü döndürür."""
    if not HABER_DOSYASI.exists():
        arsiv_indeksi_yenile()
        return None
    veri = json.loads(HABER_DOSYASI.read_text(encoding="utf-8"))
    gun = veri.get("gun")
    arsivlenen = None
    if gun and veri.get("haberler") and gun < bugun.isoformat():
        ARSIV_DIZINI.mkdir(parents=True, exist_ok=True)
        (ARSIV_DIZINI / f"{gun}.json").write_text(
            json.dumps(veri, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        arsivlenen = gun
    arsiv_indeksi_yenile()
    return arsivlenen


def arsivdeki_urller():
    urller = set()
    for f in ARSIV_DIZINI.glob("????-??-??.json"):
        for h in json.loads(f.read_text(encoding="utf-8")).get("haberler", []):
            urller.add(h["url"])
    return urller


ISTEM = """Sen "Yapay Zeka Nabzı" adlı Türkçe haber sitesinin editör asistanısın.
Aşağıdaki aday haberlerden bugün için en önemlilerini seç ve her birine kategori ver.

Kategoriler:
- olumlu: insanlara/bilime/topluma somut fayda (tıbbi başarı, erişilebilirlik, verimlilik, açık araştırma)
- olumsuz: zarar, risk, güven kaybı (güvenlik açığı, dezenformasyon, işten çıkarma, telif/gizlilik ihlali, davalar)
- gelisme: taraf tutmayan, izlenmesi gereken değişim (yeni model/ürün, regülasyon taslağı, yatırım)

Kurallar:
- Her kategoriden en fazla {kb} haber seç; uygun haber yoksa o kategoriyi boş bırak. Zorlama.
- Yalnızca sana verilen başlık ve özet metnindeki bilgiyi kullan. Hiçbir olgu, rakam veya isim UYDURMA.
- "spot": başlığı tekrar etmeyen, tek cümlelik (en çok 18 kelime) vurucu giriş cümlesi.
- "ozet": 2–3 cümle, sade ve abartısız Türkçe, KENDİ cümlelerinle (metni kopyalama).
- Henüz kanıtlanmamış durumları "iddia ediliyor", "bildirildi" gibi ifadelerle ver.
- Görüş/yorum yazılarını seçme; haber niteliğindekileri seç.
- Aynı olayı anlatan haberlerden yalnızca birini seç.
- "tema": seçtiğin haberleri özetleyen tek, sakin bir Türkçe cümle.

SADECE şu JSON'u döndür, başka metin yazma:
{{"tema": "...", "secimler": [{{"id": 0, "kategori": "olumlu|olumsuz|gelisme", "baslik": "Türkçe başlık", "spot": "tek cümle", "ozet": "2-3 cümle"}}]}}

Aday haberler:
{adaylar}
"""


def claude_cagir(adaylar):
    sahte = os.environ.get("SAHTE_YANIT_DOSYASI")  # yalnızca test için
    if sahte:
        metin = Path(sahte).read_text(encoding="utf-8")
    else:
        girdi = [{"id": a["id"], "kaynak": a["kaynak"], "tarih": a["tarih"],
                  "baslik": a["baslik"], "ozet": a["ozet"]} for a in adaylar]
        govde = json.dumps({
            "model": os.environ.get("CLAUDE_MODEL", "claude-sonnet-5-5"),
            "max_tokens": 4000,
            "messages": [{"role": "user", "content": ISTEM.format(
                kb=KATEGORI_BASINA_EN_FAZLA, adaylar=json.dumps(girdi, ensure_ascii=False, indent=1))}],
        }).encode()
        istek = urllib.request.Request(
            "https://api.anthropic.com/v1/messages", data=govde, method="POST",
            headers={"content-type": "application/json", "anthropic-version": "2023-06-01",
                     "x-api-key": os.environ["ANTHROPIC_API_KEY"]})
        with urllib.request.urlopen(istek, timeout=120) as r:
            yanit = json.load(r)
        metin = "".join(b.get("text", "") for b in yanit.get("content", []))
    bas, son = metin.find("{"), metin.rfind("}")
    return json.loads(metin[bas:son + 1])


def haberlere_ekle(adaylar, secim, bugun):
    if HABER_DOSYASI.exists():
        veri = json.loads(HABER_DOSYASI.read_text(encoding="utf-8"))
    else:
        veri = {"haberler": []}

    if veri.get("gun") != bugun.isoformat():  # yeni gün: eskiyi arşivle, temiz başla
        eskiyi_arsivle(bugun)
        veri = {"gun": bugun.isoformat(), "gunEtiketi": gun_etiketi(bugun),
                "temaCumlesi": "", "haberler": []}

    var_olan = {h["url"] for h in veri["haberler"]} | arsivdeki_urller()
    sayac = {k: sum(1 for h in veri["haberler"] if h["kategori"] == k) for k in KATEGORILER}
    kimlik = {a["id"]: a for a in adaylar}
    eklenen = 0
    for s in secim.get("secimler", []):
        a = kimlik.get(s.get("id"))
        k = s.get("kategori")
        if not a or k not in KATEGORILER or a["link"] in var_olan:
            continue
        if sayac[k] >= KATEGORI_BASINA_EN_FAZLA or not s.get("baslik") or not s.get("ozet"):
            continue
        veri["haberler"].append({
            "id": f"{a['tarih'][:7]}-{k}-{len(veri['haberler']) + 1}",
            "kategori": k,
            "baslik": s["baslik"].strip(),
            "spot": (s.get("spot") or "").strip(),
            "ozet": s["ozet"].strip(),
            "kaynak": a["kaynak"],
            "url": a["link"],
            "tarih": a["tarih"],
        })
        sayac[k] += 1
        var_olan.add(a["link"])
        eklenen += 1
    if secim.get("tema"):
        veri["temaCumlesi"] = secim["tema"].strip()
    HABER_DOSYASI.write_text(json.dumps(veri, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return eklenen


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--llm-yok", action="store_true", help="sadece adayları yaz")
    ap.add_argument("--arsivle", action="store_true",
                    help="haber toplamadan önceki günün haberlerini data/arsiv/ altına al ve indeksi yenile")
    ap.add_argument("--arsiv-urller", action="store_true", help="arşivdeki tüm haber URL'lerini yazdır (tekrar önleme)")
    args = ap.parse_args()

    if args.arsiv_urller:
        print("\n".join(sorted(arsivdeki_urller())))
        return 0
    if args.arsivle:
        g = eskiyi_arsivle(bugun_istanbul())
        print(f"Arşivlendi: {g}" if g else "Arşivlenecek eski gün yok (veri bugüne ait ya da boş).")
        return 0

    adaylar, hatalar = adaylari_topla()
    ADAY_DOSYASI.write_text(json.dumps(
        {"olusturma": datetime.now(timezone.utc).isoformat(timespec="seconds"), "adaylar": adaylar},
        ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(adaylar)} aday yazıldı.")
    for h in hatalar:
        print("UYARI, okunamadı:", h)

    if args.llm_yok or not (os.environ.get("ANTHROPIC_API_KEY") or os.environ.get("SAHTE_YANIT_DOSYASI")):
        print("Claude adımı atlandı (ANTHROPIC_API_KEY yok). Adaylar data/adaylar.json içinde.")
        return 0
    if not adaylar:
        print("Aday yok, atlandı.")
        return 0

    secim = claude_cagir(adaylar)
    n = haberlere_ekle(adaylar, secim, bugun_istanbul())
    print(f"{n} haber data/haberler.json dosyasına eklendi.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
