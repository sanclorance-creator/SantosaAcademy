// Urat cahaya di kepala halaman. Sepuluh helai mengalir dan bertemu di batu halaman itu.
// Digambar kartu grafis di ukuran layar yang sebenarnya, supaya helainya tajam. Kalau komputernya tidak kuat, ukurannya turun sendiri.
// Berhenti begitu kepalanya tidak terlihat, jadi tempat membacanya tetap tenang.
const tenang = matchMedia('(prefers-reduced-motion: reduce)')
const WARNA = [[25, 201, 139], [74, 130, 255], [255, 156, 26], [230, 192, 44], [160, 107, 255], [44, 198, 222], [255, 82, 56], [255, 90, 150], [166, 211, 47], [157, 184, 232]]
const URUT = [4, 1, 5, 0, 8, 3, 2, 6, 7, 9]
// satu: seberapa jauh warnanya mengikuti batu halaman itu. kiri: seberapa redup di belakang tulisan.
const GAYA = [
  { di: '.slide--beranda', batu: '.asah__batu', satu: 0, laju: 1, kuat: 1, kiri: 0.3, hp: 'atas' },
  { di: '.bab:has(.bab__sepuluh)', batu: '.bab__sepuluh', satu: 0, laju: 0.5, kuat: 0.42, kiri: 0.12, hp: 'pojok' },
  { di: '.bab', batu: '.bab__batu .batu', satu: 0.62, laju: 0.5, kuat: 0.8, kiri: 0.12, hp: 'pojok' },
  { di: '.kotak__atas', batu: '.kotak__judul .batu', satu: 0.62, laju: 0.5, kuat: 0.5, kiri: 0.8, hp: 'bawah' },
  { di: '.kepala', batu: '', satu: 0, laju: 0.5, kuat: 0.72, kiri: 0.1, hp: 'pojok' }
]

const SUDUT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }'
const WARNAI = `#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 u; uniform vec2 pusat; uniform float t; uniform vec3 w[10]; uniform vec3 kini; uniform float hp; uniform float satu; uniform float kuat; uniform float kiriRedup; uniform float tebal; uniform vec3 dasar;
float acak(float x) { return fract(sin(x * 91.17) * 4375.85); }
float riak(float x, float s) { return sin(x * 1.7 + s) * .5 + sin(x * 3.1 - s * 1.9) * .3 + sin(x * 5.3 + s * 2.7) * .2; }
void main() {
  vec2 q = gl_FragCoord.xy / u.y; vec2 c = pusat / u.y; float L = u.x / u.y;
  vec3 r = vec3(0.);
  float s = q.x < c.x ? clamp((c.x - q.x) / c.x, 0., 1.) : clamp((q.x - c.x) / max(L - c.x, .05), 0., 1.);
  float buka = pow(s, 1.55), kiri = step(q.x, c.x);
  for (int i = 0; i < 10; i++) {
    float f = float(i), a = (f - 4.5) / 4.5, z = acak(f + 3.);
    float y = c.y + buka * (a * mix(.42, .72, kiri) + mix(-.06, .1, kiri)) + riak(q.x * 1.6 - t * (.16 + z * .12), f * 2.1 + t * .11) * (.012 + buka * .16);
    // jarak tegak lurus ke helainya, jadi yang menanjak sama tebal dengan yang datar
    float miring = 0.;
#ifdef GL_OES_standard_derivatives
    miring = min(abs(dFdx(y)) * u.y, 3.);
#endif
    float d = abs(q.y - y) / sqrt(1. + miring * miring);
    // tidak pernah lebih tipis dari satu piksel, karena yang lebih tipis terlihat putus-putus
    float lebar = max(mix(.0016, .0052, buka) * (1. + z) * tebal, 1.1 / u.y);
    float inti = lebar / (d + lebar), kabut = exp(-d * d / (.0016 + buka * .011));
    float denyut = pow(.5 + .5 * sin((q.x * mix(-1., 1., kiri)) * 5.5 - t * (1.1 + z) + f * 1.7), 7.);
    float terang = (pow(inti, 1.7) * (.5 + denyut * 1.5) + kabut * (.085 + denyut * .1)) * smoothstep(1.02, .3, s);
    vec3 warna = mix(w[i], kini * (.7 + .6 * z), satu);
    r += mix(warna, kini, .12 + .5 * smoothstep(.32, 0., s)) * terang;
  }
  float j = distance(q, c); r += kini * (.12 * exp(-j * j * 9.) + .1 * exp(-j * j * 60.));
  // tulisan ada di sebelah kiri (di HP, di atas atau di bawah batunya), jadi cahayanya diredupkan di sana
  float redup = hp > 1.5 ? mix(.16, 1., smoothstep(.3, -.05, q.y - c.y - .12)) : hp > .5 ? smoothstep(-.02, .42, q.y - (c.y - .42)) : mix(kiriRedup, 1., smoothstep(L * .3, L * .56, q.x));
  r *= redup * kuat; r = 1. - exp(-r * 1.25);
  r += (acak(q.x * 71. + q.y * 317. + t) - .5) * .012;
  // di kepala halaman alfanya nol: cahayanya ditambahkan ke warna di bawahnya, bukan menutupinya
  gl_FragColor = vec4(dasar + max(r, 0.) * .92, dasar.r > 0. ? 1. : 0.);
}`

