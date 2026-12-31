// Beranda situs jualan: enam slide, batu yang diasah, soal percobaan, isi batu, harga, dan pembayaran.

// ---------- soal percobaan ----------
const hasil = document.querySelector('.coba__lab .lab__hasil')
const benar = document.getElementById('coba-benar')

// Satu batang untuk tiap baris, panjangnya mengikuti kolom angka pertama. Hanya yang terbesar yang berwarna.
function batang() {
  const tabel = hasil.querySelector('table')
  if (!tabel?.tBodies[0] || tabel.dataset.batang) return
  const baris = [...tabel.tBodies[0].rows]
  const kolom = [...tabel.tHead.rows[0].cells].findIndex(s => s.classList.contains('num'))
  const angka = baris.map(b => Number(b.cells[kolom]?.textContent))
  const maks = Math.max(...angka)
  if (kolom < 0 || baris.length < 2 || baris.length > 12 || !(maks > 0) || angka.some(n => !(n >= 0))) return
  tabel.dataset.batang = ''
  const sel = tempat => {
    const s = tempat.insertCell()
    s.className = 'batang'
    s.setAttribute('aria-hidden', 'true')
    return s
  }
  sel(tabel.tHead.rows[0])
  baris.forEach((b, i) => {
    const garis = document.createElement('i')
    garis.style.setProperty('--n', angka[i] / maks)
    garis.style.setProperty('--i', i)
    garis.classList.toggle('is-maks', angka[i] === maks)
    sel(b).append(garis)
  })
}
new MutationObserver(batang).observe(hasil, { childList: true })
batang()

document.addEventListener('coba-bdh:cek', e => { if (e.detail.benar && benar.hidden) { benar.hidden = false; benar.scrollIntoView({ block: 'nearest', behavior: tenang.matches ? 'auto' : 'smooth' }) } })

// ---------- slide ----------
const akar = document.documentElement
const tenang = matchMedia('(prefers-reduced-motion: reduce)')
const dek = document.querySelector('[data-dek]')
const slide = [...dek.querySelectorAll('.slide')]
const kendali = document.getElementById('kendali')
const maju = kendali.querySelector('[data-maju]')
const balik = kendali.querySelector('[data-balik]')
const titik = slide.map((s, i) => {
  const b = document.createElement('button')
  b.type = 'button'; b.append(document.createElement('i')); b.setAttribute('aria-label', s.dataset.nama + ', slide ' + (i + 1) + ' dari ' + slide.length)
  b.onclick = e => buka(i, e)
  const li = document.createElement('li'); li.append(b); kendali.querySelector('ol').append(li)
  return b
})
const LAMA = { lengkap: 'harga', manfaat: 'isi' } // alamat bagian di versi halaman yang lama
const kaki = document.querySelector('.app-footer')
slide.at(-1).querySelector('.wadah').append(kaki)
const RONA = { beranda: 'da', coba: 'sq', harga: 'py' }
// Batu yang sedang dipilih. Isi batu, Alat, dan Tanya jawab memakai batu yang sama, jadi waktu berpindah batunya tidak berganti sendiri.
const NAMA_BATU = Object.fromEntries(JSON.parse(document.getElementById('asah').dataset.batu).map(x => [x[0], x[2]]))
const batu = { j: 'da', sudah: false }
const rona = id => RONA[id] ?? batu.j
const utama = dek.parentElement
let kini = -1
// Animasi baru biasanya menunggu kartu grafis siap, dan selama menunggu tertahan di titik awalnya. Kalau kartu grafisnya
// sibuk, isinya bisa tertahan di keadaan transparan. Dengan waktu mulai yang ditulis sendiri, tidak ada yang ditunggu.
function gerakkan(x, bingkai, opsi) {
  const a = x.animate(bingkai, opsi)
  a.startTime = document.timeline.currentTime
  return a
}
let sibuk = false

const LUNCUR = 'cubic-bezier(.22, .8, .18, 1)' // langsung bergerak saat ditekan, lalu melambat halus
// Satu tanda yang bergeser di belakang pilihan yang aktif, untuk bilah atas dan semua deretan tab.
const PIL = new Map()
function pil(deret, aktif) {
  let p = PIL.get(deret)
  if (!p) {
    p = document.createElement('i'); p.className = 'pil'; p.setAttribute('aria-hidden', 'true'); deret.prepend(p); PIL.set(deret, p)
    new ResizeObserver(() => { if (p.aktif) letakkan(p, p.aktif) }).observe(deret)
  }
  const dulu = p.aktif && p.offsetWidth ? { ...p.di } : null
  p.aktif = aktif
  letakkan(p, aktif)
  // Lebarnya langsung lebar akhir, yang bergerak hanya transform.
  if (dulu && !tenang.matches && (dulu.x !== p.di.x || dulu.w !== p.di.w)) gerakkan(p, [{ transform: 'translate(' + dulu.x + 'px, ' + dulu.y + 'px) scaleX(' + dulu.w / p.di.w + ')' }, { transform: p.style.transform }], { duration: 560, easing: LUNCUR })
}
function letakkan(p, a) {
  p.di = { x: a.offsetLeft, y: a.offsetTop, w: a.offsetWidth }
  p.style.width = p.di.w + 'px'; p.style.height = a.offsetHeight + 'px'; p.style.transform = 'translate(' + p.di.x + 'px, ' + p.di.y + 'px)'
}
const menu = document.querySelector('.menu')
// Cahaya di belakang slide diam di tempat. Waktu berpindah warnanya melebur ke warna berikutnya, jadi panggungnya tidak pernah hitam.
const cahaya = [0, 1].map(() => { const c = document.createElement('div'); c.className = 'cahaya'; c.setAttribute('aria-hidden', 'true'); dek.prepend(c); return c })
function terangi(i) {
  const id = slide[i].id, j = rona(id), [baru, lama] = cahaya
  if (lama.dataset.di === id && lama.dataset.jalur === j) return
  baru.dataset.di = id; baru.dataset.jalur = j
  baru.classList.add('is-nyala'); lama.classList.remove('is-nyala'); cahaya.reverse()
}

