(async function () {
  const KATEGORILER = ["olumlu", "gelisme", "olumsuz"];
  const ETIKET = { olumlu: "Olumlu", gelisme: "Gelişme", olumsuz: "Olumsuz" };
  const el = (id) => document.getElementById(id);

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

  for (const k of KATEGORILER) {
    const kap = el("c-" + k);
    const liste = veri.haberler
      .filter((h) => h.kategori === k)
      .sort((a, b) => b.tarih.localeCompare(a.tarih));
    say[k] = liste.length;

    if (!liste.length) {
      kap.innerHTML = '<p class="empty">Bu hafta bu başlıkta haber yok.</p>';
      continue;
    }
    liste.forEach((h, i) => {
      const kart = document.createElement("article");
      kart.className = "card";
      kart.style.animationDelay = i * 70 + "ms";

      const b = document.createElement("h3");
      b.textContent = h.baslik;
      const p = document.createElement("p");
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

      kart.append(b, p, m);
      kap.append(kart);
    });
  }

  // Denge çubuğu
  const toplam = say.olumlu + say.gelisme + say.olumsuz || 1;
  const yuzde = (n) => Math.round((n / toplam) * 100);
  for (const k of KATEGORILER) el("seg-" + k).style.width = (say[k] / toplam) * 100 + "%";
  el("legend").textContent =
    `%${yuzde(say.olumlu)} olumlu · %${yuzde(say.gelisme)} gelişme · %${yuzde(say.olumsuz)} olumsuz`;

  // Dokunmatikte bant aç/kapat
  document.querySelectorAll(".band").forEach((band) => {
    band.addEventListener("click", () => {
      document.querySelectorAll(".band").forEach((b) => b !== band && b.classList.remove("open"));
      band.classList.toggle("open");
    });
  });
})();
