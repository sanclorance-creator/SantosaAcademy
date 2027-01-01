// Galaksi Clorance: karya Panggah Santosa sebagai galaksi. Isinya dibaca dari daftar #karya di index.html.
// Tiap <li> di sana jadi satu planet. Yang punya data-induk jadi bulan yang mengelilingi planet itu.
{
const ORBIT = {
  usaha: { nama: 'Usaha', jari: 235, warna: '#e6c02c', mulai: 0 },
  aplikasi: { nama: 'Aplikasi', jari: 370, warna: '#19c98b', mulai: 90 },
  karya: { nama: 'Karya', jari: 490, warna: '#4fc3e8', mulai: 45 },
};
const PI2 = Math.PI * 2;
const jepit = (x, a, b) => Math.max(a, Math.min(b, x));
const lunak = x => x * x * (3 - 2 * x);

function acak(benih) { // angka acak yang selalu sama untuk benih yang sama
  let h = 2166136261;
  for (const c of String(benih)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
}
function rgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim());
  const n = parseInt(m ? m[1] : 'e6a52c', 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}
const campur = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function kanvas(l, t) { const k = document.createElement('canvas'); k.width = l; k.height = t; return k; }

// Kulit planet: pita dan bercak yang bisa digeser mendatar tanpa sambungan.
function kulit(warna, benih) {
  const R = acak(benih), k = kanvas(256, 128), c = k.getContext('2d'), gelap = campur(warna, [8, 8, 16], 0.62), terang = campur(warna, [255, 255, 255], 0.35);
  c.fillStyle = css(campur(warna, [10, 10, 20], 0.18)); c.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 8; i++) { // pita mendatar yang rata, hanya tebalnya yang berbeda tiap planet
    const t = 5 + R() * 9, y = 8 + i * 15; c.fillStyle = css(i % 2 ? gelap : terang, 0.16 + R() * 0.16); c.fillRect(0, y, 256, t);
  }
  return k;
}
function pijar(warna, besar = 128) {
  const k = kanvas(besar, besar), c = k.getContext('2d'), r = besar / 2, g = c.createRadialGradient(r, r, 0, r, r, r);
  g.addColorStop(0, css(warna, 0.6)); g.addColorStop(0.3, css(warna, 0.2)); g.addColorStop(1, css(warna, 0));
  c.fillStyle = g; c.fillRect(0, 0, besar, besar); return k;
}

function buat(induk, jenis, o = {}) {
  const e = document.createElement(jenis); if (o.cls) e.className = o.cls; if (o.text) e.textContent = o.text; if (o.href) e.href = o.href;
  for (const [k, v] of Object.entries(o.attr || {})) e.setAttribute(k, v); induk.append(e); return e;
}

class Galaksi {
  constructor(wadah) {
    this.contentEl = wadah;
    this.benda = []; this.garis = [];
    this.arah = 0; this.tunduk = 0.42; this.jauh = 3200; this.pusat = [0, 0, 0];
    this.mau = { arah: 0, tunduk: 0.58, jauh: 1500 };
    this.waktu = 0; this.pelan = 1; this.sorot = null; this.pilih = null; this.hover = null;
    this.jari = new Map();
  }
  buka() {
    const w = this.contentEl;
    this.tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.k = buat(w, 'canvas', { cls: 'gx-kanvas', attr: { 'aria-hidden': 'true' } });
    this.c = this.k.getContext('2d');
    this.papan = buat(w, 'div', { cls: 'gx-label' });
    this.menu = buat(w, 'div', { cls: 'gx-menu', attr: { role: 'group', 'aria-label': 'Kelompok' } });
    this.petunjuk = buat(w, 'p', { cls: 'gx-petunjuk', text: 'Seret untuk memutar. Sentuh planet untuk melihat isinya.' });
    this.kartu = buat(w, 'div', { cls: 'gx-kartu', attr: { 'aria-live': 'polite' } });
    this.pulang = buat(w, 'button', { cls: 'gx-pulang', text: 'Lihat semua', attr: { type: 'button' } });
    this.pulang.addEventListener('click', () => this.kembali());
    this.siapkanLangit(); this.susun(); this.ukur(); this.pasangTangan();
    new ResizeObserver(() => this.ukur()).observe(w);
    if (document.fonts) document.fonts.ready.then(() => this.benda.forEach(b => { b.lw = 0; }));
    if (this.tenang) this.jauh = this.mau.jauh;
    this.lalu = 0;
    const dariAlamat = () => { const b = this.benda.find(b => '#' + b.id === location.hash); if (b && b !== this.pilih) this.tekan(b); };
    addEventListener('hashchange', dariAlamat);
    requestAnimationFrame(t => { this.gambar(t); dariAlamat(); });
  }