// Mutu gambar: 1 berarti setajam layarnya. Yang terakhir dipakai diingat selama tabnya terbuka.
const TINGKAT = [0.36, 0.62, 1]
const MUTU = () => { let m = 0; try { m = +sessionStorage.getItem('urat:mutu') } catch { /* mode privat */ } return TINGKAT.includes(m) ? m : TINGKAT[innerWidth > 900 ? 0 : 1] }

function pasang(gaya, wadah) {
  const kanvas = document.createElement('canvas')
  const depan = gaya.di === '.slide--beranda'
  kanvas.className = depan ? 'urat' : 'urat urat--kepala'
  kanvas.setAttribute('aria-hidden', 'true')
  const gl = kanvas.getContext('webgl', { antialias: false, alpha: !depan, powerPreference: 'low-power' })
  if (!gl) return
  gl.getExtension('OES_standard_derivatives')
  const buat = (jenis, isi) => { const s = gl.createShader(jenis); gl.shaderSource(s, isi); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s }
  const p = gl.createProgram()
  gl.attachShader(p, buat(gl.VERTEX_SHADER, SUDUT)); gl.attachShader(p, buat(gl.FRAGMENT_SHADER, WARNAI)); gl.linkProgram(p); gl.useProgram(p)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const titik = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(titik); gl.vertexAttribPointer(titik, 2, gl.FLOAT, false, 0, 0)
  const di = Object.fromEntries(['u', 'pusat', 't', 'kini', 'hp', 'satu', 'kuat', 'kiriRedup', 'tebal', 'dasar', 'w'].map(n => [n, gl.getUniformLocation(p, n)]))
  gl.uniform3fv(di.w, new Float32Array(URUT.flatMap(i => WARNA[i].map(x => x / 255))))
  gl.uniform1f(di.satu, gaya.satu); gl.uniform1f(di.kuat, gaya.kuat); gl.uniform1f(di.kiriRedup, gaya.kiri)
  if (depan) gl.uniform3f(di.dasar, 0.0275, 0.0314, 0.0314); else gl.uniform3f(di.dasar, 0, 0, 0)
  wadah.prepend(kanvas)

  const batu = gaya.batu ? wadah.querySelector(gaya.batu) : null
  let kini = null, mutu = MUTU(), pasti = false, berat = 0, bingkai = 0, lalu = 0, waktu = 20, sebelum = 0, pusat = [0, 0], terlihat = true
  function ukur() {
    const k = wadah.getBoundingClientRect(), b = batu?.getBoundingClientRect(), luas = k.width * k.height
    if (!luas) return
    // piksel layar yang sebenarnya, dibatasi supaya layar 4K tidak menggambar empat kali lipat
    const s = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt((innerWidth > 900 ? 2.4e6 : 9e5) / luas)) * mutu
    kanvas.width = Math.round(k.width * s); kanvas.height = Math.round(k.height * s)
    gl.viewport(0, 0, kanvas.width, kanvas.height)
    gl.uniform1f(di.tebal, depan ? 0.62 : 1.5)
    pusat = b?.width ? [(b.left + b.width / 2 - k.left) * s, (k.bottom - b.top - b.height / 2) * s] : [kanvas.width * 1.02, kanvas.height * (innerWidth > 900 ? 0.6 : 0.9)]
    // di HP batunya tidak tampil di kepala modul, jadi cahayanya bertemu di pojok dan tulisannya bersih
    gl.uniform1f(di.kuat, gaya.kuat * (innerWidth > 900 || gaya.hp !== 'pojok' ? 1 : 0.6))
  }
  // Mulai dari gambar kecil yang ringan, lalu ditajamkan bertahap selama jeda antargambarnya tidak bertambah.
  // Begitu satu tingkat terasa berat, kembali ke tingkat sebelumnya. Tidak pernah ada halaman yang menunggu kartu grafis.
  // Tanpa kartu grafis, semuanya dihitung prosesor: cahayanya tetap tampil, tapi diam.
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  let diam = /swiftshader|llvmpipe|basic render|software/i.test(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : ''), tersendat = 0, tingkat = TINGKAT.indexOf(mutu), J = [], dasar = 0
  if (diam) mutu = 0.62
  const pakai = n => { tingkat = n; mutu = TINGKAT[n]; J = []; ukur(); lalu = 0 }
  function timbang(jeda) {
    if (jeda > 600) { J = []; return } // jendelanya sedang tertutup, bukan komputernya yang lambat
    if (jeda > 90 && jeda < 600 && ++tersendat > 2 && !pasti) { tersendat = 0; pasti = true; if (tingkat) pakai(tingkat - 1); else diam = true; return simpan() }
    J.push(Math.min(100, jeda))
    if (J.length < 26) return
    const tengah = J.slice(6).sort((a, b) => a - b)[10]
    J = []
    if (pasti) {
      // sudah selesai menajamkan, tinggal berjaga kalau komputernya belakangan jadi sibuk
      if (tengah > Math.max(30, dasar * 1.6) && tingkat) { if (++berat > 2) { berat = 0; pakai(tingkat - 1); simpan() } } else berat = 0
      return
    }
    if (!dasar) dasar = tengah
    if (tengah > 55 && !tingkat) { diam = pasti = true; return } // terlalu berat untuk bergerak: cukup satu gambar
    if (tengah > Math.max(18, dasar * 1.3)) { pasti = true; if (tingkat) pakai(tingkat - 1) }
    else if (tingkat < TINGKAT.length - 1) return pakai(tingkat + 1)
    pasti = true; simpan()
  }
  const simpan = () => { try { sessionStorage.setItem('urat:mutu', mutu) } catch { /* mode privat */ } }
  function lukis() {
    gl.uniform2f(di.u, kanvas.width, kanvas.height); gl.uniform2f(di.pusat, ...pusat)
    gl.uniform1f(di.t, waktu); gl.uniform3fv(di.kini, kini ?? [0.6, 0.65, 0.62]); gl.uniform1f(di.hp, innerWidth > 900 ? 0 : gaya.hp === 'atas' ? 1 : 2)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  function gambar(kapan) {
    bingkai = 0
    const dt = Math.min(0.05, (kapan - lalu) / 1000 || 0)
    if (sebelum && document.readyState === 'complete') timbang(kapan - sebelum)
    sebelum = kapan
    if (dt > (depan ? 0.0155 : 0.026) || !lalu) {
      lalu = kapan; waktu += dt * gaya.laju
      const tuju = getComputedStyle(batu ?? wadah).getPropertyValue('--c-rgb').trim().split(/\s+/).map(x => x / 255)
      if (tuju.length === 3) kini = kini ? kini.map((x, i) => x + (tuju[i] - x) * Math.min(1, dt * 1.6)) : tuju
      lukis()
      kanvas.classList.add('is-hidup')
    }
    jalan()
  }
  const jalan = () => { if (!bingkai && !diam && !tenang.matches && !document.hidden && terlihat && !document.documentElement.classList.contains('is-terbang')) bingkai = requestAnimationFrame(gambar) }
  const mulai = () => { ukur(); lalu = 0; if (tenang.matches || diam) gambar(performance.now()); else jalan() }
  new ResizeObserver(mulai).observe(wadah)
  new IntersectionObserver(E => { terlihat = E.at(-1).isIntersecting; if (terlihat) { lalu = sebelum = 0; jalan() } }).observe(wadah)
  for (const e of ['visibilitychange', 'coba-bdh:slide']) document.addEventListener(e, () => { lalu = sebelum = 0; jalan() })
  kanvas.addEventListener('webglcontextlost', e => { e.preventDefault(); kanvas.classList.remove('is-hidup') })
}
function mulai() {
  for (const gaya of GAYA) {
    let wadah = null
    try { wadah = document.querySelector(gaya.di) } catch { /* browser lama belum mengenal :has() */ }
    // Tanpa WebGL, cahaya diam dari CSS yang tampil.
    if (wadah) try { return pasang(gaya, wadah) } catch (e) { return console.warn('urat cahaya dilewati:', e.message) }
  }
}
// Halaman yang baru disiapkan browser di belakang layar belum perlu menyalakan kartu grafis.
if (document.prerendering) document.addEventListener('prerenderingchange', mulai, { once: true })
else mulai()
