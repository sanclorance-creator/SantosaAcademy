/* Clorance: masuk rumah, keluar rumah, buka ruang, ganti bahasa. Tanpa pustaka. */
(() => {
  const akar = document.documentElement, $ = s => document.querySelector(s);

  /* ---------- bahasa ---------- */
  const judul = { id: document.title, en: document.body.dataset.judulEn || "Clorance, the portfolio of Panggah Santosa" };
  const pakaiBahasa = b => { akar.lang = b; document.title = judul[b]; };
  pakaiBahasa(akar.lang === "en" ? "en" : "id");
  $("[data-bahasa]").addEventListener("click", () => {
    const b = akar.lang === "en" ? "id" : "en";
    pakaiBahasa(b);
    try { localStorage.setItem("bahasa", b); } catch {}
  });

  const depan = $("#depan"), dalam = $("#dalam");
  if (!depan) return;                       // halaman CV cukup sampai sini

  const tenang = matchMedia("(prefers-reduced-motion: reduce)");
  const pintu = $("#pintu"), tombol = $("#masuk"), dekat = $(".dekat"), jauh = $(".jauh"), muka = $(".muka");
  const HALUS = "cubic-bezier(.6,0,.2,1)", LEPAS = "cubic-bezier(.16,.8,.24,1)";
  const di = () => akar.dataset.tempat;
  let sibuk = false;

  /* ---------- pintu membuka sedikit saat ditunjuk ---------- */
  const intip = y => depan.classList.toggle("intip", y);
  for (const el of [pintu, tombol]) {
    el.addEventListener("pointerenter", e => intip(e.pointerType !== "touch"));
    el.addEventListener("pointerleave", () => intip(false));
  }
  tombol.addEventListener("focus", () => intip(tombol.matches(":focus-visible")));
  tombol.addEventListener("blur", () => intip(false));

  /* ---------- gambar ruang disiapkan selagi orang masih di depan rumah ---------- */
  const siapkan = () => dalam.querySelectorAll(".ruang img").forEach(i => { i.loading = "eager"; i.decode?.().catch(() => {}); });
  if (document.readyState === "complete") siapkan(); else addEventListener("load", siapkan, { once: true });

  /* ---------- kamera ----------
     Bukaan pintu dibesarkan sampai memenuhi layar. Skala naik secara eksponensial supaya
     laju maju terasa tetap, dan titik tujunya tidak bergeser selama bergerak. */
  function jejakKamera() {
    const o = dekat.getBoundingClientRect(), r = pintu.getBoundingClientRect();
    const S = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.12;
    const tx = innerWidth / 2 - o.left - (r.left + r.width / 2 - o.left) * S, ty = innerHeight / 2 - o.top - (r.top + r.height / 2 - o.top) * S;
    return bagian => Array.from({ length: 25 }, (_, i) => {
      const u = i / 24, q = (S ** (u * u * (3 - 2 * u)) - 1) / (S - 1) * bagian;
      return { transform: `translate(${tx * q}px,${ty * q}px) scale(${1 + (S - 1) * q})` };
    });
  }

  function catatTempat(t) {
    akar.dataset.tempat = t;
    akar.classList.toggle("terang", t === "dalam");
    $('meta[name="theme-color"]').content = t === "dalam" ? "#f1f5f7" : "#1f4674";
  }

  async function pindah(ke, tujuan) {
    if (sibuk || di() === ke) return;
    sibuk = true;
    const masuk = ke === "dalam";
    if (tenang.matches || !depan.animate) { catatTempat(ke); scrollTo(0, 0); return selesai(); }

    /* saat keluar dari tengah halaman, isi ruang tetap di posisinya sampai memudar */
    if (!masuk) dalam.style.top = -scrollY + "px";
    akar.classList.add("bergerak");
    scrollTo({ top: 0, behavior: "instant" });

    const jejak = jejakKamera(), T = 1360, A = [];
    /* semua gerak ditulis untuk arah masuk; arah keluar memutar linimasa yang sama dari belakang */
    const gerak = (el, kunci, mulai, lama, easing = "linear") => A.push(el.animate(kunci, {
      duration: lama, easing, fill: "both", direction: masuk ? "normal" : "reverse", delay: masuk ? mulai : T - mulai - lama,
    }));
    gerak($(".kiri"), [{ transform: "translateX(-101%)" }], 0, 420, LEPAS);
    gerak($(".kanan"), [{ transform: "translateX(101%)" }], 0, 420, LEPAS);
    gerak($("#noren"), [{ transform: "none", opacity: 1 }, { transform: "translateY(-14%) scaleY(.35)", opacity: 0 }], 140, 420, HALUS);
    gerak(dekat, jejak(1), 120, 880);
    gerak(jauh, jejak(.06), 120, 880);
    gerak(muka, jejak(1.5), 120, 880);
    gerak($(".judul"), [{ transform: "none", opacity: 1 }, { transform: "translateY(40px)", opacity: 0 }], 40, 300, "ease-in");
    gerak(dalam, [{ opacity: 0 }, { opacity: 1 }], 750, 270);
    gerak($(".proyek"), [{ transform: "scale(.84)" }, { transform: "none" }], 750, 610, LEPAS);
    if (masuk) {
      akar.classList.add("diam");
      setTimeout(() => akar.classList.add("terang"), 780);
      dalam.querySelectorAll(".bingkai").forEach((b, i) => A.push(b.animate([{ opacity: .5 }, { opacity: 0 }], { pseudoElement: "::after", duration: 380, delay: 850 + i * 90, fill: "both", easing: "ease-out" })));
    } else akar.classList.remove("terang");

    await Promise.all(A.map(a => a.finished.catch(() => {})));
    catatTempat(ke);
    akar.classList.remove("bergerak");
    dalam.style.top = "";
    A.forEach(a => a.cancel());
    selesai();

    function selesai() {
      sibuk = false;
      if (!masuk) tombol.focus({ preventScroll: true });
      else if (tujuan === "tentang") $("#tentang").scrollIntoView();
      else $("#judul-proyek").focus({ preventScroll: true });
      cocokkan();
    }
  }

  /* ---------- alamat: #proyek dan #tentang ada di dalam, tanpa tanda pagar berarti di luar ---------- */
  const bagian = () => /^#(proyek|tentang)$/.exec(location.hash)?.[1];
  const cocokkan = () => pindah(bagian() ? "dalam" : "luar", bagian());
  const pergi = h => { history.pushState(null, "", h || location.pathname + location.search); cocokkan(); };
  catatTempat(di());
  cocokkan();                               // kalau tombolnya sudah diklik sebelum berkas ini selesai diunduh
  addEventListener("popstate", cocokkan);

  addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a"), luar = di() === "luar";
    if (sibuk) { if (a) e.preventDefault(); return; }
    if (!a) { if (luar && e.target === pintu) pergi("#proyek"); return; }
    const h = a.getAttribute("href");
    if (a.hasAttribute("data-keluar")) { e.preventDefault(); if (!luar) pergi(""); }
    else if (luar && h[0] === "#") { e.preventDefault(); pergi(h); }
    else if (a.closest(".ruang") && !tenang.matches && a.animate) { e.preventDefault(); bukaRuang(a); }
  });

  addEventListener("pointermove", e => { if (!sibuk && (e.movementX || e.movementY)) akar.classList.remove("diam"); }, { passive: true });

  /* menggulir ke bawah di depan pintu sama dengan masuk */
  const diDasar = () => di() === "luar" && !sibuk && scrollY + innerHeight >= akar.scrollHeight - 4;
  let y0 = null;
  addEventListener("wheel", e => { if (e.deltaY > 12 && diDasar()) pergi("#proyek"); }, { passive: true });
  addEventListener("touchstart", e => { y0 = diDasar() ? e.touches[0].clientY : null; }, { passive: true });
  addEventListener("touchend", e => { if (y0 !== null && y0 - e.changedTouches[0].clientY > 60 && diDasar()) pergi("#proyek"); }, { passive: true });

  /* ---------- mendekat ke layar proyek, lalu buka situsnya ---------- */
  function bukaRuang(a) {
    const isi = a.closest(".ruang").querySelector(".isi"), tengah = r => [r.left + r.width / 2, r.top + r.height / 2];
    const i = isi.getBoundingClientRect(), f = isi.parentElement.getBoundingClientRect(), k = isi.querySelector(".karya").getBoundingClientRect();
    const [kx, ky] = tengah(k), [fx, fy] = tengah(f), s = Math.max(f.width / k.width, f.height / k.height) * 1.02;
    isi.style.transformOrigin = `${kx - i.left}px ${ky - i.top}px`;
    const g = isi.animate([{ transform: "none" }, { transform: `translate(${fx - kx}px,${fy - ky}px) scale(${s})` }], { duration: 400, easing: HALUS, fill: "forwards" });
    g.finished.then(() => { location.href = a.href; }).catch(() => {});
    addEventListener("pageshow", e => { if (e.persisted) g.cancel(); }, { once: true });
  }
})();
