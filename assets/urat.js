// Urat cahaya di kepala halaman. Sepuluh helai mengalir dan bertemu di batu halaman itu.
// Digambar kartu grafis di ukuran layar yang sebenarnya, supaya helainya tajam. Kalau komputernya tidak kuat, gerakannya yang dikurangi.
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

// Dua lapis. Helainya pita tipis yang selalu digambar sebesar piksel layar, jadi tajam di komputer mana pun.
// Cahaya lembut di sekelilingnya tidak punya tepi, jadi cukup digambar kecil lalu dibesarkan, dan itu yang membuatnya ringan.
const BERSAMA = `precision highp float;
uniform vec2 u; uniform vec2 pusat; uniform float t; uniform vec3 w[10]; uniform vec3 kini; uniform float hp; uniform float satu; uniform float kuat; uniform float kiriRedup; uniform float px;
float acak(float x) { return fract(sin(x * 91.17) * 4375.85); }
float riak(float x, float s) { return sin(x * 1.7 + s) * .5 + sin(x * 3.1 - s * 1.9) * .3 + sin(x * 5.3 + s * 2.7) * .2; }
float jarak(float x) { float c = pusat.x / u.y; return x < c ? clamp((c - x) / c, 0., 1.) : clamp((x - c) / max(u.x / u.y - c, .05), 0., 1.); }
float helai(float x, float f) {
  float buka = pow(jarak(x), 1.55), kiri = step(x, pusat.x / u.y), a = (f - 4.5) / 4.5, z = acak(f + 3.);
  return pusat.y / u.y + buka * (a * mix(.42, .72, kiri) + mix(-.06, .1, kiri)) + riak(x * 1.6 - t * (.16 + z * .12), f * 2.1 + t * .11) * (.012 + buka * .16);
}
float denyutan(float x, float f) { return pow(.5 + .5 * sin(x * mix(-1., 1., step(x, pusat.x / u.y)) * 5.5 - t * (1.1 + acak(f + 3.)) + f * 1.7), 7.); }
// tulisan ada di sebelah kiri (di HP, di atas atau di bawah batunya), jadi cahayanya diredupkan di sana
float redup(vec2 q) { float y = pusat.y / u.y, L = u.x / u.y; return kuat * (hp > 1.5 ? mix(.16, 1., smoothstep(.3, -.05, q.y - y - .12)) : hp > .5 ? smoothstep(-.02, .42, q.y - (y - .42)) : mix(kiriRedup, 1., smoothstep(L * .3, L * .56, q.x))); }
`
const SUDUT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }'
const KABUT = `#extension GL_OES_standard_derivatives : enable
${BERSAMA}
void main() {
  vec2 q = gl_FragCoord.xy / u.y; float s = jarak(q.x), buka = pow(s, 1.55); vec3 r = vec3(0.);
  for (int i = 0; i < 10; i++) {
    float f = float(i), z = acak(f + 3.), y = helai(q.x, f), miring = 0.;
#ifdef GL_OES_standard_derivatives
    miring = min(abs(dFdx(y)) * u.y, 3.);
#endif
    float d = abs(q.y - y) / sqrt(1. + miring * miring), denyut = denyutan(q.x, f), lebar = max(mix(.002, .0045, buka) * (1. + z), 1.6 / u.y);
    float terang = (pow(lebar / (d + lebar), 1.5) * (.2 + denyut * .55) + exp(-d * d / (.0014 + buka * .009)) * (.075 + denyut * .1)) * smoothstep(1.02, .3, s);
    r += mix(mix(w[i], kini * (.7 + .6 * z), satu), kini, .12 + .5 * smoothstep(.32, 0., s)) * terang;
  }
  float j = distance(q, pusat / u.y); r += kini * (.12 * exp(-j * j * 9.) + .1 * exp(-j * j * 60.));
  gl_FragColor = vec4(1. - exp(-r * redup(q) * 1.25), 1.);
}`
// Bintik halus yang tidak terlihat, supaya cahaya yang memudar tidak bergaris-garis.
const TEMPEL = `precision highp float; uniform vec2 u; uniform sampler2D gambar; uniform float t;
float acak(vec2 p) { vec3 a = fract(p.xyx * .1031); a += dot(a, a.yzx + 33.33); return fract((a.x + a.y) * a.z); }
void main() { gl_FragColor = vec4(max(texture2D(gambar, gl_FragCoord.xy / u).rgb + (acak(gl_FragCoord.xy + fract(t) * 61.) - .5) / 160., 0.), 0.); }`
// Tiap helai satu pita: dua titik di tiap langkah, digeser tegak lurus dari garis tengahnya.
const PITA = `attribute vec2 p; uniform float f; ${BERSAMA}
varying float tepi; varying float jari; varying vec2 q;
void main() {
  float x = p.x * u.x / u.y, h = 1.5 / u.y, y = helai(x, f), buka = pow(jarak(x), 1.55);
  vec2 n = normalize(vec2(helai(x - h, f) - helai(x + h, f), 2. * h));
  jari = max(mix(.62, 1.15, buka) * (1. + acak(f + 3.) * .55) * px, .72);
  tepi = p.y * (jari * 3. + 1.); q = vec2(x, y) + n * tepi / u.y;
  gl_Position = vec4(q * u.y / u * 2. - 1., 0., 1.);
}`
const HELAI = `${BERSAMA}
uniform float f; uniform vec3 warnanya; varying float tepi; varying float jari; varying vec2 q;
void main() {
  float s = jarak(q.x), denyut = denyutan(q.x, f), inti = exp(-tepi * tepi / (jari * jari));
  vec3 warna = mix(mix(warnanya, kini * (.7 + .6 * acak(f + 3.)), satu), kini, .12 + .5 * smoothstep(.32, 0., s));
  // tengahnya memutih seperti kabel neon yang menyala
  vec3 r = mix(warna, vec3(1.), inti * inti * (.22 + denyut * .4)) * inti * (.75 + denyut * 1.5) * smoothstep(1.02, .3, s);
  gl_FragColor = vec4(1. - exp(-r * redup(q) * 1.25), 0.);
}`

