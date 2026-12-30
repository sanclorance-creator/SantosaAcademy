// Pindah halaman. Halaman lama padam dulu, baru yang baru muncul, jadi tulisannya tidak pernah bertumpuk.
// Yang ikut berpindah hanya satu batu: batu yang sama di kedua halaman, dan hanya kalau memang terlihat di layar.
// Skrip biasa di <head>, karena harus siap sebelum halaman pertama kali digambar.
(() => {
  const akar = document.documentElement
  const berkas = url => new URL(url).pathname.split('/').pop().replace('.html', '') || 'index'
  const RUMAH = { excel: 'da', sql: 'sq', python: 'py', 'power-bi': 'pb', statistik: 'st', eda: 'ed', hr: 'hr', marketing: 'mk', sales: 'sl', keuangan: 'ku' }
  // Modul yang pindah petak tetap memakai alamat lamanya. sumber/bangun.py memastikan daftar ini cocok dengan kurikulum.
  const PINDAHAN = { 'da-01': 'ed', 'da-08': 'st', 'da-09': 'ed', 'py-07': 'st' }
  const jalur = f => RUMAH[f] || PINDAHAN[f.slice(0, 5)] || (/^(da|sq|py|pb|st|ed|hr|mk|sl|ku)-\d/.exec(f) || [])[1]
  const tanpaPagar = url => url.split('#')[0].replace(/\/index\.html$/, '/').replace(/\.html(?=$|\?)/, '')
  const bersihkan = () => { for (const b of document.querySelectorAll('.batu[style*="view-transition-name"]')) b.style.removeProperty('view-transition-name') }

  // Tautan lama yang masih berakhiran .html tetap terbuka, alamatnya saja yang dirapikan.
  if (/^https?:/.test(location.protocol) && location.pathname.endsWith('.html')) history.replaceState(history.state, '', location.pathname.replace(/(index)?\.html$/, '') + location.search + location.hash)

  function tandai(dari, ke) {
    bersihkan()
    const a = jalur(berkas(dari))
    const b = jalur(berkas(ke))
    // Hanya di antara beranda, halaman batu, dan materinya. Halaman lain cukup padam lalu muncul.
    // Dari materi ke beranda juga begitu, karena batunya harus melintasi batu-batu lain.
    const rumah = f => f === 'index'
    if (!(a || rumah(berkas(dari))) || !(b || rumah(berkas(ke)))) return
    if (rumah(berkas(ke)) && /-\d/.test(berkas(dari))) return
    for (const x of document.querySelectorAll('.batu[data-batu-untuk="' + (b || a) + '"]')) {
      const k = x.getBoundingClientRect()
      if (k.width && k.top > 0 && k.bottom < innerHeight + k.height * 0.35) { x.style.setProperty('view-transition-name', 'batu'); return }
    }
  }
  // Animasi lain di halaman menunggu janji ini, supaya tidak berebut dengan perpindahannya.
  window.bdhSampai = Promise.resolve()
  // Mundur atau maju. Tombol kembali dilihat dari urutan riwayatnya, tautan dari tingkat halamannya: modul, petak, beranda.
  const tingkat = f => f === 'index' ? 0 : /-\d/.test(f) ? 2 : 1
  function mundur(dari, ke, cara, a) {
    if (cara === 'traverse' && a?.entry && a.from) return a.entry.index < a.from.index
    const x = berkas(dari), y = berkas(ke), n = f => +(/^[a-z]{2}-(\d+)/.exec(f) || [])[1]
    return tingkat(y) < tingkat(x) || (jalur(x) === jalur(y) && n(y) < n(x))
  }
  // Halaman yang disimpan utuh oleh browser sudah punya posisi gulirnya, jadi batunya boleh ikut pulang. Yang dimuat ulang belum pasti tujuannya.
  let tersimpan = false
  addEventListener('pagehide', e => { tersimpan = e.persisted })
  const jalan = (vt, dari, ke, cara, a, datang) => {
    if (tanpaPagar(dari) === tanpaPagar(ke)) return vt.skipTransition()
    vt.types?.add(mundur(dari, ke, cara, a) ? 'mundur' : 'maju')
    if (cara === 'traverse' && datang && !tersimpan) bersihkan()
    else tandai(dari, ke)
    window.bdhSampai = vt.finished.catch(() => {}).then(bersihkan)
  }
  // Animasi pembuka hanya untuk kedatangan pertama. Halaman yang disiapkan browser sebelum dibuka memegang salinan sessionStorage
  // yang dibuang saat halamannya dibuka, jadi catatannya baru boleh dibaca dan ditulis setelah halaman benar-benar tampil.
  const catatan = kunci => { try { return sessionStorage.getItem(kunci) || '' } catch { return '' } }
  const catat = (kunci, isi) => { try { sessionStorage.setItem(kunci, isi) } catch { /* mode privat */ } }
  const jenis = performance.getEntriesByType('navigation')[0]?.type
  const dibuka = document.prerendering ? new Promise(r => document.addEventListener('prerenderingchange', r, { once: true })) : Promise.resolve()
  // true kalau orangnya baru datang dari luar situs: bukan tombol kembali, bukan muat ulang, bukan pindah dari halaman lain di sini
  window.bdhPertama = dibuka.then(() => {
    const baru = jenis === 'navigate' && !document.referrer.startsWith(location.origin) && !catatan('coba-bdh:masuk')
    catat('coba-bdh:masuk', '1')
    return baru
  })
  // true sekali saja untuk tiap nama, dan tidak pernah saat kembali lewat tombol browser
  window.bdhSekali = nama => {
    const sudah = catatan('coba-bdh:sudah').split(' ')
    if (jenis === 'back_forward' || jenis === 'reload' || sudah.includes(nama)) return false
    return { tandai: () => catat('coba-bdh:sudah', [...new Set([...catatan('coba-bdh:sudah').split(' '), nama])].join(' ').trim()) }
  }
  // Gulir halus hanya untuk tautan di dalam halaman. Dipasang belakangan, supaya posisi gulir lama dipulihkan seketika, bukan digulirkan dari atas.
  const luwes = () => setTimeout(() => akar.classList.add('luwes'), 400)
  addEventListener('load', luwes, { once: true })
  addEventListener('pagehide', () => akar.classList.remove('luwes'))
  addEventListener('pageshow', e => { if (e.persisted) luwes() })
  // Dipulihkan lewat tombol kembali: keadaan kursor yang lama jangan dianimasikan balik
  addEventListener('pageshow', e => {
    if (!e.persisted) return
    akar.classList.add('pulih')
    setTimeout(() => akar.classList.remove('pulih'), 450)
  })
  // Browser boleh membatalkannya, misalnya saat halamannya keburu tampil. Itu bukan kesalahan.
  const redam = vt => { for (const j of vt ? [vt.ready, vt.finished, vt.updateCallbackDone] : []) j?.catch(() => {}) }
  addEventListener('pageswap', e => { const a = e.activation; redam(e.viewTransition); if (e.viewTransition && a?.entry?.url) jalan(e.viewTransition, location.href, a.entry.url, a.navigationType, a) })
  // Kalau browsernya tidak membuat perpindahan sendiri saat kembali, isinya digeser masuk dari kiri dengan cara biasa.
  const pulang = () => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelector('main')?.animate([{ opacity: 0, transform: 'translateX(-2.5rem)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2, .7, .2, 1)' }) }
  addEventListener('pagereveal', e => {
    redam(e.viewTransition)
    const a = window.navigation?.activation, dari = a?.from?.url
    if (e.viewTransition && dari) jalan(e.viewTransition, dari, location.href, a.navigationType, a, true)
    else if (!e.viewTransition && a?.navigationType === 'traverse' && dari && tanpaPagar(dari) !== tanpaPagar(location.href)) pulang()
  })
  if (!('onpagereveal' in window)) addEventListener('pageshow', e => { if (e.persisted || jenis === 'back_forward') pulang() })
  akar.classList.add('siap')
})()