// Bilah atas, titik, dan tombolnya berganti bersamaan dengan geserannya, tidak menunggu slidenya sampai.
function tandai(i) {
  document.querySelector('.topbar').dataset.jalur = rona(slide[i].id)
  titik.forEach((b, n) => n === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'))
  for (const a of menu.querySelectorAll('[data-slide]')) { const ya = a.dataset.slide === (slide[i].id === 'coba' ? 'beranda' : slide[i].id); // coba soal tidak punya tempat sendiri di bilah atas
    a.classList.toggle('is-active', ya); ya ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); if (ya) pil(menu, a) }
  const lanjut = slide[i + 1]
  maju.querySelector('span').textContent = lanjut ? lanjut.dataset.tombol ?? lanjut.dataset.nama : ''
  maju.toggleAttribute('data-mati', !lanjut); maju.disabled = !lanjut
  balik.toggleAttribute('data-mati', !i); balik.disabled = !i
}
let persiapan = 0
// Paling banyak dua slide yang menunggu di belakang, supaya kartu grafis bawaan laptop tidak kewalahan.
const siagakan = L => slide.forEach((s, n) => s.classList.toggle('is-siap', n !== kini && L.includes(n)))
const siapkan = i => { if (i >= 0 && i !== kini && !sibuk) siagakan([i, kini + 1]) }
function pasang(i) {
  kini = i
  slide.forEach((s, n) => { s.classList.toggle('is-kini', n === i); s.inert = n !== i })
  // Sebelahnya disiapkan setelah slide ini tenang, bukan bersamaan dengan kedatangannya.
  clearTimeout(persiapan)
  persiapan = setTimeout(() => siagakan([i - 1, i + 1]), tenang.matches ? 0 : 250)
  tandai(i); terangi(i); pulihkan(slide[i])
  document.dispatchEvent(new CustomEvent('coba-bdh:slide', { detail: slide[i].id }))
}
// Tempat batu di satu slide. Di slide Harga, batunya kembali ke deretan yang bisa dipilih.
let baruDiambil = false
function singgah(s, datang) {
  // Masuk ke Harga tanpa membawa batu baru: tidak ada yang perlu menggelinding.
  if (datang && s.id === 'harga' && !baruDiambil) return null
  const dipilih = s.id === 'harga' && [...s.querySelectorAll('.pilih__batu input:checked')]
  // di slide Harga hanya batu yang benar-benar dipilih yang ikut menggelinding
  const g = dipilih ? (dipilih.find(k => k.value === terakhirDipilih) ?? dipilih[0])?.closest('label').querySelector('img')
    : s.id === 'isi' ? s.querySelector('.isi:not([hidden]) .cincin img') : s.querySelector('[data-singgah] img:last-of-type')
  // dihitung terhadap slidenya sendiri, karena slide tujuan masih menunggu di luar layar
  const k = g?.getBoundingClientRect(), u = s.getBoundingClientRect()
  // yang sedang tersembunyi di tab lain tidak dihitung, supaya batunya tidak terbang ke tempat kosong
  if (g?.closest('[hidden]')) return null
  return k?.width && k.bottom > u.top + 20 && k.top < u.bottom - 20 ? { g, x: k.left - u.left, y: k.top - u.top, s: k.width } : null
}
const LAMA_GESER = 640
let antre = null, menuju = -1, gerak = []
async function buka(i, e, catat = true, seketika = false) {
  if (i < 0 || i >= slide.length) return
  // Ditekan saat masih bergeser: geserannya dipercepat, lalu langsung menuju yang terakhir ditekan.
  if (sibuk) { antre = i === menuju ? null : { i, catat }; if (antre) for (const x of gerak) if (x.playState === 'running') x.playbackRate = 3; return }
  if (i === kini) return
  if (catat) try { history.pushState(null, '', i ? '#' + slide[i].id : location.pathname + location.search) } catch { /* halaman di dalam bingkai yang melarangnya */ }
  if (tenang.matches || seketika) { slide[i].scrollTop = 0; return pasang(i) }
  if (!batu.sudah && slide[kini].id === 'coba' && slide[i].id === 'isi') pakaiBatu('sq', 'coba') // yang baru dicoba SQL, jadi yang dibuka juga isi batu SQL
  sibuk = true; menuju = i
  for (const g of [...GERAK.values()]) { clearTimeout(g.pewaktu); g.bersih() }
  const dari = slide[kini], ke = slide[i], arah = i > kini ? 1 : -1, waktu = { duration: LAMA_GESER, easing: LUNCUR, fill: 'both' }
  // Semua yang mengubah susunan halaman dikerjakan di depan, sebelum ada yang bergerak.
  ke.classList.add('is-siap'); ke.scrollTop = 0
  pulihkan(ke)
  const dekat = Math.abs(i - kini) === 1, A = dekat && singgah(dari), B = dekat && singgah(ke, true), G = gerak = [] // semua animasinya
  // batunya hanya menggelinding ke slide sebelahnya. Kalau melompat jauh lewat menu, slidenya saja yang bergeser
  baruDiambil = false
  let terbang
  if (A && B) {
    const alas = Math.max(A.s, B.s)
    terbang = document.createElement('div'); terbang.className = 'jalan-batu'; terbang.setAttribute('aria-hidden', 'true'); terbang.style.width = terbang.style.height = alas + 'px'
    // Gambar tujuannya belum selesai diunduh: batu yang sekarang saja yang menggelinding sampai akhir.
    const a = A.g.cloneNode(), siapB = B.g.complete && B.g.naturalWidth, b = (siapB ? B : A).g.cloneNode()
    for (const g of [a, b]) { g.removeAttribute('style'); g.className = ''; g.loading = 'eager'; g.decoding = 'sync' }
    b.style.opacity = 0
    terbang.append(a, b); utama.append(terbang)
    if (ke.id === 'harga') B.g.dataset.tuju = ''
    if (dari.id === 'harga') A.g.dataset.tuju = ''
    const letak = (x, y, s) => 'translate3d(' + x + 'px, ' + y + 'px, 0) scale(' + s / alas + ')'
    G.push(gerakkan(terbang, [{ transform: letak(A.x, A.y, A.s) }, { transform: letak(B.x, B.y, B.s) }], waktu))
    const guling = [{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + 360 * arah + 'deg)' }]
    G.push(gerakkan(a, guling, waktu), gerakkan(b, guling, waktu))
    // batunya berganti saat putarannya paling cepat, jadi pergantiannya tidak terlihat
    G.push(gerakkan(a, [{ opacity: 1 }, { opacity: 0 }], { duration: 130, delay: 120, fill: 'both' }), gerakkan(b, [{ opacity: 0 }, { opacity: 1 }], { duration: 110, delay: 100, fill: 'both' }))
  }
  akar.classList.add('is-terbang'); akar.classList.toggle('is-gulir', !!terbang)
  tandai(i); terangi(i)
  // Jaraknya pendek. Yang baru sudah mulai terlihat sebelum yang lama habis, jadi tidak ada saat layarnya kosong.
  G.push(gerakkan(dari, [{ transform: 'none' }, { transform: 'translate3d(' + -80 * arah + 'px, 0, 0)' }], waktu), gerakkan(dari, [{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'cubic-bezier(.3, 0, .8, .7)', fill: 'both' }))
  G.push(gerakkan(ke, [{ transform: 'translate3d(' + 120 * arah + 'px, 0, 0)' }, { transform: 'none' }], waktu), gerakkan(ke, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 80, easing: 'ease-out', fill: 'both' }))
  const batas = new Promise(r => setTimeout(r, LAMA_GESER + 500)) // tidak pernah menunggu animasi yang macet
  try { await Promise.race([Promise.all(G.map(x => x.finished)), batas]) } catch { /* dibatalkan lewat tombol kembali */ } finally {
    akar.classList.remove('is-terbang', 'is-gulir')
    for (const x of utama.querySelectorAll('[data-tuju]')) delete x.dataset.tuju
    if (sibuk) { sibuk = false; pasang(i) }
    // tombol yang tadi ditekan ikut tersembunyi bersama slidenya, jadi fokusnya dipindah ke slide yang baru
    if (document.activeElement === document.body || dari.contains(document.activeElement)) { ke.tabIndex = -1; ke.focus({ preventScroll: true }) }
    terbang?.remove()
    for (const x of G) x.cancel()
    if (antre) { const a = antre; antre = null; buka(a.i, null, a.catat) }
  }
}
const nomor = pagar => { const n = pagar.slice(1); const i = slide.findIndex(s => s.id === (LAMA[n] ?? n)); return i < 0 ? 0 : i }
for (const a of document.querySelectorAll('a[href^="#"]')) a.addEventListener('pointerenter', () => siapkan(slide.findIndex(s => '#' + s.id === a.getAttribute('href'))), { passive: true })
titik.forEach((b, n) => b.addEventListener('pointerenter', () => siapkan(n), { passive: true }))
maju.onclick = e => buka(kini + 1, e)
balik.onclick = e => buka(kini - 1, e)
document.addEventListener('click', e => {
  const a = e.target.closest?.('a[href]')
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.target) return
  const ke = a.getAttribute('href')
  if (!ke.startsWith('#') && ke !== './' && !ke.startsWith('./#')) return
  if (a.hash === '#main-content') return
  e.preventDefault()
  if (a.dataset.ambil) ambil(a.dataset.ambil)
  akar.classList.remove('is-drawer-open')
  buka(nomor(a.hash), e)
})
addEventListener('popstate', e => {
  const terbuka = document.querySelector('dialog.bayar[open]')
  if (terbuka) return terbuka.close()
  const i = nomor(location.hash)
  // Bergeser balik seperti saat ditekan. Kalau browsernya sudah menggeser halamannya sendiri (usapan di HP), slidenya cukup diganti.
  if (i === kini && !sibuk) pasang(i); else buka(i, null, false, e.hasUAVisualTransition)
})
// Panah, Page Up, dan Page Down memindahkan slide, kecuali sedang mengetik atau berada di deretan tab.
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select, [contenteditable], [role=tablist], dialog') || document.querySelector('dialog[open], .is-drawer-open')) return
  const arah = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]
  if (!arah) return
  const s = slide[kini], halaman = e.key.startsWith('Page')
  if (halaman && (arah > 0 ? s.scrollTop + s.clientHeight < s.scrollHeight - 2 : s.scrollTop > 0)) { e.preventDefault(); return s.scrollBy({ top: arah * s.clientHeight * 0.85, behavior: tenang.matches ? 'auto' : 'smooth' }) }
  e.preventDefault(); if (sibuk && e.repeat) return
  buka((sibuk ? antre?.i ?? menuju : kini) + arah) // ditekan dua kali cepat berarti dua slide, bukan satu
})
// Roda dan usapan: isi slide digulir dulu sampai habis. Baru setelah berhenti sebentar dan digulir lagi, slidenya pindah.
let mentok = 0
let terakhir = 0
let tiba = 0
document.addEventListener('coba-bdh:slide', () => { tiba = performance.now(); mentok = 0 })
dek.addEventListener('wheel', e => {
  if (sibuk || e.ctrlKey || Math.abs(e.deltaY) < 4 || e.target.closest('.rak, .lab__ketik, .table-wrap') && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
  const s = slide[kini], arah = Math.sign(e.deltaY), jeda = e.timeStamp - terakhir
  terakhir = e.timeStamp
  const habis = arah > 0 ? s.scrollTop + s.clientHeight >= s.scrollHeight - 2 : s.scrollTop <= 0
  if (!habis || performance.now() - tiba < 900) { mentok = 0; return }
  if (s.scrollHeight > s.clientHeight + 2 && !mentok && jeda < 180) return
  mentok = Math.sign(mentok) === arah ? mentok + e.deltaY : e.deltaY
  if (Math.abs(mentok) > 90) { mentok = 0; buka(kini + arah) }
}, { passive: true })
let sentuh = null
dek.addEventListener('touchstart', e => { sentuh = e.touches.length === 1 && !e.target.closest('.rak, .lab, .table-wrap, input') ? [e.touches[0].clientX, e.touches[0].clientY] : null }, { passive: true })
dek.addEventListener('touchend', e => {
  if (!sentuh) return
  const dx = e.changedTouches[0].clientX - sentuh[0], dy = e.changedTouches[0].clientY - sentuh[1]
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) buka(kini + (dx < 0 ? 1 : -1), { clientX: e.changedTouches[0].clientX, clientY: e.changedTouches[0].clientY })
}, { passive: true })

