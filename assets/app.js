(async function () {
  const KATEGORILER = ["olumlu", "gelisme", "olumsuz"];
  const el = (id) => document.getElementById(id);
  const PEEK = 16; // px, css'teki --peek ile aynı

  let veri;
  try {
    veri = await (await fetch("data/haberler.json", { cache: "no-store" })).json();
  } catch (e) {
    el("theme").textContent = "Veri yüklenemedi. Sayfayı bir sunucu üzerinden açın.";
    return;
  }

  el("week").textContent = veri.haftaEtiketi || "";
  el("theme").textContent = veri.temaCumlesi || "";

  const say = { olumlu: 0, gelisme: 0, olumsuz: 0 };

  function kartYap(h) {
    const kart = document.createElement("article");
    kart.className = "card";

    const b = document.createElement("h3");
    b.textContent = h.baslik;
    kart.append(b);

    if (h.spot) {
      const s = document.createElement("p");
      s.className = "spot";
      s.textContent = h.spot;
      kart.append(s);
    }

    const p = document.createElement("p");
    p.className = "metin";
    p.textContent = h.ozet;

    const m = document.createElement("div");
    m.className = "meta";
    const t = document.createElement("span");
    const ad = document.createElement("strong");
    ad.textContent = h.kaynak;
    t.append("Kaynak: ", ad, " · " + new Date(h.tarih).toLocaleDateString("tr-TR", { day: "numeric", month: "short" }));
    const a = document.createElement("a");
    a.textContent = "Kaynağa git ↗";
    a.href = h.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    m.append(t, a);

    kart.append(p, m);
    return kart;
  }

  function desteKur(k) {
    const kap = el("c-" + k);
    const nav = el("n-" + k);
    const band = kap.closest(".band");
    const liste = veri.haberler
      .filter((h) => h.kategori === k)
      .sort((a, b) => b.tarih.localeCompare(a.tarih));
    say[k] = liste.length;

    if (!liste.length) {
      kap.innerHTML = '<p class="empty">Bu hafta bu başlıkta haber yok.</p>';
      return;
    }

    const kartlar = liste.map(kartYap);
    kap.append(...kartlar);

    const geri = document.createElement("button");
    geri.type = "button";
    geri.textContent = "↑ Önceki";
    const sayac = document.createElement("span");
    const ileri = document.createElement("button");
    ileri.type = "button";
    ileri.textContent = "Sıradaki ↓";
    nav.append(geri, sayac, ileri);

    let idx = 0;
    function ciz() {
      kartlar.forEach((kart, i) => {
        const rel = i - idx;
        kart.classList.toggle("gone", rel < 0);
        kart.classList.toggle("top", rel === 0);
        kart.classList.toggle("behind", rel > 0);
        kart.classList.toggle("far", rel > 2);
        if (rel >= 0) {
          const r = Math.min(rel, 3);
          kart.style.setProperty("--y", r * PEEK + "px");
          kart.style.setProperty("--sc", String(1 - r * 0.04));
          kart.style.opacity = rel > 2 ? 0 : 1 - r * 0.2;
        } else {
          kart.style.removeProperty("--y");
          kart.style.removeProperty("--sc");
          kart.style.opacity = "";
        }
        kart.style.zIndex = String(kartlar.length - i);
        kart.setAttribute("aria-hidden", rel === 0 ? "false" : "true");
        kart.inert = rel !== 0;
      });
      sayac.textContent = idx + 1 + " / " + kartlar.length;
      geri.disabled = idx === 0;
      ileri.disabled = idx === kartlar.length - 1;
    }

    let sonAdim = 0;
    function git(yon) {
      const yeni = Math.max(0, Math.min(kartlar.length - 1, idx + yon));
      if (yeni === idx) return;
      idx = yeni;
      sonAdim = Date.now();
      ciz();
    }
    geri.onclick = () => git(-1);
    ileri.onclick = () => git(1);

    // Fare tekeri / dokunmatik yüzey: aşağı kaydırma = içerik yukarı gider, sıradaki kart gelir
    let sonOlay = 0, tuketildi = false;
    band.addEventListener("wheel", (e) => {
      e.preventDefault();
      const simdi = Date.now();
      if (simdi - sonOlay > 180) tuketildi = false; // yeni hareket başladı
      sonOlay = simdi;
      if (tuketildi || simdi - sonAdim < 450 || Math.abs(e.deltaY) < 4) return;
      tuketildi = true;
      git(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });

    // Dokunma: yukarı çek = sıradaki
    let y0 = null;
    band.addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; }, { passive: true });
    band.addEventListener("touchend", (e) => {
      if (y0 === null) return;
      const dy = y0 - e.changedTouches[0].clientY;
      y0 = null;
      if (Math.abs(dy) > 40) git(dy > 0 ? 1 : -1);
    }, { passive: true });

    // Klavye
    band.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); git(1); }
      if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); git(-1); }
    });

    ciz();
  }

  KATEGORILER.forEach(desteKur);

  // Denge çubuğu
  const toplam = say.olumlu + say.gelisme + say.olumsuz || 1;
  const yuzde = (n) => Math.round((n / toplam) * 100);
  for (const k of KATEGORILER) el("seg-" + k).style.width = (say[k] / toplam) * 100 + "%";
  el("legend").textContent =
    `%${yuzde(say.olumlu)} olumlu · %${yuzde(say.gelisme)} gelişme · %${yuzde(say.olumsuz)} olumsuz`;
})();