  susun() {
    const B = [...document.querySelectorAll('#karya > li')].map(li => {
      const d = li.dataset, a = li.querySelector('a');
      return { id: li.id, nama: li.querySelector('h2').textContent, orbit: d.orbit, induk: d.induk, p: d, ringkas: li.querySelector('p').textContent.trim(), bibit: li.querySelector('.bibit').textContent, bobot: [...li.querySelectorAll('.bobot li')].map(x => x.textContent), tautan: a.getAttribute('href'), tombol: a.textContent, sambung: (d.sambung || '').split(',').filter(Boolean) };
    });
    const nama = new Map(B.map(b => [b.nama, b]));
    for (const b of B) if (b.induk) { b.ibu = nama.get(b.induk) || null; b.orbit = b.ibu.orbit; }
    // Tempat tetap dan simetris. 0 = paling depan, 90 = kanan, 180 = belakang, 270 = kiri.
    for (const k of Object.keys(ORBIT)) {
      const L = B.filter(b => b.orbit === k && !b.ibu);
      L.forEach((b, i) => { b.derajat = b.p.sudut != null && b.p.sudut !== '' ? Number(b.p.sudut) : (ORBIT[k].mulai + i / L.length * 360) % 360; b.sudut = (b.derajat - 90) * Math.PI / 180; b.jari = ORBIT[k].jari; });
      ORBIT[k].papan = [90, 62, 118, 270].find(d => L.every(b => Math.abs((b.derajat - d + 540) % 360 - 180) > 18));
    }
    for (const b of B) {
      const anak = B.filter(x => x.ibu === b), R = acak(b.nama);
      b.anak = anak;
      b.warna = rgb(b.p.warna);
      b.besar = b.ibu ? 9 : anak.length ? 34 : 22;
      b.miring = -0.16; b.putar = R(); b.naik = 0;
      anak.forEach((x, i) => { x.sudut = (i / anak.length + 0.5) * PI2; x.jari = 98; });
      b.tekstur = kulit(b.warna, b.nama);
      b.sinar = pijar(b.warna);
      if (b.p.gambar) { const i = new Image(); i.src = b.p.gambar; b.foto = i; }
      b.x = b.y = b.z = 0;
    }
    // garis antar karya yang berhubungan
    this.garis = B.flatMap(b => b.sambung.map(t => [b, B.find(x => x.id === t)]));
    this.benda = B;
    for (const b of B) {
      b.el = buat(this.papan, 'button', { cls: 'gx-nama' + (b.ibu ? ' is-bulan' : ''), text: b.nama, attr: { type: 'button' } });
      b.el.addEventListener('click', e => { e.stopPropagation(); this.tekan(b); });
      b.el.addEventListener('focus', () => { this.hover = b; });
      b.el.addEventListener('blur', () => { if (this.hover === b) this.hover = null; });
      b.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') this.hover = b; });
      b.el.addEventListener('pointerleave', () => { if (this.hover === b) this.hover = null; });
    }
    this.isiMenu();
  }
  isiMenu() {
    this.menu.replaceChildren();
    for (const [k, o] of Object.entries(ORBIT)) {
      const n = this.benda.filter(b => b.orbit === k && !b.ibu).length; if (!n) continue;
      const t = buat(this.menu, 'button', { cls: 'gx-tombol', attr: { type: 'button', 'aria-pressed': String(this.sorot === k) } });
      buat(t, 'span', { cls: 'gx-titik' }).style.background = o.warna; buat(t, 'span', { text: o.nama }); buat(t, 'span', { cls: 'gx-jumlah', text: String(n) });
      t.addEventListener('click', () => {
        this.sorot = this.sorot === k ? null : k; this.pilih = null; this.tutupKartu();
        this.mau.jauh = this.sorot ? this.pas(k) : this.pas(); this.mau.tunduk = this.tundukAwal;
        this.menu.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === t && !!this.sorot)));
      });
    }
    const d = buat(this.menu, 'button', { cls: 'gx-tombol', text: 'Daftar', attr: { type: 'button' } }); d.addEventListener('click', () => this.isiDaftar());
  }
  isiKartu(b) {
    this.terbuka = true; const k = this.kartu; k.scrollTop = 0; k.replaceChildren(); k.classList.add('ada'); k.style.setProperty('--gx', css(b.warna));
    buat(k, 'h2', { text: b.nama });
    if (b.p.ket) buat(k, 'p', { cls: 'gx-ket', text: b.p.ket });
    buat(k, 'p', { text: b.ringkas });
    buat(k, 'a', { cls: 'gx-situs', text: b.tombol, href: b.tautan });
    if (b.bibit) { buat(k, 'h3', { text: 'Bibit' }); buat(k, 'p', { text: b.bibit }); }
    buat(k, 'h3', { text: 'Bobot' });
    if (b.bobot.length) { const u = buat(k, 'ul'); for (const x of b.bobot) buat(u, 'li', { text: x }); }
    this.pulang.classList.add('ada'); this.petunjuk.classList.add('sudah');
  }
  // Daftar semua yang sudah dibuat: dibuka dari tombol Daftar atau dengan menyentuh intinya.
  isiDaftar() {
    this.pilih = null; this.sorot = null; this.terbuka = true; this.isiMenu(); this.mau.jauh = this.pas(); this.mau.tunduk = this.tundukAwal; this.mau.arah = Math.round(this.arah / (Math.PI * 2)) * Math.PI * 2;
    const k = this.kartu; k.replaceChildren(); k.classList.add('ada'); k.scrollTop = 0; k.style.setProperty('--gx', '#ffd58a');
    buat(k, 'h2', { text: 'Yang sudah dibuat' });
    for (const [o, v] of Object.entries(ORBIT)) {
      const L = this.benda.filter(b => b.orbit === o && !b.ibu); if (!L.length) continue;
      const j = buat(k, 'h3', { text: v.nama }); j.style.color = css(campur(rgb(v.warna), [255, 255, 255], 0.3));
      for (const b of L) {
        const t = buat(k, 'button', { cls: 'gx-baris', attr: { type: 'button' } }); buat(t, 'span', { cls: 'gx-titik' }).style.background = css(b.warna);
        const n = buat(t, 'span'); buat(n, 'strong', { text: b.nama }); buat(n, 'span', { text: b.bobot[0] });
        t.addEventListener('click', () => this.tekan(b));
      }
    }
    this.pulang.classList.add('ada'); this.petunjuk.classList.add('sudah'); this.ukur();
  }
  tutupKartu() { this.terbuka = false;  this.kartu.classList.remove('ada'); this.pulang.classList.toggle('ada', !!this.sorot); }

  // ---------- gerak dan sentuhan ----------
  tekan(b) {
    if (this.pilih === b) return;
    history.replaceState(null, '', '#' + b.id); this.pilih = b; this.sorot = null; this.isiMenu(); this.isiKartu(b);
    this.mau.jauh = b.ibu ? 250 : b.anak.length ? 470 : 330; this.mau.tunduk = b.anak.length || b.ibu ? 0.62 : 0.36;
    // putar kamera supaya intinya mengintip di belakang kiri planet
    const t = -Math.PI / 2 + 0.66 - Math.atan2(b.z, b.x); this.mau.arah = t + Math.round((this.arah - t) / PI2) * PI2;
  }
  kembali() { if (this.pilih) history.replaceState(null, '', location.pathname + location.search); this.pilih = null; this.sorot = null; this.isiMenu(); this.tutupKartu(); this.mau.jauh = this.pas(); this.mau.tunduk = this.tundukAwal; this.mau.arah = Math.round(this.arah / PI2) * PI2; }
  pasangTangan() {
    const k = this.k, J = this.jari; let geser = 0, jarak = 0;
    const titik = e => { const r = k.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    k.addEventListener('pointerdown', e => { k.setPointerCapture(e.pointerId); J.set(e.pointerId, titik(e)); if (J.size === 1) geser = 0; jarak = 0; });
    k.addEventListener('pointermove', e => {
      const p = titik(e);
      if (!J.has(e.pointerId)) { if (e.pointerType === 'mouse') { this.hover = this.kena(p); k.style.cursor = this.hover || this.diInti(p) ? 'pointer' : ''; } return; }
      const a = J.get(e.pointerId); J.set(e.pointerId, p);
      if (J.size === 1) {
        const dx = p[0] - a[0], dy = p[1] - a[1]; geser += Math.abs(dx) + Math.abs(dy);
        this.mau.arah -= dx * 0.005; this.mau.tunduk = jepit(this.mau.tunduk + dy * 0.004, 0.08, 1.45); if (geser > 60) this.petunjuk.classList.add('sudah');
      } else {
        const [q, r] = [...J.values()], d = Math.hypot(q[0] - r[0], q[1] - r[1]); geser = 99;
        if (jarak) this.mau.jauh = jepit(this.mau.jauh * jarak / d, 150, 3600); jarak = d;
      }
    });
    const lepas = e => {
      if (!J.has(e.pointerId)) return; const p = titik(e); J.delete(e.pointerId); jarak = 0;
      if (e.type === 'pointerup' && geser < 8 && !J.size) { const b = this.kena(p); if (b) this.tekan(b); else if (this.diInti(p)) this.isiDaftar(); else if (this.pilih || this.terbuka) this.kembali(); }
    };
    k.addEventListener('pointerup', lepas); k.addEventListener('pointercancel', lepas);
    k.addEventListener('pointerleave', () => { if (!J.size) this.hover = null; });
    this.contentEl.addEventListener('wheel', e => { e.preventDefault(); this.mau.jauh = jepit(this.mau.jauh * Math.exp(e.deltaY * (e.deltaMode ? 0.03 : 0.0012)), 150, 3600); }, { passive: false });
    addEventListener('keydown', e => { if (e.key === 'Escape' && (this.pilih || this.sorot || this.terbuka)) { e.preventDefault(); this.kembali(); } });
  }
  diInti([x, y]) { return !!this.ti && Math.hypot(this.ti[0] - x, this.ti[1] - y) < 44 * this.ti[2] + 4; }
  kena([x, y]) {
    let baik = null, d0 = 1e9;
    for (const b of this.benda) {
      if (!b.tampak) continue; const d = Math.hypot(b.sx - x, b.sy - y), r = Math.max(b.sr, 6) + 8;
      if (d < r && d / r < d0) { d0 = d / r; baik = b; }
    }
    return baik;
  }

  // ---------- kamera ----------
  ukur() {
    const r = this.contentEl.getBoundingClientRect(); if (!r.width || !r.height) return;
    const awal = !this.L; this.L = r.width; this.T = r.height; this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.k.width = Math.round(this.L * this.dpr); this.k.height = Math.round(this.T * this.dpr);
    this.rintang = [document.querySelector('.merek'), this.pulang].map(e => { const a = e.getBoundingClientRect(); return [a.left - r.left + a.width / 2, a.top - r.top + a.height / 2, a.width / 2 + 6, a.height / 2 + 2]; });
    this.fokus = Math.min(this.L, this.T * 1.5) * 0.95;
    const t = this.L < this.T ? 1.1 : 0.58; if (!awal && t !== this.tundukAwal && !this.pilih) this.mau.tunduk = t; // layar diputar
    this.tundukAwal = t;
    this.contentEl.classList.toggle('is-sempit', this.L < 560);
    if (awal) { this.mau.tunduk = this.tunduk = this.tundukAwal; this.mau.jauh = this.pas(); this.jauh = this.tenang ? this.mau.jauh : this.mau.jauh * 2.3; if (!this.tenang) this.arah = -0.5; }
    else if (!this.pilih && !this.sorot) this.mau.jauh = this.pas();
    if (this.tenang) this.diam = false;
  }
  pas(orbit) { // jarak kamera terdekat yang masih memuat semua planet beserta namanya
    const sempit = this.L < 560, st = Math.sin(this.tundukAwal), ct = Math.cos(this.tundukAwal), atas = this.T * (this.L < this.T ? 0.44 : 0.385), bawah = this.T - atas - (this.menu.offsetHeight || 40) - 52;
    const P = this.benda.filter(b => !b.ibu && (!orbit || b.orbit === orbit)), lebar = this.L - (this.terbuka && !sempit ? Math.min(356, this.L * 0.4) : 0);
    for (let d = 420; d < 3600; d += 15) {
      if (P.every(b => {
        const X = Math.cos(b.sudut) * b.jari, Z = Math.sin(b.sudut) * b.jari, k = this.fokus / (Z * ct + d), r = b.anak.length ? 118 : b.besar * 1.9; if (k < 0) return false;
        return Math.abs(X) * k + Math.max(r * k, sempit ? 30 : 84) < lebar / 2 && Z * st * k + r * k * 0.7 < atas - 12 && -Z * st * k + (b.anak.length ? 98 * st + 22 : b.besar * 1.25) * k + 30 < bawah;
      })) return d;
    }
    return 3600;
  }
  proyeksi(x, y, z) {
    x -= this.pusat[0]; y -= this.pusat[1]; z -= this.pusat[2];
    const X = x * this.ca - z * this.sa, Z = x * this.sa + z * this.ca, Y = y * this.ct + Z * this.st, D = Z * this.ct - y * this.st + this.jauh;
    if (D < 20) return null; const s = this.fokus / D; return [this.mx + X * s, this.tengah - Y * s, s, D];
  }

  // ---------- langit ----------
  siapkanLangit() {
    const R = acak('langit'), HP = matchMedia('(pointer: coarse)').matches;
    this.bintang = Array.from({ length: HP ? 420 : 900 }, () => ({ a: R() * PI2, t: Math.asin(R() * 2 - 1), r: 0.35 + R() ** 4 * 1.5, o: 0.15 + R() * 0.65, k: R() }));
    // debu: satu sabuk tipis di tiap orbit, sewarna kelompoknya
    this.sabuk = Object.entries(ORBIT).map(([k, o]) => ({ k, warna: css(campur(rgb(o.warna), [255, 255, 255], 0.35)), titik: Array.from({ length: Math.round(o.jari * (HP ? 2.2 : 4.6)) }, () => {
      const a = R() * PI2, j = o.jari + (R() + R() + R() - 1.5) * 22; return [Math.cos(a) * j, (R() + R() - 1) * 5, Math.sin(a) * j, 0.45 + R() ** 4 * 1.5];
    }) }));
    this.kabut = [pijar([255, 196, 120], 256)];
    // cakram di inti
    const k = kanvas(512, 512), c = k.getContext('2d');
    for (let i = 0; i < 1500; i++) {
      const r = 92 + R() ** 1.7 * 155, a = R() * PI2, l = 0.1 + R() * 0.75, t = (r - 92) / 155;
      c.strokeStyle = css(campur(campur([255, 246, 226], [255, 176, 84], Math.min(1, t * 1.7)), [190, 62, 44], Math.max(0, t * 1.5 - 0.6)), (1 - t) * 0.34 + 0.02); c.lineWidth = 0.6 + R() * 2.2;
      c.beginPath(); c.arc(256, 256, r, a, a + l); c.stroke();
    }
    this.cakram = k;
    const h = kanvas(512, 512), d = h.getContext('2d'), q = d.createRadialGradient(256, 256, 0, 256, 256, 256);
    for (const [p, w, o] of [[0, [0, 0, 0], 0], [0.455, [255, 190, 110], 0], [0.492, [255, 214, 150], 0.5], [0.507, [255, 250, 236], 1], [0.525, [255, 216, 150], 0.62], [0.58, [255, 168, 88], 0.24], [0.72, [255, 130, 70], 0.07], [1, [255, 110, 60], 0]]) q.addColorStop(p, css(w, o));
    d.fillStyle = q; d.fillRect(0, 0, 512, 512); this.cahaya = h;
  }
  inti(c, depan) {
    const p = this.proyeksi(0, 0, 0); if (!p) return; const [x, y, s] = p, r = 40 * s, st = Math.max(0.12, this.st);
    if (!depan) {
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.9; c.drawImage(this.kabut[0], x - r * 5.2, y - r * 5.2, r * 10.4, r * 10.4); c.globalAlpha = 1;
    }
    const sisi = atas => {
      c.save(); c.beginPath(); c.rect(x - r * 8, atas ? y - r * 8 : y, r * 16, r * 8); c.clip();
      c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.scale(1, st); c.rotate(-this.arah + this.waktu * 0.35);
      const b = r * 5.1; c.drawImage(this.cakram, -b / 2, -b / 2, b, b); c.restore();
    };
    if (!depan) { sisi(true); return; }
    c.globalCompositeOperation = 'source-over'; c.fillStyle = '#020103'; c.beginPath(); c.arc(x, y, r * 0.88, 0, PI2); c.fill();
    c.globalCompositeOperation = 'lighter';
    const h = r * 0.9 / 0.507; c.drawImage(this.cahaya, x - h, y - h, h * 2, h * 2);
    c.globalCompositeOperation = 'source-over'; sisi(false); c.globalCompositeOperation = 'source-over';
  }
  bola(c, b, redup) {
    const { sx: x, sy: y, sr: r } = b; c.globalAlpha = redup;
    const g = r * 3.1 * (this.hover === b || this.pilih === b ? 1.35 : 1);
    c.globalCompositeOperation = 'lighter'; c.drawImage(b.sinar, x - g, y - g, g * 2, g * 2); c.globalCompositeOperation = 'source-over';
    if (b.foto && b.foto.complete && b.foto.naturalWidth && r > 3) { const q = r * 1.5; c.drawImage(b.foto, x - q, y - q, q * 2, q * 2); c.globalAlpha = 1; return; }
    const cincin = atas => {
      c.save(); c.translate(x, y); c.rotate(-0.16); c.beginPath(); c.rect(-r * 3, atas ? -r * 3 : 0, r * 6, r * 3); c.clip();
      for (const [j, l, o] of [[1.5, 0.15, 0.55], [1.78, 0.2, 0.8], [2.08, 0.1, 0.4]]) { c.strokeStyle = css(campur(b.warna, [255, 244, 220], 0.45), o); c.lineWidth = r * l; c.beginPath(); c.ellipse(0, 0, r * j, r * j * Math.max(0.16, this.st * 0.62), 0, 0, PI2); c.stroke(); }
      c.restore();
    };
    const satu = (x, y, r) => {
      c.save(); c.beginPath(); c.arc(x, y, r, 0, PI2); c.clip(); c.translate(x, y); c.rotate(-0.16);
      const l = r * 4.6, u = -(((this.waktu * 0.02 + b.putar) % 1) * l); for (let i = 0; i < 3; i++) c.drawImage(b.tekstur, u - r * 1.2 + i * l - (i ? 0.5 : 0), -r * 1.15, l, r * 2.3);
      c.restore();
      const p = this.ti, ax = p ? p[0] - x : 1, ay = p ? p[1] - y : 0, n = Math.hypot(ax, ay) || 1, cx = x + ax / n * r * 0.5, cy = y + ay / n * r * 0.5 - r * 0.12;
      const t = c.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.62); t.addColorStop(0, 'rgba(255,246,226,.34)'); t.addColorStop(0.32, 'rgba(255,240,220,0)'); t.addColorStop(0.62, 'rgba(3,3,12,.5)'); t.addColorStop(1, 'rgba(2,2,9,.94)');
      c.fillStyle = t; c.beginPath(); c.arc(x, y, r + 0.4, 0, PI2); c.fill();
    };
    const bentuk = String(b.p.bentuk || (b.anak.length ? 'cincin' : ''));
    if (bentuk === 'cincin') cincin(true);
    if (bentuk === 'kembar') { const a = this.waktu * 0.5, d = r * 0.86, q = Math.sin(a) > 0; const P = [[x + Math.cos(a) * d, y + Math.sin(a) * d * 0.4, r * 0.72], [x - Math.cos(a) * d, y - Math.sin(a) * d * 0.4, r * 0.56]]; (q ? [P[1], P[0]] : P).forEach(v => satu(...v)); }
    else satu(x, y, r);
    if (bentuk === 'cincin') cincin(false);
    c.globalAlpha = 1;
  }

  // ---------- satu bingkai ----------
  gambar(t) {
    this.putaran = requestAnimationFrame(x => this.gambar(x));
    if (!this.L || document.hidden || !this.k.isConnected || !this.k.offsetParent) { this.lalu = 0; return; }
    const dt = this.lalu ? Math.min(0.05, (t - this.lalu) / 1000) : 0.016; this.lalu = t;
    const diam = this.hover || this.pilih || this.jari.size;
    this.pelan += ((diam ? 0.08 : 1) - this.pelan) * Math.min(1, dt * 5);
    if (!this.tenang) { this.waktu += dt * (0.25 + 0.75 * this.pelan); this.edar = (this.edar || 0) + dt * this.pelan; } else this.edar = 0;
    for (const b of this.benda) if (!b.ibu) { const a = b.sudut; b.x = Math.cos(a) * b.jari; b.z = Math.sin(a) * b.jari; b.y = b.naik; }
    for (const b of this.benda) if (b.ibu) { const a = b.sudut + this.edar * 0.07; b.x = b.ibu.x + Math.cos(a) * b.jari; b.z = b.ibu.z + Math.sin(a) * b.jari; b.y = b.ibu.y; }
    const e = this.tenang ? 1 : 1 - Math.exp(-dt * 3.4), tuju = this.pilih ? [this.pilih.x, this.pilih.y, this.pilih.z] : [0, 0, 0];
    this.arah += (this.mau.arah - this.arah) * e; this.tunduk += (this.mau.tunduk - this.tunduk) * e; this.jauh += (this.mau.jauh - this.jauh) * e;
    for (let i = 0; i < 3; i++) this.pusat[i] += (tuju[i] - this.pusat[i]) * (this.pilih && !this.tenang ? 1 - Math.exp(-dt * 5) : e);
    const ayun = this.arah + (this.tenang ? 0 : Math.sin(this.edar * 0.22) * 0.035); this.ca = Math.cos(ayun); this.sa = Math.sin(ayun); this.ct = Math.cos(this.tunduk); this.st = Math.sin(this.tunduk);
    const sempit = this.L < 560; const mt = this.T * (this.L < this.T ? (this.terbuka && sempit ? Math.max(0.16, (this.T - this.kartu.offsetHeight - 12) / 2 / this.T + 0.05) : 0.44) : this.pilih ? 0.48 : 0.385); const gx = this.L / 2 - (this.terbuka && !sempit ? Math.min(178, this.L * 0.2) : 0); this.mx = this.mx ? this.mx + (gx - this.mx) * e : gx; this.tengah = this.tengah ? this.tengah + (mt - this.tengah) * e : mt;

    const c = this.c, L = this.L, T = this.T; c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.fillStyle = '#05060d'; c.fillRect(0, 0, L, T);
    // bintang jauh
    for (const b of this.bintang) {
      let a = (b.a + this.arah * 0.55) % PI2; if (a < 0) a += PI2; const x = (a / PI2 * 1.5 - 0.25) * L * 1.1, y = T / 2 - (b.t - (this.tunduk - 0.4) * 0.35) * T * 0.62;
      if (x < 0 || x > L || y < 0 || y > T) continue; c.globalAlpha = b.o; c.fillStyle = b.k < 0.12 ? '#ffd9a8' : b.k < 0.3 ? '#b9ccff' : '#fff'; c.fillRect(x, y, b.r, b.r);
    }
    // sabuk debu, berputar pelan di orbitnya
    c.globalCompositeOperation = 'lighter';
    const pa = this.edar * 0.012, cp = Math.cos(pa), sp = Math.sin(pa);
    for (const s of this.sabuk) {
      if (!this.benda.some(b => b.orbit === s.k && !b.ibu)) continue;
      c.fillStyle = s.warna; c.globalAlpha = this.sorot ? (this.sorot === s.k ? 0.95 : 0.14) : this.pilih ? 0.45 : 0.75;
      for (const d of s.titik) { const p = this.proyeksi(d[0] * cp - d[2] * sp, d[1], d[0] * sp + d[2] * cp); if (!p || p[0] < 0 || p[0] > L || p[1] < 0 || p[1] > T) continue; const q = jepit(d[3] * p[2] * 1.5, 0.45, 2.4); c.fillRect(p[0], p[1], q, q); }
    }
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    // orbit
    const redupOrbit = k => this.sorot ? (this.sorot === k ? 1 : 0.15) : this.pilih ? 0.35 : 0.8;
    const lingkar = (X, Y, Z, j, w, o, naik) => { c.strokeStyle = w; c.globalAlpha = o; c.lineWidth = 1; c.beginPath(); let m = false; for (let i = 0; i <= 96; i++) { const a = i / 96 * PI2, p = this.proyeksi(X + Math.cos(a) * j, Y + Math.sin(a) * j * (naik || 0), Z + Math.sin(a) * j); if (!p) { m = false; continue; } if (m) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); m = true; } c.stroke(); c.globalAlpha = 1; };
    for (const [k, o] of Object.entries(ORBIT)) if (this.benda.some(b => b.orbit === k && !b.ibu)) lingkar(0, 0, 0, o.jari, o.warna, 0.5 * redupOrbit(k));
    for (const b of this.benda) if (b.anak.length) for (const j of new Set(b.anak.map(x => x.jari))) lingkar(b.x, b.y, b.z, j, '#ffffff', 0.16);
    // posisi di layar
    this.ti = this.proyeksi(0, 0, 0);
    for (const b of this.benda) { const p = this.proyeksi(b.x, b.y, b.z); b.tampak = !!p; if (p) { b.sx = p[0]; b.sy = p[1]; b.d = p[3]; b.sr = Math.max(b.besar * p[2], b.ibu ? 1.6 : 4); } }
    // hubungan antar project
    const tanya = this.hover || this.pilih;
    for (const [a, b] of this.garis) {
      if (!a.tampak || !b.tampak) continue; const kena = tanya === a || tanya === b; if (!kena) continue;
      const g = c.createLinearGradient(a.sx, a.sy, b.sx, b.sy); g.addColorStop(0, css(a.warna)); g.addColorStop(1, css(b.warna)); c.strokeStyle = g; c.globalAlpha = 0.8; c.lineWidth = 1.5;
      const mx = (a.sx + b.sx) / 2, my = (a.sy + b.sy) / 2 - Math.hypot(a.sx - b.sx, a.sy - b.sy) * 0.16; c.beginPath(); c.moveTo(a.sx, a.sy); c.quadraticCurveTo(mx, my, b.sx, b.sy); c.stroke();
    }
    c.globalAlpha = 1;
    // benda, dari yang paling jauh; inti di tengah urutan
    const U = this.benda.filter(b => b.tampak).sort((a, b) => b.d - a.d), di = this.ti ? this.ti[3] : 0; let sudah = false; const redup = b => this.sorot && b.orbit !== this.sorot ? 0.22 : 1;
    this.inti(c, false);
    for (const b of U) { if (!sudah && b.d < di) { this.inti(c, true); sudah = true; } if (b.sx < -200 || b.sx > L + 200 || b.sy < -200 || b.sy > T + 200) continue; this.bola(c, b, redup(b)); }
    if (!sudah) this.inti(c, true);
    this.tulis(redup);
  }
  tulis(redup) {
    const pakai = this.terbuka || this.sorot ? [...this.rintang] : this.rintang.slice(0, 1); if (this.terbuka) { const k = this.kartu, l = k.offsetWidth / 2, t = k.offsetHeight / 2; pakai.push([k.offsetLeft + l, k.offsetTop + t, l + 12, t + 2]); } if (this.ti) { const r = 32 * this.ti[2]; pakai.push([this.ti[0], this.ti[1], r, r]); }
    if (!this.pilih && this.L > 700) {
      const c = this.c; c.font = '500 13px ' + getComputedStyle(this.papan).fontFamily; c.textBaseline = 'middle';
      for (const [k, o] of Object.entries(ORBIT)) {
        if (o.papan == null || !this.benda.some(b => b.orbit === k && !b.ibu)) continue;
        const a = (o.papan - 90) * Math.PI / 180, p = this.proyeksi(Math.cos(a) * (o.jari + 20), 0, Math.sin(a) * (o.jari + 20)); if (!p) continue;
        const l = c.measureText(o.nama).width; if (p[0] < 10 || p[0] + l > this.L - 10 || p[1] > this.T - 70) continue;
        c.globalAlpha = this.sorot && this.sorot !== k ? 0.25 : 0.95; c.fillStyle = css(campur(rgb(o.warna), [255, 255, 255], 0.3)); c.fillText(o.nama, p[0], p[1]); c.globalAlpha = 1; pakai.push([p[0] + l / 2, p[1], l / 2, 9]);
      }
    }
    const nilai = b => (b === this.hover ? 1000 : 0) + (b === this.pilih ? 900 : 0) + (this.pilih && b.ibu === this.pilih ? 300 : 0) + (b.ibu ? 0 : 100) + b.sr;
    for (const b of [...this.benda].sort((a, d) => nilai(d) - nilai(a))) {
      const s = b.el; if (!b.lw) { b.lw = s.offsetWidth / 2; b.lh = s.offsetHeight / 2; }
      const wajib = b === this.hover || b === this.pilih, dekat = !b.ibu || (this.pilih && (this.pilih === b.ibu || this.pilih.ibu === b.ibu));
      if (!b.lh) b.lh = 11; let ada = b.tampak && (wajib || dekat) && !(b === this.pilih && this.L < 560); const x = jepit(b.sx || 0, b.lw + 4, this.L - b.lw - 4), y = (b.sy || 0) + (b.anak.length ? Math.max(...b.anak.map(x => x.sy + x.sr * 1.5)) - b.sy + (this.pilih === b ? 2 * b.anak[0].lh + 4 : 0) : (b.sr || 0) * (b.foto ? 1.5 : 1.25)) + b.lh + 3;
      if (ada && (Math.abs(x - b.sx) > b.lw + 30 || y < 0 || y > this.T - 8)) ada = false;
      if (ada && !wajib && pakai.some(p => Math.abs(p[0] - x) < p[2] + b.lw - 8 && Math.abs(p[1] - y) < p[3] + b.lh + 1)) ada = false;
      if (ada) pakai.push([x, y, b.lw, b.lh]);
      if (ada !== b.ada) { b.ada = ada; s.classList.toggle('ada', ada); }
      if (ada || document.activeElement === s) { s.style.transform = `translate(${(x - b.lw).toFixed(1)}px,${(y - b.lh).toFixed(1)}px)`; s.style.opacity = String(wajib ? 1 : redup(b) < 1 ? 0.25 : 1); }
      s.classList.toggle('kini', wajib);
    }
  }
}

new Galaksi(document.querySelector('.gx')).buka();
}
