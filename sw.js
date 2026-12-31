const nameCache = 'coba-bdh-774a84ca93'
const paths = ["./","assets/akses.js?v=b936e75f","assets/batu.css?v=8720aa6c","assets/batu.js?v=0b6db626","assets/catalog.js?v=0c9f4fd4","assets/diagrams.css?v=c16e37d0","assets/favicon.svg?v=5f2ca208","assets/fonts/atkinson-hyperlegible-mono-latin-wght-normal.woff2","assets/fonts/gantari-latin-wght-normal.woff2","assets/fonts/hanken-grotesk-latin-wght-italic.woff2","assets/fonts/hanken-grotesk-latin-wght-normal.woff2","assets/jual.css?v=4a6384e5","assets/jual.js?v=9a136413","assets/lab.js?v=2810d4ee","assets/latihan.js?v=4a1703b0","assets/level.js?v=a88d2f74","assets/naik.js?v=8de22e8a","assets/page.js?v=be040f62","assets/periksa.js?v=b2815535","assets/pindah.js?v=b68426d6","assets/praktik.js?v=a565bd53","assets/progress-core.js?v=d6b19346","assets/quiz-core.js?v=24987825","assets/quiz.js?v=678ae9d3","assets/store.js?v=337fb5bf","assets/ui.js?v=587e00e2","assets/urat.js?v=bfdc47c2"]

const INTI = /^(?:\.\/|assets\/[\w-]+\.(?:css|js|svg)(?:\?.*)?|assets\/fonts\/.*)$/
const adaGerbang = false // situs jualan tidak punya gerbang, diisi sumber/bangun.py
// Pembeli satu batu hanya menyimpan halaman batunya, sisanya ditolak gerbang.
async function milikku() {
  const r = adaGerbang && await fetch('akses.json', { method: 'POST', body: JSON.stringify(paths) }).catch(() => null)
  return r && r.ok ? r.json() : paths
}

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(nameCache)
  // Yang diunduh saat pemasangan hanya beranda, gaya, skrip, dan huruf. Sisanya masuk lewat lengkapi() atau saat halamannya dibuka.
  const daftar = (await milikku()).filter(p => INTI.test(p))
  // 'reload' melewati cache HTTP browser. Tanpa ini, simpanan baru bisa terisi file versi lama.
  try { await cache.addAll(daftar.map(path => new Request(path, { cache: 'reload' }))) }
  // Ada yang gagal: ambil satu per satu. 'no-cache' memakai lagi yang barusan sudah terunduh, asal isinya belum berubah.
  catch { await Promise.allSettled(daftar.map(path => cache.add(new Request(path, { cache: 'no-cache' })))) }
  await self.skipWaiting()
})()))

self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys()
  await Promise.all(keys.filter(key => key.startsWith('coba-bdh-') && key !== nameCache).map(key => caches.delete(key)))
  await self.clients.claim()
})()))

// Kunjungan baru dan muat ulang memeriksa jaringan dulu. Pindah halaman di dalam situs langsung dari simpanan,
// supaya tidak ada jeda. Kalau ternyata ada versi baru, simpanan lama tidak dipakai sampai penggantinya siap.
let basi = false
async function serve(request, html, dalam) {
  const cache = await caches.open(nameCache).catch(() => null)
  // Halaman disimpan dengan alamat bersihnya. Tautan lama yang berakhiran .html membuka simpanan yang sama.
  const kunci = html ? request.url.replace(/(?:index)?\.html(?=$|[?#])/, '') : request
  const cari = opsi => cache?.match(kunci, opsi).catch(() => undefined)
  const hit = await cari(html ? { ignoreSearch: true } : undefined)
  if (hit && (!html || (dalam && !basi))) return hit
  try {
    const response = await fetch(request, { cache: 'no-cache' })
    // Aksesnya dicabut atau habis: simpanan di perangkat ini ikut dihapus.
    if (adaGerbang && response.status === 401) { lengkap = false; await caches.delete(nameCache).catch(() => {}) }
    if (html && hit && response.ok) {
      const [baru, simpanan] = await Promise.all([response.clone().text(), hit.clone().text()])
      if (baru !== simpanan) { basi = true; self.registration.update().catch(() => {}) }
    }
    if (response.ok && cache && !basi) await cache.put(kunci, response.clone()).catch(() => {})
    return response
  } catch {
    // Tanpa jaringan: abaikan bagian setelah tanda tanya (?level=..., ?v=...), berkasnya tetap sama.
    return hit || await cari({ ignoreSearch: true }) || (html && await cache?.match('./')) || Response.error()
  }
}

// Kalau internet putus saat pemasangan, simpanannya bolong. Sisanya diambil pelan-pelan di kunjungan berikutnya,
// setelah halamannya sendiri selesai dimuat.
let lengkap = false
let melengkapi
let kodeKe = 0
async function lengkapi() {
  const mulai = kodeKe
  const cache = await caches.open(nameCache)
  const ada = new Set((await cache.keys()).map(r => r.url))
  const kurang = (await milikku()).filter(p => !ada.has(new URL(p, self.registration.scope).href))
  if (kurang.length) {
    await new Promise(r => setTimeout(r, 3000))
    await self.registration.update()
    // Ada versi baru: simpanan ini segera diganti, jadi tidak perlu dilengkapi.
    if (basi || self.registration.installing || self.registration.waiting) return
    for (const p of kurang) await cache.add(new Request(p, { cache: 'no-cache' }))
  }
  lengkap = mulai === kodeKe
}
// Halaman gerbang tidak pernah disimpan. Kode baru bisa menambah batu, jadi simpanannya diperiksa lagi, dan kunci jawaban
// (hanya untuk pemilik) dihapus. Keluar menghapus semua simpanan di perangkat ini.
function lewatGerbang(event, halaman) {
  if (halaman === 'kelola' || (halaman === 'perangkat' && event.request.method === 'GET')) return
  lengkap = false
  kodeKe++
  event.waitUntil(halaman === 'keluar' ? caches.delete(nameCache) : caches.open(nameCache).then(c => c.delete('kunci-jawaban')))
}

self.addEventListener('fetch', event => {
  const req = event.request
  const url = new URL(req.url)
  const gerbang = adaGerbang && url.origin === self.location.origin && /\/(masuk|keluar|kelola|perangkat)$/.exec(url.pathname)?.[1]
  if (gerbang) return lewatGerbang(event, gerbang)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  // Folder lain di domain yang sama, misalnya /clorance/, bukan bagian situs ini.
  const di = url.pathname.slice(new URL(self.registration.scope).pathname.length)
  if (di.includes('/') && !/^(assets|latihan|lembar-kerja)\//.test(di)) return
  const html = req.mode === 'navigate' || url.pathname.endsWith('.html') || req.headers.get('accept')?.includes('text/html')
  const dalam = req.referrer.startsWith(self.registration.scope) && !['reload', 'no-cache', 'no-store'].includes(req.cache)
  const jawab = serve(req, html, dalam)
  event.respondWith(jawab)
  if (html && !lengkap) event.waitUntil(jawab.then(() => melengkapi ??= lengkapi().catch(() => {}).finally(() => { melengkapi = undefined }), () => {}))
})