// Kalau komputernya tidak kuat, gerakannya yang dikurangi. Ketajamannya tidak pernah.
// 0: tiap bingkai, 1: setengahnya, 2: satu gambar diam. Kalau komputernya hanya sedang sibuk sebentar, gerakannya pulih sendiri.
const ingat = () => { try { return sessionStorage.getItem('urat:hemat') === '1' ? 1 : 0 } catch { return 0 } }
const catat = n => { try { sessionStorage.setItem('urat:hemat', Math.min(1, n)) } catch { /* mode privat */ } }
const LANGKAH = 420

function pasang(gaya, wadah) {
  const kanvas = document.createElement('canvas')
  const depan = gaya.di === '.slide--beranda'
  kanvas.className = depan ? 'urat' : 'urat urat--kepala'
  kanvas.setAttribute('aria-hidden', 'true')
  const gl = kanvas.getContext('webgl', { antialias: false, alpha: !depan, depth: false, powerPreference: 'low-power' })
  if (!gl) return
  gl.getExtension('OES_standard_derivatives')
  const buat = (jenis, isi) => { const s = gl.createShader(jenis); gl.shaderSource(s, isi); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s }
  const rakit = (titik, warna) => {
    const p = gl.createProgram()
    gl.attachShader(p, buat(gl.VERTEX_SHADER, titik)); gl.attachShader(p, buat(gl.FRAGMENT_SHADER, warna)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
    const di = {}
    for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name.replace('[0]', ''); di[n] = gl.getUniformLocation(p, n) }
    return { p, di }
  }
  const kabut = rakit(SUDUT, KABUT), tempel = rakit(SUDUT, TEMPEL), pita = rakit(PITA, HELAI)
  const wadahTitik = isi => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(isi), gl.STATIC_DRAW); return b }
  const penuh = wadahTitik([-1, -1, 3, -1, -1, 3]), jalur = wadahTitik(Array.from({ length: LANGKAH + 1 }, (_, i) => [i / LANGKAH, -1, i / LANGKAH, 1]).flat())
  gl.enableVertexAttribArray(0)
  const gambarKecil = gl.createTexture(), bingkaiKecil = gl.createFramebuffer()
  gl.bindTexture(gl.TEXTURE_2D, gambarKecil)
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v)
  gl.bindFramebuffer(gl.FRAMEBUFFER, bingkaiKecil); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, gambarKecil, 0)
  // Cahaya ditumpuk tanpa pernah melewati putih. Di kepala halaman alfanya tetap nol: cahayanya ditambahkan ke warna di bawahnya, bukan menutupinya.
  gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_COLOR, gl.ZERO, gl.ONE)
  if (depan) gl.clearColor(0.0275, 0.0314, 0.0314, 1); else gl.clearColor(0, 0, 0, 0)
  const SEPULUH = URUT.map(i => WARNA[i].map(x => x / 255))
  wadah.prepend(kanvas)

  const batu = gaya.batu ? wadah.querySelector(gaya.batu) : null
  let kini = null, hemat = ingat(), berat = 0, bingkai = 0, lalu = 0, waktu = 20, sebelum = 0, pusat = [0, 0], terlihat = true, skala = 1, kecil = null, persis = null, giliran = 0
  function ukur() {
    const k = wadah.getBoundingClientRect(), b = batu?.getBoundingClientRect(), luas = k.width * k.height
    if (!luas) return kecil = null // slidenya sedang tidak tampil
    const r = devicePixelRatio || 1
    // piksel layar yang sebenarnya. Batasnya hanya terasa di layar 4K
    skala = Math.min(r, 2.5, Math.sqrt(9e6 / luas))
    const [L, T] = persis && skala === r && Math.abs(persis[0] - k.width * r) < 2 && Math.abs(persis[1] - k.height * r) < 2 ? persis : [Math.round(k.width * skala), Math.round(k.height * skala)]
    if (kanvas.width !== L || kanvas.height !== T) { kanvas.width = L; kanvas.height = T }
    const m = Math.min(1, Math.sqrt(1.7e5 / (L * T)))
    kecil = [Math.max(1, Math.round(L * m)), Math.max(1, Math.round(T * m))]
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, kecil[0], kecil[1], 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    pusat = b?.width ? [(b.left + b.width / 2 - k.left) * skala, (k.bottom - b.top - b.height / 2) * skala] : [L * 1.02, T * (innerWidth > 900 ? 0.6 : 0.9)]
  }
  let J = [], tersendat = 0, lega = 0, pulih = 2 // paling banyak dua kali mencoba lagi, supaya tidak bolak-balik
  // Tanpa kartu grafis, semuanya dihitung prosesor: cahayanya tetap tampil, tapi diam.
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  if (/swiftshader|llvmpipe|basic render|software/i.test(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '') && !window.bdhUratPaksa) { hemat = 2; pulih = 0 }
  const ganti = n => { hemat = n; J = []; berat = tersendat = lega = 0; catat(n) }
  function kurangi() {
    ganti(Math.min(2, hemat + 1))
    if (hemat === 2 && pulih-- > 0) setTimeout(() => { ganti(1); sebelum = 0; jalan() }, 15000)
  }
  function timbang(jeda) {
    if (jeda > 600) { J = []; return } // jendelanya sedang tertutup, bukan komputernya yang lambat
    if (jeda > 90 && ++tersendat > 8) return kurangi()
    J.push(jeda)
    if (J.length < 40) return
    const tengah = J.sort((a, b) => a - b)[20]
    J = []; tersendat = 0
    if (tengah > (hemat ? 60 : 24)) { lega = 0; if (++berat > 2) kurangi(); return }
    berat = 0
    if (hemat === 1 && tengah < 18 && ++lega > 5 && pulih-- > 0) ganti(0)
  }
  function lukis() {
    if (!kecil) return
    const layar = [kanvas.width, kanvas.height], nyala = kini ?? [0.6, 0.65, 0.62]
    // di HP batunya tidak tampil di kepala modul, jadi cahayanya bertemu di pojok dan tulisannya bersih
    const kuat = gaya.kuat * (innerWidth > 900 || gaya.hp !== 'pojok' ? 1 : 0.6), hp = innerWidth > 900 ? 0 : gaya.hp === 'atas' ? 1 : 2
    const isi = ({ p, di }, u) => {
      const m = u[1] / layar[1]
      gl.useProgram(p); gl.viewport(0, 0, ...u); gl.uniform2f(di.u, ...u); gl.uniform2f(di.pusat, pusat[0] * u[0] / layar[0], pusat[1] * m); gl.uniform1f(di.t, waktu)
      gl.uniform3f(di.kini, ...nyala); gl.uniform1f(di.hp, hp); gl.uniform1f(di.satu, gaya.satu); gl.uniform1f(di.kuat, kuat); gl.uniform1f(di.kiriRedup, gaya.kiri)
    }
    gl.disable(gl.BLEND)
    gl.bindBuffer(gl.ARRAY_BUFFER, penuh); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.bindFramebuffer(gl.FRAMEBUFFER, bingkaiKecil); isi(kabut, kecil); gl.uniform3fv(kabut.di.w, SEPULUH.flat()); gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, ...layar); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND)
    gl.useProgram(tempel.p); gl.uniform2f(tempel.di.u, ...layar); gl.uniform1f(tempel.di.t, waktu); gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.bindBuffer(gl.ARRAY_BUFFER, jalur); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    isi(pita, layar); gl.uniform1f(pita.di.px, skala)
    for (let i = 0; i < 10; i++) { gl.uniform1f(pita.di.f, i); gl.uniform3f(pita.di.warnanya, ...SEPULUH[i]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 2 * LANGKAH + 2) }
  }
  function gambar(kapan) {
    bingkai = 0
    const dt = Math.min(0.05, (kapan - lalu) / 1000 || 0)
    if (sebelum && document.readyState === 'complete') timbang(kapan - sebelum)
    sebelum = kapan
    if (!lalu || dt > (depan ? 0.0125 : 0.026) && (hemat < 1 || ++giliran % 2)) {
      lalu = kapan; waktu += dt * gaya.laju
      const tuju = getComputedStyle(batu ?? wadah).getPropertyValue('--c-rgb').trim().split(/\s+/).map(x => x / 255)
      if (tuju.length === 3) kini = kini ? kini.map((x, i) => x + (tuju[i] - x) * Math.min(1, dt * 1.6)) : tuju
      lukis()
      kanvas.classList.add('is-hidup')
    }
    jalan()
  }
  const jalan = () => { if (!bingkai && hemat < 2 && !tenang.matches && !document.hidden && terlihat && !document.documentElement.classList.contains('is-terbang')) bingkai = requestAnimationFrame(gambar) }
  // digambar seketika setelah ukurannya berubah, karena mengubah ukuran kanvas mengosongkannya
  const mulai = () => { ukur(); lalu = sebelum = 0; cancelAnimationFrame(bingkai); gambar(performance.now()) }
  new ResizeObserver(mulai).observe(wadah)
  // Ukuran persis dalam piksel layar, supaya di layar 125% atau 150% gambarnya tidak dilebur ulang oleh browser.
  try { new ResizeObserver(E => { const s = E.at(-1).devicePixelContentBoxSize?.[0]; if (s?.inlineSize && s.blockSize && (persis?.[0] !== s.inlineSize || persis[1] !== s.blockSize)) { persis = [s.inlineSize, s.blockSize]; mulai() } }).observe(kanvas, { box: 'device-pixel-content-box' }) } catch { /* Safari: cukup dibulatkan */ }
  new IntersectionObserver(E => { terlihat = E.at(-1).isIntersecting; if (terlihat) { sebelum = 0; jalan() } }).observe(wadah)
  for (const e of ['visibilitychange', 'coba-bdh:slide']) document.addEventListener(e, () => { sebelum = 0; jalan() })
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
