{
const tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const antara=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),lunak=x=>x*x*(3-2*x);

// Panggung: nama bergeser satu baris, batunya diasah sesuai guliran
const panggung=document.querySelector('.panggung');
if(!tenang){
  const batu=[...panggung.querySelectorAll('.asah img')],kata=[...panggung.querySelectorAll('.teks>p')],tahap=[...panggung.querySelectorAll('.tahap li')];
  const potong=[[.1,.32],[.4,.58],[.66,.84]],ganti=[.2,.47,.73];
  let kini=0,sasaran=0,jalan=0,lama=-1;
  const lukis=p=>{
    panggung.style.setProperty('--p',p.toFixed(4));
    panggung.style.setProperty('--n',lunak(antara(p,.1,.34)).toFixed(4));
    panggung.style.setProperty('--terbit',(.4+.6*p).toFixed(3));
    const t=potong.map(([a,b])=>-12+124*antara(p,a,b));
    batu.forEach((b,i)=>{
      b.style.setProperty('--m',(i?t[i-1]:112)+'%');
      b.style.setProperty('--k',(i<3?t[i]:-12)+'%');
    });
    const n=ganti.filter(x=>p>=x).length;
    if(n!==lama){lama=n;kata.forEach((k,i)=>k.classList.toggle('ada',i===n));tahap.forEach((k,i)=>{k.classList.toggle('lewat',i<=n);k.classList.toggle('kini',i===n)})}
  };
  const ukur=()=>{const r=panggung.getBoundingClientRect();return antara(-r.top,0,r.height-innerHeight)};
  const langkah=()=>{
    kini+=(sasaran-kini)*.13;
    if(Math.abs(sasaran-kini)<.0004){kini=sasaran;jalan=0}else jalan=requestAnimationFrame(langkah);
    lukis(kini);
  };
  const gulir=()=>{sasaran=ukur();jalan||=requestAnimationFrame(langkah)};
  addEventListener('scroll',gulir,{passive:true});addEventListener('resize',gulir);
  kini=sasaran=ukur();lukis(kini);
  // Saat halaman dibuka, bongkahannya disenter sebentar
  if(!kini){
    const s=new Image(720,720);s.className='senter';s.alt='';s.src='gambar/batu/raflesia-0-senter.webp';s.onanimationend=()=>s.remove();
    s.decode().then(()=>{if(!sasaran)batu[0].after(s)},()=>{});
    // Begitu digulir, senternya padam supaya tidak tertinggal di belakang batu
    addEventListener('scroll',()=>{if(s.isConnected)s.animate([{opacity:getComputedStyle(s).opacity},{opacity:0}],{duration:220,fill:'forwards'}).onfinish=()=>s.remove()},{once:true,passive:true});
  }
}

// Sepuluh batu
const B=[
['Excel','bacan','Bacan','Halmahera Selatan','Membuat angka berantakan jadi jawaban.',12,30,360,32,'#04170f'],
['SQL','spiritus','Spiritus','Baturaja','Bertanya langsung ke database.',13,19,390,32,'#050d24'],
['Python','wonogiri','Fire Opal','Wonogiri','Kerja sekali, jalan berkali-kali.',12,20,360,32,'#1d0c02'],
['Power BI','belimbing','Belimbing','Nagan Raya','Dashboard yang dibuka orang.',14,31,420,32,'#1a1302'],
['Statistik','kecubung','Kecubung','Ketapang','Membedakan pola dari kebetulan.',12,21,260,16,'#12051f'],
['EDA','kalimaya','Kalimaya','Lebak','Mengenal data sebelum menyimpulkan.',11,16,240,16,'#03171a'],
['HR','raflesia','Raflesia','Bengkulu','Paham orang di balik datanya.',15,21,450,32,'#1d0507'],
['Marketing','pancawarna','Pancawarna','Garut','Tahu iklan mana yang membawa pembeli.',12,18,240,16,'#1f0512'],
['Sales','solar','Bio Solar','Nagan Raya','Menjelaskan kenapa penjualan naik atau turun.',12,18,240,16,'#0d1703'],
['Keuangan','es','Kecubung Es','Pontianak','Omzet naik belum tentu untung.',12,19,240,16,'#0c1119']];
const kotak=document.querySelector('.kotak'),laci=kotak.querySelector('.laci'),senter=kotak.querySelector('.disenter'),[redam,nyala]=senter.children;
const isi=s=>kotak.querySelector(s);
laci.innerHTML=B.map((b,i)=>`<button type="button" data-i="${i}"><img src="gambar/batu/${b[1]}-3-k.webp" alt="" width="240" height="240" loading="lazy">${b[0]}</button>`).join('');
const pilih=i=>{
  const b=B[i];
  redam.src=`gambar/batu/${b[1]}-3.webp`;nyala.src=`gambar/batu/${b[1]}-3-senter.webp`;
  isi('h3').textContent=b[0];isi('.kuat').textContent=b[4];isi('.asal').textContent=`Batu ${b[2]}, dari ${b[3]}`;
  kotak.querySelectorAll('dd').forEach((d,k)=>d.textContent=b[5+k]);
  kotak.style.setProperty('--g',b[9]);
  [...laci.children].forEach((k,n)=>k.setAttribute('aria-pressed',n===i));
};
laci.addEventListener('click',e=>{const k=e.target.closest('button');if(k){pilih(+k.dataset.i);k.scrollIntoView({block:'nearest',inline:'center',behavior:tenang?'auto':'smooth'})}});
pilih(6);

// Cahaya mengikuti kursor atau jari, lalu kembali ke tengah
const sorot=e=>{const r=nyala.getBoundingClientRect();nyala.style.setProperty('--x',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');nyala.style.setProperty('--y',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')};
senter.addEventListener('pointermove',sorot);senter.addEventListener('pointerdown',sorot);
senter.addEventListener('pointerleave',()=>{nyala.style.removeProperty('--x');nyala.style.removeProperty('--y')});
}
