(async function () {
  const KATEGORILER = ["olumlu", "gelisme", "olumsuz"];
  const el = (id) => document.getElementById(id);
  const PEEK = 14;      // px, css'teki --peek ile aynı
  const GECIS_MS = 600; // kart geçiş süresi (css ile uyumlu)
  const FS_MIN = 13, FS_MAX = 30;

  let veri;
  try {
    veri = await (await fetch("data/haberler.json", { cache: "no-store" })).json();
  } catch (e) {
    el("theme").textContent = "Veri yüklenemedi. Sayfayı bir sunucu üzerinden açın.";
    return;
  }

  el("week").textContent = veri.gunEtiketi || "";
  el("theme").textContent = veri.temaCumlesi || "";

  const say = { olumlu: 0, gelisme: 0, olumsuz: 0 };
  const tumKartlar = [];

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

  // Yazıyı karta tam sığacak en büyük boyuta getirir (kartta boşluk kalmaz, taşma olmaz)
  function sigdir(kart) {
    kart.classList.remove("scroll");
    const uyar = (v) => {
      kart.style.setProperty("--fs", v + "px");
      return kart.scrollHeight <= kart.clientHeight + 1;
    };
    if (!uyar(FS_MIN)) { kart.classList.add("scroll"); return; }
    let lo = FS_MIN, hi = FS_MAX;
    while (hi - lo > 0.25) {
      const mid = (lo + hi) / 2;
      if (uyar(mid)) lo = mid; else hi = mid;
    }
    kart.style.setProperty("--fs", lo + "px");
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
      kap.innerHTML = '<p class="empty">Bugün bu başlıkta haber yok.</p>';
      return;
    }

    const n = liste.length;
    const kartlar = liste.map(kartYap);
    kap.append(...kartlar);
    kap.style.setProperty("--pad", PEEK * (Math.min(n, 3) - 1) + "px");
    tumKartlar.push(...kartlar);

    const geri = document.createElement("button");
    geri.type = "button";
    geri.textContent = "↓ Önceki";
    const sayac = document.createElement("span");
    const ileri = document.createElement("button");
    ileri.type = "button";
    ileri.textContent = "Sıradaki ↑";
    nav.append(geri, sayac, ileri);
    if (n < 2) { geri.disabled = true; ileri.disabled = true; }

    // order[0] = en üstteki kart; döngüde en üstteki gidip arkaya geçer
    let order = kartlar.slice();
    let pos = 0;
    let kilit = false;

    function yerlestir(kart, rel) {
      const r = Math.min(rel, 3);
      kart.classList.remove("gone");
      kart.classList.toggle("top", rel === 0);
      kart.classList.toggle("behind", rel > 0);
      kart.classList.toggle("far", rel > 2);
      kart.style.setProperty("--y", r * PEEK + "px");
      kart.style.setProperty("--sc", String(1 - r * 0.035));
      kart.style.opacity = rel > 2 ? 0 : String(1 - r * 0.15);
      kart.style.zIndex = String(n - rel);
      kart.setAttribute("aria-hidden", rel === 0 ? "false" : "true");
      kart.inert = rel !== 0;
    }
    function sayaciYaz() { sayac.textContent = pos + 1 + " / " + n; }
    function ciz() { order.forEach((kart, i) => yerlestir(kart, i)); sayaciYaz(); }

    function ileriGit() {
      if (n < 2 || kilit) return;
      kilit = true;
      const cikan = order.shift();
      cikan.classList.add("gone");
      cikan.classList.remove("top");
      cikan.inert = true;
      cikan.style.opacity = "0";
      cikan.style.zIndex = String(n + 1);
      order.forEach((kart, i) => yerlestir(kart, i));
      pos = (pos + 1) % n;
      sayaciYaz();
      setTimeout(() => {
        // çıkan kart animasyonsuz olarak yığının arkasına geçer
        cikan.classList.add("notrans");
        order.push(cikan);
        yerlestir(cikan, n - 1);
        void cikan.offsetWidth;
        cikan.classList.remove("notrans");
        kilit = false;
      }, GECIS_MS);
    }

    function geriGit() {
      if (n < 2 || kilit) return;
      kilit = true;
      const gelen = order.pop();
      gelen.classList.add("notrans", "gone");
      gelen.style.opacity = "0";
      gelen.style.zIndex = String(n + 1);
      void gelen.offsetWidth;
      gelen.classList.remove("notrans");
      order.unshift(gelen);
      order.forEach((kart, i) => yerlestir(kart, i));
      pos = (pos - 1 + n) % n;
      sayaciYaz();
      setTimeout(() => { kilit = false; }, GECIS_MS);
    }
    geri.onclick = geriGit;
    ileri.onclick = ileriGit;

    // Fare tekeri / dokunmatik yüzey: bir kaydırma hareketi = bir kart.
    // Hareket, tekerlek olayları 250 ms'den uzun süre kesilince biter; sönümlenen ivme
    // (inertia) olayları aynı harekete sayılır. Yeni hareket ancak durup yeniden başlayınca
    // ya da ivmelenmede belirgin bir sıçrama olunca yeni kart getirir.
    const DURGUN_MS = 250;
    let sonOlay = 0, sonDelta = 0, sonAdim = 0, hareketAdim = false;
    band.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const simdi = Date.now();
      const d = Math.abs(e.deltaY);
      const yeniHareket = simdi - sonOlay > DURGUN_MS;
      const sicrama = d >= 20 && d > sonDelta * 2; // hareket sürerken yeniden güçlü itme
      sonOlay = simdi;
      sonDelta = d;
      if (yeniHareket) hareketAdim = false;
      if (d < 4 || kilit) return;
      if (!hareketAdim || (sicrama && simdi - sonAdim > GECIS_MS + 250)) {
        hareketAdim = true;
        sonAdim = simdi;
        ileriGit();
      }
    }, { passive: false });

    // Dokunma: yukarı çek = sıradaki, aşağı çek = önceki
    let y0 = null;
    band.addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; }, { passive: true });
    band.addEventListener("touchend", (e) => {
      if (y0 === null) return;
      const dy = y0 - e.changedTouches[0].clientY;
      y0 = null;
      if (Math.abs(dy) > 40) (dy > 0 ? ileriGit : geriGit)();
    }, { passive: true });

    // Klavye
    band.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "ArrowUp" || e.key === "PageUp" || e.key === " ") {
        e.preventDefault();
        (e.key === "ArrowUp" || e.key === "PageUp" ? geriGit : ileriGit)();
      }
    });

    ciz();
  }

  KATEGORILER.forEach(desteKur);

  function hepsiniSigdir() { tumKartlar.forEach(sigdir); }
  hepsiniSigdir();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(hepsiniSigdir);
  let yenidenTimer;
  window.addEventListener("resize", () => {
    clearTimeout(yenidenTimer);
    yenidenTimer = setTimeout(hepsiniSigdir, 120);
  });

  // Denge çubuğu
  const toplam = say.olumlu + say.gelisme + say.olumsuz || 1;
  const yuzde = (n) => Math.round((n / toplam) * 100);
  for (const k of KATEGORILER) el("seg-" + k).style.width = (say[k] / toplam) * 100 + "%";
  el("legend").textContent =
    `%${yuzde(say.olumlu)} olumlu · %${yuzde(say.gelisme)} gelişme · %${yuzde(say.olumsuz)} olumsuz`;
})();