// ---------- batu yang diasah di layar pertama ----------
const asah = document.getElementById('asah')
const wadahBatu = asah.querySelector('.asah__batu')
const URUTAN = JSON.parse(asah.dataset.batu)
const TAHAP = ['Bongkahan', 'Dipotong', 'Dibentuk', 'Digosok', 'Jadi cincin']
const garis = [...asah.querySelectorAll('.asah__garis i')]
let ke = 0
let tahap = 0
let pewaktu = 0
// Pengunjung baru diajak mencoba petak yang batunya sedang tampil. Yang sudah punya progres tetap melihat "Lanjut" ke petak terakhirnya.
const coba = document.getElementById('continue-link')
const tulisanCoba = document.getElementById('continue-label')
function ajak() {
  const [jalur, nama, , modul] = URUTAN[ke]
  // selama ditunjuk atau difokus, tombolnya diam, supaya tujuannya tidak berganti tepat saat ditekan
  if ('progres' in coba.dataset || coba.dataset.modul === modul || coba.matches(':hover, :focus-visible')) return
  const pertama = !coba.dataset.modul
  coba.href = modul; coba.dataset.jalur = jalur; coba.dataset.modul = modul
  tulisanCoba.textContent = 'Coba ' + nama + ' gratis'
  if (!pertama && !tenang.matches) gerakkan(tulisanCoba, [{ opacity: 0, translate: '0 0.5rem' }, { opacity: 1, translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.22,.8,.18,1)' })
}
coba.addEventListener('pointerleave', () => setTimeout(ajak))
coba.addEventListener('blur', () => setTimeout(ajak))
function tulisTahap() {
  asah.querySelector('[data-asah-nama]').textContent = URUTAN[ke][1]
  asah.querySelector('[data-asah-tahap]').textContent = TAHAP[tahap]
  garis.forEach((g, i) => g.classList.toggle('is-lewat', i <= tahap))
  ajak()
}
async function asahLagi() {
  pewaktu = 0
  let k = ke, t = tahap + 1
  if (t === TAHAP.length) { t = 0; k = (ke + 1) % URUTAN.length }
  const g = new Image(720, 720)
  g.alt = ''; g.src = 'assets/batu/' + URUTAN[k][2] + '-' + t + '.webp'
  try { await g.decode() } catch { return jadwal() }
  if (!hidup()) return
  const dulu = wadahBatu.querySelector('img'), kilau = wadahBatu.querySelector('.asah__kilau')
  await Promise.all([gerakkan(dulu, [{ opacity: 1, scale: 1 }, { opacity: 0, scale: 0.96 }], { duration: 420, easing: 'ease-in', fill: 'forwards' }).finished,
    gerakkan(kilau, [{ opacity: 0, scale: 0.6 }, { opacity: 0.85, scale: 1 }], { duration: 420, easing: 'ease-in', fill: 'forwards' }).finished])
  ke = k; tahap = t; asah.dataset.jalur = URUTAN[ke][0]
  dulu.replaceWith(g)
  gerakkan(g, [{ opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1 }], { duration: 620, easing: 'ease-out' })
  for (const x of kilau.getAnimations()) x.cancel()
  gerakkan(kilau, [{ opacity: 0.85, scale: 1 }, { opacity: 0, scale: 1.12 }], { duration: 760, easing: 'ease-out' })
  tulisTahap(); jadwal()
}
const hidup = () => !document.hidden && !tenang.matches && !sibuk && slide[kini]?.id === 'beranda'
const jadwal = () => { clearTimeout(pewaktu); pewaktu = hidup() ? setTimeout(asahLagi, tahap === 4 ? 3000 : 1900) : 0 }
tulisTahap()
document.addEventListener('coba-bdh:slide', jadwal)
document.addEventListener('visibilitychange', jadwal)

// ---------- deretan tab: isi batu, dan bagian harga ----------
// Panel lama bergeser keluar, panel baru datang dari arah tab yang ditekan, isinya menyusul sedikit berurutan.
// Isi panel baru sudah terlihat sejak awal, dan animasinya hanya menggeser. Jadi kalau animasinya macet di komputer
// yang berat, isinya tetap ada. Apa pun yang terjadi, semuanya dibersihkan oleh pewaktu biasa.
const SUSULAN = '.pilih__kisi, .pilih__kaki, .total, .banding, .harga__cara li, .harga__catat, .isi__batu, .isi__dapat, .isi__bisa'
const GERAK = new Map()
// Pengaman: isi yang masih tertandai tersembunyi padahal wadahnya tampil dipaksa dihitung ulang.
function pulihkan(wadah) {
  if (getComputedStyle(wadah).visibility === 'hidden') return
  for (const x of wadah.querySelectorAll(SUSULAN)) if (getComputedStyle(x).visibility === 'hidden') { x.style.visibility = 'visible'; void x.offsetTop; x.style.visibility = '' }
}
function gantiPanel(lama, baru, arah) {
  const wadah = baru.parentElement, dulu = GERAK.get(wadah)
  if (dulu) { clearTimeout(dulu.pewaktu); dulu.bersih() }
  const A = []
  if (getComputedStyle(lama).display !== 'none') A.push(gerakkan(lama, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate3d(' + -90 * arah + 'px, 0, 0)' }], { duration: 200, easing: 'cubic-bezier(.4, 0, .8, .6)' }))
  A.push(gerakkan(baru, [{ opacity: 0.25 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }))
  const urut = [...baru.querySelectorAll(SUSULAN)]
  if (arah < 0) urut.reverse()
  urut.forEach((x, n) => A.push(gerakkan(x, [{ transform: 'translate3d(' + (90 + 46 * n) * arah + 'px, 0, 0)' }, { transform: 'none' }], { duration: 560 + 50 * n, easing: LUNCUR })))
  const bersih = () => { for (const a of A) a.cancel(); GERAK.delete(wadah); pulihkan(baru) }
  GERAK.set(wadah, { bersih, pewaktu: setTimeout(bersih, 900) })
}
function tab(deret, saatPilih) {
  const T = [...deret.querySelectorAll('[role=tab]')]
  const isi = x => document.getElementById(x.getAttribute('aria-controls'))
  const pilih = (t, fokus, diam) => {
    const lama = T.find(x => x.getAttribute('aria-selected') === 'true'), arah = Math.sign(T.indexOf(t) - T.indexOf(lama))
    for (const x of T) { const ya = x === t; x.setAttribute('aria-selected', ya); x.tabIndex = ya ? 0 : -1; isi(x).hidden = isi(x).inert = !ya }
    if (deret.offsetWidth) pil(deret, t)
    if (!diam && arah && lama !== t && !tenang.matches && akar.classList.contains('dek-siap')) gantiPanel(isi(lama), isi(t), arah)
    if (fokus) t.focus()
    if (deret.scrollWidth > deret.clientWidth) deret.scrollTo({ left: t.offsetLeft - deret.clientWidth / 2 + t.offsetWidth / 2, behavior: tenang.matches || diam ? 'auto' : 'smooth' })
    saatPilih?.(t)
  }
  for (const x of T) if (x.getAttribute('aria-selected') !== 'true') isi(x).inert = true
  document.addEventListener('coba-bdh:slide', () => { const t = T.find(x => x.getAttribute('aria-selected') === 'true'); if (t && deret.offsetWidth) pil(deret, t) })
  for (const t of T) t.onclick = () => pilih(t)
  deret.addEventListener('keydown', e => {
    const i = T.indexOf(document.activeElement), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: T.length - 1 }[e.key]
    if (i >= 0 && n !== undefined) { e.preventDefault(); pilih(T[(n + T.length) % T.length], true) }
  })
  return pilih
}
const slideIsi = document.getElementById('isi')
const pilihIsi = tab(slideIsi.querySelector('.rak'), t => { if (t.dataset.jalur) { slideIsi.dataset.jalur = t.dataset.jalur; pakaiBatu(t.dataset.jalur, 'isi') } else delete slideIsi.dataset.jalur; siapkanCincin?.() })
const pilihHarga = tab(document.querySelector('.pilah'))

// Cincinnya menoleh mengikuti kursor, dan bergoyang pelan sendiri kalau kursornya diam atau di HP.
// Lembarnya 37 bingkai (sumber/batu/haluskan.py), dan dua bingkai yang bersebelahan dileburkan, jadi putarannya tidak pernah meloncat.
const LEMBAR = new Map()
const DIAM = 6 // bingkai yang posenya sama dengan gambar diamnya
const cincin = { el: null, c: null, g: null, n: DIAM, tuju: DIAM, sejak: 0, bingkai: 0, lalu: 0 }
const isiAktif = () => slide[kini]?.id === 'isi' && !sibuk && !document.hidden && !tenang.matches
function gambarCincin(kapan) {
  cincin.bingkai = 0
  if (!isiAktif() || !cincin.c) return
  const dt = Math.min(0.05, (kapan - cincin.lalu) / 1000); cincin.lalu = kapan
  const diam = kapan - cincin.sejak - 1800
  const tuju = diam > 0 ? 18 + Math.sin(diam / 1500 - 0.9) * 13 : cincin.tuju
  cincin.n += (tuju - cincin.n) * (1 - Math.exp(-dt * (diam > 0 ? 1.8 : 7)))
  const { c, g } = cincin, s = c.canvas.width, i = Math.min(35, Math.max(0, Math.floor(cincin.n))), sisa = Math.min(1, Math.max(0, cincin.n - i)), sel = g.width / 7
  c.clearRect(0, 0, s, s)
  for (const [m, a] of [[i, 1], [i + 1, sisa]]) if (a > 0.004) { c.globalAlpha = a; c.drawImage(g, m % 7 * sel, Math.floor(m / 7) * sel, sel, sel, 0, 0, s, s) }
  cincin.el.classList.add('is-putar')
  cincin.bingkai = requestAnimationFrame(gambarCincin)
}
async function siapkanCincin() {
  const el = slideIsi.querySelector('.isi:not([hidden]) .cincin')
  if (cincin.el && cincin.el !== el) { cincin.el.classList.remove('is-putar'); cincin.el = cincin.c = null }
  if (!el || !isiAktif()) return
  if (cincin.el !== el) {
    cincin.el = el
    const nama = el.dataset.putar
    if (!LEMBAR.has(nama)) LEMBAR.set(nama, fetch('assets/batu/putar-' + nama + '.webp').then(r => r.blob()).then(b => createImageBitmap(b)).catch(() => null)) // dibuka di luar utas utama
    const g = await LEMBAR.get(nama)
    if (!g || cincin.el !== el) return
    let k = el.querySelector('canvas')
    if (!k) { k = document.createElement('canvas'); el.append(k) }
    k.width = k.height = Math.round(Math.min(440, el.offsetWidth * Math.min(2, devicePixelRatio || 1)))
    cincin.c = k.getContext('2d'); cincin.g = g; cincin.n = DIAM; cincin.sejak = performance.now() - 1500
  }
  if (cincin.c && !cincin.bingkai) { cincin.lalu = performance.now(); cincin.bingkai = requestAnimationFrame(gambarCincin) }
}
slideIsi.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { cincin.tuju = 36 * (1 - e.clientX / innerWidth); cincin.sejak = performance.now() } }, { passive: true })
document.addEventListener('coba-bdh:slide', e => { if (e.detail === 'isi') siapkanCincin(); else if (cincin.el) { cincin.el.classList.remove('is-putar'); cincin.el = cincin.c = null } })
document.addEventListener('visibilitychange', siapkanCincin)

// ---------- isi paket tiap batu di slide Alat ----------
// Di laptop cukup diarahkan. Di layar sempit isinya membuka di bawah batunya, dan menutup kalau disentuh lagi.
const koper = document.querySelector('.koper'), sempitKoper = matchMedia('(max-width: 1180px)')
const barisKoper = [...koper.children]
function bukaKoper(li, ikut = true) {
  for (const x of barisKoper) { const ya = x === li; x.classList.toggle('is-buka', ya); x.lastElementChild.inert = !ya; x.firstElementChild.setAttribute('aria-expanded', String(ya)) }
  if (li && ikut) pakaiBatu(li.dataset.jalur, 'alat')
}
bukaKoper(koper.querySelector('.is-buka'), false)
// Batu besar di Alat dan Tanya jawab berganti dengan melebur sambil berputar sedikit.
const wadahIkut = [...document.querySelectorAll('.alat__batu, .tanya__batu')]
async function gantiBatu(w, j) {
  const g = new Image(720, 720); g.alt = ''; g.src = 'assets/batu/' + NAMA_BATU[j] + '-3.webp'; w.tuju = g
  try { await g.decode() } catch { return }
  if (w.tuju !== g) return // sudah ada yang dipilih lebih baru
  const lama = [...w.querySelectorAll('img')]
  w.append(g)
  if (tenang.matches || sibuk || slide[kini]?.contains(w) !== true) return lama.forEach(x => x.remove())
  gerakkan(g, [{ opacity: 0, transform: 'rotate(-50deg) scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: 560, easing: LUNCUR })
  for (const x of lama) { x.dataset.pergi = ''; gerakkan(x, [{ opacity: 0, transform: 'rotate(40deg) scale(.9)' }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {}).then(() => x.remove()) }
}
function pakaiBatu(j, dari) {
  if (kini >= 0) batu.sudah = true // sebelum slide pertama terpasang, belum ada yang memilih
  if (batu.j === j) return
  batu.j = j; new Image().src = 'assets/batu/' + NAMA_BATU[j] + '-4.webp' // cincin di Isi batu, supaya siap kalau slidenya dituju
  if (dari !== 'isi') pilihIsi(document.getElementById('rk-' + j), false, true)
  if (dari !== 'alat') bukaKoper(document.getElementById('kp-' + j).parentElement, false)
  for (const w of wadahIkut) gantiBatu(w, j)
  if (kini >= 0 && !sibuk) { document.querySelector('.topbar').dataset.jalur = rona(slide[kini].id); terangi(kini) }
}
// Sepuluh batunya diambil lebih dulu begitu slide Alat terbuka, jadi waktu diarahkan tidak menunggu unduhan.
document.addEventListener('coba-bdh:slide', function ambilDulu(e) {
  if (e.detail !== 'alat' || !wadahIkut[0].offsetWidth) return
  document.removeEventListener('coba-bdh:slide', ambilDulu)
  for (const n of Object.values(NAMA_BATU)) new Image().src = 'assets/batu/' + n + '-3.webp'
})
let niat = 0
for (const li of barisKoper) {
  const b = li.firstElementChild
  // Ditunggu sebentar, supaya batu yang hanya dilewati kursor menuju isinya tidak ikut terbuka.
  b.onpointerenter = e => { if (e.pointerType !== 'mouse' || sempitKoper.matches) return; clearTimeout(niat); niat = setTimeout(bukaKoper, 110, li) }
  b.onpointerleave = () => clearTimeout(niat)
  b.onfocus = () => { if (!sempitKoper.matches && b.matches(':focus-visible')) bukaKoper(li) }
  b.onclick = () => {
    clearTimeout(niat)
    if (!sempitKoper.matches) return bukaKoper(li)
    // Paket di atasnya ikut menutup. Barisnya ditahan di tempat jari menyentuh, supaya tidak meloncat ke atas layar.
    const y = b.getBoundingClientRect().top, gulung = b.closest('.slide')
    let habis = performance.now() + 460
    gulung.addEventListener('touchmove', () => { habis = 0 }, { once: true, passive: true })
    bukaKoper(li.classList.contains('is-buka') ? null : li)
    const tahan = () => { if (performance.now() > habis) return; gulung.scrollTop += b.getBoundingClientRect().top - y; requestAnimationFrame(tahan) }
    tahan()
  }
}

// ---------- harga: total dan potongannya mengikuti batu yang dipilih ----------
const pilih = document.getElementById('pilih-batu')
const harga = JSON.parse(pilih.dataset.harga)
const kotak = [...pilih.querySelectorAll('[name=batu]')]
const bagian = n => pilih.querySelector('[data-' + n + ']')
const semua = bagian('semua')
const tombolBayar = bagian('bayar')
const kotakBayar = document.getElementById('bayar') // tidak ada selama penjualan belum dibuka
let terakhirDipilih = ''
const awal = { judul: bagian('judul').textContent, lagi: bagian('lagi').textContent, total: bagian('total').textContent }
const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID')
const urai = L => L.length < 3 ? L.join(' dan ') : L.slice(0, -1).join(', ') + ', dan ' + L.at(-1)
let terpilih = []
let berputar = false
let tampil = 0
let hitungan = 0

// Angkanya turun dari harga biasa ke harga setelah potongan.
function turunkan(dari, ke) {
  cancelAnimationFrame(hitungan)
  const el = bagian('total')
  if (tenang.matches || dari === ke) { tampil = ke; el.textContent = rp(ke); return }
  const mulai = performance.now()
  const jalan = t => {
    const p = Math.min(1, Math.max(0, (t - mulai) / 620)), q = 1 - (1 - p) ** 3
    tampil = dari + (ke - dari) * q
    el.textContent = rp(p < 1 ? Math.round(tampil / 500) * 500 : ke)
    if (p < 1) hitungan = requestAnimationFrame(jalan)
  }
  el.textContent = rp(dari)
  hitungan = requestAnimationFrame(jalan)
}
const ulang = (el, kelas) => { el.classList.remove(kelas); void el.offsetWidth; el.classList.add(kelas) }
function hitung(gerak = true) {
  const baru = kotak.filter(k => k.checked)
  const n = baru.length, penuh = n === kotak.length, biasa = harga[1] * n, jadi = harga[n], potong = biasa - jadi
  const nama = baru.map(k => k.closest('label').querySelector('b').textContent)
  const lama = bagian('lama'), hemat = bagian('hemat'), deret = bagian('deret')
  bagian('judul').textContent = !n ? awal.judul : penuh ? 'Semua batu, ditambah proyek dan ujian akhir' : n + ' batu: ' + urai(nama)
  for (const g of [...deret.children]) if (!baru.some(k => k.value === g.dataset.b)) g.remove()
  for (const k of baru) if (!deret.querySelector('[data-b=' + k.value + ']')) { const g = k.closest('label').querySelector('img').cloneNode(); g.dataset.b = k.value; g.loading = 'eager'; deret.append(g) }
  lama.hidden = hemat.hidden = !(potong > 0)
  if (potong > 0) {
    lama.textContent = rp(biasa); hemat.textContent = 'Hemat ' + rp(potong) + ' (' + Math.round(potong / biasa * 100) + '%)'
    if (gerak) { ulang(lama, 'is-coret'); ulang(hemat, 'is-cap') }
  }
  if (!n) { cancelAnimationFrame(hitungan); tampil = 0; bagian('total').textContent = awal.total }
  else if (gerak) turunkan(potong > 0 ? biasa : tampil || jadi, jadi)
  else { tampil = jadi; bagian('total').textContent = rp(jadi) }
  bagian('lagi').textContent = !n ? awal.lagi : penuh ? 'Sepuluh materi terbuka sampai level terakhir.' : n === 1 ? 'Tambah satu batu lagi, totalnya ' + rp(harga[2]) + ', bukan ' + rp(harga[1] * 2) + '.' : 'Tambah satu batu lagi, totalnya jadi ' + rp(harga[n + 1]) + '.'
  semua.textContent = penuh ? 'Kosongkan' : 'Pilih semua'
  if (tombolBayar) tombolBayar.disabled = !n || !kotakBayar || berputar
  for (const k of kotak) k.closest('label').classList.toggle('is-ya', k.checked)
  terpilih = nama
}
// Semua batu diambil: kesepuluhnya terbang dari tempatnya, berputar mengelilingi satu lingkaran, lalu masuk satu per satu ke kotak total.
let pesta = null
let tunggu = false
async function rayakan() {
  const lama = kotak.filter(k => k.checked).length
  for (const k of kotak) k.checked = true
  if (tenang.matches || pesta) return hitung()
  // Selama batunya berputar, totalnya belum yang baru. Tombol bayarnya dikunci sampai selesai.
  if (tombolBayar) tombolBayar.disabled = true
  berputar = true
  const kartu = kotak.map(k => k.closest('label').querySelector('img'))
  const G = await Promise.all(kartu.map(async g => { const b = new Image(); b.src = g.src.replace('-k.webp', '.webp'); try { await b.decode(); return b } catch { return g } }))
  if (slide[kini].id !== 'harga') { berputar = false; return hitung() }
  const W = kotak.map(k => getComputedStyle(k.closest('label')).getPropertyValue('--c-rgb').trim().replace(/\s+/g, ','))
  const kanvas = document.createElement('canvas'), c = kanvas.getContext('2d'), u = utama.getBoundingClientRect(), r = Math.min(devicePixelRatio || 1, 1.5)
  kanvas.className = 'pesta'; kanvas.setAttribute('aria-hidden', 'true'); kanvas.width = u.width * r; kanvas.height = u.height * r
  utama.append(kanvas)
  const panel = pilih.querySelector('.total'), L = u.width, T = u.height
  const awalan = kartu.map(g => { const k = g.getBoundingClientRect(); return [k.left - u.left + k.width / 2, k.top - u.top + k.height / 2, k.width] })
  const tj = panel.getBoundingClientRect(), tuju = [tj.left - u.left + tj.width / 2, Math.min(T - 40, tj.top - u.top + tj.height * 0.42)]
  const sempit = L < 700, jari = Math.min(L * (sempit ? 0.38 : 0.34), 560), besar = Math.min(L * 0.24, T * (sempit ? 0.17 : 0.27)), px = L / 2, py = T * 0.47
  const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mulus = x => x * x * (3 - 2 * x)
  const DATANG = 0.85, MASUK = 3.05, JEDA = 0.075, TERBANG = 0.6, HABIS = MASUK + 9 * JEDA + TERBANG
  // Laju putarnya naik lalu turun, jadi berhentinya halus. Dua putaran penuh.
  const sudut = (i, t) => -Math.PI / 2 + i * Math.PI / 5 + mulus(jepit(t / (HABIS + 0.2))) * Math.PI * 4
  const orbit = (i, t) => { const a = sudut(i, t), miring = 0.3 + 0.09 * Math.sin(t * 1.5), d = Math.sin(a); return [px + Math.cos(a) * jari, py + d * jari * miring - Math.sin(t * 2.4 + i * 1.3) * 5, besar * (0.86 + 0.3 * d), d] }
  function tempat(i, t) {
    const o = orbit(i, t), m = mulus(jepit((t - i * 0.025) / DATANG)), k = jepit((t - MASUK - i * JEDA) / TERBANG)
    if (k > 0) { const q = k * k * (2.2 - 1.2 * k); return [o[0] + (tuju[0] - o[0]) * q, o[1] + (tuju[1] - o[1]) * q - Math.sin(k * Math.PI) * 60, o[2] * (1 - 0.82 * q), o[3], k] }
    return [awalan[i][0] + (o[0] - awalan[i][0]) * m, awalan[i][1] + (o[1] - awalan[i][1]) * m - Math.sin(m * Math.PI) * 40, awalan[i][2] + (o[2] - awalan[i][2]) * m, o[3], 0]
  }
  const masuk = new Set()
  let mulai = 0, bingkai = 0
  await new Promise(selesai => {
    pesta = selesai
    kanvas.onclick = selesai
    function gambar(kapan) {
      mulai ||= kapan
      const t = (kapan - mulai) / 1000
      if (t > HABIS || document.hidden) return selesai()
      c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, L, T)
      const gelap = mulus(jepit(t / 0.6)) * (1 - 0.75 * mulus(jepit((t - MASUK - 0.25) / 0.9)))
      c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.fillStyle = 'rgba(6,6,5,' + 0.86 * gelap + ')'; c.fillRect(0, 0, L, T)
      c.globalCompositeOperation = 'lighter'
      // jejak cahaya di belakang tiap batu, dan cahaya di bawahnya
      const nyala = mulus(jepit((t - 0.5) / 0.7)) * (1 - jepit((t - MASUK) / 0.7))
      if (nyala > 0) for (let i = 0; i < 10; i++) {
        c.lineCap = c.lineJoin = 'round'
        for (const [n, tebal] of [[22, 0.02], [17, 0.045], [12, 0.075], [8, 0.11], [4, 0.15]]) {
          c.strokeStyle = 'rgba(' + W[i] + ',' + 0.15 * nyala + ')'; c.lineWidth = besar * tebal
          c.beginPath()
          for (let m = 0; m <= n; m++) { const a = orbit(i, t - m * 0.024); c.lineTo(a[0], a[1] + besar * 0.1) }
          c.stroke()
        }
      }
      const P = G.map((g, i) => ({ g, i, p: tempat(i, t) })).sort((a, b) => a.p[3] - b.p[3])
      for (const { i, p } of P) {
        const s = p[2] * 0.95, a = 0.3 * gelap * (0.75 + 0.25 * p[3]) + 0.35 * Math.sin(p[4] * Math.PI)
        if (a <= 0) continue
        const v = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], s)
        v.addColorStop(0, 'rgba(' + W[i] + ',' + a + ')'); v.addColorStop(1, 'rgba(' + W[i] + ',0)'); c.fillStyle = v; c.fillRect(p[0] - s, p[1] - s, s * 2, s * 2)
      }
      c.globalCompositeOperation = 'source-over'
      for (const { g, i, p } of P) {
        if (p[4] >= 1) { if (!masuk.has(i)) { masuk.add(i); ulang(panel, 'is-terima') } continue }
        c.save(); c.translate(p[0], p[1]); c.rotate(Math.cos(sudut(i, t)) * 0.16 * jepit(t / DATANG) + p[4] * 1.6)
        c.globalAlpha = 1; c.drawImage(g, -p[2] / 2, -p[2] / 2, p[2], p[2])
        // yang sedang di belakang sedikit lebih gelap
        c.restore()
      }
      bingkai = requestAnimationFrame(gambar)
    }
    bingkai = requestAnimationFrame(gambar)
  })
  cancelAnimationFrame(bingkai); kanvas.remove(); pesta = null; berputar = false
  hitung()
}
function ambil(j) {
  pilihHarga(document.getElementById('tb-pilih'))
  terakhirDipilih = j; baruDiambil = true
  if (j === 'semua') { tunggu = true; return }
  pakaiBatu(j, 'harga')
  for (const k of kotak) if (k.value === j) k.checked = true
  hitung()
}
// Dari slide lain, putarannya menunggu sampai slide Harga benar-benar sampai.
document.addEventListener('coba-bdh:slide', e => { if (tunggu && e.detail === 'harga') { tunggu = false; rayakan() } })
semua.hidden = false
semua.onclick = e => { if (berputar || e.detail > 1) return; if (!kotak.every(k => k.checked)) return rayakan(); for (const k of kotak) k.checked = false; hitung() }
pilih.addEventListener('change', e => { if (e.target.checked) { terakhirDipilih = e.target.value; pakaiBatu(e.target.value, 'harga') } if (berputar) pesta?.(); kotak.every(k => k.checked) ? rayakan() : hitung() })
// Browser mengisi lagi centangnya saat halaman dibuka lewat tombol kembali, sesudah skrip ini jalan.
addEventListener('pageshow', () => setTimeout(() => { if (!berputar) hitung(false) }))
pilih.addEventListener('submit', e => e.preventDefault())

// ---------- pembayaran ----------
if (kotakBayar) {
  const nama = document.getElementById('byr-nama'), telepon = document.getElementById('byr-wa')
  const kirim = kotakBayar.querySelector('[data-byr-kirim]'), hasil = kotakBayar.querySelector('[data-byr-hasil]')
  const pencatat = kotakBayar.dataset.pesanan // Web App yang mencatat pesanan. Kosong: pesanannya hanya lewat WhatsApp.
  let nomor = '', untuk = '', terkirim = null
  // Contoh: SA-261230-7KQ2. Tanggalnya WIB. Nomor yang sama dipakai selama batunya tidak diganti, jadi menekan dua kali tidak membuat dua pesanan.
  const nomorBaru = () => 'SA-' + new Date(Date.now() + 7 * 36e5).toISOString().slice(2, 10).replaceAll('-', '') + '-' + [...crypto.getRandomValues(new Uint8Array(4))].map(b => '23456789ABCDEFGHJKMNPQRSTVWXYZAB'[b & 31]).join('')
  const rapi = t => { const a = t.replace(/\D/g, '').replace(/^(?:0062|62|0)/, ''); return /^8\d{7,11}$/.test(a) ? '62' + a : '' }
  const isian = [[nama, () => nama.value.trim() ? '' : 'Isi namanya dulu. Nama ini dipakai untuk kodemu.'], [telepon, () => rapi(telepon.value) ? '' : telepon.value.trim() ? 'Nomornya belum pas. Contohnya 0812 3456 7890.' : 'Isi nomor WhatsApp yang dipakai menerima kode.']]
  const tandai = (el, salah) => {
    el.classList.toggle('is-kurang', !!salah); el.setAttribute('aria-invalid', String(!!salah))
    const p = document.getElementById(el.id + '-salah'); p.textContent = salah; p.hidden = !salah
  }
  const tulis = () => {
    const n = terpilih.length, semuanya = n === kotak.length, apa = semuanya ? 'semua batu (' + n + ')' : n + ' batu: ' + urai(terpilih)
    if (untuk !== apa) { untuk = apa; nomor = nomorBaru(); hasil.hidden = true }
    for (const x of kotakBayar.querySelectorAll('[data-byr-total]')) x.textContent = rp(harga[n])
    kotakBayar.querySelector('[data-byr-apa]').textContent = 'Untuk ' + apa + '. Nomor pesanan ' + nomor + '.'
    // Bintang dan garis bawah dibaca WhatsApp sebagai tebal dan miring. Yang ditampilkan di kotak ini tanpa tandanya.
    const isi = ['*Konfirmasi pembayaran Santosa Academy*', '', 'Halo, aku sudah bayar lewat QRIS.', '', 'Nomor pesanan: ' + nomor, 'Yang dibeli: ' + (semuanya ? 'semua batu (' + n + ')' : n + ' batu, ' + urai(terpilih)), 'Total dibayar: *' + rp(harga[n]) + '*', 'Nama untuk kode: ' + (nama.value.trim() || '-'), 'WhatsApp: ' + (rapi(telepon.value) ? '0' + rapi(telepon.value).slice(2) : '-'), '', 'Bukti bayarnya aku kirim setelah pesan ini. Tolong dicek, ya.'].join('\n')
    kirim.href = 'https://wa.me/' + pilih.dataset.wa + '?text=' + encodeURIComponent(isi)
    kotakBayar.querySelector('[data-byr-pesan]').textContent = isi.replaceAll('*', '')
  }
  // Tidak ditunggu dan tidak pernah menahan pembeli. Kalau gagal, dicoba dua kali lagi. Nomor yang sama tidak dicatat dua kali oleh penerimanya.
  async function catat() {
    if (!pencatat) return
    const isi = JSON.stringify({ nomor, nama: nama.value.trim(), wa: rapi(telepon.value), batu: kotak.filter(k => k.checked).map(k => k.value), total: harga[terpilih.length] })
    for (const jeda of [0, 2500, 8000]) {
      await new Promise(r => setTimeout(r, jeda))
      // tanpa header tambahan, supaya browser tidak bertanya izin dulu ke Google
      try { const r = await fetch(pencatat, { method: 'POST', body: isi, keepalive: true }); if ((await r.json()).ok) return } catch { /* dicoba lagi */ }
    }
  }
  tombolBayar.onclick = () => {
    if (berputar) return
    hitung(false) // dihitung ulang dari centang yang sebenarnya, tepat sebelum nominalnya ditulis
    if (!terpilih.length) return
    tulis(); kotakBayar.showModal(); kotakBayar.scrollTop = 0
    try { history.pushState({ bayar: 1 }, '') } catch { /* halaman di dalam bingkai yang melarangnya */ }
  }
  // Tombol kembali menutup kotak ini, bukan memindahkan halaman di belakangnya.
  kotakBayar.addEventListener('close', () => { if (history.state?.bayar) history.back() })
  for (const [el, cek] of isian) { el.oninput = () => { if (el.classList.contains('is-kurang')) tandai(el, cek()); tulis() } }
  kirim.onclick = e => {
    let pertama
    for (const [el, cek] of isian) { const s = cek(); tandai(el, s); if (s) pertama ??= el }
    if (pertama) { e.preventDefault(); return pertama.focus() }
    // Pesanan kedua untuk orang lain, dengan batu yang sama, perlu nomornya sendiri. Kalau hanya satu isian yang diganti, itu salah ketik yang dibetulkan.
    const siapa = [nama.value.trim(), rapi(telepon.value)]
    if (terkirim && terkirim.nomor === nomor && terkirim.siapa.every((x, i) => x !== siapa[i])) untuk = ''
    tulis(); terkirim = { nomor, siapa }; catat()
    hasil.textContent = 'Pesanan ' + nomor + ' tinggal menunggu bukti bayarmu. Di WhatsApp, kirim pesan yang sudah tertulis, lalu lampirkan gambar buktinya. Kalau WhatsApp tidak terbuka, tekan tombolnya sekali lagi.'; hasil.hidden = false
  }
  kotakBayar.querySelector('[data-tutup]').onclick = () => kotakBayar.close()
  // Hanya ketukan di luar kotaknya yang menutup. Ketukan yang meleset di dalam kotak punya sasaran yang sama, jadi letaknya yang dilihat.
  let diLuar = false
  const luar = e => { const k = kotakBayar.getBoundingClientRect(); return e.target === kotakBayar && (e.clientX < k.left || e.clientX > k.right || e.clientY < k.top || e.clientY > k.bottom) }
  kotakBayar.onpointerdown = e => { diLuar = luar(e) }
  kotakBayar.onclick = e => { if (diLuar && luar(e)) kotakBayar.close() }
}

// ---------- mulai ----------
pilihIsi(document.getElementById('rk-da'))
pilihHarga(document.getElementById('tb-pilih'))
// Tautan dari halaman petak: ./?batu=sq#harga
const diminta = new URLSearchParams(location.search).getAll('batu')
for (const k of kotak) if (diminta.includes(k.value)) k.checked = true
if (diminta[0]) { const t = document.getElementById(diminta.length > 1 ? 'rk-semua' : 'rk-' + diminta[0]); if (t) pilihIsi(t) }
hitung(false)
pasang(nomor(location.hash))
kendali.hidden = false
akar.classList.add('dek-aktif', 'dek-siap') // yang pertama bisa sudah dilepas kalau skrip ini datang terlambat
