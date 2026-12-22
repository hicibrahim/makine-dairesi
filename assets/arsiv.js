(async function () {
  const liste = document.getElementById("gunler");
  const icerik = document.getElementById("icerik");
  const GRUPLAR = [
    ["olumlu", "Olumlu", "pos"],
    ["gelisme", "Gelişmeler", "dev"],
    ["olumsuz", "Olumsuz", "neg"],
  ];

  async function getir(yol) {
    const r = await fetch(yol, { cache: "no-store" });
    if (!r.ok) throw new Error(yol);
    return r.json();
  }

  let gunler = [];
  try {
    gunler = (await getir("data/arsiv/index.json")).gunler || [];
  } catch (e) { /* indeks yoksa boş arşiv */ }

  if (!gunler.length) {
    icerik.innerHTML = '<p class="arsiv-bos">Henüz arşivlenmiş gün yok. Her sabah 08:00\'de önceki günün haberleri buraya eklenir.</p>';
    liste.hidden = true;
    return;
  }

  function haberKarti(h) {
    const k = document.createElement("article");
    k.className = "arsiv-haber";
    const b = document.createElement("h4");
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
    k.append(b, p, m);
    return k;
  }

  async function goster(gun) {
    for (const b of liste.children) b.setAttribute("aria-current", b.dataset.gun === gun ? "true" : "false");
    icerik.textContent = "Yükleniyor…";
    let v;
    try {
      v = await getir("data/arsiv/" + gun + ".json");
    } catch (e) {
      icerik.innerHTML = '<p class="arsiv-bos">Bu gün yüklenemedi.</p>';
      return;
    }
    icerik.textContent = "";
    const h2 = document.createElement("h2");
    h2.textContent = v.gunEtiketi || gun;
    icerik.append(h2);
    if (v.temaCumlesi) {
      const t = document.createElement("p");
      t.className = "tema";
      t.textContent = v.temaCumlesi;
      icerik.append(t);
    }
    for (const [kat, ad, sinif] of GRUPLAR) {
      const ogeler = (v.haberler || []).filter((h) => h.kategori === kat);
      if (!ogeler.length) continue;
      const g = document.createElement("div");
      g.className = "arsiv-grup " + sinif;
      const h3 = document.createElement("h3");
      h3.textContent = ad;
      g.append(h3, ...ogeler.map(haberKarti));
      icerik.append(g);
    }
    history.replaceState(null, "", "#" + gun);
  }

  for (const g of gunler) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.gun = g.gun;
    const ad = document.createElement("span");
    ad.textContent = g.etiket;
    const kucuk = document.createElement("small");
    kucuk.textContent = g.haberSayisi + " haber";
    b.append(ad, kucuk);
    b.onclick = () => goster(g.gun);
    liste.append(b);
  }

  const istenen = location.hash.slice(1);
  goster(gunler.some((g) => g.gun === istenen) ? istenen : gunler[0].gun);
})();
